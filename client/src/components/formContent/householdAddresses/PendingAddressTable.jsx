import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import Table from "../../table/Table";
import T from "../../translations/Translations";

/**
 * @name PendingAddressTable
 * @param {{}} addressDto
 * @param {string} classNames
 * @param {func} handleClick
 * @param {string} id
 * @constructor
 */
const PendingAddressTable = ({
    addressDto,
    classNames,
    flag,
    handleClick,
    id,
    setFlag
}) => {
    const [tableRows, setTableRows] = useState(null);

    /**
     * pendingTableHeaders
     * @type {string[]}
     */
    const tableHeaders = [
        T({ key: "TH_Edit" }),
        T({ key: "TH_AddressLine1" }),
        T({ key: "TH_AddressLine2" }),
        T({ key: "TH_City" }),
        T({ key: "TH_State" }),
        T({ key: "TH_Zip" })
    ];

    const action =
        id === "secPendingAddressTable"
            ? "secondaryAddressCreate"
            : "primaryAddressCreate";

    useEffect(() => {
        if (addressDto && flag) {
            setFlag(false);
            const streetNumber = addressDto.poBoxFlag
                ? `PO Box ${addressDto.streetNumber}`
                : addressDto.streetNumber;
            const addressTableColumns = [
                <IconButton
                    aria-label="Edit address"
                    aria-haspopup="true"
                    id="createPrimaryAddress"
                    key="primary-address-table-edit-button-0"
                    name="primary-address"
                    onClick={(e) => {
                        handleClick(e, action);
                    }}
                >
                    <EditIcon />
                </IconButton>,
                `${streetNumber} ${addressDto.streetPrefix} ${addressDto.streetName} ${addressDto.streetSuffix} ${addressDto.streetDirection}`,
                addressDto.apartment,
                addressDto.city,
                addressDto.state,
                addressDto.zipCode
            ];
            setTableRows([{ columns: addressTableColumns }]);
        }
    }, [action, addressDto, flag, handleClick, id, setFlag, tableRows]);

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

PendingAddressTable.propTypes = {
    addressDto: PropTypes.objectOf(PropTypes.any),
    classNames: PropTypes.string,
    flag: PropTypes.bool,
    handleClick: PropTypes.func.isRequired,
    id: PropTypes.string.isRequired,
    setFlag: PropTypes.func.isRequired
};

PendingAddressTable.defaultProps = {
    addressDto: null,
    classNames: "address-table",
    flag: true
};

export default PendingAddressTable;
