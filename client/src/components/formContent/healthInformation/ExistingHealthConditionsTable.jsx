import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import IconButton from "@mui/material/IconButton";
import EditIcon from "@mui/icons-material/Edit";
import Table from "../../table/Table";
import T from "../../translations/Translations";

/**
 * @name ExistingHealthConditionsTable
 * @param {string} classNames
 * @param {{}} conditionsDto
 * @param {func} setConditionType
 * @param {func} setOpen
 * @param {func} setSelectedKey
 * @constructor
 */
const ExistingHealthConditionsTable = ({
    classNames,
    conditionsDto,
    setConditionType,
    setOpen,
    setSelectedKey
}) => {
    const [tableRows, setTableRows] = useState(null);

    const id = "existing-conditions-table";

    /**
     * Existing Health Conditions table headers
     * @type {string[]}
     */
    const tableHeaders = [
        T({ key: "TH_Update" }),
        T({ key: "TH_Condition" }),
        T({ key: "TH_MedInfo" }),
        T({ key: "TH_AdditionalComments" }),
        T({ key: "TH_StillApplicable" })
    ];

    /**
     * Construct the Existing Health Conditions table rows
     */
    useEffect(() => {
        if (conditionsDto) {
            const tableColumns = conditionsDto.reduce((results, dto) => {
                const { comments, description, instructions, key } =
                    dto.condition;
                const cols = [
                    <IconButton
                        aria-haspopup="true"
                        aria-label="Edit"
                        id={`updateExistingHealthCondition-${key}`}
                        key="existing-health-conditions-table-edit-button-0"
                        onClick={() => {
                            setSelectedKey(key);
                            setOpen("edit-condition-dialog");
                            setConditionType(dto.conditionType);
                        }}
                    >
                        <EditIcon />
                    </IconButton>,
                    description,
                    instructions,
                    comments,
                    dto.display
                ];
                results.push({ columns: cols });

                return results;
            }, []);

            setTableRows(tableColumns);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [conditionsDto]);

    return (
        <Table
            classNames={classNames}
            headers={tableHeaders}
            id={id}
            rows={tableRows}
        />
    );
};

ExistingHealthConditionsTable.propTypes = {
    classNames: PropTypes.string,
    conditionsDto: PropTypes.instanceOf(Array),
    setConditionType: PropTypes.func.isRequired,
    setOpen: PropTypes.func.isRequired,
    setSelectedKey: PropTypes.func.isRequired
};

ExistingHealthConditionsTable.defaultProps = {
    classNames: "address-table",
    conditionsDto: null
};

export default ExistingHealthConditionsTable;
