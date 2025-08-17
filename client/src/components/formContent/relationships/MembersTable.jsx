import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import Table from "../../table/Table";
import phoneFormat from "../../formInputs/phoneInput/PhoneFormat";
import T from "../../translations/Translations";

/**
 * @name MembersTable
 * @param {string} classNames
 * @param {{}} membersDto
 * @param {string} id
 * @param {func} setSelectedMemberKey
 * @constructor
 */
const MembersTable = ({
    classNames,
    membersDto,
    id,
    setOpen,
    setSelectedMemberKey
}) => {
    const [tableRows, setTableRows] = useState(null);

    /**
     * Household Members' table headers
     * @type {string[]}
     */
    const tableHeaders = [
        T({ key: "TH_Update" }),
        T({ key: "TH_Member" }),
        T({ key: "TH_OtherPhone" }),
        T({ key: "TH_WorkPhone" }),
        T({ key: "TH_CellPhone" }),
        T({ key: "TH_SMS" }),
        T({ key: "TH_EmailP" }),
        T({ key: "TH_EmailS" }),
        T({ key: "TH_Guardian" })
    ];

    useEffect(() => {
        if (membersDto) {
            const tableColumns = membersDto.reduce((results, dto) => {
                const {
                    cellPhone,
                    email,
                    firstName,
                    homePhone,
                    isGuardian,
                    key,
                    lastName,
                    middleName,
                    secondaryEmail,
                    smsToCell,
                    workPhone
                } = dto;
                const fullName = middleName
                    ? `${lastName}, ${firstName} ${middleName}`
                    : `${lastName}, ${firstName}`;
                const cols = [
                    <IconButton
                        aria-controls="member-dialog"
                        aria-haspopup="true"
                        aria-label="Edit"
                        id={`updateHouseholdMembers-${key}`}
                        key="household-members-table-edit-button-0"
                        onClick={() => {
                            setSelectedMemberKey(key);
                            setOpen("member-dialog");
                        }}
                    >
                        <EditIcon />
                    </IconButton>,
                    fullName.trim(),
                    phoneFormat(homePhone),
                    phoneFormat(workPhone),
                    phoneFormat(cellPhone),
                    smsToCell === true || smsToCell === "true" ? "Yes" : "No",
                    email,
                    secondaryEmail,
                    isGuardian ? "Yes" : "No"
                ];
                results.push({ columns: cols });

                return results;
            }, []);

            setTableRows(tableColumns);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [membersDto, setSelectedMemberKey]);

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

MembersTable.propTypes = {
    classNames: PropTypes.string,
    membersDto: PropTypes.instanceOf(Array),
    id: PropTypes.string.isRequired,
    setOpen: PropTypes.func.isRequired,
    setSelectedMemberKey: PropTypes.func.isRequired
};

MembersTable.defaultProps = {
    classNames: "address-table",
    membersDto: null
};

export default MembersTable;
