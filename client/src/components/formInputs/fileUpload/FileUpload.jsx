import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import EcheckinDao from "../../../dao/EcheckinDao";
import T from "../../translations/Translations";

/**
 * @TODO: Can be amended to include filesize, mimetype, etc. restrictions
 * Simple File Upload component
 * @name FileUpload
 * @param {string} id - optional. The id of the file input.
 * @param {string|node} label - optional. The label for the file input.
 * @param {string} name
 * @param {{}} por
 * @param {bool} required - optional. Is the upload required?
 * @param {func} setPor
 * @param {bool} showFileInfo
 * @return {JSX.Element}
 * @constructor
 */
const FileUpload = ({
    id,
    label,
    name,
    por,
    required,
    setPor,
    showFileInfo
}) => {
    const [currentFile, setCurrentFile] = useState(null);
    const [isFileSelected, setIsFileSelected] = useState(false);
    const [oldFilename, setOldFilename] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);
    const [porKey, setPorKey] = useState(null);

    const { state } = useContext(GlobalContext);
    const { mapId, token } = state || {};

    // const uploadButton =
    //     `${T({
    //         key: "UploadButton"
    //     })}` || "";
    // const text =
    //     `${T({
    //         key: "HA_PrimaryAddressChange_PU_edit_s5"
    //     })}` || "";

    const getPorFile = () => {
        const options = {
            action: "porDownload",
            key: porKey,
            token
        };
        EcheckinDao(options).then((response) => {
            const urlCreator = window.URL || window.webkitURL;
            const url = urlCreator.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", oldFilename);
            document.body.appendChild(link);
            link.click();
        });
    };

    /**
     * Set the hooks when a file is selected
     * @name handleChange
     * @param {{}} e
     */
    const handleChange = (e) => {
        setSelectedFile(e.target.files[0]);
        setIsFileSelected(true);
    };

    /**
     * Upload a file to the API
     * @name handleUploadFile
     * @async
     * @return {Promise<void>}
     */
    const handleUploadFile = async () => {
        const options = {
            action: "porUpload",
            mapId,
            selectedFile,
            token
        };
        // upload the file
        EcheckinDao(options).then((response) => {
            if (response) {
                let alias = "";
                let fileType = "";
                const fileName = selectedFile.name;
                const nameArr = fileName.split(".");
                if (nameArr.length) {
                    fileType = nameArr.pop();
                    alias = Array.isArray(nameArr)
                        ? nameArr.join(".")
                        : nameArr;
                }
                if (alias.length > 23) {
                    alias = `${alias.substr(0, 20)}..`;
                }
                const porDto = {
                    alias: `${alias}.${fileType}`,
                    mapId,
                    mimeType: fileType,
                    uri: response.data,
                    key: por ? por.key : null,
                    resourceType: "FILE_UPLOAD"
                };
                const porOptions = {
                    action: "porCreate",
                    dto: porDto,
                    token
                };
                // create a dto
                EcheckinDao(porOptions).then((porResponse) => {
                    if (porResponse) {
                        const { payload } = porResponse.data;
                        setPor(payload);
                        setIsFileSelected(false);
                        setSelectedFile(null);
                    }
                });
            }
        });
    };

    useEffect(() => {
        if (por) {
            setPorKey(por.key);
            setCurrentFile(por.alias);
            const myFilenameArr = por.uri.split("/");
            const oldName = myFilenameArr[myFilenameArr.length - 1];
            setOldFilename(oldName);
        }
    }, [por]);

    return (
        <>
            {currentFile && (
                <div className="form-control col-md-12 my-2">
                    <b>Current File:</b>{" "}
                    {/* <b>{T({ key: "HA_PrimaryAddressChange_PU_edit_i_s5" })}</b>{" "} */}
                    {/* {T({ key: "HA_PrimaryAddressChange_PU_edit_i_s5" })} */}
                    <button
                        type="button"
                        className="btn btn-link"
                        onClick={getPorFile}
                    >
                        {oldFilename}
                    </button>
                </div>
            )}
            <label htmlFor="por" className="form-label col-12">
                {label}
                <input
                    aria-label="File Upload"
                    className="form-control"
                    name={name}
                    id={id}
                    onChange={handleChange}
                    required={required}
                    type="file"
                />
            </label>
            {isFileSelected && showFileInfo ? (
                <div className="ml-4">
                    Filetype: {selectedFile.type}
                    <br />
                    Size in bytes: {selectedFile.size}
                </div>
            ) : null}
            <button
                id="upload-por"
                className="action-button"
                disabled={!isFileSelected}
                onClick={handleUploadFile}
                type="button"
            >
                {T({ key: "UploadButton" })}
            </button>
        </>
    );
};

FileUpload.propTypes = {
    divClass: PropTypes.instanceOf(Array),
    id: PropTypes.string,
    // label can be a plain string or a nested construct
    label: PropTypes.oneOfType([
        PropTypes.objectOf(PropTypes.any),
        PropTypes.string
    ]),
    name: PropTypes.string,
    por: PropTypes.objectOf(PropTypes.any),
    required: PropTypes.bool,
    setPor: PropTypes.func.isRequired,
    showFileInfo: PropTypes.bool
};

FileUpload.defaultProps = {
    divClass: ["form-control"],
    id: "fileUploader",
    label: null,
    name: "",
    por: null,
    required: false,
    showFileInfo: true
};

export default FileUpload;
