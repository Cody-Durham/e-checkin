import React, { useContext } from "react";
import PropTypes from "prop-types";
import { DialogActions } from "@mui/material";
import Button from "@mui/material/Button";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import EcheckinDao from "../../../dao/EcheckinDao";
import T from "../../translations/Translations";

/**
 * Remove a Non-Household Contact
 * @name NewContactDeleteForm
 * @param {func} closeDialog
 * @param {{}} newContactsDto
 * @param {{}} selectedNewContactDto
 * @param {func} setNewContactsDto
 * @return {JSX.Element}
 * @constructor
 */
const NewContactDeleteForm = ({
    closeDialog,
    newContactsDto,
    selectedNewContactDto,
    setNewContactsDto
}) => {
    // inMemoryToken is stored in the GlobalContext as state
    const { state } = useContext(GlobalContext);
    const { token } = state || {};

    const removeNewContact = () => {
        const options = {
            action: "newContactDelete",
            actionOverride: "delete",
            newContactDto: selectedNewContactDto,
            subject: "New Contact",
            token
        };
        EcheckinDao(options).then((response) => {
            if (response) {
                const tmpMembers = newContactsDto.filter(
                    (dto) =>
                        parseInt(dto.key, 10) !==
                        parseInt(selectedNewContactDto.key, 10)
                );
                setNewContactsDto(tmpMembers);
                closeDialog();
            }
        });
    };

    return (
        <form id="new-contact-delete-form">
            <div className="dialog-content-name">
                {selectedNewContactDto.firstName}{" "}
                {selectedNewContactDto.lastName}
            </div>
            <br />
            <div>{T({ key: "Relationships_NC_PU_delete_s1" })}</div>
            <br />
            <DialogActions className="dialog-button-container">
                <Button
                    className="submit-button-color ms-1"
                    autoFocus
                    onClick={removeNewContact}
                >
                    {T({ key: "RemoveButton" })}
                </Button>
            </DialogActions>
        </form>
    );
};

NewContactDeleteForm.propTypes = {
    closeDialog: PropTypes.func.isRequired,
    newContactsDto: PropTypes.instanceOf(Array).isRequired,
    selectedNewContactDto: PropTypes.objectOf(PropTypes.any).isRequired,
    setNewContactsDto: PropTypes.func.isRequired
};

export default NewContactDeleteForm;
