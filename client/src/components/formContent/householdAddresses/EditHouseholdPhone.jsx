import React, { useContext, useReducer, useState } from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import { toast } from "react-toastify";
import { DialogActions } from "@mui/material";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import ValidationPatterns from "../../../utils/ValidationPatterns";
import PhoneInput from "../../formInputs/phoneInput/PhoneInput";
import FormReducer from "../../../utils/FormReducer";
import PhoneFormat from "../../formInputs/phoneInput/PhoneFormat";
import StudentInfoDao from "../../../dao/StudentInfoDao";
import T from "../../translations/Translations";

/**
 * Edit the Primary Household Phone Number
 * @param {func} closeDialog
 * @param {{}} householdDto
 * @return {JSX.Element}
 */
const EditHouseholdPhone = ({ closeDialog, householdDto }) => {
    // inMemoryToken is stored in the GlobalContext as state
    const { dispatch, state } = useContext(GlobalContext);
    const { token } = state || {};
    /**
     * @name initialFormState
     * @type {{dueDate: string, feeId: string, variableAmount: string}}
     */
    const initialFormState = {
        householdPhone:
            householdDto && householdDto.householdPhone
                ? householdDto.householdPhone.replace(/[^0-9]/g, "")
                : ""
    };

    const [formState, formDispatch] = useReducer(FormReducer, initialFormState);

    const [disableButton, setDisableButton] = useState(false);

    const toastError13 = T({ key: "Toast_s13" }) || "";

    /**
     * Update the Primary Household Phone Number, close the dialog, and update
     * the Primary Household Address table
     * @name handlePhoneSubmit
     */
    const updateHouseholdPhone = (e) => {
        if (
            e.type.toLowerCase() === "click" ||
            (e.type.toLowerCase() === "keydown" &&
                e.key?.toLowerCase() === "enter")
        ) {
            if (
                formState &&
                formState.householdPhone &&
                formState.householdPhone.length &&
                !ValidationPatterns.phone.test(formState.householdPhone)
            ) {
                // toast.error("Please enter a valid Phone Number! It must be 10 digits long.", { autoClose: 10000 });
                toast.error(toastError13, { autoClose: 10000 });

                return false;
            }
            setDisableButton(true);
            const tmpDto = householdDto;
            tmpDto.householdPhone = PhoneFormat(formState.householdPhone);
            const options = {
                action: "guardianHouseholdPhoneUpdate",
                householdDto: tmpDto,
                subject: "Household Phone",
                token
            };
            StudentInfoDao(options).then((response) => {
                if (response) {
                    setDisableButton(false);
                    setTimeout(() => {
                        dispatch({
                            type: "HouseholdDto",
                            householdDto: tmpDto
                        });
                    }, 100);

                    closeDialog();
                }
            });

            return true;
        }

        return false;
    };

    /**
     * FormReducer allows for simplified input control.
     * @name handleOnChange
     * @param {{}} e
     * @return true
     */
    const handleOnChange = (e) => {
        const { name, value } = e.target;
        formDispatch({
            type: "text",
            field: name,
            payload: value
        });

        return true;
    };

    return (
        <form id="household-phone-edit-form">
            <div className="dialog-content-name">
                {householdDto.householdName || ""}
            </div>
            <br />
            <section>
                <PhoneInput
                    handleOnChange={handleOnChange}
                    id="householdPhone"
                    label={T({ key: "PU_i_Phone" })}
                    name="householdPhone"
                    value={formState.householdPhone}
                />
            </section>
            <DialogActions className="dialog-button-container">
                <Button
                    autoFocus
                    disabled={disableButton}
                    className="submit-button-color ms-1"
                    onClick={updateHouseholdPhone}
                    onKeyDown={updateHouseholdPhone}
                    tabIndex={0}
                >
                    {T({ key: "SaveButton" })}
                </Button>
            </DialogActions>
        </form>
    );
};

EditHouseholdPhone.propTypes = {
    closeDialog: PropTypes.func.isRequired,
    householdDto: PropTypes.objectOf(PropTypes.any)
};

EditHouseholdPhone.defaultProps = {
    householdDto: null
};

export default EditHouseholdPhone;
