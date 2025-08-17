import React from "react";
import Fade from "react-reveal/Fade";
import PropTypes from "prop-types";

import "../../../styles/EmailInputs.scss";

/**
 * Email Input with validator
 * @name EmailInput
 * @param {string} className
 * @param {func} handleOnChange
 * @param {string} id
 * @param {string} label
 * @param {number} maxLength
 * @param {string} name
 * @param {string} value
 * @returns {JSX.Element}
 * @constructor
 */
const EmailInput = ({
    className,
    handleOnChange,
    id,
    label,
    maxLength,
    name,
    value
}) => {
    let disabled = false;
    const emailArr = value.split("@");
    if (emailArr.length > 1) {
        if (emailArr[1] === "s.dcsdk12.org") {
            disabled = true;
        }
    }
    return (
        <div className={className}>
            <div>
                <span>&nbsp;</span>
                {value && (
                    <Fade>
                        <label className="hidden-label" htmlFor={id}>
                            {label}
                        </label>
                    </Fade>
                )}
            </div>
            <input
                className="input"
                disabled={disabled}
                id={id}
                maxLength={maxLength}
                name={name}
                onChange={handleOnChange}
                placeholder={label}
                type="email"
                value={value}
            />
        </div>
    );
};

EmailInput.propTypes = {
    className: PropTypes.string,
    handleOnChange: PropTypes.func.isRequired,
    id: PropTypes.string,
    label: PropTypes.string,
    maxLength: PropTypes.number,
    name: PropTypes.string,
    value: PropTypes.string
};

EmailInput.defaultProps = {
    className: "",
    id: "",
    label: "",
    maxLength: null,
    name: "",
    value: ""
};

export default EmailInput;
