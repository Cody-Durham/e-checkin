import React from "react";
import PropTypes from "prop-types";
import Icon from "../../icon/Icon";

import "../../../styles/YellowEcheckinButton.scss";

/**
 * A button for performing various actions (submit, open, close, cancel, etc)
 * @name YellowEcheckinButton
 * @param className
 * @param id
 * @param label
 * @param onClick
 * @return {JSX.Element}
 * @constructor
 */
const YellowEcheckinButton = ({ className, id, label, onClick }) => {
    return (
        <div className="yellow-button-container">
            <button
                className={className}
                id={id}
                onClick={onClick}
                tabIndex={0}
                type="button"
            >
                {label}
                <Icon
                    className="mb-1 ms-2 "
                    id="yellow-button-hover"
                    fill="#ce3525"
                    iconName="ERROR_WARNING"
                    width="15"
                />
            </button>
        </div>
    );
};

YellowEcheckinButton.propTypes = {
    className: PropTypes.string,
    onClick: PropTypes.func.isRequired,
    id: PropTypes.string,
    label: PropTypes.string
};

YellowEcheckinButton.defaultProps = {
    className: "yellow-button",
    // onClick: null,
    id: "",
    label: ""
};

export default YellowEcheckinButton;
