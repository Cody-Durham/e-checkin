import React from "react";
import PropTypes from "prop-types";
import NameInput from "../../formInputs/nameInput/NameInput";

import "../../../styles/global/globalStyles.scss";
import T from "../../translations/Translations";

/**
 * Standardized Electronic Signature inputs - formState and handleOnChange MUST come from the parent
 * @name ESignature
 * @param {node} children
 * @param {{}} formState
 * @param {func} handleOnChange
 * @return {JSX.Element}
 */
const ESignature = ({ children, formState, handleOnChange }) => {
    return (
        <div id="ESignature">
            <div>{children}</div>
            <div className="signature-container">
                <section className="signature-inputs">
                    <div className="name-input-width">
                        <NameInput
                            handleOnChange={handleOnChange}
                            id="firstName"
                            // label="First Name"
                            label={T({ key: "PU_i_FirstName" })}
                            name="firstName"
                            required
                            value={formState.firstName}
                        />
                    </div>
                    <div className="name-input-width">
                        <NameInput
                            handleOnChange={handleOnChange}
                            id="middleName"
                            // label="Middle Name"
                            label={T({ key: "PU_i_MiddleName" })}
                            name="middleName"
                            value={formState.middleName}
                        />
                    </div>
                    <div className="name-input-width">
                        <NameInput
                            handleOnChange={handleOnChange}
                            id="lastName"
                            // label="Last Name"
                            label={T({ key: "PU_i_LastName" })}
                            name="lastName"
                            required
                            value={formState.lastName}
                        />
                    </div>
                </section>
                <section>
                    <div className="signature-completion-container">
                        <div>
                            <label htmlFor="age-affirmation">
                                <input
                                    checked={formState.ageAffirmation === "1"}
                                    className="mt-4 mb-5 ms-2"
                                    id="age-affirmation"
                                    name="ageAffirmation"
                                    onChange={handleOnChange}
                                    type="checkbox"
                                    value="1"
                                />
                                {/* By checking this box, I certify that I am the */}
                                {/* parent or legal guardian */}
                                {T({ key: "GA_Checkbox" })}
                            </label>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

ESignature.propTypes = {
    children: PropTypes.node,
    formState: PropTypes.objectOf(PropTypes.any).isRequired,
    handleOnChange: PropTypes.func.isRequired
};

ESignature.defaultProps = {
    children: null
};

export default ESignature;
