import React from "react";
import PropTypes from "prop-types";

import "../../../styles/TitleBarButton.scss";

/**
 * A simulated button specifically for formContainer title bars
 * @name TitleBarButton
 * @param {func} handleOnChange
 * @param {string} id
 * @param {string} label
 * @return {JSX.Element}
 * @constructor
 */
const TitleBarButton = ({ handleOnChange, id, label }) => {
    return (
        <div
            className="title-bar-button"
            id={id}
            onClick={(e) => {
                handleOnChange(e, id);
            }}
            onKeyDown={(e) => {
                handleOnChange(e, id);
            }}
            role="button"
            tabIndex={0}
        >
            {label}
        </div>
    );
};

TitleBarButton.propTypes = {
    handleOnChange: PropTypes.func,
    id: PropTypes.string,
    label: PropTypes.string
};

TitleBarButton.defaultProps = {
    handleOnChange: null,
    id: "",
    label: ""
};

export default TitleBarButton;
