import React from "react";
import PropTypes from "prop-types";

import "../../styles/RadioButton.scss";

/**
 * A radio or checkbox input
 * @name RadioButton
 * @param className
 * @param checked
 * @param disabled
 * @param handleOnChange
 * @param id
 * @param label
 * @param name
 * @param type
 * @param value
 * @returns {JSX.Element}
 * @constructor
 */
const RadioButton = ({
    className,
    checked,
    disabled,
    handleOnChange,
    id,
    label,
    name,
    type,
    value
}) => {
    return (
        <div className={className}>
            <input
                checked={checked}
                disabled={disabled}
                name={name}
                id={id}
                onChange={handleOnChange}
                type={type}
                value={value}
            />
            <label htmlFor={id}>{label}</label>
        </div>
    );
};

RadioButton.propTypes = {
    checked: PropTypes.bool,
    className: PropTypes.string,
    disabled: PropTypes.bool,
    handleOnChange: PropTypes.func,
    id: PropTypes.string,
    label: PropTypes.string,
    name: PropTypes.string,
    type: PropTypes.string,
    value: PropTypes.string
};

RadioButton.defaultProps = {
    checked: false,
    className: "check",
    disabled: false,
    handleOnChange: null,
    id: "",
    label: "",
    name: "",
    type: "radio",
    value: ""
};

export default RadioButton;
