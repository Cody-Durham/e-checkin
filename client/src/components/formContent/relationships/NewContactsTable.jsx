import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import Table from "../../table/Table";
import phoneFormat from "../../formInputs/phoneInput/PhoneFormat";
import { getContactType } from "../../../const/RelationshipsConst";
import T from "../../translations/Translations";

/**
 * @name NewContactsTable
 * @param {string} classNames
 * @param {string} id
 * @param {{}} newContactsDto
 * @param {func} setOpen
 * @param {func} setSelectedNewContactKey
 * @param {func} setSelectedNewContactKeyDelete
 * @constructor
 */
const NewContactsTable = ({
    classNames,
    id,
    newContactsDto,
    setOpen,
    setSelectedNewContactKey,
    setSelectedNewContactKeyDelete
}) => {
    const [tableRows, setTableRows] = useState(null);

    /**
     * New Contacts' table headers
     * @type {string[]}
     */
    const tableHeaders = [
        T({ key: "TH_Remove" }),
        T({ key: "TH_Update" }),
        T({ key: "TH_Contact" }),
        T({ key: "TH_Relationship" }),
        T({ key: "TH_Gender" }),
        T({ key: "Language_select_label" }),
        T({ key: "TH_HomePhone" }),
        T({ key: "TH_WorkPhone" }),
        T({ key: "TH_CellPhone" })
    ];

    /**
     * Construct the table rows
     */
    useEffect(() => {
        if (newContactsDto) {
            const tableColumns = newContactsDto.reduce((results, dto) => {
                const {
                    cellPhone,
                    communicationLanguage,
                    firstName,
                    gender,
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
                        aria-label="new contacts delete button"
                        aria-haspopup="true"
                        id={`deleteNewHouseholdContacts-${key}`}
                        key="new-contacts-table-delete-button-0"
                        onClick={() => {
                            setSelectedNewContactKeyDelete(key);
                            setOpen("new-contact-delete-dialog");
                        }}
                    >
                        <DeleteIcon />
                    </IconButton>,
                    <IconButton
                        aria-label="new contacts edit button"
                        aria-controls="new-contact-dialog"
                        aria-haspopup="true"
                        id={`updateNewHouseholdContacts-${key}`}
                        key="new-contacts-table-edit-button-0"
                        onClick={() => {
                            setSelectedNewContactKey(key);
                            setOpen("new-contact-dialog");
                        }}
                    >
                        <EditIcon />
                    </IconButton>,
                    fullName.trim(),
                    getContactType(relationship),
                    gender,
                    commLang,
                    phoneFormat(homePhone),
                    phoneFormat(workPhone),
                    phoneFormat(cellPhone)
                ];
                results.push({ columns: cols });

                return results;
            }, []);

            setTableRows(tableColumns);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        newContactsDto,
        setSelectedNewContactKey,
        setSelectedNewContactKeyDelete
    ]);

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

NewContactsTable.propTypes = {
    classNames: PropTypes.string,
    id: PropTypes.string.isRequired,
    newContactsDto: PropTypes.instanceOf(Array),
    setOpen: PropTypes.func.isRequired,
    setSelectedNewContactKey: PropTypes.func.isRequired,
    setSelectedNewContactKeyDelete: PropTypes.func.isRequired
};

NewContactsTable.defaultProps = {
    classNames: "address-table",
    newContactsDto: null
};

export default NewContactsTable;
