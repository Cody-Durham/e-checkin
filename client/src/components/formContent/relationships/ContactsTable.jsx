import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Table from "../../table/Table";
import phoneFormat from "../../formInputs/phoneInput/PhoneFormat";
import T from "../../translations/Translations";

/**
 * @name ContactsTable
 * @param {string} classNames
 * @param {string} id
 * @param {{}} contactsDto
 * @param {bool} deleteFlag
 * @param {func} setDeleteFlag
 * @param {func} setOpen
 * @param {func} setSelectedContactKey
 * @param {func} setSelectedContactKeyDelete
 * @constructor
 */
const ContactsTable = ({
    classNames,
    contactsDto,
    deleteFlag,
    id,
    setDeleteFlag,
    setOpen,
    setSelectedContactKey,
    setSelectedContactKeyDelete
}) => {
    const [tableRows, setTableRows] = useState(null);

    /**
     * Non-Household Contacts' table headers
     * @type {string[]}
     */
    const tableHeaders = [
        T({ key: "TH_Remove" }),
        T({ key: "TH_Update" }),
        T({ key: "TH_Contact" }),
        T({ key: "TH_Relationship" }),
        T({ key: "Language_select_label" }),
        T({ key: "TH_HomePhone" }),
        T({ key: "TH_WorkPhone" }),
        T({ key: "TH_CellPhone" })
    ];

    /**
     * Populate the table rows
     */
    useEffect(() => {
        // per Rad - if we remove a contact, remove it from a table, but
        // otherwise, do NOT redraw the table for other edits
        if (contactsDto && deleteFlag) {
            const tableColumns = contactsDto.reduce((results, dto) => {
                const {
                    cellPhone,
                    communicationLanguage,
                    firstName,
                    homePhone,
                    key,
                    lastName,
                    middleName,
                    relationship,
                    workPhone
                } = dto;
                const fullName = middleName
                    ? `${lastName}, ${firstName} ${middleName}`
                    : `${lastName}, ${firstName}`;
                const commLang =
                    communicationLanguage && communicationLanguage?.length > 0
                        ? communicationLanguage.split(":")[1].trim()
                        : "";
                const cols = [
                    <IconButton
                        aria-haspopup="true"
                        aria-label="Delete"
                        id={`deleteNonHouseholdContacts-${key}`}
                        key="non-household-contacts-table-delete-button-0"
                        onClick={() => {
                            setSelectedContactKeyDelete(key);
                            setOpen("contact-delete-dialog");
                        }}
                    >
                        <DeleteIcon />
                    </IconButton>,
                    <IconButton
                        aria-controls="contact-dialog"
                        aria-label="edit household contact"
                        aria-haspopup="true"
                        id={`updateNonHouseholdContacts-${key}`}
                        key="non-household-contacts-table-edit-button-0"
                        onClick={() => {
                            setSelectedContactKey(key);
                            setOpen("contact-dialog");
                        }}
                    >
                        <EditIcon />
                    </IconButton>,
                    fullName.trim(),
                    relationship,
                    commLang,
                    phoneFormat(homePhone),
                    phoneFormat(workPhone),
                    phoneFormat(cellPhone)
                ];
                results.push({ columns: cols });

                return results;
            }, []);
            setDeleteFlag(false);
            setTableRows(tableColumns);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [contactsDto, deleteFlag, tableRows]);

    if (tableRows) {
        return (
            <Table
                classNames={classNames}
                headers={tableHeaders}
                id={id}
                rows={tableRows}
            />
        );
    }

    return null;
};

ContactsTable.propTypes = {
    classNames: PropTypes.string,
    contactsDto: PropTypes.instanceOf(Array),
    deleteFlag: PropTypes.bool.isRequired,
    id: PropTypes.string.isRequired,
    setDeleteFlag: PropTypes.func.isRequired,
    setOpen: PropTypes.func.isRequired,
    setSelectedContactKey: PropTypes.func.isRequired,
    setSelectedContactKeyDelete: PropTypes.func.isRequired
};

ContactsTable.defaultProps = {
    contactsDto: null,
    classNames: "address-table"
};

export default ContactsTable;
