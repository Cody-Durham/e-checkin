import React from "react";
import Fade from "react-reveal/Fade";
import PropTypes from "prop-types";

/**
 * Preset Name input
 * @name NameInput
 * @param {string} className
 * @param {func} handleOnChange
 * @param {string} id
 * @param {string} label
 * @param {number} maxLength
 * @param {string} name
 * @param {boolean} required
 * @param {string} value
 * @returns {JSX.Element}
 * @constructor
 */
const NameInput = ({
    className,
    handleOnChange,
    id,
    label,
    maxLength,
    name,
    required,
    value
}) => {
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
                id={id}
                maxLength={maxLength}
                name={name}
                onChange={handleOnChange}
                placeholder={label}
                required={required}
                type="text"
                value={value}
            />
        </div>
    );
};

NameInput.propTypes = {
    className: PropTypes.string,
    handleOnChange: PropTypes.func.isRequired,
    id: PropTypes.string,
    label: PropTypes.string,
    maxLength: PropTypes.number,
    name: PropTypes.string,
    required: PropTypes.bool,
    value: PropTypes.string
};

NameInput.defaultProps = {
    className: "",
    id: "",
    label: "",
    maxLength: null,
    name: "",
    required: false,
    value: ""
};

export default NameInput;
