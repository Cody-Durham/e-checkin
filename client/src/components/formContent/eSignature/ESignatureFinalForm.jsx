import React, { useContext, useEffect, useReducer, useState } from "react";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import FormContainer from "../../formComponents/FormContainer";
import ESignature from "./ESignature";
import ActionButton from "../../formInputs/buttons/ActionButton";
import FormReducer from "../../../utils/FormReducer";
import LoadingSvg from "../../loadingSvg/LoadingSvg";
import EcheckinDao from "../../../dao/EcheckinDao";
import ContextUpdate from "../../../utils/ContextUpdate";
import T from "../../translations/Translations";

/**
 * Display and handle the final esignature form
 * @name ESignatureFinalForm
 * @return {JSX.Element}
 * @constructor
 */
const ESignatureFinalForm = () => {
    const { dispatch, state } = useContext(GlobalContext);
    const {
        customStudentAttributesDto,
        enrollmentDto,
        guardianStudentMap,
        mapId,
        studentMemberType,
        token,
        username
    } = state || {};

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
    const [loader, setLoader] = useState(false);

    const toastError4 = T({ key: "Toast_s4" }) || "";

    /**
     * Populate a default customStudentAttributeDto for submission
     * @name getCustomStudentAttributesDto
     * @return {{attributeId: null, enrollmentId, objectName: string, personId, value: (string|string|*), element: (string)}}
     */
    const getCustomStudentAttributesDto = () => {
        return {
            attributeId: null,
            element:
                studentMemberType === "PRIMARY"
                    ? "check_online"
                    : "check_online_sec",
            enrollmentId: enrollmentDto.key,
            objectName: "Enrollment",
            personId: guardianStudentMap.studentPersonId,
            value: "1"
        };
    };

    /**
     * Return the appropriate esignature dto
     * @name getEsigDto
     * @return {{firstName: (string|string|*), lastName: (string|string|*), createdBy: *, signatureType: string, mapId: *, middleName: (string|string|*), ageAffirmFlag: boolean}|unknown}
     */
    const getEsigDto = () => {
        if (eSignatureDto && eSignatureDto.key) {
            const dto = eSignatureDto;
            dto.ageAffirmFlag = true;
            dto.firstName = formState.firstName;
            dto.lastName = formState.lastName;
            dto.lastUpdatedBy = username;
            dto.middleName = formState.middleName;
            dto.signatureType = "SIGNED_FORMS_AFFIRM";

            return dto;
        }

        return {
            ageAffirmFlag: true,
            createdBy: username,
            firstName: formState.firstName,
            lastName: formState.lastName,
            mapId,
            middleName: formState.middleName,
            signatureType: "SIGNED_FORMS_AFFIRM"
        };
    };

    /**
     * Return today's date
     * @return {`${string}-${string}-${string}`}
     */
    const getToday = () => {
        const today = new Date();
        const y = today.getFullYear();
        const mm = today.getMonth() + 1;
        const dd = today.getDate();
        const hh = today.getHours();
        const ii = today.getMinutes();
        const ss = today.getSeconds();

        return `${y}-${mm.toString().padStart(2, "0")}-${dd
            .toString()
            .padStart(2, "0")} ${hh.toString().padStart(2, "0")}:${ii
            .toString()
            .padStart(2, "0")}:${ss.toString().padStart(2, "0")}`;
    };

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
            // toast.error("Please check the guardian affirmation box!");
            toast.error(toastError4, { autoClose: 10000 });

            return false;
        }

        return true;
    };

    /**
     * Update the guardianStudentMap, Create/Update the electronicSignature,
     * and submit and dispatch the customStudentAttributesDto
     * @name handleSubmit
     * @param e
     */
    const handleSubmit = (e) => {
        const affirmationForm = e.target.form;
        const checkStatus = affirmationForm.checkValidity();
        affirmationForm.reportValidity();
        if (checkStatus && validateForm()) {
            setDisableButton(true);
            if (guardianStudentMap) {
                // 1 update guardianStudentMap
                const tmpMap = guardianStudentMap;
                tmpMap.processedDate = getToday();
                tmpMap.setIcFlag = "true";
                const options = {
                    action: "guardianStudentMapUpdate",
                    dto: tmpMap,
                    mapId,
                    token
                };
                setLoader(true);
                EcheckinDao(options).then((response) => {
                    if (response) {
                        // 2 create/update the electronic signature
                        const action =
                            eSignatureDto && eSignatureDto.key
                                ? "eSignatureUpdate"
                                : "eSignatureCreate";
                        const esigDto = getEsigDto();
                        const csaDto = getCustomStudentAttributesDto();
                        const eSigOptions = {
                            action,
                            dto: esigDto,
                            key: eSignatureDto ? eSignatureDto.key : null,
                            mapId,
                            token
                        };
                        EcheckinDao(eSigOptions).then();
                        // 3 create the customStudentAttribute
                        const csaOptions = {
                            action: "customStudentAttributeCreate",
                            customStudentDto: csaDto,
                            mapId,
                            setLoader,
                            token
                        };
                        EcheckinDao(csaOptions).then((csaResponse) => {
                            if (csaResponse) {
                                const { payload } = response.data;
                                const updateArray =
                                    customStudentAttributesDto || [];
                                const csaUpdateOptions = {
                                    payload,
                                    updateArray
                                };
                                const updated = ContextUpdate(csaUpdateOptions);
                                dispatch({
                                    type: "CustomStudentAttributesDto",
                                    customStudentAttributesDto: updated
                                });
                                dispatch({
                                    type: "EcheckinComplete",
                                    echeckinComplete: true
                                });
                            }
                        });
                    }
                    setDisableButton(false);
                });
            }
        }
    };

    /**
     * Do we have an existing electronic signature?
     */
    useEffect(() => {
        if (entryFlag && mapId && token && !eSignatureDto) {
            const options = {
                action: "eSignatureRead",
                mapId,
                type: "SIGNED_FORMS_AFFIRM",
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
            setEntryFlag(false);
        }
    }, [eSignatureDto, entryFlag, mapId, token]);
    const ReadAndSignHeader = T({ key: "Main_GA_header" }) || "";

    return (
        // <FormContainer title="Please read and sign below">
        <FormContainer title={ReadAndSignHeader}>
            <form id="esig-final-form">
                <h5>{T({ key: "Main_ESIG_s1" })}</h5>
                <p>{T({ key: "Main_ESIG_s2" })}</p>
                <h6>{T({ key: "NOTE" })}</h6>
                <p>{T({ key: "Main_ESIG_s3" })}</p>
                <p>{T({ key: "Main_ESIG_s4" })}</p>
                <ESignature
                    formState={formState}
                    handleOnChange={handleOnChange}
                />
                <ActionButton
                    onClick={handleSubmit}
                    disableButton={disableButton}
                    label={T({ key: "SubmitButton" })}
                />
                {loader && <LoadingSvg />}
            </form>
        </FormContainer>
    );
};

export default ESignatureFinalForm;
