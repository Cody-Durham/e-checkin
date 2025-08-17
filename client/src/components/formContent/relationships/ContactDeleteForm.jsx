import React, { useContext } from "react";
import PropTypes from "prop-types";
import { DialogActions } from "@mui/material";
import Button from "@mui/material/Button";
import Icon from "../../icon/Icon";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import StudentInfoDao from "../../../dao/StudentInfoDao";
import T from "../../translations/Translations";

/**
 * Remove a Non-Household Contact
 * @name ContactDeleteForm
 * @param {func} closeDialog
 * @param {{}} contactsDto
 * @param {{}} selectedContactDto
 * @param {func} setContactsDto
 * @param {func} setDeleteFlag
 * @param {string} studentNumber
 * @return {JSX.Element}
 * @constructor
 */
const ContactDeleteForm = ({
    closeDialog,
    contactsDto,
    selectedContactDto,
    setContactsDto,
    setDeleteFlag,
    studentNumber
}) => {
    // inMemoryToken is stored in the GlobalContext as state
    const { state } = useContext(GlobalContext);
    const { token } = state || {};

    /**
     * Mark a relationship with an end date in IC
     * @name removeNonHouseholdContact
     */
    const removeNonHouseholdContact = () => {
        const options = {
            action: "contactDelete",
            actionOverride: "delete",
            personId: selectedContactDto.personId,
            subject: "Non-Household Contact",
            studentNumber,
            token
        };
        StudentInfoDao(options).then((response) => {
            if (response) {
                const tmpContacts = contactsDto.filter(
                    (dto) =>
                        parseInt(dto.key, 10) !==
                        parseInt(selectedContactDto.key, 10)
                );
                setContactsDto(tmpContacts);
                setDeleteFlag(true);
                closeDialog();
            }
        });
    };

    return (
        <form id="contact-delete-form">
            <div className="dialog-content-name">
                {selectedContactDto.firstName} {selectedContactDto.lastName}
            </div>
            <br />
            <div>{T({ key: "Relationships_NC_PU_delete_s1" })}</div>
            <br />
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
                    {T({ key: "Relationships_NC_PU_NOTE1" })}
                </p>
            </section>
            <DialogActions className="dialog-button-container">
                <Button
                    className="submit-button-color ms-1"
                    autoFocus
                    onClick={removeNonHouseholdContact}
                >
                    {T({ key: "RemoveButton" })}
                </Button>
            </DialogActions>
        </form>
    );
};

ContactDeleteForm.propTypes = {
    closeDialog: PropTypes.func.isRequired,
    contactsDto: PropTypes.instanceOf(Array).isRequired,
    selectedContactDto: PropTypes.objectOf(PropTypes.any).isRequired,
    setContactsDto: PropTypes.func.isRequired,
    setDeleteFlag: PropTypes.func.isRequired,
    studentNumber: PropTypes.string.isRequired
};

export default ContactDeleteForm;
