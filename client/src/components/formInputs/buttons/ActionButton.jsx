import React from "react";
import PropTypes from "prop-types";

import "../../../styles/ActionButton.scss";

/**
 * A button for performing various actions (submit, open, close, cancel, etc)
 * @name ActionButton
 * @param className
 * @param {bool} disabled
 * @param id
 * @param label
 * @param onClick
 * @return {JSX.Element}
 * @constructor
 */
const ActionButton = ({ className, disableButton, id, label, onClick }) => {
    if (disableButton) {
        return (
            <button
                className={className}
                disabled
                id={id}
                onClick={onClick}
                tabIndex={0}
                type="button"
            >
                {label}
            </button>
        );
    }
    return (
        <button
            className={className}
            id={id}
            onClick={onClick}
            tabIndex={0}
            type="button"
        >
            {label}
        </button>
    );
};

ActionButton.propTypes = {
    className: PropTypes.string,
    disableButton: PropTypes.bool,
    onClick: PropTypes.func,
    id: PropTypes.string,
    label: PropTypes.string
};

ActionButton.defaultProps = {
    className: "action-button",
    disableButton: false,
    onClick: null,
    id: "",
    label: ""
};

export default ActionButton;
