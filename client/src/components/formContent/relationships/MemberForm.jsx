import React, { useContext, useReducer } from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import { DialogActions } from "@mui/material";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import PhoneInput from "../../formInputs/phoneInput/PhoneInput";
import EmailInput from "../../formInputs/EmailInputs/EmailInput";
import Icon from "../../icon/Icon";
import FormReducer from "../../../utils/FormReducer";
import FadeLabel from "../../fadeLabel/FadeLabel";
import StudentInfoDao from "../../../dao/StudentInfoDao";
import ValidationPatterns from "../../../utils/ValidationPatterns";
import PhoneFormat from "../../formInputs/phoneInput/PhoneFormat";
import T from "../../translations/Translations";

import "../../../styles/dialogs/HouseholdMemberForm.scss";
import "../../../styles/global/globalStyles.scss";

/**
 * @name MemberForm
 * @param {func} closeDialog
 * @param {[]} membersDto
 * @param {{}} selectedMemberDto
 * @param {func} setMembersDto
 * @return {JSX.Element}
 * @constructor
 */
const MemberForm = ({
    closeDialog,
    membersDto,
    selectedMemberDto,
    setHouseholdChangeFlag,
    setMembersDto
}) => {
    /**
     * @name initialFormState
     * @type {{dueDate: string, feeId: string, variableAmount: string}}
     */
    const initialFormState = {
        cellPhone:
            selectedMemberDto && selectedMemberDto.cellPhone
                ? selectedMemberDto.cellPhone.replace(/[^0-9]/g, "")
                : "",
        homePhone:
            selectedMemberDto && selectedMemberDto.homePhone
                ? selectedMemberDto.homePhone.replace(/[^0-9]/g, "")
                : "",
        email: selectedMemberDto.email || "",
        secondaryEmail: selectedMemberDto.secondaryEmail || "",
        smsToCell:
            selectedMemberDto &&
            (selectedMemberDto.smsToCell === "true" ||
                selectedMemberDto.smsToCell === true)
                ? "true"
                : "false",
        workPhone:
            selectedMemberDto && selectedMemberDto.workPhone
                ? selectedMemberDto.workPhone.replace(/[^0-9]/g, "")
                : ""
    };

    const [formState, dispatch] = useReducer(FormReducer, initialFormState);

    const toastError21 = T({ key: "Toast_s21" }) || "";
    const toastError23 = T({ key: "Toast_s23" }) || "";

    // inMemoryToken is stored in the GlobalContext as state
    const { state } = useContext(GlobalContext);
    const { token } = state || {};

    const disableSmsSelect = () => {
        if (formState && formState.email) {
            const emailArr = formState.email.split("@");
            if (emailArr.length > 1) {
                if (emailArr[1] === "s.dcsdk12.org") {
                    return true;
                }
            }
        }
        if (formState && formState.secondaryEmail) {
            const emailArr = formState.email.split("@");
            if (emailArr.length > 1) {
                if (emailArr[1] === "s.dcsdk12.org") {
                    return true;
                }
            }
        }

        return false;
    };

    const getUpdatedMemberDto = () => {
        const tmpFormState = formState;
        tmpFormState.cellPhone = PhoneFormat(formState.cellPhone);
        tmpFormState.homePhone = PhoneFormat(formState.homePhone);
        tmpFormState.workPhone = PhoneFormat(formState.workPhone);

        return tmpFormState;
    };

    const validateEmail = () => {
        if (
            formState.email.trim() !== "" &&
            !ValidationPatterns.email.test(formState.email)
        ) {
            return false;
        }
        return !(
            formState.secondaryEmail.trim() !== "" &&
            !ValidationPatterns.email.test(formState.secondaryEmail)
        );
    };

    /**
     * In the household members form, if they enter a phone number, it must be
     * 10 digits in length
     * @name validatePhones
     * @return {boolean}
     */
    const validatePhones = () => {
        if (
            formState.cellPhone.trim() !== "" &&
            !ValidationPatterns.phone.test(formState.cellPhone)
        ) {
            return false;
        }
        if (
            formState.homePhone.trim() !== "" &&
            !ValidationPatterns.phone.test(formState.homePhone)
        ) {
            return false;
        }
        return !(
            formState.workPhone.trim() !== "" &&
            !ValidationPatterns.phone.test(formState.workPhone)
        );
    };

    /**
     * Update a household Member's Phone contact info
     * @name updateMember
     * @param e
     */
    const updateMember = (e) => {
        const updateForm = e.target.form;
        const checkStatus = updateForm.checkValidity();
        updateForm.reportValidity();
        if (checkStatus) {
            if (!validatePhones()) {
                // toast.error("Phone Number is invalid - it must be 10 digits!", {autoClose: 10000});
                toast.error(toastError21, { autoClose: 10000 });

                return false;
            }
            if (!validateEmail()) {
                // toast.error("Email Address is invalid - Please re-enter it and try again", { autoClose: 10000 });
                toast.error(toastError23, { autoClose: 10000 });

                return false;
            }
            const uFormState = getUpdatedMemberDto();
            const individualDto = { ...selectedMemberDto, ...uFormState };
            const options = {
                action: "contactUpdate",
                actionOverride: "update",
                individualDto,
                subject: "Household Member",
                token
            };
            StudentInfoDao(options).then((memberResponse) => {
                if (memberResponse) {
                    options.action = "guardianSmsUpdate";
                    delete options.subject;
                    StudentInfoDao(options).then((smsResponse) => {
                        if (smsResponse) {
                            const index = membersDto.findIndex(
                                (dto) =>
                                    parseInt(dto.key, 10) ===
                                    parseInt(individualDto.key, 10)
                            );
                            if (index !== -1) {
                                const tmpMembers = membersDto.filter(
                                    (dto) =>
                                        parseInt(dto.key, 10) !==
                                        parseInt(individualDto.key, 10)
                                );
                                tmpMembers.splice(index, 0, individualDto);
                                setMembersDto(tmpMembers);
                                setHouseholdChangeFlag(true);
                            }
                        }
                        closeDialog();
                    });
                }
            });
        }

        return true;
    };

    /**
     * FormReducer allows for simplified input control.
     * @name handleOnChange
     * @param {{}} e
     * @return true
     */
    const handleOnChange = (e) => {
        const { name, value } = e.target;
        dispatch({
            type: "text",
            field: name,
            payload: value
        });

        return true;
    };

    return (
        <form id="member-form">
            <div className="dialog-content-name">
                {`${selectedMemberDto.firstName} ${selectedMemberDto.lastName}`}
            </div>
            <br />
            <div className="phone-input-container mb-3 input-container-mobile">
                <div className="phone-input-width">
                    <PhoneInput
                        handleOnChange={handleOnChange}
                        id="homePhone"
                        label={T({ key: "PU_i_HomePhone" })}
                        name="homePhone"
                        value={formState.homePhone}
                    />
                </div>
                <div className="phone-input-width">
                    <PhoneInput
                        handleOnChange={handleOnChange}
                        id="workPhone"
                        label={T({ key: "PU_i_WorkPhone" })}
                        name="workPhone"
                        value={formState.workPhone}
                    />
                </div>
                <div className="phone-input-width">
                    <PhoneInput
                        handleOnChange={handleOnChange}
                        id="cellPhone"
                        label={T({ key: "PU_i_CellPhone" })}
                        name="cellPhone"
                        value={formState.cellPhone}
                    />
                </div>
            </div>
            <div className="email-input-container mb-5 input-container-mobile">
                <div className="email-input-width-mobile col-3">
                    <div>
                        <span>&nbsp;</span>
                        {["false", "true"].includes(formState.smsToCell) && (
                            <FadeLabel
                                htmlFor="smsToCell"
                                label={T({ key: "PU_i_SMS" })}
                            />
                        )}
                    </div>
                    <select
                        disabled={disableSmsSelect()}
                        id="smsToCell"
                        name="smsToCell"
                        onChange={handleOnChange}
                        value={formState.smsToCell}
                    >
                        {/* <option value="">SMS to Cell?</option> */}
                        {/* <option value="false">No</option> */}
                        {/* <option value="true">Yes</option> */}
                        <option value="">{T({ key: "PU_i_SMS" })}</option>
                        <option value="false">{T({ key: "No" })}</option>
                        <option value="true">{T({ key: "Yes" })}</option>
                    </select>
                </div>
                <div className="email-input-width-mobile col-4">
                    <EmailInput
                        handleOnChange={handleOnChange}
                        id="primaryEmail"
                        label={T({ key: "PU_i_PrimaryE" })}
                        name="email"
                        value={formState.email}
                    />
                </div>
                <div className="email-input-width-mobile col-4">
                    <EmailInput
                        handleOnChange={handleOnChange}
                        id="secondaryEmail"
                        label={T({ key: "PU_i_SecondaryE" })}
                        name="secondaryEmail"
                        value={formState.secondaryEmail}
                    />
                </div>
            </div>
            <section>
                <div className="dialogue-bold">
                    {T({ key: "NOTE" })}
                    <Icon
                        className="ms-2 mb-2"
                        fill="#00aeef"
                        iconName="ERROR_WARNING"
                        width="15"
                    />
                </div>
                <p className="dialogue-bold">
                    {T({ key: "Relationships_HM_PU_edit_s1" })}
                </p>
                <p className="dialogue-bold">
                    {T({ key: "Relationships_HM_PU_edit_s2" })}
                </p>
            </section>
            <DialogActions className="dialog-button-container">
                <Button
                    className="submit-button-color ms-1"
                    autoFocus
                    onClick={updateMember}
                >
                    {T({ key: "SaveButton" })}
                </Button>
            </DialogActions>
        </form>
    );
};

MemberForm.propTypes = {
    closeDialog: PropTypes.func.isRequired,
    membersDto: PropTypes.instanceOf(Array),
    selectedMemberDto: PropTypes.objectOf(PropTypes.any).isRequired,
    setHouseholdChangeFlag: PropTypes.func.isRequired,
    setMembersDto: PropTypes.func.isRequired
};

MemberForm.defaultProps = {
    membersDto: null
};

export default MemberForm;
