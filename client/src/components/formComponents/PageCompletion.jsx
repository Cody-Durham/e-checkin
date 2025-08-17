import React, { useContext, useState } from "react";
import PropTypes from "prop-types";
import IconButton from "@mui/material/IconButton";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import { GlobalContext } from "../contextProvider/ContextProvider";
import LoadingSvg from "../loadingSvg/LoadingSvg";
import EcheckinDao from "../../dao/EcheckinDao";
import Icon from "../icon/Icon";
import T from "../translations/Translations";

import "../../styles/PageCompletion.scss";

/**
 * @param {{}} blockGroupDto
 * @return {JSX.Element}
 * @constructor
 */
const PageCompletion = ({ blockGroupDto }) => {
    const { dispatch, state } = useContext(GlobalContext);
    const { mapId, pageCompletionDto, token } = state || {};
    const [isChecked, setIsChecked] = useState(
        blockGroupDto.status === "COMPLETE"
    );
    const [loader, setLoader] = useState(false);

    const excludedShortNames = [
        "CODE_OF_CONDUCT_PARENT_GUIDE",
        "COMMUNICATION_PREFERENCE",
        "LANGUAGE_CHOICE",
        "MEDIA_CONSENT",
        "MEDICAID_CONSENT",
        "MILITARY_EXCLUSION",
        "MILITARY_CONNECTION",
        "RACE_ETHNICITY",
        "RESIDENCY",
        "VOLUNTEER_SELECTION"
    ];
    const alwaysDisabled = [
        "GOOGLE_APPS",
        "NUTRITION_SERVICES",
        "SCHOOL_FORMS",
        "SCIENCE_SAFETY"
    ];

    const disabledClass =
        blockGroupDto.status === "COMPLETE" &&
        alwaysDisabled.includes(blockGroupDto.shortName)
            ? "disabled-completion"
            : "";

    /**
     * Mark the page completion "checkbox" checked/unchecked based on current
     * status or on event
     * @name toggleCheck
     * @param e
     */
    const toggleCheck = (e) => {
        if (
            blockGroupDto.status === "COMPLETE" &&
            alwaysDisabled.includes(blockGroupDto.shortName)
        ) {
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
        EcheckinDao(options).then(() => {
            const tmpPageCompletionDto = pageCompletionDto.reduce(
                (result, dto) => {
                    const tmpDto = dto;
                    if (parseInt(dto.pageAccessId, 10) === pageAccessId) {
                        tmpDto.status = !isChecked ? "COMPLETE" : "INCOMPLETE";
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
        });

        return true;
    };

    if (!excludedShortNames.includes(blockGroupDto.shortName)) {
        return (
            <label
                className={disabledClass}
                htmlFor={`pageCompletion-${blockGroupDto.pageAccessId}`}
            >
                <IconButton
                    aria-label="block completion checkbox"
                    className={disabledClass}
                    name={`${blockGroupDto.pageAccessId}`}
                    onClick={toggleCheck}
                >
                    <div className="checkbox-background">&nbsp;</div>
                    {isChecked ? (
                        <CheckBoxIcon
                            className="checkbox-icon"
                            fontSize="medium"
                        />
                    ) : (
                        <CheckBoxOutlineBlankIcon
                            className="checkbox-icon"
                            fontSize="medium"
                        />
                    )}
                </IconButton>
                <div className="page-completion-text">
                    {/* Click to confirm you have completed reviewing this */}
                    {/* information */}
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
    }

    return <div style={{ height: "50px" }}>&nbsp;</div>;
};

PageCompletion.propTypes = {
    blockGroupDto: PropTypes.objectOf(PropTypes.any).isRequired
};

export default PageCompletion;
