import React, { useCallback, useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import Table from "../../table/Table";
import T from "../../translations/Translations";
import EcheckinDao from "../../../dao/EcheckinDao";

/**
 * @name SchoolFormsTable
 * @param {string} classNames
 * @param {string} id
 * @param {[]} payload
 * @constructor
 */
const SchoolFormsTable = ({ classNames, id, payload }) => {
    const { state } = useContext(GlobalContext);
    const { token } = state || {};

    const [tableRows, setTableRows] = useState(null);
    /**
     * tableHeaders
     * @type {string[]}
     */
    const tableHeaders = [
        T({ key: "TH_Type" }),
        T({ key: "TH_Name" }),
        T({ key: "TH_Description" }),
        T({ key: "TH_Required/Optional" })
    ];

    /**
     * Use the BE download service to download the file
     * @name getSchoolFormFile
     * @param {{}} resourceDto
     */
    const getSchoolFormFile = useCallback(
        (resourceDto) => {
            const { alias, key, uri } = resourceDto;
            let fileName = alias;
            if (uri) {
                const fileNameArr = uri.split("/");
                fileName = fileNameArr.pop();
            }
            const options = {
                action: "schoolFormDownload",
                key,
                token
            };
            EcheckinDao(options).then((response) => {
                if (response) {
                    const urlCreator = window.URL || window.webkitURL;
                    const url = urlCreator.createObjectURL(
                        new Blob([response.data])
                    );
                    const link = document.createElement("a");
                    link.href = url;
                    link.setAttribute("download", fileName);
                    document.body.appendChild(link);
                    link.click();
                } else {
                    toast.error(
                        `File: '${fileName}' (${key}) Not Found On This Server!`
                    );
                }
            });
        },
        [token]
    );

    /**
     * Construct the table rows
     */
    useEffect(() => {
        if (payload && !tableRows) {
            const tableColumns = payload.reduce((results, dto) => {
                const { description, externalResources, requiredFlag } = dto;
                const { alias, mimeType } = externalResources[0];
                const cols = [
                    mimeType,
                    <div key={`download-button-${dto.key}`} title={alias}>
                        <button
                            className="btn btn-link"
                            id={`download-btn-${dto.key}`}
                            type="button"
                            onClick={() => {
                                getSchoolFormFile(externalResources[0]);
                            }}
                        >
                            <OpenInNewIcon />
                            {alias}
                        </button>
                    </div>,
                    description,
                    requiredFlag ? "Required" : "Optional"
                ];
                results.push({ columns: cols });

                return results;
            }, []);

            setTableRows(tableColumns);
        }
    }, [getSchoolFormFile, id, payload, tableRows]);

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

SchoolFormsTable.propTypes = {
    classNames: PropTypes.string,
    id: PropTypes.string,
    payload: PropTypes.instanceOf(Array)
};

SchoolFormsTable.defaultProps = {
    classNames: "address-table",
    id: "school-forms-table",
    payload: null
};

export default SchoolFormsTable;
