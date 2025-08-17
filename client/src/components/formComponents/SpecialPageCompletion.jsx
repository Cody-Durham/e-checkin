import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import IconButton from "@mui/material/IconButton";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import Button from "@mui/material/Button";
import { GlobalContext } from "../contextProvider/ContextProvider";
import LoadingSvg from "../loadingSvg/LoadingSvg";
import EcheckinDao from "../../dao/EcheckinDao";
import Icon from "../icon/Icon";
import DialogDraggable from "../dialog/DialogDraggable";
import T from "../translations/Translations";

import "../../styles/PageCompletion.scss";

/**
 * Is a page marked as complete?
 * @name IsComplete
 * @param currentPage
 * @param pageCompletionDto
 * @return {boolean}
 * @constructor
 */
export const IsComplete = ({ currentPage, pageCompletionDto }) => {
    if (pageCompletionDto && currentPage) {
        const match = pageCompletionDto.filter(
            (obj) => parseInt(obj.key, 10) === parseInt(currentPage, 10)
        );
        if (match.length) {
            if (match[0].status === "COMPLETE") {
                return true;
            }
        }
    }

    return false;
};

IsComplete.propTypes = {
    currentPage: PropTypes.string,
    pageCompletionDto: PropTypes.instanceOf(Array)
};

IsComplete.defaultProps = {
    currentPage: null,
    pageCompletionDto: null
};

/**
 * Update the pageCompletion service and context
 * @name UnComplete
 * @param dispatch
 * @param mapId
 * @param pageAccessId
 * @param pageCompletionDto
 * @param token
 * @constructor
 */
export const UnComplete = ({
    dispatch,
    mapId,
    pageAccessId,
    pageCompletionDto,
    token
}) => {
    const options = {
        action: "pageCompletionTrackingUpdate",
        mapId,
        pageAccessId,
        params: {
            status: "INCOMPLETE"
        },
        token
    };
    EcheckinDao(options).then((response) => {
        if (response) {
            const tmpPageCompletionDto = pageCompletionDto.reduce(
                (result, dto) => {
                    const tmpDto = dto;
                    if (
                        parseInt(dto.pageAccessId, 10) ===
                        parseInt(pageAccessId, 10)
                    ) {
                        tmpDto.status = "INCOMPLETE";
                    }
                    result.push(tmpDto);

                    return result;
                },
                []
            );
            dispatch({
                type: "PageCompletionDto",
                pageCompletionDto: tmpPageCompletionDto
            });
        }
    });
};

UnComplete.propTypes = {
    dispatch: PropTypes.func.isRequired,
    mapId: PropTypes.string.isRequired,
    pageAccessId: PropTypes.string.isRequired,
    pageCompletionDto: PropTypes.instanceOf(Array),
    token: PropTypes.string.isRequired
};

UnComplete.defaultProps = {
    pageCompletionDto: null
};

/**
 * Provide a dialog that will set the page to INCOMPLETE
 * @name ChangeSelection
 * @return {JSX.Element}
 * @constructor
 */
export const ChangeSelection = ({ setChangeDetected }) => {
    const { dispatch, state } = useContext(GlobalContext);
    const { currentPage, mapId, pageCompletionDto, token } = state || {};

    const [open, setOpen] = useState("changeSelection");
    const [pageAccessId, setPageAccessId] = useState(null);

    /**
     * Get the pageAccessId
     */
    useEffect(() => {
        if (currentPage && pageCompletionDto) {
            const match = pageCompletionDto.filter(
                (obj) => parseInt(obj.key, 10) === parseInt(currentPage, 10)
            );
            if (match.length) {
                setPageAccessId(match[0].pageAccessId);
            }
        }
    }, [currentPage, pageAccessId, pageCompletionDto]);

    return (
        <DialogDraggable
            actions={
                <div className="flex-row">
                    <Button
                        className="submit-button-color ms-1"
                        autoFocus
                        onClick={() => {
                            UnComplete({
                                dispatch,
                                mapId,
                                pageAccessId,
                                pageCompletionDto,
                                token
                            });
                            setOpen("false");
                        }}
                    >
                        {T({ key: "ContinueButton" })}
                    </Button>
                    <Button
                        className="me-3"
                        onClick={() => {
                            setOpen("false");
                            setChangeDetected(false);
                        }}
                    >
                        {T({ key: "CancelButton" })}
                    </Button>
                </div>
            }
            id="changeSelection"
            closeButton={false}
            open={open}
            setOpen={setOpen}
            stayOpen
            titleName={T({ key: "SelectionChange_header" })}
        >
            <>
                <section>
                    <div className="dialogue-bold mt-3">
                        {T({ key: "SelectionChange_Attention" })}
                        <Icon
                            className="ms-2 mb-2"
                            fill="#00aeef"
                            iconName="ERROR_WARNING"
                            width="15"
                        />
                    </div>
                    <p className="dialogue-bold">
                        {T({ key: "SelectionChange_s1" })}
                    </p>
                </section>
                <section>
                    <div className="dialogue-bold">{T({ key: "NOTE" })}</div>
                    <p className="dialogue-bold">
                        <i>{T({ key: "SelectionChange_s2" })}</i>
                    </p>
                </section>
            </>
        </DialogDraggable>
    );
};

