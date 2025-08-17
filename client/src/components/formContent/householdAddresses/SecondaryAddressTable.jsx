import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import Table from "../../table/Table";
import T from "../../translations/Translations";

/**
 * @name SecondaryAddressTable
 * @param {{}} addressDto
 * @param {string} classNames
 * @param {func} handleClick
 * @param {string} id
 * @constructor
 */
const SecondaryAddressTable = ({ addressDto, classNames, handleClick, id }) => {
    const [tableRows, setTableRows] = useState(null);

    /**
     * Secondary mailing address table headers
     * @type {string[]}
     */
    const tableHeaders = [
        T({ key: "TH_AddressLine1" }),
        T({ key: "TH_AddressLine2" }),
        T({ key: "TH_City" }),
        T({ key: "TH_Zip" })
    ];

    useEffect(() => {
        if (addressDto && !tableRows) {
            const tableColumns = [
                <IconButton
                    aria-haspopup="false"
                    id="createSecondaryAddress"
                    key="secondary-address-table-edit-button-0"
                    onClick={() => {
                        handleClick("secondaryAddressCreate");
                    }}
                >
                    <EditIcon />
                </IconButton>,
                addressDto.addressLine1,
                addressDto.addressLine2,
                addressDto.city,
                addressDto.state,
                addressDto.zip
            ];
            setTableRows([{ columns: tableColumns }]);
        }
    }, [addressDto, handleClick, tableRows]);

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

SecondaryAddressTable.propTypes = {
    addressDto: PropTypes.objectOf(PropTypes.any),
    classNames: PropTypes.string,
    handleClick: PropTypes.func.isRequired,
    id: PropTypes.string.isRequired
};

SecondaryAddressTable.defaultProps = {
    addressDto: null,
    classNames: "address-table"
};

export default SecondaryAddressTable;
