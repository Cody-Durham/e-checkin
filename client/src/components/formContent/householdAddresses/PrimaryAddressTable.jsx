import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import Table from "../../table/Table";
import PhoneFormat from "../../formInputs/phoneInput/PhoneFormat";
import T from "../../translations/Translations";
/**
 * @name PrimaryAddressTable
 * @param {string} classNames
 * @param {{}} householdDto
 * @param {func} setEditPhone
 * @param {func} setOpen
 * @param {func} setUpdateFlag
 * @param {bool} updateFlag
 * @constructor
 */
const PrimaryAddressTable = ({
    classNames,
    householdPhone,
    priAddressDto,
    setEditPhone,
    setOpen,
    setUpdateFlag,
    updateFlag
}) => {
    const [tableRows, setTableRows] = useState(null);

    /**
     * Primary address table headers
     * @type {string[]}
     */
    const tableHeaders = [
        T({ key: "TH_Update" }),
        T({ key: "TH_AddressLine1" }),
        T({ key: "TH_AddressLine2" }),
        T({ key: "TH_City" }),
        T({ key: "TH_State" }),
        T({ key: "TH_Zip" }),
        T({ key: "TH_Phone" })
    ];

    /**
     * Repaint the table whenever an edit is made
     */
    useEffect(() => {
        if (priAddressDto && updateFlag) {
            const tableColumns = [
                <IconButton
                    aria-haspopup="true"
                    aria-label="Edit address"
                    id="updatePrimaryAddress"
                    key="primary-address-table-edit-button-0"
                    name="edit"
                    onClick={() => {
                        setEditPhone(true);
                        setOpen("phone-form-dialog");
                    }}
                    tabIndex={0}
                >
                    <EditIcon />
                </IconButton>,

                priAddressDto.addressLine1,
                priAddressDto.addressLine2,
                priAddressDto.city,
                priAddressDto.state,
                priAddressDto.zip,
                PhoneFormat(householdPhone)
            ];
            setUpdateFlag(false);
            setTableRows([{ columns: tableColumns }]);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        householdPhone,
        priAddressDto,
        setEditPhone,
        setUpdateFlag,
        tableRows,
        updateFlag
    ]);

    if (tableRows) {
        return (
            <Table
                classNames={classNames}
                headers={tableHeaders}
                id="primary-address-table"
                rows={tableRows}
            />
        );
    }

    return null;
};

PrimaryAddressTable.propTypes = {
    classNames: PropTypes.string,
    householdPhone: PropTypes.string,
    priAddressDto: PropTypes.objectOf(PropTypes.any),
    setEditPhone: PropTypes.func.isRequired,
    setOpen: PropTypes.func.isRequired,
    setUpdateFlag: PropTypes.func.isRequired,
    updateFlag: PropTypes.bool.isRequired
};

PrimaryAddressTable.defaultProps = {
    classNames: "address-table",
    householdPhone: "",
    priAddressDto: null
};

export default PrimaryAddressTable;