ChangeSelection.propTypes = {
    setChangeDetected: PropTypes.func.isRequired
};

/**
 * A PageCompletion component that can be placed inside a specific page to
 * handle specialized submission routines
 * @name SpecialPageCompletion
 * @param {func} handleSubmit
 * @param {{}} pageDto
 * @return {JSX.Element}
 * @constructor
 */
const SpecialPageCompletion = ({ handleSubmit, pageDto }) => {
    const { dispatch, state } = useContext(GlobalContext);
    const { mapId, pageCompletionDto, token } = state || {};

    const [isChecked, setIsChecked] = useState(
        Object.keys(pageDto).length && pageDto.status === "COMPLETE"
    );
    const [loader, setLoader] = useState(false);

    const alwaysDisabled = [
        "CODE_OF_CONDUCT_PARENT_GUIDE",
        "COMMUNICATION_PREFERENCE",
        "LANGUAGE_CHOICE",
        "MEDIA_CONSENT",
        "MEDICAID_CONSENT",
        "MILITARY_CONNECTION",
        "MILITARY_EXCLUSION",
        "RACE_ETHNICITY",
        "RESIDENCY",
        "VOLUNTEER_SELECTION"
    ];

    const disabledClass =
        pageDto.status === "COMPLETE" &&
        alwaysDisabled.includes(pageDto.shortName)
            ? "disabled-completion"
            : "";

    /**
     * Execute the handleSubmit, and once that completes, mark the "checkbox"
     * complete or not complete based on current value or event
     * @name toggleCheck
     * @param e
     * @return {boolean}
     */
    const toggleCheck = (e) => {
        if (
            alwaysDisabled.includes(pageDto.shortName) &&
            pageDto.status === "COMPLETE"
        ) {
            return false;
        }
        if (!handleSubmit()) {
            return false;
        }
        const pageAccessId = parseInt(e.currentTarget.name, 10);
        setIsChecked(!isChecked);
        setLoader(true);
        const options = {
            action: "pageCompletionTrackingUpdate",
            mapId,
            pageAccessId,
            params: {
                status: !isChecked ? "COMPLETE" : "INCOMPLETE"
            },
            setLoader,
            token
        };
        EcheckinDao(options).then((response) => {
            if (response) {
                const tmpPageCompletionDto = pageCompletionDto.reduce(
                    (result, dto) => {
                        const tmpDto = dto;
                        if (parseInt(dto.pageAccessId, 10) === pageAccessId) {
                            tmpDto.status = !isChecked
                                ? "COMPLETE"
                                : "INCOMPLETE";
                        }
                        result.push(tmpDto);
                        return result;
                    },
                    []
                );
                dispatch({
                    type: "PageCompletionDto",
                    pageCompletionDto: tmpPageCompletionDto
                });
            }
        });
        return true;
    };

    return (
        <label
            className={disabledClass}
            htmlFor="pageCompletion-Code-of-Conduct"
        >
            <IconButton
                aria-label="block completion checkbox"
                className={disabledClass}
                name={pageDto.pageAccessId}
                onClick={toggleCheck}
            >
                <div className="checkbox-background">&nbsp;</div>
                {isChecked ? (
                    <CheckBoxIcon className="checkbox-icon" fontSize="medium" />
                ) : (
                    <CheckBoxOutlineBlankIcon
                        className="checkbox-icon"
                        fontSize="medium"
                    />
                )}
            </IconButton>
            <div className="page-completion-text">
                <span>
                    <Icon
                        iconName="ERROR_WARNING"
                        height="22"
                        fill="white"
                        className="me-2 mb-2"
                    />
                </span>{" "}
                {T({ key: "PageCompletion" })}
            </div>
            {loader && <LoadingSvg height="60px" />}
        </label>
    );
};

SpecialPageCompletion.propTypes = {
    handleSubmit: PropTypes.func,
    pageDto: PropTypes.objectOf(PropTypes.any).isRequired
};

SpecialPageCompletion.defaultProps = {
    handleSubmit: null
};

export default SpecialPageCompletion;
