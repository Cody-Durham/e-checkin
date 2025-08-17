import React from "react";
import PropTypes from "prop-types";

import "../../styles/Table.scss";

/**
 * @param {string} classNames
 * @param {[]} headers
 * @param {string} id
 * @param {[]} rows
 * @return {JSX.Element}
 * @constructor
 */
const Table = ({ classNames, headers, id, rows }) => {
    return (
        <table className={classNames} id={id}>
            <thead>
                <tr>
                    {headers &&
                        headers.map((header, index) => {
                            const headerKey = `table-${id}-header-${index}`;
                            return <th key={headerKey}>{header}</th>;
                        })}
                </tr>
            </thead>
            <tbody>
                {rows && rows.length ? (
                    rows.map((row, idx) => {
                        const { columns } = row;
                        const rowKey = `table-${id}-row-${idx}`;

                        return (
                            <tr key={rowKey}>
                                {columns &&
                                    columns.map((column, idx2) => {
                                        const columnKey = `table-${id}-row-${idx}-column-${idx2}`;
                                        let align = "left";

                                        if (typeof column === "object") {
                                            align = "center";
                                        } else if (
                                            typeof column === "number" &&
                                            column % 1 !== 0
                                        ) {
                                            align = "right";
                                        }
                                        return (
                                            <td key={columnKey} align={align}>
                                                {column || <span>&nbsp;</span>}
                                            </td>
                                        );
                                    })}
                            </tr>
                        );
                    })
                ) : (
                    <tr>
                        <td colSpan={headers.length}>No Results</td>
                    </tr>
                )}
            </tbody>
        </table>
    );
};

Table.propTypes = {
    classNames: PropTypes.string,
    headers: PropTypes.instanceOf(Array).isRequired,
    id: PropTypes.string.isRequired,
    rows: PropTypes.instanceOf(Array)
};

Table.defaultProps = {
    classNames: "",
    rows: null
};

export default Table;
