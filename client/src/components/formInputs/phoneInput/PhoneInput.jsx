import React from "react";
import PropTypes from "prop-types";
import Fade from "react-reveal/Fade";

const PhoneInput = ({ className, handleOnChange, id, label, name, value }) => {
    /**
     * Disallow all keystrokes except for numbers
     * @param {{}} e
     * @return {boolean}
     */
    const handleChange = (e) => {
        e.persist();
        const inputValue = e.target.value;
        if (Number.isNaN(Number(inputValue))) {
            return false;
        }

        return handleOnChange(e);
    };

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
                maxLength={10}
                name={name}
                onChange={handleChange}
                placeholder={label}
                type="text"
                value={value}
            />
        </div>
    );
};

PhoneInput.propTypes = {
    className: PropTypes.string,
    handleOnChange: PropTypes.func.isRequired,
    id: PropTypes.string,
    label: PropTypes.string,
    name: PropTypes.string,
    value: PropTypes.string
};

PhoneInput.defaultProps = {
    className: "",
    id: "",
    label: "",
    name: "",
    value: ""
};

export default PhoneInput;
