import React, { useContext, useReducer } from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";

import { DialogActions } from "@mui/material";
import { toast } from "react-toastify";

import EcheckinDao from "../../../dao/EcheckinDao";
import FadeLabel from "../../fadeLabel/FadeLabel";
import FormReducer from "../../../utils/FormReducer";
import Icon from "../../icon/Icon";
import NameInput from "../../formInputs/nameInput/NameInput";
import PhoneFormat from "../../formInputs/phoneInput/PhoneFormat";
import PhoneInput from "../../formInputs/phoneInput/PhoneInput";
import ValidationPatterns from "../../../utils/ValidationPatterns";
import T from "../../translations/Translations";

import { GlobalContext } from "../../contextProvider/ContextProvider";
import { relationshipArray } from "../../../const/RelationshipsConst";

import "../../../styles/dialogs/NewNonHouseholdContacts.scss";
import "../../../styles/global/globalStyles.scss";

/**
 * @name NewContactForm
 * @param {func} closeDialog
 * @param {[]} newContactsDto
 * @param {{}} selectedNewContactDto
 * @param {func} setNewContactsDto
 * @return {JSX.Element}
 * @constructor
 */
const NewContactForm = ({
    closeDialog,
    newContactsDto,
    selectedNewContactDto,
    setNewContactsDto
}) => {
    const { state } = useContext(GlobalContext);
    const { additionalDetailsDto, allLanguages, mapId, token, username } =
        state || {};

    /**
     * @name initialFormState
     * @type {{firstName: (string|string|*), lastName: (string|string|*), gender: (string|*), homePhone: (*|string|string), middleName: (string|null|string|*), workPhone: (*|string|string), relationship: (string|*), cellPhone: (*|string|string)}}
     */
    const initialFormState = {
        cellPhone:
            selectedNewContactDto && selectedNewContactDto.cellPhone
                ? selectedNewContactDto.cellPhone.replace(/[^0-9]/g, "")
                : "",
        communicationLanguage:
            selectedNewContactDto && selectedNewContactDto.communicationLanguage
                ? selectedNewContactDto.communicationLanguage
                : "",
        firstName: selectedNewContactDto ? selectedNewContactDto.firstName : "",
        gender: selectedNewContactDto ? selectedNewContactDto.gender : "",
        homePhone:
            selectedNewContactDto && selectedNewContactDto.homePhone
                ? selectedNewContactDto.homePhone.replace(/[^0-9]/g, "")
                : "",
        lastName: selectedNewContactDto ? selectedNewContactDto.lastName : "",
        middleName: selectedNewContactDto
            ? selectedNewContactDto.middleName
            : "",
        relationship: selectedNewContactDto
            ? selectedNewContactDto.relationship
            : "",
        workPhone:
            selectedNewContactDto && selectedNewContactDto.workPhone
                ? selectedNewContactDto.workPhone.replace(/[^0-9]/g, "")
                : ""
    };

    const [formState, formDispatch] = useReducer(FormReducer, initialFormState);

    const toastError21 = T({ key: "Toast_s21" }) || "";
    const toastError24 = T({ key: "Toast_s24" }) || "";

    const languageSelection = T({ key: "Language_label" }) || "";
    const languagesPopular = T({ key: "Language_popular" }) || "";
    const languagesOther = T({ key: "Language_other" }) || "";

    /**
     * Construct a dto to create a new contact
     * @name getNewContactDto
     * @return {{addedToIc: boolean, lastName: (string|string|*), lastUpdatedBy: *, gender: (string|string|*), homePhone: (*|string), icPersonId: number, firstName: (string|string|*), createdBy: *, mapId: string, middleName: (string|null|string|*), workPhone: (*|string), relationship: (string|string|*), cellPhone: (*|string)}}
     */
    const getNewContactDto = () => {
        return {
            addedToIc: false,
            cellPhone: PhoneFormat(formState.cellPhone),
            communicationLanguage: formState.communicationLanguage,
            createdBy: username,
            firstName: formState.firstName,
            gender: formState.gender,
            homePhone: PhoneFormat(formState.homePhone),
            icPersonId: 0,
            lastName: formState.lastName,
            lastUpdatedBy: username,
            mapId,
            middleName: formState.middleName,
            relationship: formState.relationship,
            workPhone: PhoneFormat(formState.workPhone)
        };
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
     * FormReducer allows for simplified input control.
     * @name handleOnChange
     * @param {{}} e
     */
    const handleOnChange = (e) => {
        const { name, value } = e.target;
        formDispatch({
            type: "text",
            field: name,
            payload: value
        });
    };

    /**
     * Either create or update a new non-household contact
     * @name submitNewContact
     * @param e
     */
    const submitNewContact = (e) => {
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
                toast.error(toastError24, { autoClose: 10000 });

                return false;
            }
            const formattedFormState = getFormattedFormState();
            const tmpNewContactDto = selectedNewContactDto
                ? { ...selectedNewContactDto, ...formattedFormState }
                : getNewContactDto();
            tmpNewContactDto.additionalDetailsDto = additionalDetailsDto;
            tmpNewContactDto.lastUpdatedBy = username;
            const action = selectedNewContactDto
                ? "newContactUpdate"
                : "newContactCreate";
            const options = {
                action,
                newContactDto: tmpNewContactDto,
                subject: "New Contact",
                token
            };
            let tmpContacts = newContactsDto || [];
            EcheckinDao(options).then((response) => {
                if (response) {
                    let tmpUpdatedDto = response.data.payload;
                    if (selectedNewContactDto) {
                        const index = newContactsDto.findIndex(
                            (dto) =>
                                parseInt(dto.key, 10) ===
                                parseInt(tmpUpdatedDto.key, 10)
                        );
                        if (index !== -1) {
                            tmpContacts = newContactsDto.filter(
                                (dto) =>
                                    parseInt(dto.key, 10) !==
                                    parseInt(selectedNewContactDto.key, 10)
                            );
                            tmpContacts.splice(index, 0, tmpUpdatedDto);
                        }
                    } else {
                        tmpUpdatedDto = [tmpUpdatedDto];
                        tmpContacts = [...newContactsDto, ...tmpUpdatedDto];
                    }
                    setNewContactsDto(tmpContacts);
                    closeDialog();
                }
            });
        }

        return true;
    };

    return (
        <form id="new-contact-form">
            <section className="name-input-container mb-4 input-container-mobile">
                <div className="name-input-width">
                    <label className="sr-only" htmlFor="firstName">
                        {T({ key: "PU_i_FirstName" })}
                    </label>
                    <NameInput
                        handleOnChange={handleOnChange}
                        id="firstName"
                        label={T({ key: "PU_i_FirstName" })}
                        maxLength={50}
                        name="firstName"
                        required
                        value={formState.firstName}
                    />
                </div>
                <div className="name-input-width">
                    <NameInput
                        handleOnChange={handleOnChange}
                        id="middleName"
                        label={T({ key: "PU_i_MiddleName" })}
                        maxLength={50}
                        name="middleName"
                        value={formState.middleName}
                    />
                </div>
                <div className="name-input-width">
                    <NameInput
                        handleOnChange={handleOnChange}
                        id="lastName"
                        label={T({ key: "PU_i_LastName" })}
                        maxLength={50}
                        name="lastName"
                        required
                        value={formState.lastName}
                    />
                </div>
            </section>
            <section className="phone-input-container mb-4 input-container-mobile">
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
            <section className="select-menu-container2 mt-2 input-container-mobile">
                <div className="select-menu-width3">
                    <div>
                        <span>&nbsp;</span>
                        {formState.relationship && (
                            <FadeLabel
                                className="hidden-label"
                                htmlFor="relationship"
                                label={T({ key: "PU_i_Relationship" })}
                            />
                        )}
                    </div>
                    <label className="sr-only" htmlFor="relationship">
                        {T({ key: "PU_i_Relationship" })}
                    </label>
                    <select
                        className="select-menu"
                        id="relationship"
                        name="relationship"
                        onChange={handleOnChange}
                        required
                        value={formState.relationship}
                    >
                        <option value="">
                            {T({ key: "PU_i_Relationship" })}
                        </option>
                        {relationshipArray.map((obj, index) => {
                            const optionKey = `opt-${index}`;
                            return (
                                <option key={optionKey} value={obj.value}>
                                    {T({ key: obj.display })}
                                </option>
                            );
                        })}
                    </select>
                </div>
                <div className="select-menu-width3">
                    <div>
                        <span>&nbsp;</span>
                        {formState.gender && (
                            <FadeLabel
                                className="hidden-label"
                                htmlFor="gender"
                                label={T({ key: "PU_i_Gender" })}
                            />
                        )}
                    </div>
                    <label className="sr-only" htmlFor="gender">
                        {T({ key: "PU_i_Gender" })}
                    </label>
                    <select
                        className="select-menu"
                        id="gender"
                        name="gender"
                        onChange={handleOnChange}
                        required
                        value={formState.gender}
                    >
                        <option value="">{T({ key: "PU_i_Gender" })}</option>
                        <option value="F">{T({ key: "PU_i_Female" })}</option>
                        <option value="M">{T({ key: "PU_i_Male" })}</option>
                    </select>
                </div>
            </section>
            <section className="select-menu-container mt-2 input-container-mobile">
                <div className="select-menu-width2">
                    <div>
                        <span>&nbsp;</span>
                        {formState.communicationLanguage && (
                            <FadeLabel
                                className="hidden-label"
                                htmlFor="language"
                                label={languageSelection}
                            />
                        )}
                    </div>
                    <label className="sr-only" htmlFor="gender">
                        {languageSelection}
                    </label>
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
                <div className="mt-3 dialogue-bold">
                    {T({ key: "NOTE" })}
                    <Icon
                        className="ms-2 mb-2"
                        fill="#00aeef"
                        iconName="ERROR_WARNING"
                        width="15"
                    />
                </div>
                <p className="dialogue-bold">
                    {T({ key: "Relationships_NC_PU_add_s1" })}
                </p>
            </section>
            <DialogActions className="dialog-button-container">
                <Button
                    className="submit-button-color ms-1"
                    autoFocus
                    onClick={submitNewContact}
                >
                    {T({ key: "SaveButton" })}
                </Button>
            </DialogActions>
        </form>
    );
};

NewContactForm.propTypes = {
    closeDialog: PropTypes.func.isRequired,
    newContactsDto: PropTypes.instanceOf(Array),
    selectedNewContactDto: PropTypes.objectOf(PropTypes.any),
    setNewContactsDto: PropTypes.func.isRequired
};

NewContactForm.defaultProps = {
    newContactsDto: null,
    selectedNewContactDto: null
};

export default NewContactForm;
