import React, { useCallback, useContext, useEffect, useState } from "react";
import EditIcon from "@mui/icons-material/Edit"; // this will get deleted
import IconButton from "@mui/material/IconButton"; // this will get deleted
import DeleteIcon from "@mui/icons-material/Delete";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import FormContainer from "../../formComponents/FormContainer";
import TitleBarButton from "../../formInputs/buttons/TitleBarButton";
import Icon from "../../icon/Icon";
import DialogDraggable from "../../dialog/DialogDraggable";
import HealthConditionForm from "./HealthConditionForm";
import DeleteForm from "./DeleteForm";
import ResolveForm from "./ResolveForm";
import ExistingHealthConditionsTable from "./ExistingHealthConditionsTable";
import StudentInfoDao from "../../../dao/StudentInfoDao";
import EcheckinDao from "../../../dao/EcheckinDao";
import {
    getResolveStatusDisplay,
    NURSE_REVIEW_APPROVED,
    NURSE_REVIEW_DENIED,
    NURSE_REVIEW_PENDING
} from "../../../const/GuardianResolveStatusConst";
import Table from "../../table/Table";
import LoadingSvg from "../../loadingSvg/LoadingSvg";
import T from "../../translations/Translations";

/**
 * Page where a guardian can view their student's existing health conditions
 * and add/edit/remove health conditions of varying types
 * @name HealthInformationPage
 * @return {JSX.Element}
 * @constructor
 */
