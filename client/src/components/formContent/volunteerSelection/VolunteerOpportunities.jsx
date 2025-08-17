import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import RadioButton from "../../formComponents/RadioButton";
import NameInput from "../../formInputs/nameInput/NameInput";
import FadeLabel from "../../fadeLabel/FadeLabel";
import EcheckinDao from "../../../dao/EcheckinDao";

import "../../../styles/VolunteerOpportunities.scss";
import { IsComplete } from "../../formComponents/SpecialPageCompletion";
import T from "../../translations/Translations";

/**
 * @name VolunteerOpportunities
 * @param {func} formDispatch
 * @param {{}} formState
 * @param {{}} parentVolunteerDto
 * @param {func} setChangeDetected
 * @param {bool} setNoOptionsFlag
 * @return {JSX.Element}
 * @constructor
 */
const VolunteerOpportunities = ({
    formDispatch,
    formState,
    parentVolunteerDto,
    setChangeDetected,
    setNoOptionsFlag
}) => {
    // inMemoryToken is stored in the GlobalContext as state // These are CONTEXT variables
    const { state } = useContext(GlobalContext);
    const { currentPage, locKey, mapId, pageCompletionDto, token } =
        state || {};

    /**
     * @name initialFormState
     * @type {{firstName: string, lastName: string, volunteerAgreement: string, gender: string, dateOfBirth: string, licenseNumber: string}}
     */
    const initialFormState = {
        volunteerAgreement: "Y",
        dateOfBirth: "",
        licenseNumber: "",
        firstName: "",
        lastName: "",
        gender: ""
    };

    const [volunteerOptionsDto, setVolunteerOptionsDto] = useState(null);
    const [waiting, setWaiting] = useState(false);

    /**
     * Ensure that the Volunteer is at least 18
     * @name getMaxDate
     * @param {int} yOffset
     * @param {int | null} mOffset
     * @return {`${string}-${string}-${string}`}
     */
    const getMaxDate = (yOffset, mOffset) => {
        const date = new Date();
        if (yOffset !== undefined) {
            date.setFullYear(date.getFullYear() + parseInt(yOffset, 10));
        }
        if (mOffset !== undefined) {
            date.setMonth(date.getMonth() + parseInt(mOffset, 10));
        }

        const y = date.getFullYear();
        const m = date.getMonth() + 1;
        const d = date.getDate();

        return `${y}-${m.toString().padStart(2, "0")}-${d
            .toString()
            .padStart(2, "0")}`;
    };

    /**
     * Controlled input handler
     * @name handleOnChange
     * @param e
     * @return {boolean}
     */
    const handleOnChange = (e) => {
        const { checked, name, value } = e.target;

        if (IsComplete({ currentPage, pageCompletionDto })) {
            setChangeDetected(true);

            return false;
        }

        if (
            name === "firstName" ||
            name === "lastName" ||
            name === "dateOfBirth" ||
            name === "licenseNumber"
        ) {
            formDispatch({
                type: "text",
                field: name,
                payload: value
            });

            return true;
        }
        if (name === "gender" && checked) {
            formDispatch({
                type: "text",
                field: name,
                payload: value
            });

            return true;
        }
        formDispatch({
            type: "text",
            field: name,
            payload: checked ? "true" : "false"
        });

        return true;
    };

    /**
     * getting the PARENT'S previous selections from Echeckin
     */
    useEffect(() => {
        if (parentVolunteerDto && parentVolunteerDto.length && waiting) {
            const resetFormState = {
                dateOfBirth:
                    parentVolunteerDto[0].dateOfBirth || getMaxDate(-17),
                firstName: parentVolunteerDto[0].firstName,
                gender: parentVolunteerDto[0].gender,
                lastName: parentVolunteerDto[0].lastName,
                licenseNumber: parentVolunteerDto[0].licenseNumber
            };
            parentVolunteerDto.forEach((dto) => {
                const { optionId } = dto;
                resetFormState[optionId] = "true";
            });
            const newFormState = {
                ...formState,
                ...resetFormState
            };
            formDispatch({
                type: "reset",
                payload: newFormState
            });
            setWaiting(false);
        }
    }, [formDispatch, formState, mapId, parentVolunteerDto, token, waiting]);

    /**
     * getting the SCHOOL VOLUNTEER options from Echeckin
     */
    useEffect(() => {
        if (!volunteerOptionsDto && !waiting) {
            const options = {
                action: "schoolVolunteerOptionByLocationRead",
                locKey,
                retrieveAllFlag: true,
                setResults: setVolunteerOptionsDto,
                token
            };
            EcheckinDao(options).then((response) => {
                if (response) {
                    const { payload } = response.data;
                    const aFormState = {};
                    payload.forEach((obj) => {
                        const name = obj.key;
                        aFormState[name] = "false";
                    });
                    if (payload.length) {
                        setNoOptionsFlag(false);
                    }
                    const newFormState = { ...aFormState, ...initialFormState };
                    formDispatch({
                        type: "reset",
                        payload: newFormState
                    });
                }
                setWaiting(true);
            });
        }
        // don't include initialFormState in dependency
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [locKey, token, volunteerOptionsDto, waiting]);

    return (
        <form id="volunteer-opportunities-form">
            <section>
                <div>
                    <strong>{T({ key: "NOTE" })}</strong>
                </div>
                <div>{T({ key: "Volunteer_p2_s1" })}</div>
                <div>
                    <p>{T({ key: "Volunteer_p2_s2" })}</p>
                </div>
                <hr />
            </section>
            {/* ////////////////////////// start of selectable input options ///////////////////////////// */}
            {volunteerOptionsDto && volunteerOptionsDto.length ? (
                <div className="signature-container mt-2">
                    <div className="mb-2">
                        <strong>{T({ key: "Volunteer_p2_s3" })}</strong>
                    </div>
                    <section className="signature-inputs">
                        <div className="name-input-width">
                            <NameInput
                                handleOnChange={handleOnChange}
                                id="firstName"
                                label={T({ key: "PU_i_FirstName" })}
                                maxLength={60}
                                name="firstName"
                                required
                                value={formState.firstName}
                            />
                        </div>
                        <div className="name-input-width">
                            <NameInput
                                handleOnChange={handleOnChange}
                                id="lastName"
                                label={T({ key: "PU_i_LastName" })}
                                maxLength={60}
                                name="lastName"
                                required
                                value={formState.lastName}
                            />
                        </div>
                        <div className="name-input-width">
                            <div>
                                <span>&nbsp;</span>
                                <FadeLabel
                                    htmlFor="dateOfBirth"
                                    label={T({ key: "PU_i_DOB" })}
                                />
                            </div>
                            <input
                                className="date-of-birth-input"
                                type="date"
                                id="dateOfBirth"
                                max={getMaxDate(-17)}
                                name="dateOfBirth"
                                onChange={handleOnChange}
                                pattern="d{4}-d{2}-d{2}"
                                required
                                value={formState.dateOfBirth}
                            />
                        </div>
                    </section>
                    <section className="parentInfo-container2 mt-4">
                        <div className="parentInfo-DL-container">
                            <div>
                                <NameInput
                                    handleOnChange={handleOnChange}
                                    id="licenseNumber"
                                    label={T({ key: "PU_i_DL" })}
                                    maxLength={25}
                                    name="licenseNumber"
                                    required
                                    value={formState.licenseNumber}
                                />
                            </div>
                        </div>
                        <div>
                            <div className="parentInfo-gender-container mt-3 ms-2">
                                <div>
                                    <strong>{T({ key: "PU_i_Gender" })}</strong>
                                </div>
                                <RadioButton
                                    checked={formState.gender === "M"}
                                    handleOnChange={handleOnChange}
                                    id="genderM"
                                    label={T({ key: "PU_i_Male" })}
                                    name="gender"
                                    value="M"
                                />
                                <RadioButton
                                    checked={formState.gender === "F"}
                                    handleOnChange={handleOnChange}
                                    id="genderF"
                                    label={T({ key: "PU_i_Female" })}
                                    name="gender"
                                    value="F"
                                />
                            </div>
                        </div>
                    </section>
                    <div className="mt-4">
                        <hr />
                        <strong>{T({ key: "Volunteer_p2_s4" })}</strong>
                    </div>
                    <section className="mt-4 mb-4">
                        {volunteerOptionsDto.map((dto, index) => {
                            const divKey = `div-${index}`;
                            const name = dto.key;
                            const { description } = dto;
                            return (
                                <div className="d-flex mb-3" key={divKey}>
                                    <RadioButton
                                        checked={formState[name] === "true"}
                                        className="check-small-label ms-2"
                                        handleOnChange={handleOnChange}
                                        id={dto.key}
                                        label={description}
                                        name={dto.key}
                                        type="checkbox"
                                        value="true"
                                    />
                                </div>
                            );
                        })}
                    </section>
                </div>
            ) : (
                <div className="mt-4">
                    <strong>
                        Your student&apos;s school currently has no posted
                        volunteer opportunities
                    </strong>
                </div>
            )}
        </form>
    );
};

VolunteerOpportunities.propTypes = {
    formDispatch: PropTypes.func.isRequired,
    formState: PropTypes.objectOf(PropTypes.any).isRequired,
    parentVolunteerDto: PropTypes.instanceOf(Array),
    setChangeDetected: PropTypes.func.isRequired,
    setNoOptionsFlag: PropTypes.func.isRequired
};
VolunteerOpportunities.defaultProps = {
    parentVolunteerDto: []
};

export default VolunteerOpportunities;
