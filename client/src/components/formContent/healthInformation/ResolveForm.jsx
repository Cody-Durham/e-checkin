import React, { useContext, useReducer, useState } from "react";
import PropTypes from "prop-types";
import { DialogActions } from "@mui/material";
import Button from "@mui/material/Button";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import FormReducer from "../../../utils/FormReducer";
import Icon from "../../icon/Icon";
import LoadingSvg from "../../loadingSvg/LoadingSvg";
import EcheckinDao from "../../../dao/EcheckinDao";
import { getResolveStatusDisplay } from "../../../const/GuardianResolveStatusConst";
import T from "../../translations/Translations";

/**
 * @name ResolveForm
 * @param {func} closeDialog
 * @param {[]} existingHealthConditions
 * @param {{}} selectedExistingDto
 * @param {func} setExistingHealthConditions
 * @return {JSX.Element}
 * @constructor
 */
const ResolveForm = ({
    closeDialog,
    existingHealthConditions,
    selectedExistingDto,
    setExistingHealthConditions
}) => {
    const { state } = useContext(GlobalContext);
    const { additionalDetailsDto, mapId, token, username } = state || {};

    const initialFormState = {
        comments: ""
    };

    const [formState, dispatch] = useReducer(FormReducer, initialFormState);

    const [loader, setLoader] = useState(false);

    const toastError11 = T({ key: "Toast_s11" }) || "";
    const toastError12 = T({ key: "Toast_s12" }) || "";

    /**
     * Dispatch formState values
     * @name handleChange
     * @param e
     */
    const handleChange = (e) => {
        const { name, value } = e.target;
        dispatch({
            type: "text",
            field: name,
            payload: value
        });
    };

    /**
     * Make certain there are comments and that those comments don't exceed
     * 2000 characters
     * @name validateForm
     * @return {boolean}
     */
    const validateForm = () => {
        if (formState.comments.trim() === "" || !formState.comments.length) {
            // toast.error("Please enter comments about this health condition", {autoClose: 10000});
            toast.error(toastError11, { autoClose: 10000 });

            return false;
        }
        if (formState.comments.trim().length > 2000) {
            // toast.error("Please limit comments to a maximum of 2000 characters", { autoClose: 10000 });
            toast.error(toastError12, { autoClose: 10000 });

            return false;
        }

        return true;
    };

    /**
     * Submit a health resolution resolution
     * @name handleSubmit
     * @param {{}} e
     */
    const handleSubmit = (e) => {
        const resolveForm = e.target.form;
        const checkStatus = resolveForm.checkValidity();
        resolveForm.reportValidity();
        if (checkStatus && validateForm()) {
            const dto = {
                additionalDetailsDto,
                comments: formState.comments,
                conditionId: selectedExistingDto
                    ? selectedExistingDto.condition.key
                    : 0,
                createdBy: username,
                existingCondition: "true",
                icTypeId: selectedExistingDto
                    ? selectedExistingDto.condition.typeId
                    : 0,
                lastUpdatedBy: username,
                mapId,
                medicationInstructions:
                    selectedExistingDto.condition.instructions
            };
            if (
                selectedExistingDto &&
                selectedExistingDto.status === "RESOLUTION_ALLOWED"
            ) {
                dto.resolveStatus = "PARENT_RESOLVED";
                dto.reviewedFlag = "true";
            } else if (
                selectedExistingDto &&
                selectedExistingDto.status === "NURSE_REVIEW_REQUIRED"
            ) {
                dto.resolveStatus = "NURSE_REVIEW_PENDING";
                dto.reviewedFlag = "false";
            }
            const options = {
                action: "newHealthConditionCreate",
                actionOverride: "update",
                dto,
                setLoader,
                subject: "Existing Health Condition",
                token
            };
            setLoader(true);
            EcheckinDao(options).then((response) => {
                if (response) {
                    if (selectedExistingDto && existingHealthConditions) {
                        // update the existing health conditions table
                        if (dto.reviewedFlag === "true") {
                            // reviewed is true, so remove it from the table
                            const tmpHealthConditions =
                                existingHealthConditions.filter(
                                    (obj) =>
                                        parseInt(obj.condition.key, 10) !==
                                        parseInt(
                                            selectedExistingDto.condition.key,
                                            10
                                        )
                                );
                            setExistingHealthConditions(tmpHealthConditions);
                        } else {
                            // nurse review pending - keep it in the table but remove the button
                            const tmpSelectedExistingDto = selectedExistingDto;
                            tmpSelectedExistingDto.status = dto.resolveStatus;
                            tmpSelectedExistingDto.display =
                                getResolveStatusDisplay(dto.resolveStatus);
                            const index = existingHealthConditions.findIndex(
                                (obj) =>
                                    parseInt(obj.condition.key, 10) ===
                                    parseInt(
                                        selectedExistingDto.condition.key,
                                        10
                                    )
                            );
                            if (index !== -1) {
                                const tmpHealthConditions =
                                    existingHealthConditions.filter(
                                        (obj) =>
                                            parseInt(obj.condition.key, 10) !==
                                            parseInt(
                                                selectedExistingDto.condition
                                                    .key,
                                                10
                                            )
                                    );
                                tmpHealthConditions.splice(
                                    index,
                                    0,
                                    tmpSelectedExistingDto
                                );
                                setExistingHealthConditions(
                                    tmpHealthConditions
                                );
                            }
                        }
                        closeDialog();
                    }
                }
            });
        }
    };

    return (
        <form id="resolve-form">
            <section>
                <div className="dialog-content-name">
                    {selectedExistingDto &&
                        selectedExistingDto.condition.description}
                </div>
            </section>
            <section>
                <div className="mt-2">
                    <strong>{T({ key: "Health_EC_edit_PU_Comments" })}</strong>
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
                        placeholder="Add resolution comments here"
                        required
                        value={formState.comments}
                    />
                </div>
            </section>
            <section>
                <br />
                <div className="mt-3 dialogue-bold">
                    {T({ key: "NOTE" })}
                    <Icon
                        className="ms-2 mb-2"
                        fill="#00aeef"
                        iconName="ERROR_WARNING"
                        width="15"
                    />
                </div>
                <p className="dialogue-bold">
                    {selectedExistingDto && selectedExistingDto.directions}
                    {/* {directions} */}
                    {/* {T({ key: checking })} */}
                    {/* {T({ key: selectedExistingDto && selectedExistingDto.directions})} */}
                </p>
            </section>
            <DialogActions className="dialog-button-container">
                <Button
                    className="submit-button-color ms-1"
                    autoFocus
                    onClick={handleSubmit}
                >
                    {T({ key: "SubmitButton" })}
                </Button>
            </DialogActions>
            {loader && <LoadingSvg />}
        </form>
    );
};

ResolveForm.propTypes = {
    closeDialog: PropTypes.func.isRequired,
    existingHealthConditions: PropTypes.instanceOf(Array),
    selectedExistingDto: PropTypes.objectOf(PropTypes.any),
    setExistingHealthConditions: PropTypes.func.isRequired
};

ResolveForm.defaultProps = {
    existingHealthConditions: null,
    selectedExistingDto: null
};

export default ResolveForm;
