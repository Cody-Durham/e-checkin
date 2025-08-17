import React, {
    useCallback,
    useContext,
    useEffect,
    useReducer,
    useState
} from "react";
import { toast } from "react-toastify";
import PropTypes from "prop-types";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import FormReducer from "../../../utils/FormReducer";
import ESignature from "../eSignature/ESignature";
import ActionButton from "../../formInputs/buttons/ActionButton";
import Icon from "../../icon/Icon";
import EcheckinDao from "../../../dao/EcheckinDao";
import T from "../../translations/Translations";
import LoadingSvg from "../../loadingSvg/LoadingSvg";

/**
 * Provide event handlers, validation, and submission for an Electronic Signature form
 * @name GuardianForm
 * @param {bool} windowOpen
 * @return {JSX.Element}
 * @constructor
 */
const GuardianForm = ({ windowOpen }) => {
    const { dispatch, state } = useContext(GlobalContext);
    const {
        additionalDetailsDto,
        guardianAffirm,
        householdDto,
        locKey,
        mapId,
        schoolYearDto,
        studentInfoDto,
        studentNumber,
        token,
        userDetails,
        username
    } = state || {};

    const { employeeNumber, uid } = userDetails;

    const [loader, setLoader] = useState(false);

    /**
     * @name initialFormState
     * @type {{firstName: string, lastName: string, middleName: string, ageAffirmation: string}}
     */
    const initialFormState = {
        ageAffirmation: "0",
        firstName: "",
        lastName: "",
        middleName: ""
    };
    const [formState, formDispatch] = useReducer(FormReducer, initialFormState);

    const [disableButton, setDisableButton] = useState(false);
    const [entryFlag, setEntryFlag] = useState(true);
    const [eSignatureDto, setESignatureDto] = useState(null);
    const [hasSubmitted, setHasSubmitted] = useState(false);

    const toastError4 = T({ key: "Toast_s4" });
    const toastError5 = T({ key: "Toast_s5" }) || "";
    const toastError6 = T({ key: "Toast_s6" }) || "";

    const getEsignatureDto = useCallback(() => {
        if (eSignatureDto && eSignatureDto.key) {
            const tmpDto = eSignatureDto;
            tmpDto.ageAffirmFlag = "true";
            tmpDto.firstName = formState.firstName;
            tmpDto.lastName = formState.lastName;
            tmpDto.lastUpdatedBy = username;
            tmpDto.middleName = formState.middleName;
            tmpDto.signatureType = "GUARDIAN_AFFIRM";

            return tmpDto;
        }

        return {
            ageAffirmFlag: "true",
            createdBy: username,
            firstName: formState.firstName,
            lastName: formState.lastName,
            lastUpdatedBy: username,
            mapId,
            middleName: formState.middleName,
            signatureType: "GUARDIAN_AFFIRM"
        };
    }, [eSignatureDto, formState, mapId, username]);

    /**
     * Event handler for the Electronic Signature form
     * @name handleOnChange
     * @param e
     */
    const handleOnChange = (e) => {
        const { checked, name, value } = e.target;
        let newVal = value;
        if (name === "ageAffirmation") {
            newVal = checked ? "1" : "0";
        }
        formDispatch({
            type: "text",
            field: name,
            payload: newVal
        });
    };

    /**
     * Native input validation handles the text fields - validate that the checkbox is checked
     * @name validateForm
     * @return {boolean}
     */
    const validateForm = () => {
        if (formState.ageAffirmation !== "1") {
            toast.error(toastError4, { autoClose: 10000 });

            return false;
        }

        return true;
    };

    const createGuardianStudentMap = useCallback(() => {
        if (additionalDetailsDto && householdDto && studentInfoDto) {
            const { householdMembersDto } = householdDto;
            if (Object.keys(householdMembersDto).length) {
                const guardianMatch = householdMembersDto.filter(
                    (obj) =>
                        parseInt(obj.key, 10) === parseInt(employeeNumber, 10)
                );
                const studentMatch = householdMembersDto.filter(
                    (obj) =>
                        parseInt(obj.key, 10) ===
                        parseInt(studentInfoDto.key, 10)
                );
                if (guardianMatch.length && studentMatch.length) {
                    const dto = {
                        additionalDetailsDto,
                        createdBy: username,
                        grade: studentInfoDto.gradeName,
                        guardianPersonId: guardianMatch[0].key,
                        householdId: householdDto.key,
                        lastUpdatedBy: username,
                        locKey,
                        primSecFlag: studentMatch[0].memberType,
                        schoolId: studentInfoDto.schoolId,
                        schoolYear: schoolYearDto.name,
                        schoolYearKey: schoolYearDto.key,
                        setIcFlag: "false",
                        studentNumber,
                        studentPersonId: studentInfoDto.key,
                        userGuid: uid
                    };
                    const options = {
                        action: "guardianStudentMapCreate",
                        dto,
                        token
                    };
                    EcheckinDao(options).then((response) => {
                        if (response) {
                            const { payload } = response.data;
                            dispatch({
                                type: "GuardianStudentMap",
                                guardianStudentMap: payload
                            });
                            dispatch({
                                type: "MapId",
                                mapId: payload ? payload.key : null
                            });
                            if (!payload || !Object.keys(payload).length) {
                                toast.error(toastError5, { autoClose: false });
                            }
                        } else {
                            toast.error(toastError5, { autoClose: 10000 });
                        }
                    });
                } else {
                    // Set a toast error
                    toast.error(toastError5, { autoClose: 10000 });
                }
            }
        } else if (windowOpen) {
            toast.error(toastError6, { autoClose: false });
        }
    }, [
        additionalDetailsDto,
        dispatch,
        employeeNumber,
        householdDto,
        locKey,
        schoolYearDto,
        studentInfoDto,
        studentNumber,
        toastError5,
        toastError6,
        token,
        uid,
        username,
        windowOpen
    ]);

    const createAffirmation = useCallback(() => {
        const action =
            eSignatureDto && eSignatureDto.key
                ? "eSignatureUpdate"
                : "eSignatureCreate";
        const dto = getEsignatureDto();
        const options = {
            action,
            dto,
            setResults: setESignatureDto,
            token
        };
        setLoader(true);
        EcheckinDao(options).then((response) => {
            if (response) {
                const { payload } = response.data;
                if (Object.keys(payload).length) {
                    setDisableButton(false);
                    setLoader(false);
                    // dispatching the guardianAffirm will cause a premature unmount (Main is listening for it)
                    // before all useEffects here are finished, resulting in a no-op error. We can avoid this
                    // by adding just a fraction of a second before dispatching guardianAffirm
                    setTimeout(() => {
                        dispatch({
                            type: "GuardianAffirm",
                            guardianAffirm: true
                        });
                    }, 10);
                }
            }
        });
        setHasSubmitted(false);
    }, [dispatch, eSignatureDto, getEsignatureDto, token]);

    /**
     * Create/Update the Guardian Affirmation (Electronic Signature
     * @name handleSubmit
     * @param e
     */
    const handleSubmit = (e) => {
        const affirmationForm = e.target.form;
        const checkStatus = affirmationForm.checkValidity();
        affirmationForm.reportValidity();
        if (checkStatus && validateForm()) {
            setLoader(true);
            setDisableButton(true);
            setHasSubmitted(true);
            if (!mapId) {
                createGuardianStudentMap();
            }
        }

        return false;
    };

    useEffect(() => {
        if (entryFlag && mapId && token && !eSignatureDto) {
            setEntryFlag(false);
            const options = {
                action: "eSignatureRead",
                mapId,
                type: "GUARDIAN_AFFIRM",
                token
            };
            EcheckinDao(options).then((response) => {
                if (response) {
                    const { payload } = response.data;
                    if (payload) {
                        setESignatureDto(payload);
                    }
                }
            });
        }
    }, [eSignatureDto, entryFlag, mapId, token]);

    useEffect(() => {
        if (hasSubmitted && mapId && token) {
            createAffirmation();
        }
    }, [createAffirmation, hasSubmitted, mapId, token]);

    if (studentInfoDto && !guardianAffirm) {
        return (
            <form id="guardian-affirmation-form">
                {loader && <LoadingSvg style={{ position: "relative" }} />}
                <div>
                    {/* <strong>Parent/legal guardian affirmation:</strong> */}
                    <strong>{T({ key: "Main_GA_s1_header" })}</strong>
                    <br />
                    {/* The forms on the following pages may only be completed by a */}
                    {/* parent or legal guardian. */}
                    {T({ key: "Main_GA_s1" })}
                    <div className="mt-3 dialogue-bold">
                        {/* NOTE: */}
                        {T({ key: "NOTE" })}
                        <Icon
                            className="ms-2 mb-2"
                            fill="#00aeef"
                            iconName="ERROR_WARNING"
                            width="15"
                        />
                    </div>
                    {/* By entering my name below, I understand that I am providing */}
                    {/* an electronic signature which will serve as an affirmation */}
                    {/* that I am the parent/legal guardian of{" "} */}
                    {T({ key: "Main_GA_s2" })} {studentInfoDto.firstName}{" "}
                    {studentInfoDto.lastName}.
                </div>
                <div>
                    <ESignature
                        formState={formState}
                        handleOnChange={handleOnChange}
                    />
                </div>
                <ActionButton
                    onClick={handleSubmit}
                    disableButton={disableButton}
                    label={T({ key: "SubmitButton" })}
                />
            </form>
        );
    }

    return null;
};

GuardianForm.propTypes = {
    windowOpen: PropTypes.bool.isRequired
};

export default GuardianForm;
