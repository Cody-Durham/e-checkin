import React from "react";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import PropTypes from "prop-types";
import States from "../../../const/StatesConst";
import FadeLabel from "../../fadeLabel/FadeLabel";
import T from "../../translations/Translations";

import "../../../styles/dialogs/AddressForms.scss";
import "../../../styles/ActionButton.scss";

/**
 * Display the Primary Household Address Form
 * @name AddSecondaryMailingAddressForm
 * @param {func} dispatch
 * @param {{}} formState
 * @param {func} handleClose
 * @param {func} handleSubmit
 * @return {JSX.Element}
 * @constructor
 */
const AddSecondaryMailingAddressForm = ({
    dispatch,
    formState,
    handleClose,
    handleSubmit
}) => {
    const resetFormState = {
        apartment: "",
        city: formState.city || "",
        poBoxFlag: "true",
        state: formState.state || "",
        streetPrefix: "",
        streetName: "",
        streetNumber: formState.streetNumber || "",
        streetSuffix: "",
        streetDirection: "",
        zipCode: formState.zipCode || ""
    };

    const poBoxLabel =
        formState.poBoxFlag === "true"
            ? T({ key: "HA_i_PoBox" })
            : T({ key: "HA_i_StreetNumber" });

    /**
     * FormReducer allows for simplified input control.
     * @name handleOnChange
     * @param {{}} e
     * @return boolean
     */
    const handleOnChange = (e) => {
        const { checked, name, value } = e.target;
        let newVal = value;
        // eslint-disable-next-line no-restricted-globals
        if (name === "streetNumber" && isNaN(newVal)) {
            return false;
        }
        if (name === "poBoxFlag" && checked) {
            dispatch({
                type: "reset",
                payload: resetFormState // this is resetting the formState
            });

            return true;
        }
        if (name === "poBoxFlag" && !checked) {
            newVal = "false"; // this is setting the checked value Y or N
        }
        dispatch({
            type: "text",
            field: name,
            payload: newVal
        });

        return true;
    };

    const streetPrefix = T({ key: "HA_i_StreetPrefix" }) || "";
    const streetName = T({ key: "HA_i_StreetName" }) || "";
    const streetSuffix = T({ key: "HA_i_StreetSuffix" }) || "";
    const streetDirection = T({ key: "HA_i_StreetDirection" }) || "";
    const apartment = T({ key: "HA_i_Apartment" }) || "";
    const city = T({ key: "HA_i_City" }) || "";
    const state = T({ key: "HA_i_State" }) || "";
    const zipCode = T({ key: "HA_i_ZipCode" }) || "";

    return (
        <div className="address-container">
            <div className="title-container">
                <h2 className="primary-copy">
                    {/* Add / Update Secondary Mailing Address */}
                    {T({ key: "HA_SecondaryAddressChange_PU_edit_header" })}
                </h2>
                <div id="primary-address-form-container-close">
                    <IconButton
                        alt="Close"
                        aria-label="Close"
                        onClick={(e) => {
                            handleClose(e, "secondary-address-form-container");
                        }}
                        tabIndex={0}
                    >
                        <CloseIcon />
                    </IconButton>
                </div>
            </div>

            <label htmlFor="poBox">
                <input
                    aria-label="Check if this is a PO Box Address"
                    className="checkbox"
                    checked={formState.poBoxFlag === "true"}
                    id="poBox"
                    name="poBoxFlag"
                    onChange={handleOnChange}
                    type="checkbox"
                    value="true"
                />
                {T({ key: "HA_SecondaryMailingChange_PU_edit_s1" })}
            </label>

            <form id="secondary-address-form select-menu-mobile-container">
                <div className="firstRow-container">
                    <section className="input-container">
                        <div>
                            <span>&nbsp;</span>
                            {formState.streetNumber && (
                                <FadeLabel
                                    htmlFor="secondStreetNumber"
                                    label={poBoxLabel}
                                />
                            )}
                        </div>
                        <input
                            aria-label="PO Box"
                            className="input"
                            id="secondStreetNumber"
                            maxLength={12}
                            name="streetNumber"
                            onChange={handleOnChange}
                            placeholder={poBoxLabel}
                            required
                            type="text"
                            value={formState.streetNumber}
                        />
                        <div className="lower-label">e.g, 12345</div>
                    </section>
                    <section className="input-container">
                        <div>
                            <span>&nbsp;</span>
                            {formState.streetPrefix && (
                                <FadeLabel
                                    htmlFor="secondStreetPrefix"
                                    label={streetPrefix}
                                />
                            )}
                        </div>
                        <input
                            aria-label="Street Prefix"
                            className="input"
                            disabled={formState.poBoxFlag === "true"}
                            id="secondStreetPrefix"
                            maxLength={10}
                            name="streetPrefix"
                            onChange={handleOnChange}
                            placeholder={streetPrefix}
                            type="text"
                            value={formState.streetPrefix}
                        />
                        <div className="lower-label">e.g, South</div>
                    </section>
                    <section className="input-container">
                        <div>
                            <span>&nbsp;</span>
                            {formState.streetName && (
                                <FadeLabel
                                    htmlFor="secondStreetName"
                                    label={streetName}
                                />
                            )}
                        </div>
                        <input
                            aria-label="Street Name"
                            className="input"
                            disabled={formState.poBoxFlag === "true"}
                            id="secondStreetName"
                            maxLength={30}
                            name="streetName"
                            onChange={handleOnChange}
                            placeholder={streetName}
                            required
                            type="text"
                            value={formState.streetName}
                        />
                        <div className="lower-label">e.g, Main</div>
                    </section>
                    <section className="input-container">
                        <div>
                            <span>&nbsp;</span>
                            {formState.streetSuffix && (
                                <FadeLabel
                                    htmlFor="secondStreetSuffix"
                                    label={streetSuffix}
                                />
                            )}
                        </div>
                        <input
                            aria-label="Street Suffix"
                            className="input"
                            disabled={formState.poBoxFlag === "true"}
                            id="secondStreetSuffix"
                            maxLength={20}
                            name="streetSuffix"
                            onChange={handleOnChange}
                            placeholder={streetSuffix}
                            type="text"
                            value={formState.streetSuffix}
                        />
                        <div className="lower-label">e.g, Blvd</div>
                    </section>
                    <section className="input-container">
                        <div>
                            <span>&nbsp;</span>
                            {formState.streetDirection && (
                                <FadeLabel
                                    htmlFor="secondStreetDirection"
                                    label={streetDirection}
                                />
                            )}
                        </div>
                        <input
                            aria-label="Street Direction"
                            className="input"
                            disabled={formState.poBoxFlag === "true"}
                            id="secondStreetDirection"
                            maxLength={10}
                            name="streetDirection"
                            onChange={handleOnChange}
                            placeholder={streetDirection}
                            type="text"
                            value={formState.streetDirection}
                        />
                        <div className="lower-label">e.g, SW</div>
                    </section>
                </div>

                <div className="secondRow-container input-container-mobile">
                    <section className="input-container">
                        <div>
                            <span>&nbsp;</span>
                            {formState.apartment && (
                                <FadeLabel
                                    htmlFor="secondApartment"
                                    label={apartment}
                                />
                            )}
                        </div>
                        <input
                            aria-label="Apartment"
                            className="input"
                            disabled={formState.poBoxFlag === "true"}
                            id="secondApartment"
                            maxLength={17}
                            name="apartment"
                            onChange={handleOnChange}
                            placeholder={apartment}
                            type="text"
                            value={formState.apartment}
                        />
                        <div className="lower-label">e.g, 11B</div>
                    </section>
                    <section className="input-container">
                        <div>
                            <span>&nbsp;</span>
                            {formState.city && (
                                <FadeLabel htmlFor="secondCity" label={city} />
                            )}
                        </div>
                        <input
                            aria-label="City"
                            className="input col-12"
                            id="secondCity"
                            maxLength={24}
                            name="city"
                            onChange={handleOnChange}
                            required
                            placeholder={city}
                            type="text"
                            value={formState.city}
                        />
                    </section>

                    <section className="input-container select-menu-mobile-container">
                        <div>
                            <span>&nbsp;</span>
                            {formState.state && (
                                <FadeLabel htmlFor="state" label={state} />
                            )}
                        </div>
                        {/* eslint-disable-next-line */}
                        <label className="sr-only" htmlFor="state">Select Your State</label>
                        <select
                            aria-label="Select Your State"
                            className="select-menu select-menu-mobile"
                            id="state"
                            name="state"
                            onChange={handleOnChange}
                            required
                            value={formState.state}
                        >
                            <option value="">{state}</option>
                            {States &&
                                States.map((obj, index) => {
                                    const optionKey = `opt-${index}`;
                                    return (
                                        <option
                                            key={optionKey}
                                            value={obj.value}
                                        >
                                            {obj.display}
                                        </option>
                                    );
                                })}
                        </select>
                    </section>
                    <section className="input-container select-menu-mobile-container">
                        <div>
                            <span>&nbsp;</span>
                            {formState.zipCode && (
                                <FadeLabel
                                    htmlFor="secondZipCode"
                                    label={zipCode}
                                />
                            )}
                        </div>
                        <input
                            aria-label="Zip Code"
                            className="input col-12"
                            id="secondZipCode"
                            maxLength={10}
                            name="zipCode"
                            onChange={handleOnChange}
                            placeholder={zipCode}
                            required
                            type="text"
                            value={formState.zipCode}
                        />
                    </section>
                </div>
                <div className="action-container mt-5">
                    <button
                        aria-label="Submit Button"
                        id="action-close"
                        className="action-button"
                        onClick={handleSubmit}
                        onKeyDown={handleSubmit}
                        type="button"
                    >
                        {T({ key: "SubmitButton" })}
                    </button>
                </div>
            </form>
        </div>
    );
};

AddSecondaryMailingAddressForm.propTypes = {
    formState: PropTypes.objectOf(PropTypes.any).isRequired,
    dispatch: PropTypes.func.isRequired,
    handleClose: PropTypes.func.isRequired,
    handleSubmit: PropTypes.func.isRequired
};

export default AddSecondaryMailingAddressForm;
