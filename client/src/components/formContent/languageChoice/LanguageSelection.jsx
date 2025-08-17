import React, { useContext } from "react";
import PropTypes from "prop-types";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import FadeLabel from "../../fadeLabel/FadeLabel";
import T from "../../translations/Translations";

const LanguageSelection = ({ formState, guardianPersonId, handleOnChange }) => {
    const { state } = useContext(GlobalContext);
    const { allLanguages } = state || {};

    const languageSelection = `${T({ key: "Language_p2_s2" })}` || "";
    const currentGuardianUserWarning = formState.guardians?.find(
        (guardian) =>
            parseInt(guardian.guardianPersonId, 10) ===
            parseInt(guardianPersonId, 10)
    );
    let myVal = "";
    if (currentGuardianUserWarning) {
        myVal = currentGuardianUserWarning.code;
    }

    return (
        <form id="language-selection-form">
            <div>
                <strong>{T({ key: "Language_p2_s1" })}</strong>
            </div>
            <section className="select-menu-container mt-2 input-container-mobile">
                <div>
                    <span>&nbsp;</span>
                    {currentGuardianUserWarning && (
                        <FadeLabel
                            htmlFor="language"
                            label={languageSelection}
                        />
                    )}
                </div>
            </section>
            <div>
                <select
                    // use class select-menu to make selector full width of the container
                    className="select-menu-mobile"
                    id="language"
                    name={`${guardianPersonId}-userWarning`}
                    onChange={handleOnChange}
                    value={myVal}
                    required
                >
                    <option value="">{languageSelection}</option>
                    <optgroup label="Popular Languages">
                        {allLanguages &&
                            allLanguages.popular.map((obj, index) => {
                                const optionKey = `opt-${index}`;
                                return (
                                    <option key={optionKey} value={obj?.code}>
                                        {obj.name}
                                    </option>
                                );
                            })}
                    </optgroup>
                    <optgroup label="Other Languages">
                        {allLanguages &&
                            allLanguages.other.map((obj, index) => {
                                const optionKey = `opt-${index}`;
                                return (
                                    <option key={optionKey} value={obj?.code}>
                                        {obj.name}
                                    </option>
                                );
                            })}
                    </optgroup>
                </select>
            </div>
        </form>
    );
};

LanguageSelection.propTypes = {
    formState: PropTypes.objectOf(PropTypes.any),
    guardianPersonId: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
        .isRequired,
    handleOnChange: PropTypes.func.isRequired
};

LanguageSelection.defaultProps = {
    formState: null
};

export default LanguageSelection;
