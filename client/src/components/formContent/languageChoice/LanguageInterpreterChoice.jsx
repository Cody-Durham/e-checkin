import React from "react";
import PropTypes from "prop-types";
import RadioButton from "../../formComponents/RadioButton";
import LanguageSelection from "./LanguageSelection";
import T from "../../translations/Translations";

/**
 * Display the Radio Buttons - Is an Interpreter needed?
 * @name LanguageInterpreterChoice
 * @param formState
 * @param handleOnChange
 * @param handleRadioChange
 * @return {JSX.Element}
 * @constructor
 */
const LanguageInterpreterChoice = ({
    formState,
    handleOnChange,
    handleRadioChange
}) => {
    return (
        <>
            {formState.guardians.map((guardian, index) => {
                return (
                    <div key={guardian.guardianPersonId}>
                        {/* remove guardian number and person id */}
                        <h6
                            style={{
                                fontSize: "1.4em",
                                fontWeight: "600",
                                color: "#19608f"
                            }}
                        >
                            {guardian.firstName} {guardian.lastName}
                        </h6>
                        <p>{T({ key: "Language_p1_s1" })}</p>
                        <section>
                            <div className="d-flex mb-3">
                                <RadioButton
                                    checked={guardian.lep_accommodation === "1"}
                                    className="check-small-label ms-2"
                                    handleOnChange={handleRadioChange}
                                    id={`lep_accommodationYes-${guardian.guardianPersonId}`}
                                    label={T({ key: "Language_p1_s2" })}
                                    name={`${guardian.guardianPersonId}-lep_accommodation`}
                                    value="1"
                                />
                            </div>
                            <div className=" mt-3 mb-3">
                                <RadioButton
                                    checked={guardian.lep_accommodation === "0"}
                                    className="check-small-label ms-2"
                                    handleOnChange={handleRadioChange}
                                    id={`lep_accommodationNo-${guardian.guardianPersonId}`}
                                    label={T({ key: "Language_p1_s3" })}
                                    name={`${guardian.guardianPersonId}-lep_accommodation`}
                                    value="0"
                                />
                            </div>
                            {guardian.lep_accommodation === "1" && (
                                <LanguageSelection
                                    formState={formState}
                                    guardianPersonId={guardian.guardianPersonId}
                                    handleOnChange={handleOnChange}
                                />
                            )}
                            {index !== formState.guardians.length - 1 && <hr />}
                        </section>
                    </div>
                );
            })}
        </>
    );
};

LanguageInterpreterChoice.propTypes = {
    formDispatch: PropTypes.func.isRequired,
    formState: PropTypes.oneOfType([PropTypes.object]),
    handleOnChange: PropTypes.func.isRequired,
    handleRadioChange: PropTypes.func.isRequired,
    setChangeDetected: PropTypes.func.isRequired
};

LanguageInterpreterChoice.defaultProps = {
    formState: null
};

export default LanguageInterpreterChoice;
