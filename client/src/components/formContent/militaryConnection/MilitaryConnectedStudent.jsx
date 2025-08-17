import React from "react";
import PropTypes from "prop-types";
import RadioButton from "../../formComponents/RadioButton";
import T from "../../translations/Translations";
/**
 * FormContainer containing the Radio buttons - is student militarily connected?
 * @name MilitaryConnectedStudent
 * @param {{}} formState
 * @param {func} handleOnChange
 * @return {JSX.Element}
 * @constructor
 */
const MilitaryConnectedStudent = ({ formState, handleOnChange }) => {
    return (
        <>
            <div>
                <strong>
                    {/* Does the student have a parent or guardian who is an active */}
                    {/* duty member of the United States Armed Forces and/or who is */}
                    {/* on full-time National Guard duty? */}
                    {T({ key: "MilitaryCon_p1_s1" })}
                </strong>
            </div>
            <section>
                <br />
                <div className="d-flex mb-3">
                    <RadioButton
                        checked={formState.militaryConnection === "Y"}
                        className="check-small-label ms-2"
                        handleOnChange={handleOnChange}
                        id="connectionYes"
                        // label="Yes"
                        label={T({ key: "Yes" })}
                        name="militaryConnection"
                        value="Y"
                    />
                </div>
                <div className=" mt-3 mb-3">
                    <RadioButton
                        checked={formState.militaryConnection === "N"}
                        className="check-small-label ms-2"
                        handleOnChange={handleOnChange}
                        id="connectionNo"
                        // label="No"
                        label={T({ key: "No" })}
                        name="militaryConnection"
                        value="N"
                    />
                </div>
            </section>
            <div className="mt-4">
                <p>
                    <strong>
                        {/* If the parent or guardian becomes an active member of */}
                        {/* the United States Armed Forces and/or becomes full-time */}
                        {/* National Guard later, you may change your designation. */}
                        {/* Please contact your school registrar with any changes. */}
                        {T({ key: "MilitaryCon_p1_s2" })}
                    </strong>
                </p>
            </div>
        </>
    );
};

MilitaryConnectedStudent.propTypes = {
    formState: PropTypes.objectOf(PropTypes.any),
    handleOnChange: PropTypes.func.isRequired
};

MilitaryConnectedStudent.defaultProps = {
    formState: null
};

export default MilitaryConnectedStudent;