const HealthInformationPage = () => {
    const { state } = useContext(GlobalContext);
    const { mapId, studentInfoDto, studentNumber, token } = state || {};

    const [adminHealthConditions, setAdminHealthConditions] = useState(null);
    const [adminHealthRetrieved, setAdminHealthRetrieved] = useState(true);
    const [conditionType, setConditionType] = useState("");
    const [dialogTitle, setDialogTitle] = useState("Add a New Condition");
    const [existingHealthConditions, setExistingHealthConditions] =
        useState(null);
    const [healthConditionsDto, setHealthConditionsDto] = useState(null);
    const [healthFlag, setHealthFlag] = useState(false);
    const [loader, setLoader] = useState(true);
    const [newHealthConditionsDto, setNewHealthConditionsDto] = useState(null);
    const [newHealthFlag, setNewHealthFlag] = useState(false);
    const [oldHealthConditionsDto, setOldHealthConditionsDto] = useState(null);
    const [oldHealthFlag, setOldHealthFlag] = useState(false);
    const [open, setOpen] = useState("false");
    const [selectedDto, setSelectedDto] = useState(null);
    const [selectedExistingDto, setSelectedExistingDto] = useState(null);
    const [selectedExistingKey, setSelectedExistingKey] = useState(null);
    const [selectedKey, setSelectedKey] = useState(null);

    // this is testing the hooks error
    // const ABC = T({ key: "Health_ALT_add_PU_header" })

    const titleArray = [
        { key: "ALLERGY", title: T({ key: "Health_OA_add_PU_header" }) },
        { key: "HEARING_VISION", title: T({ key: "Health_HV_add_PU_header" }) },
        { key: "LIFE_ALLERGY", title: T({ key: "Health_ALT_add_PU_header" }) },

        // this is testing the hooks error
        // { key: "LIFE_ALLERGY", title: ABC },
        {
            key: "MAJOR_MEDICAL_EVENT",
            title: T({ key: "Health_MME_add_PU_header" })
        },
        { key: "OTHER", title: T({ key: "Health_OHC_add_PU_header" }) }
    ];

    const NotApplicableButton = T({ key: "NoLongerApplicableButton" }) || "";

    /**
     * Configure a button component to open an address creation/edit form
     * @name getButtonComponent
     * @param {string} condition
     * @param {func} eventHandler
     * @param {string} id
     * @param {string} label
     * @return {JSX.Element}
     */
    const getButtonComponent = (condition, eventHandler, id, label) => {
        return (
            <TitleBarButton
                handleOnChange={eventHandler}
                id={id}
                label={label}
            />
        );
    };

    /**
     * Compile an array of existing conditions
     * @name getExistingConditions
     * @type {function(): *}
     */
    const getExistingConditions = useCallback(() => {
        return healthConditionsDto.reduce((results, dto) => {
            const status = [
                NURSE_REVIEW_APPROVED,
                NURSE_REVIEW_DENIED,
                NURSE_REVIEW_PENDING
            ];
            const adminHealthCondition = adminHealthConditions.filter(
                (obj) => parseInt(obj.icTypeId, 10) === parseInt(dto.typeId, 10)
            );
            const existing = {
                commentRequired: false,
                condition: dto,
                conditionType: adminHealthCondition.length
                    ? adminHealthCondition[0].conditionType
                    : "",
                directions: "",
                display: "Status Update Unavailable for Health Condition",
                instructionRequired: false,
                key: dto.key,
                status: adminHealthCondition.length
                    ? adminHealthCondition[0].statusUpdatable
                    : ""
            };
            // const testing = T({ key: "Health_EC_edit_PU_s1" }) || "";

            if (adminHealthCondition.length) {
                switch (adminHealthCondition[0].statusUpdatable) {
                    case "NURSE_REVIEW_REQUIRED":
                        existing.display = (
                            <button
                                className="btn title-bar-button"
                                onClick={() => {
                                    setSelectedExistingKey(dto.key);
                                    setOpen("resolve-condition-dialog");
                                }}
                                type="button"
                            >
                                {NotApplicableButton}
                            </button>
                        );
                        existing.directions =
                            "The health condition requires nurse review/approval to resolve. Please provide a comment and confirm that you wish to proceed with requesting nurse review. No further action is required at this time.";
                        break;
                    case "RESOLUTION_ALLOWED":
                        existing.display = (
                            <button
                                className="btn title-bar-button"
                                onClick={() => {
                                    setSelectedExistingKey(dto.key);
                                    setOpen("resolve-condition-dialog");
                                }}
                                type="button"
                            >
                                {NotApplicableButton}
                            </button>
                        );
                        existing.directions =
                            "By providing a comment and confirming that this health condition is no longer applicable, the health condition will be immediately marked as resolved in Infinite Campus.";
                        break;
                    case "UNAVAILABLE":
                        existing.display =
                            "Status Update Unavailable for Health Condition";
                        break;
                    default:
                        break;
                }
            }

            const newMatch =
                newHealthConditionsDto &&
                newHealthConditionsDto.filter(
                    (obj) =>
                        parseInt(dto.key, 10) === parseInt(obj.conditionId, 10)
                );
            const oldMatch =
                oldHealthConditionsDto &&
                oldHealthConditionsDto.filter(
                    (obj) =>
                        parseInt(dto.key, 10) ===
                            parseInt(obj.conditionId, 10) &&
                        status.includes(obj.resolveStatus)
                );
            if (oldMatch.length) {
                existing.directions = "";
                existing.display = getResolveStatusDisplay(
                    oldMatch[0].resolveStatus
                );
                existing.status = "";
            }
            if (newMatch.length) {
                if (!oldMatch.length) {
                    return results;
                }
            }
            results.push(existing);

            return results;
        }, []);
    }, [
        adminHealthConditions,
        healthConditionsDto,
        newHealthConditionsDto,
        NotApplicableButton,
        oldHealthConditionsDto
    ]);

    /**
     * close a dialog
     * @name closeDialog
     */
    const closeDialog = () => {
        setOpen("false");
    };

    /**
     * Construct the table rows for specific condition tables
     * @name getTableRows
     * @param condition
     * @return {*[]|*}
     */
    const getTableRows = (condition) => {
        if (newHealthConditionsDto && adminHealthConditions) {
            return newHealthConditionsDto.reduce((results, dto) => {
                const adminHealthCondition = adminHealthConditions.filter(
                    (obj) => obj.icTypeId === dto.icTypeId
                );
                if (
                    adminHealthCondition.length &&
                    adminHealthCondition[0].conditionType === condition &&
                    adminHealthCondition[0].displayFlag
                ) {
                    const deleteBtn = (
                        <IconButton
                            aria-label="Delete"
                            id={`deleteHealthCondition-${dto.key}`}
                            onClick={() => {
                                setSelectedKey(dto.key);
                                setConditionType(condition);
                                setOpen("delete-condition-dialog");
                            }}
                        >
                            <DeleteIcon />
                        </IconButton>
                    );

                    const editBtn = (
                        <IconButton
                            aria-haspopup="true"
                            aria-label="Edit"
                            id={`updateExistingHealthCondition-${dto.key}`}
                            key="existing-health-conditions-table-edit-button-0"
                            onClick={() => {
                                setConditionType(condition);
                                setOpen("edit-condition-dialog");
                                setSelectedKey(dto.key);
                            }}
                        >
                            <EditIcon />
                        </IconButton>
                    );
                    const editButton =
                        adminHealthCondition[0].commentRequiredFlag ||
                        adminHealthCondition[0].addtlInfoReqd
                            ? editBtn
                            : "";
                    const { comments, description, medicationInstructions } =
                        dto;
                    const cols = [
                        deleteBtn,
                        editButton,
                        description,
                        medicationInstructions,
                        comments
                    ];
                    results.push({ columns: cols });
                }

                return results;
            }, []);
        }

        return [];
    };

    /**
     * Click handler for the Allergy table - we have to provide a conditionType
     * @name handleClickAllergy
     * @param id
     */
    const handleClickAllergy = (e, id) => {
        if (
            e.key?.toLowerCase() === "enter" ||
            e.type.toLowerCase() === "click"
        ) {
            setConditionType("ALLERGY");
            const match = titleArray.filter((obj) => obj.key === "ALLERGY");
            if (match.length) {
                setDialogTitle(match[0].title);
            }
            setOpen(id);
        }
    };

    const handleClickHearingVision = (e, id) => {
        if (
            e.key?.toLowerCase() === "enter" ||
            e.type.toLowerCase() === "click"
        ) {
            setConditionType("HEARING_VISION");
            const match = titleArray.filter(
                (obj) => obj.key === "HEARING_VISION"
            );
            if (match.length) {
                setDialogTitle(match[0].title);
            }
            setOpen(id);
        }
    };

    const handleClickLifeAllergy = (e, id) => {
        if (
            e.key?.toLowerCase() === "enter" ||
            e.type.toLowerCase() === "click"
        ) {
            setConditionType("LIFE_ALLERGY");
            const match = titleArray.filter(
                (obj) => obj.key === "LIFE_ALLERGY"
            );
            if (match.length) {
                setDialogTitle(match[0].title);
            }
            setOpen(id);
        }
    };

    const handleClickMajorMedicalEvent = (e, id) => {
        if (
            e.key?.toLowerCase() === "enter" ||
            e.type.toLowerCase() === "click"
        ) {
            setConditionType("MAJOR_MEDICAL_EVENT");
            const match = titleArray.filter(
                (obj) => obj.key === "MAJOR_MEDICAL_EVENT"
            );
            if (match.length) {
                setDialogTitle(match[0].title);
            }
            setOpen(id);
        }
    };

    const handleClickOther = (e, id) => {
        if (
            e.key?.toLowerCase() === "enter" ||
            e.type.toLowerCase() === "click"
        ) {
            setConditionType("OTHER");
            const match = titleArray.filter((obj) => obj.key === "OTHER");
            if (match.length) {
                setDialogTitle(match[0].title);
            }
            setOpen(id);
        }
    };

    /**
     * Retrieve and populate adminHealthConditions
     */
    useEffect(() => {
        if (token && !adminHealthConditions) {
            if (adminHealthRetrieved) {
                setAdminHealthRetrieved(false);
                const options = {
                    action: "healthConditionsAdminRead",
                    retrieveAllFlag: true,
                    setResults: setAdminHealthConditions,
                    token
                };
                EcheckinDao(options).then();
            }
        }
    }, [adminHealthConditions, adminHealthRetrieved, token]);

    /**
     * Retrieve the student's existing health conditions
     */
    useEffect(() => {
        if (!healthConditionsDto && !healthFlag) {
            const options = {
                action: "healthConditionsRead",
                retrieveAllFlag: true,
                setResults: setHealthConditionsDto,
                studentNumber,
                token
            };
            StudentInfoDao(options).then(() => {
                setHealthFlag(true);
            });
        }
    }, [healthConditionsDto, healthFlag, studentNumber, token]);

    /**
     * Retrieve and populate the student's newHealthConditionsDto
     */
    useEffect(() => {
        if (!newHealthConditionsDto && !newHealthFlag) {
            const options = {
                action: "healthConditionsByMapIdRead",
                params: {
                    numRows: 1000,
                    sort: "description",
                    existingCondition: false
                },
                mapId,
                retrieveAllFlag: true,
                setResults: setNewHealthConditionsDto,
                token
            };
            EcheckinDao(options).then(() => {
                setNewHealthFlag(true);
            });
        }
    }, [mapId, newHealthConditionsDto, newHealthFlag, token]);

    /**
     * Retrieve and populate the student's oldHealthConditionsDto
     */
    useEffect(() => {
        if (!oldHealthConditionsDto && !oldHealthFlag) {
            const options = {
                action: "healthConditionsByMapIdRead",
                params: {
                    numRows: 1000,
                    sort: "description",
                    existingCondition: true
                },
                mapId,
                retrieveAllFlag: true,
                setResults: setOldHealthConditionsDto,
                token
            };
            EcheckinDao(options).then(() => {
                setOldHealthFlag(true);
            });
        }
    }, [mapId, oldHealthConditionsDto, oldHealthFlag, token]);

    /**
     * Sort the adminHealthConditions and refresh the existingConditions array
     */
    useEffect(() => {
        if (
            healthFlag &&
            newHealthFlag &&
            oldHealthFlag &&
            adminHealthConditions
        ) {
            adminHealthConditions.sort((a, b) =>
                a.description > b.description ? 1 : -1
            );
            setExistingHealthConditions(getExistingConditions());
            setLoader(false);
        }
    }, [
        adminHealthConditions,
        getExistingConditions,
        healthConditionsDto,
        healthFlag,
        newHealthConditionsDto,
        newHealthFlag,
        oldHealthConditionsDto,
        oldHealthFlag
    ]);

    /**
     * Once a condition is selected, populate the selectedDto object
     */
    useEffect(() => {
        if (selectedKey) {
            const match = newHealthConditionsDto.filter(
                (dto) => parseInt(dto.key, 10) === parseInt(selectedKey, 10)
            );
            if (match.length) {
                setSelectedDto(match[0]);
            } else {
                const existingMatch = healthConditionsDto.filter(
                    (dto) => parseInt(dto.key, 10) === parseInt(selectedKey, 10)
                );
                if (existingMatch.length) {
                    setSelectedDto(existingMatch[0]);
                }
            }
        }
    }, [healthConditionsDto, newHealthConditionsDto, selectedKey]);

    /**
     * Once an existing condition is selected (resolve buttons), populate the
     * selectedExistingDto
     */
    useEffect(() => {
        if (selectedExistingKey && existingHealthConditions) {
            const match = existingHealthConditions.filter(
                (dto) =>
                    parseInt(dto.key, 10) === parseInt(selectedExistingKey, 10)
            );
            if (match.length) {
                setSelectedExistingDto(match[0]);
            }
        }
    }, [existingHealthConditions, selectedExistingKey]);

    /**
     * If the selectedDto contains the field typeId, we know it to be an
     * existing condition
     */
    useEffect(() => {
        if (selectedDto && "typeId" in selectedDto) {
            setExistingHealthConditions(getExistingConditions());
        }
    }, [getExistingConditions, selectedDto]);

    return (
        <>
            <FormContainer title={T({ key: "Health_p1_header" })}>
                <div className="optional-message-container">
                    <section className="dialogue-bold info-font">
                        {T({ key: "NOTE" })}
                        <Icon
                            className="ms-2 mb-2"
                            fill="white"
                            iconName="ERROR_WARNING"
                            width="15"
                        />
                        <p className="info-font">
                            {T({ key: "Health_p1_s1" })}
                        </p>
                    </section>
                </div>
            </FormContainer>
            {studentInfoDto && parseInt(studentInfoDto.gradeName, 10) > 5 && (
                <FormContainer title={T({ key: "Health_p2_header" })}>
                    <div className="optional-message-container">
                        <section className="dialogue-bold info-font">
                            {T({ key: "NOTE" })}
                            <Icon
                                className="ms-2 mb-2"
                                fill="white"
                                iconName="ERROR_WARNING"
                                width="15"
                            />
                            <p className="info-font">
                                {T({ key: "Health_p2_s1" })}
                            </p>
                        </section>
                    </div>
                </FormContainer>
            )}
            {/* ////////// Existing Health Conditions ////////// */}
            <FormContainer title={T({ key: "Health_p3_header" })}>
                <div className="optional-message-container-table">
                    <p className="info-font">{T({ key: "Health_p3_s1" })}</p>
                    <p className="info-font">{T({ key: "Health_p3_s2" })}</p>
                </div>
                <div id="spacer" className="mb-2">
                    &nbsp;
                </div>
                <ExistingHealthConditionsTable
                    conditionsDto={existingHealthConditions}
                    setConditionType={setConditionType}
                    setOpen={setOpen}
                    setSelectedKey={setSelectedKey}
                />
            </FormContainer>
            {/* ////////// Allergies - Life Threatening Condition ////////// */}
            <FormContainer
                buttonComponent={getButtonComponent(
                    "LIFE_ALLERGY",
                    handleClickLifeAllergy,
                    "add-condition-dialog",
                    T({ key: "Health_p4_header_button" })
                )}
                title={T({ key: "Health_p4_header" })}
            >
                <Table
                    classNames="address-table"
                    headers={[
                        T({ key: "TH_Remove" }),
                        T({ key: "TH_Update" }),
                        T({ key: "TH_Condition" }),
                        T({ key: "TH_MedInfo" }),
                        T({ key: "TH_AdditionalComments" })
                    ]}
                    id="life-allergy-table"
                    rows={getTableRows("LIFE_ALLERGY")}
                />
            </FormContainer>
            {/* ////////// Other Allergies ////////// */}
            <FormContainer
                buttonComponent={getButtonComponent(
                    "ALLERGY",
                    handleClickAllergy,
                    "add-condition-dialog",
                    T({ key: "Health_p5_header_button" })
                )}
                title={T({ key: "Health_p5_header" })}
            >
                <Table
                    classNames="address-table"
                    headers={[
                        T({ key: "TH_Remove" }),
                        T({ key: "TH_Update" }),
                        T({ key: "TH_Condition" }),
                        T({ key: "TH_MedInfo" }),
                        T({ key: "TH_AdditionalComments" })
                    ]}
                    id="allergy-table"
                    rows={getTableRows("ALLERGY")}
                />
            </FormContainer>
            {/* ////////// Hearing Vision Condition ////////// */}
            <FormContainer
                buttonComponent={getButtonComponent(
                    "HEARING_VISION",
                    handleClickHearingVision,
                    "add-condition-dialog",
                    T({ key: "Health_p6_header_button" })
                )}
                title={T({ key: "Health_p6_header" })}
            >
                <Table
                    classNames="address-table"
                    headers={[
                        T({ key: "TH_Remove" }),
                        T({ key: "TH_Update" }),
                        T({ key: "TH_Condition" }),
                        T({ key: "TH_MedInfo" }),
                        T({ key: "TH_AdditionalComments" })
                    ]}
                    id="hearing-vision-table"
                    rows={getTableRows("HEARING_VISION")}
                />
            </FormContainer>

            {/* ////////// Major Medical Event ////////// */}
            <FormContainer
                buttonComponent={getButtonComponent(
                    "MAJOR_MEDICAL_EVENT",
                    handleClickMajorMedicalEvent,
                    "add-condition-dialog",
                    T({ key: "Health_p7_header_button" })
                )}
                title={T({ key: "Health_p7_header" })}
            >
                <Table
                    classNames="address-table"
                    headers={[
                        T({ key: "TH_Remove" }),
                        T({ key: "TH_Update" }),
                        T({ key: "TH_Condition" }),
                        T({ key: "TH_MedInfo" }),
                        T({ key: "TH_AdditionalComments" })
                    ]}
                    id="major-medical-event-table"
                    rows={getTableRows("MAJOR_MEDICAL_EVENT")}
                />
            </FormContainer>
            {/* ////////// Other Health Conditions ////////// */}
            <FormContainer
                buttonComponent={getButtonComponent(
                    "OTHER",
                    handleClickOther,
                    "add-condition-dialog",
                    T({ key: "Health_p8_header_button" })
                )}
                setTitle="TESTING"
                title={T({ key: "Health_p8_header" })}
            >
                <Table
                    classNames="address-table"
                    headers={[
                        T({ key: "TH_Remove" }),
                        T({ key: "TH_Update" }),
                        T({ key: "TH_Condition" }),
                        T({ key: "TH_MedInfo" }),
                        T({ key: "TH_AdditionalComments" })
                    ]}
                    id="other-table"
                    rows={getTableRows("OTHER")}
                />
            </FormContainer>
            {/* ////////// Edit Dialog ////////// */}
            <DialogDraggable
                id="edit-condition-dialog"
                open={open}
                scrollType="body"
                setOpen={setOpen}
                titleName={T({ key: "PU_header_HC" })}
            >
                <HealthConditionForm
                    adminHealthConditions={adminHealthConditions}
                    closeDialog={closeDialog}
                    conditionType={conditionType}
                    healthConditionsDto={healthConditionsDto}
                    newHealthConditionsDto={newHealthConditionsDto}
                    selectedDto={selectedDto}
                    setHealthConditionsDto={setHealthConditionsDto}
                    setNewHealthConditionsDto={setNewHealthConditionsDto}
                    setSelectedDto={setSelectedDto}
                />
            </DialogDraggable>
            {/* ////////// Add Dialog ////////// */}
            <DialogDraggable
                id="add-condition-dialog"
                open={open}
                scrollType="body"
                setOpen={setOpen}
                titleName={dialogTitle}
            >
                <HealthConditionForm
                    adminHealthConditions={adminHealthConditions}
                    closeDialog={closeDialog}
                    conditionType={conditionType}
                    existingHealthConditions={existingHealthConditions}
                    newHealthConditionsDto={newHealthConditionsDto}
                    setNewHealthConditionsDto={setNewHealthConditionsDto}
                />
            </DialogDraggable>
            {/* ////////// Delete Dialog ////////// */}
            <DialogDraggable
                classes={{ title: "dialog-danger" }}
                id="delete-condition-dialog"
                open={open}
                setOpen={setOpen}
                titleName={T({ key: "delete_HC" })}
            >
                <DeleteForm
                    closeDialog={closeDialog}
                    healthConditionsDto={healthConditionsDto}
                    newHealthConditionsDto={newHealthConditionsDto}
                    selectedDto={selectedDto}
                    setHealthConditionsDto={setHealthConditionsDto}
                    setNewHealthConditionsDto={setNewHealthConditionsDto}
                />
            </DialogDraggable>
            {/* ////////// Resolve Condition Dialog ////////// */}
            <DialogDraggable
                id="resolve-condition-dialog"
                open={open}
                scrollType="body"
                setOpen={setOpen}
                titleName={T({ key: "PU_Header_EC" })}
            >
                <ResolveForm
                    closeDialog={closeDialog}
                    existingHealthConditions={existingHealthConditions}
                    selectedExistingDto={selectedExistingDto}
                    setExistingHealthConditions={setExistingHealthConditions}
                />
            </DialogDraggable>
            {loader && <LoadingSvg />}
        </>
    );
};

export default HealthInformationPage;
