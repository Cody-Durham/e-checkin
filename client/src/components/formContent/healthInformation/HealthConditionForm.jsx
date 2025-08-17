import React, {
    useCallback,
    useContext,
    useEffect,
    useReducer,
    useState
} from "react";
import PropTypes from "prop-types";
import { DialogActions } from "@mui/material";
import Button from "@mui/material/Button";
import { toast } from "react-toastify";
import Icon from "../../icon/Icon";
import FormReducer from "../../../utils/FormReducer";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import EcheckinDao from "../../../dao/EcheckinDao";
import LoadingSvg from "../../loadingSvg/LoadingSvg";
import StudentInfoDao from "../../../dao/StudentInfoDao";
import T from "../../translations/Translations";

/**
 * @name HealthConditionForm
 * @param {{}} adminHealthConditions
 * @param {func} closeDialog
 * @param {string} conditionType
 * @param {{}} healthConditionsDto
 * @param {{}} newHealthConditionsDto,
 * @param {{}} selectedDto
 * @param {func} setHealthConditionsDto
 * @param {func} setNewHealthConditionsDto
 * @param {func} setSelectedDto
 * @return {JSX.Element}
 * @constructor
 */
const HealthConditionForm = ({
    adminHealthConditions,
    closeDialog,
    conditionType,
    existingHealthConditions,
    healthConditionsDto,
    newHealthConditionsDto,
    selectedDto,
    setHealthConditionsDto,
    setNewHealthConditionsDto,
    setSelectedDto
}) => {
    const { state } = useContext(GlobalContext);
    const { additionalDetailsDto, mapId, studentNumber, token, username } =
        state || {};

    const toastError7 = T({ key: "Toast_s7" }) || "";
    const toastError8 = T({ key: "Toast_s8" }) || "";
    const toastError9 = T({ key: "Toast_s9" }) || "";
    const toastError10 = T({ key: "Toast_s10" }) || "";

    let description = "";
    let medicationInstructions = "";
    if (selectedDto) {
        description =
            "icTypeId" in selectedDto
                ? selectedDto.icTypeId
                : selectedDto.typeId;
        medicationInstructions =
            "medicationInstructions" in selectedDto
                ? selectedDto.medicationInstructions
                : selectedDto.instructions;
    }

    const initialFormState = {
        comments: selectedDto ? selectedDto.comments : "",
        description,
        medicationInstructions: medicationInstructions || ""
    };
    const [formState, dispatch] = useReducer(FormReducer, initialFormState);

    const [commentRequired, setCommentRequired] = useState(false);
    const [conditions, setConditions] = useState(null);
    const [firstFlag, setFirstFlag] = useState(true);
    const [formInstructions, setFormInstructions] = useState("");
    const [filterFlag, setFilterFlag] = useState(true);
    const [instructionRequired, setInstructionRequired] = useState(false);
    const [loader, setLoader] = useState(false);
    const [determinedDto, setDeterminedDto] = useState(null);
    // const prompt = selectedDto
    //     ? "Would you like to update this health condition?"
    //     : "Would you like to add this health condition?";
    const prompt = selectedDto
        ? T({ key: "PU_UpdateQuestion" })
        : T({ key: "PU_AddQuestion" });

    const MedInfoAddtlComms = T({ key: "NOTE_MedInfoAddtlComms" }) || ""; // MISSING TRANSLATION
    const AdditionalComms = T({ key: "NOTE_AdditionalComms" }) || "";
    const MedInfo = T({ key: "NOTE_MedInfo" }) || ""; // MISSING TRANSLATION
    const PuMedInfo = T({ key: "PU_MedInfo" }) || "";
    const PuAdditionalComments = T({ key: "PU_AdditionalComments" }) || "";
    const HealthConditionPu = T({ key: "HealthCondition_PU" }) || "";
    const Note = T({ key: "NOTE" }) || "";
    const SaveButton = T({ key: "SaveButton" }) || "";

    /**
     * Construct the newHealthConditionDto to submit
     * @name getNewHealthConditionDto
     * @return {{lastUpdatedBy: *, comments, createdBy: *, icTypeId: (number|*), description, reviewedFlag: string, mapId: *, existingCondition: string, medicationInstructions: *}}
     */
    const getNewHealthConditionDto = () => {
        return {
            additionalDetailsDto,
            comments: formState.comments,
            createdBy: username,
            description: determinedDto.description,
            existingCondition: "false",
            icTypeId: determinedDto.icTypeId,
            lastUpdatedBy: username,
            mapId,
            medicationInstructions: formState.medicationInstructions,
            reviewedFlag: "false"
        };
    };

    /**
     * @name handleChange
     * @callback
     * @type {function(*): boolean}
     */
    const handleChange = useCallback(
        (e) => {
            const { name, value } = e.target;
            if (name === "description") {
                const match = conditions.filter(
                    (dto) => parseInt(dto.icTypeId, 10) === parseInt(value, 10)
                );
                if (match.length) {
                    setCommentRequired(match[0].commentRequiredFlag);
                    setInstructionRequired(match[0].addtlInfoReqd);
                    setDeterminedDto(match[0]);
                } else {
                    setCommentRequired(false);
                    setInstructionRequired(false);
                }
            }
            dispatch({
                type: "text",
                field: name,
                payload: value
            });

            return true;
        },
        [conditions]
    );

    /**
     * If medicationInstructions or comments are required, ensure they exist
     * If medicationInstructions or comments exceed the db length requirement
     * inform the user
     * @name validateForm
     * @return {boolean}
     */
    const validateForm = () => {
        if (
            instructionRequired &&
            formState.medicationInstructions &&
            formState.medicationInstructions.trim() === ""
        ) {
            // toast.error("Medication Information is required.", {autoClose: 10000});
            toast.error(toastError7, { autoClose: 10000 });
            return false;
        }
        if (
            commentRequired &&
            formState.comments &&
            formState.comments.trim() === ""
        ) {
            // toast.error("Additional Comments are required.", {autoClose: 10000});
            toast.error(toastError8, { autoClose: 10000 });

            return false;
        }
        if (formState.comments && formState.comments.trim().length > 2000) {
            // toast.error("Additional Comments must not exceed to 2000 characters.", { autoClose: 10000 });
            toast.error(toastError9, { autoClose: 10000 });
            return false;
        }
        if (
            formState.medicationInstructions &&
            formState.medicationInstructions.trim().length > 255
        ) {
            // toast.error("Medication Information must not exceed 255 characters.", { autoClose: 10000 });
            toast.error(toastError10, { autoClose: 10000 });
            return false;
        }

        return true;
    };

    /**
     * Submit a new newHealthConditionDto
     * @name handleCreateSubmit
     * @param e
     */
    const handleCreateSubmit = (e) => {
        const healthForm = e.target.form;
        const checkStatus = healthForm.checkValidity();
        healthForm.reportValidity();
        if (checkStatus && validateForm()) {
            setLoader(true);
            const dto = getNewHealthConditionDto();
            const options = {
                action: "newHealthConditionCreate",
                dto,
                setLoader,
                token
            };
            EcheckinDao(options).then((response) => {
                if (response) {
                    const { payload } = response.data;
                    const tmpDto = newHealthConditionsDto;
                    tmpDto.push(payload);
                    setNewHealthConditionsDto(tmpDto);
                    closeDialog();
                }
            });
        }
    };

    /**
     * Submit an updated newHealthConditionDto
     * @name handleUpdateSubmit
     * @param e
     */
    const handleUpdateSubmit = (e) => {
        const healthForm = e.target.form;
        const checkStatus = healthForm.checkValidity();
        healthForm.reportValidity();
        if (checkStatus && validateForm()) {
            setLoader(true);
            const dto = selectedDto;
            if ("icTypeId" in selectedDto) {
                dto.additionalDetailsDto = additionalDetailsDto;
                dto.medicationInstructions = formState.medicationInstructions;
                dto.comments = formState.comments;
                const options = {
                    action: "newHealthConditionUpdate",
                    dto,
                    setLoader,
                    subject: "Health Condition",
                    token
                };
                EcheckinDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;
                        setSelectedDto(payload);
                        closeDialog();
                    }
                });
            } else if ("typeId" in selectedDto) {
                dto.instructions = formState.medicationInstructions;
                dto.comments = formState.comments;
                dto.studentNumber = studentNumber;
                const options = {
                    action: "existingHealthConditionUpdate",
                    actionOverride: "update",
                    dto,
                    setLoader,
                    subject: "Existing Health Condition",
                    token
                };
                StudentInfoDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;

                        const index = healthConditionsDto.findIndex(
                            (obj) =>
                                parseInt(obj.key, 10) ===
                                parseInt(selectedDto.key, 10)
                        );
                        if (index !== -1) {
                            const tmpHealthConditions =
                                healthConditionsDto.filter(
                                    (obj) =>
                                        parseInt(obj.key, 10) !==
                                        parseInt(selectedDto.key, 10)
                                );
                            tmpHealthConditions.splice(index, 0, payload);
                            setHealthConditionsDto(tmpHealthConditions);
                        }

                        setSelectedDto(payload);
                        closeDialog();
                    }
                });
            }
        }
    };

    /**
     * Set the form's instructions based on the requirements of the health
     * condition
     */
    useEffect(() => {
        if (commentRequired && instructionRequired) {
            setFormInstructions(`${MedInfoAddtlComms}`);
        } else if (commentRequired) {
            setFormInstructions(`${AdditionalComms}`);
        } else if (instructionRequired) {
            setFormInstructions(`${MedInfo}`);
        }
    }, [
        AdditionalComms,
        commentRequired,
        instructionRequired,
        MedInfo,
        MedInfoAddtlComms
    ]);

    /**
     * Construct the conditions for the select list when the user is adding a
     * newHealthCondition
     */
    useEffect(() => {
        if (adminHealthConditions && conditionType && !conditions) {
            const myOptions = adminHealthConditions.reduce((results, dto) => {
                if (dto.conditionType === conditionType && dto.displayFlag) {
                    results.push(dto);
                }

                return results;
            }, []);

            setConditions(myOptions);
        }
    }, [adminHealthConditions, conditions, conditionType]);

    /**
     * Filter conditions that have already been selected out of the available select list options
     */
    useEffect(() => {
        if (conditions && filterFlag && !selectedDto) {
            let filter = conditions;
            if (existingHealthConditions) {
                filter = filter.filter(
                    (obj1) =>
                        !existingHealthConditions.some(
                            (obj2) =>
                                parseInt(obj1.icTypeId, 10) ===
                                parseInt(obj2.condition.typeId, 10)
                        )
                );
            }
            if (newHealthConditionsDto) {
                filter = filter.filter(
                    (obj1) =>
                        !newHealthConditionsDto.some(
                            (obj2) =>
                                parseInt(obj1.icTypeId, 10) ===
                                parseInt(obj2.icTypeId, 10)
                        )
                );
            }
            setFilterFlag(false);
            setConditions(filter);
        }
    }, [
        conditions,
        filterFlag,
        existingHealthConditions,
        newHealthConditionsDto,
        selectedDto
    ]);

    /**
     * Instantiate the form when a user is editing a health condition
     */
    useEffect(() => {
        if (selectedDto && conditions && firstFlag) {
            let match = [];
            if ("icTypeId" in selectedDto) {
                match = conditions.filter(
                    (dto) =>
                        parseInt(dto.icTypeId, 10) ===
                        parseInt(selectedDto.icTypeId, 10)
                );
            } else if ("typeId" in selectedDto) {
                match = conditions.filter(
                    (dto) =>
                        parseInt(dto.icTypeId, 10) ===
                        parseInt(selectedDto.typeId, 10)
                );
            }
            if (match.length) {
                const el = document.getElementById("description-select");
                const event = new Event("change");
                el.dispatchEvent(event);
                handleChange(event);
            }
            setFirstFlag(false);
        }
    }, [conditions, firstFlag, handleChange, selectedDto]);

    return (
        <form id="health-condition-form">
            <section>
                <div className="dialog-content-name">
                    <div>
                        <strong>{HealthConditionPu}</strong>
                    </div>
                    <div className="select-menu-container mt-2 input-container-mobile">
                        {/* eslint-disable-next-line */}
                        <label className="sr-only" htmlFor="description-select">Health Condition</label>
                        <select
                            aria-label="description"
                            className="select-menu"
                            disabled={selectedDto !== null}
                            id="description-select"
                            name="description"
                            onChange={handleChange}
                            value={formState.description}
                        >
                            <option value="">Health Condition</option>
                            {conditions &&
                                conditions.map((obj, index) => {
                                    const optionKey = `option-${index}`;
                                    return (
                                        <option
                                            key={optionKey}
                                            value={obj.icTypeId}
                                        >
                                            {obj.description}
                                        </option>
                                    );
                                })}
                        </select>
                    </div>
                </div>
            </section>
            {(instructionRequired || formState.medicationInstructions) && (
                <section className="mt-4">
                    <div className="mt-2">
                        <strong>{PuMedInfo}</strong>
                    </div>
                    <div className="mt-2">
                        <textarea
                            style={{
                                width: "100%",
                                height: "100px",
                                borderRadius: "7px",
                                fontSize: ".85em"
                            }}
                            name="medicationInstructions"
                            onChange={handleChange}
                            placeholder="Add your medication information or instructions here"
                            required
                            value={formState.medicationInstructions}
                        />
                    </div>
                </section>
            )}
            {(commentRequired || formState.comments) && (
                <section className="mt-4">
                    <div className="mt-2">
                        <strong>{PuAdditionalComments}</strong>
                    </div>
                    <div className="mt-2">
                        <textarea
                            style={{
                                width: "100%",
                                height: "100px",
                                borderRadius: "7px",
                                fontSize: ".85em"
                            }}
                            name="comments"
                            onChange={handleChange}
                            placeholder="Add your additional comments here"
                            required
                            value={formState.comments}
                        />
                    </div>
                </section>
            )}
            {formState.description && (
                <>
                    <section>
                        <div className="dialogue-bold mt-4">
                            {Note}
                            <Icon
                                className="ms-2 mb-2"
                                fill="#00aeef"
                                iconName="ERROR_WARNING"
                                width="15"
                            />
                            {` ${formInstructions}`}
                        </div>
                    </section>
                    <br />
                    <section>
                        <div>
                            <strong>{prompt}</strong>
                        </div>
                    </section>
                    <DialogActions className="dialog-button-container">
                        <Button
                            className="submit-button-color ms-1"
                            autoFocus
                            onClick={
                                selectedDto
                                    ? handleUpdateSubmit
                                    : handleCreateSubmit
                            }
                        >
                            {SaveButton}
                        </Button>
                    </DialogActions>
                </>
            )}
            {loader && <LoadingSvg />}
        </form>
    );
};

HealthConditionForm.propTypes = {
    adminHealthConditions: PropTypes.instanceOf(Array),
    closeDialog: PropTypes.func.isRequired,
    conditionType: PropTypes.string,
    existingHealthConditions: PropTypes.instanceOf(Array),
    healthConditionsDto: PropTypes.instanceOf(Array),
    newHealthConditionsDto: PropTypes.instanceOf(Array),
    selectedDto: PropTypes.objectOf(PropTypes.any),
    setHealthConditionsDto: PropTypes.func,
    setNewHealthConditionsDto: PropTypes.func.isRequired,
    setSelectedDto: PropTypes.func
};

HealthConditionForm.defaultProps = {
    adminHealthConditions: null,
    conditionType: "",
    existingHealthConditions: null,
    healthConditionsDto: null,
    newHealthConditionsDto: null,
    selectedDto: null,
    setHealthConditionsDto: null,
    setSelectedDto: null
};

export default HealthConditionForm;
