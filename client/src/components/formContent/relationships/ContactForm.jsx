import React, { useContext, useEffect, useReducer, useState } from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import Fade from "react-reveal/Fade";

import { DialogActions } from "@mui/material";
import { toast } from "react-toastify";

import EcheckinDao from "../../../dao/EcheckinDao";
import FormReducer from "../../../utils/FormReducer";
import Icon from "../../icon/Icon";
import PhoneFormat from "../../formInputs/phoneInput/PhoneFormat";
import PhoneInput from "../../formInputs/phoneInput/PhoneInput";
import T from "../../translations/Translations";
import ValidationPatterns from "../../../utils/ValidationPatterns";

import { GlobalContext } from "../../contextProvider/ContextProvider";

/**
 * Edit/Update the phone numbers of Non-Household Contacts
 * @name ContactForm
 * @param {func} closeDialog
 * @param {{}} selectedContactDto
 * @return {JSX.Element}
 * @constructor
 */
const ContactForm = ({ closeDialog, selectedContactDto }) => {
    const { state } = useContext(GlobalContext);
    const { additionalDetailsDto, allLanguages, mapId, token, username } =
        state || {};

    const [contactUpdateDto, setContactUpdateDto] = useState(null);

    /**
     * @name initialFormState
     * @type {{communicationLanguage: (*|string), cellPhone: (*|string), homePhone: (*|string), workPhone: (*|string)}}
     */
    const initialFormState = {
        cellPhone:
            selectedContactDto && selectedContactDto.cellPhone
                ? selectedContactDto.cellPhone.replace(/[^0-9]/g, "")
                : "",
        communicationLanguage:
            selectedContactDto && selectedContactDto.communicationLanguage
                ? selectedContactDto.communicationLanguage
                : "",
        homePhone:
            selectedContactDto && selectedContactDto.homePhone
                ? selectedContactDto.homePhone.replace(/[^0-9]/g, "")
                : "",
        workPhone:
            selectedContactDto && selectedContactDto.workPhone
                ? selectedContactDto.workPhone.replace(/[^0-9]/g, "")
                : ""
    };

    const [formState, formDispatch] = useReducer(FormReducer, initialFormState);

    const languageSelection = T({ key: "Language_label" }) || "";
    const languagesPopular = T({ key: "Language_popular" }) || "";
    const languagesOther = T({ key: "Language_other" }) || "";
    const toastError21 = T({ key: "Toast_s21" }) || "";
    const toastError22 = T({ key: "Toast_s22" }) || "";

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
            return 2;
        }
        if (
            formState.homePhone.trim() !== "" &&
            !ValidationPatterns.phone.test(formState.homePhone)
        ) {
            return 2;
        }
        if (
            formState.workPhone.trim() !== "" &&
            !ValidationPatterns.phone.test(formState.workPhone)
        ) {
            return 2;
        }
        if (
            formState.cellPhone.trim() === "" &&
            formState.homePhone.trim() === "" &&
            formState.workPhone.trim() === ""
        ) {
            return 3;
        }

        return 1;
    };

    /**
     * If there are phone numbers in formState - format them
     * @name getFormattedFormState
     * @return {S}
     */
    const getFormattedFormState = () => {
        const phoneArray = ["cellPhone", "homePhone", "workPhone"];
        const tmpFormState = formState;
        if (tmpFormState.communicationLanguage === "") {
            tmpFormState.communicationLanguage = null;
        }
        Object.keys(tmpFormState).forEach((key) => {
            if (phoneArray.includes(key)) {
                tmpFormState[key] = PhoneFormat(tmpFormState[key]);
            }
        });

        return tmpFormState;
    };

    /**
     * Update a contact's contact info
     * @name updateContact
     * @param e
     */
    const updateContact = (e) => {
        const updateForm = e.target.form;
        const checkStatus = updateForm.checkValidity();
        updateForm.reportValidity();
        if (checkStatus) {
            if (validatePhones() === 2) {
                // toast.error("Phone Number is invalid - it must be 10 digits!", {autoClose: 10000});
                toast.error(toastError21, { autoClose: 10000 });

                return false;
            }
            if (validatePhones() === 3) {
                // toast.error("You MUST provide at least one phone number for this Contact.", { autoClose: 10000 });
                toast.error(toastError22, { autoClose: 10000 });

                return false;
            }
            let cuOptions;
            // init the updateDto
            let updateDto = {
                additionalDetailsDto,
                cellPhone: PhoneFormat(formState.cellPhone),
                communicationLanguage:
                    formState.communicationLanguage === ""
                        ? null
                        : formState.communicationLanguage,
                contactPersonId: selectedContactDto.personId,
                createdBy: username,
                homePhone: PhoneFormat(formState.homePhone),
                lastUpdatedBy: username,
                mapId,
                updatedInIc: "false",
                workPhone: PhoneFormat(formState.workPhone)
            };
            if (contactUpdateDto && Object.keys(contactUpdateDto).length) {
                // if the record already exists meld the payload and formState
                const formattedFormState = getFormattedFormState();
                updateDto = {
                    ...contactUpdateDto,
                    ...formattedFormState
                };
                updateDto.additionalDetailsDto = additionalDetailsDto;
                updateDto.lastUpdatedBy = username;
                updateDto.updatedInIc = "false";
                cuOptions = {
                    action: "contactUpdateUpdate",
                    contactUpdateDto: updateDto,
                    key: contactUpdateDto.key,
                    subject: "Current Non-Household Contact",
                    token
                };
            } else {
                // if the payload doesn't exist use the initial dto
                cuOptions = {
                    action: "contactUpdateCreate",
                    contactUpdateDto: updateDto,
                    subject: "Current Non-Household Contact",
                    token
                };
            }
            EcheckinDao(cuOptions).then(() => {
                closeDialog();
            });
        }

        return true;
    };

    /**
     * populate the form with any information from echeckin service (previously
     * submitted changes)
     */
    useEffect(() => {
        if (!contactUpdateDto) {
            const options = {
                action: "contactUpdateByPersonIdRead",
                mapId,
                personId: selectedContactDto.personId,
                setResults: setContactUpdateDto,
                token
            };
            EcheckinDao(options).then((response) => {
                if (response && response.data) {
                    const { payload } = response.data;
                    if (payload.length) {
                        const updateFormState = {
                            cellPhone: payload[0].cellPhone
                                ? payload[0].cellPhone.replace(/[^0-9]/g, "")
                                : "",
                            communicationLanguage: payload[0]
                                .communicationLanguage
                                ? payload[0].communicationLanguage
                                : "",
                            homePhone: payload[0].homePhone
                                ? payload[0].homePhone.replace(/[^0-9]/g, "")
                                : "",
                            workPhone: payload[0].workPhone
                                ? payload[0].workPhone.replace(/[^0-9]/g, "")
                                : ""
                        };
                        formDispatch({
                            type: "reset",
                            payload: updateFormState
                        });
                    }
                }
            });
        }
    }, [contactUpdateDto, mapId, selectedContactDto, token]);

    return (
        <form id="contact-form">
            <div className="dialog-content-name">
                {`${selectedContactDto.firstName} ${selectedContactDto.lastName}`}
            </div>
            <br />
            <section className="phone-input-container">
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
            </section>
            <section>
                <section className="select-menu-container mt-2 input-container-mobile">
                    <div>
                        <span>&nbsp;</span>
                        {formState.communicationLanguage && (
                            <Fade>
                                <label
                                    className="hidden-label"
                                    htmlFor="language"
                                >
                                    {languageSelection}
                                </label>
                            </Fade>
                        )}
                    </div>
                </section>
                <div className="select-menu-width">
                    <select
                        className="select-menu"
                        id="language"
                        name="communicationLanguage"
                        onChange={handleOnChange}
                        value={formState.communicationLanguage}
                    >
                        <option value="">{languageSelection}</option>
                        <optgroup label={languagesPopular}>
                            {allLanguages &&
                                allLanguages.popular.map((obj, index) => {
                                    const optionKey = `opt-${index}`;
                                    return (
                                        <option
                                            key={optionKey}
                                            value={`${obj?.code}: ${obj.name}`}
                                        >
                                            {obj.name}
                                        </option>
                                    );
                                })}
                        </optgroup>
                        <optgroup label={languagesOther}>
                            {allLanguages &&
                                allLanguages.other.map((obj, index) => {
                                    const optionKey = `opt-${index}`;
                                    return (
                                        <option
                                            key={optionKey}
                                            value={`${obj?.code}: ${obj.name}`}
                                        >
                                            {obj.name}
                                        </option>
                                    );
                                })}
                        </optgroup>
                    </select>
                </div>
            </section>
            <section>
                <br />
                <div className="mt-3 dialogue-bold">
                    {T({ key: "NOTE" })}
                    <Icon
                        className="ms-2 mb-2"
                        fill="#00aeef"
                        iconName="ERROR_WARNING"
                        width="15"
                    />
                </div>
                <p className="highlighted">
                    {T({ key: "Relationships_NHC_PU_NOTE1" })}
                </p>
            </section>
            <DialogActions className="dialog-button-container">
                <Button
                    className="submit-button-color ms-1"
                    autoFocus
                    onClick={updateContact}
                >
                    {T({ key: "SaveButton" })}
                </Button>
            </DialogActions>
        </form>
    );
};

ContactForm.propTypes = {
    closeDialog: PropTypes.func.isRequired,
    selectedContactDto: PropTypes.objectOf(PropTypes.any).isRequired
};

export default ContactForm;
