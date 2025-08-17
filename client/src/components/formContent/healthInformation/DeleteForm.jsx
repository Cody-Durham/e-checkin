import React, { useContext, useState } from "react";
import PropTypes from "prop-types";
import { DialogActions } from "@mui/material";
import Button from "@mui/material/Button";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import Icon from "../../icon/Icon";
import EcheckinDao from "../../../dao/EcheckinDao";
import LoadingSvg from "../../loadingSvg/LoadingSvg";
import T from "../../translations/Translations";

/**
 * Remove a New Health Condition
 * @name DeleteForm
 * @param {func} closeDialog
 * @param {[]} healthConditionsDto
 * @param {[]} newHealthConditionsDto
 * @param {{}} selectedDto
 * @param {func} setHealthConditionsDto
 * @param {func} setNewHealthConditionsDto
 * @return {JSX.Element}
 * @constructor
 */
const DeleteForm = ({
    closeDialog,
    healthConditionsDto,
    newHealthConditionsDto,
    selectedDto,
    setHealthConditionsDto,
    setNewHealthConditionsDto
}) => {
    const { state } = useContext(GlobalContext);
    const { token } = state || {};

    const [loader, setLoader] = useState(false);

    /**
     * Delete a newHealthConditionDto
     * @name removeHealthCondition
     */
    const handleSubmit = () => {
        const options = {
            action: "newHealthConditionDelete",
            dto: selectedDto,
            setLoader,
            subject: "New Health Condition",
            token
        };
        setLoader(true);
        EcheckinDao(options).then((response) => {
            if (response) {
                const tmpDtos = newHealthConditionsDto.filter(
                    (dto) =>
                        parseInt(dto.key, 10) !== parseInt(selectedDto.key, 10)
                );
                setNewHealthConditionsDto(tmpDtos);
                // we have to remove this condition from healthConditionsDto or else it will persist
                // and show in the existing health conditions table
                const tmpHealthConditions = healthConditionsDto.filter(
                    (dto) =>
                        parseInt(dto.typeId, 10) !==
                        parseInt(selectedDto.icTypeId, 10)
                );
                setHealthConditionsDto(tmpHealthConditions);
                closeDialog();
            }
        });
    };

    return (
        <form id="delete-condition-form">
            <div className="dialog-content-name">{selectedDto.description}</div>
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
                    {T({ key: "PU_DeleteQuestion" })}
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

DeleteForm.propTypes = {
    closeDialog: PropTypes.func.isRequired,
    healthConditionsDto: PropTypes.instanceOf(Array),
    newHealthConditionsDto: PropTypes.instanceOf(Array),
    selectedDto: PropTypes.objectOf(PropTypes.any),
    setHealthConditionsDto: PropTypes.func.isRequired,
    setNewHealthConditionsDto: PropTypes.func.isRequired
};

DeleteForm.defaultProps = {
    healthConditionsDto: null,
    newHealthConditionsDto: null,
    selectedDto: null
};

export default DeleteForm;
