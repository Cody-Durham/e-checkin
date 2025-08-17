import React from "react";
import PropTypes from "prop-types";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import FileUpload from "../../formInputs/fileUpload/FileUpload";
import FadeLabel from "../../fadeLabel/FadeLabel";
import States from "../../../const/StatesConst";
import { PRIMARY, PRIMARY_AND_MAILING } from "../../../const/AddressTypeConst";
import T from "../../translations/Translations";

import "../../../styles/dialogs/AddressForms.scss";
import "../../../styles/global/globalStyles.scss";
import "../../../styles/ActionButton.scss";

/**
 * Display the Primary Household Address Form
 * @name AddNewPrimaryHouseholdAddressForm
 * @param {func} dispatch
 * @param {{}} formState
 * @param {func} handleClose
 * @param {func} handleSubmit
 * @param {{}} por
 * @param {func} setPor
 * @return {JSX.Element}
 * @constructor
 */
const AddNewPrimaryHouseholdAddressForm = ({
    dispatch,
    formState,
    handleClose,
    handleSubmit,
    por,
    setPor
}) => {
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
        if (name === "addressType" && !checked) {
            newVal = PRIMARY;
        }

        dispatch({
            type: "text",
            field: name,
            payload: newVal
        });

        return true;
    };

    const streetNumber = T({ key: "HA_i_StreetNumber" }) || "";
    const streetPrefix = T({ key: "HA_i_StreetPrefix" }) || "";
    const streetName = T({ key: "HA_i_StreetName" }) || "";
    const streetSuffix = T({ key: "HA_i_StreetSuffix" }) || "";
    const streetDirection = T({ key: "HA_i_StreetDirection" }) || "";
    const apartment = T({ key: "HA_i_Apartment" }) || "";
    const city = T({ key: "HA_i_City" }) || "";
    const state = T({ key: "HA_i_State" }) || "";
    const zipCode = T({ key: "HA_i_ZipCode" }) || "";
    const uploadFile = T({ key: "HA_PrimaryAddressChange_PU_edit_i_s6" }) || "";

    return (
        <div className="address-container">
            <div className="title-container">
                <div className="primary-copy">
                    {T({ key: "HA_PrimaryAddressChange_PU_edit_header" })}
                </div>
                <div>
                    <IconButton
                        alt="Close"
                        aria-label="Close"
                        onClick={(e) => {
                            handleClose(e, "primary-address-form-container");
                        }}
                        tabIndex={0}
                    >
                        <CloseIcon />
                    </IconButton>
                </div>
            </div>
            <form id="primary-address-form bg-danger">
                <div className="address-input-container input-container-mobile">
                    <section className="address-input">
                        <div>
                            <span>&nbsp;</span>
                            {formState.streetNumber && (
                                <FadeLabel
                                    htmlFor="streetNumber"
                                    label={streetNumber}
                                />
                            )}
                        </div>
                        <input
                            className="input col-12"
                            id="streetNumber"
                            name="streetNumber"
                            maxLength={12}
                            onChange={handleOnChange}
                            placeholder={streetNumber}
                            required
                            type="text"
                            value={formState.streetNumber}
                        />
                        <div className="lower-label">e.g, 12345</div>
                    </section>
                    <section className="address-input">
                        <div>
                            <span>&nbsp;</span>
                            {formState.streetPrefix && (
                                <FadeLabel
                                    htmlFor="streetPrefix"
                                    label={streetPrefix}
                                />
                            )}
                        </div>
                        <input
                            className="input col-12"
                            id="streetPrefix"
                            maxLength={10}
                            name="streetPrefix"
                            onChange={handleOnChange}
                            placeholder={streetPrefix}
                            type="text"
                            value={formState.streetPrefix}
                        />
                        <div className="lower-label">e.g, South</div>
                    </section>
                    <section className="address-input">
                        <div>
                            <span>&nbsp;</span>
                            {formState.streetName && (
                                <FadeLabel
                                    htmlFor="streetName"
                                    label={streetName}
                                />
                            )}
                        </div>
                        <input
                            className="input col-12"
                            id="streetName"
                            name="streetName"
                            maxLength={30}
                            onChange={handleOnChange}
                            placeholder={streetName}
                            required
                            type="text"
                            value={formState.streetName}
                        />
                        <div className="lower-label">e.g, Main</div>
                    </section>
                    <section className="address-input">
                        <div>
                            <span>&nbsp;</span>
                            {formState.streetSuffix && (
                                <FadeLabel
                                    htmlFor="streetSuffix"
                                    label={streetSuffix}
                                />
                            )}
                        </div>
                        <input
                            className="input col-12"
                            id="streetSuffix"
                            name="streetSuffix"
                            maxLength={20}
                            onChange={handleOnChange}
                            placeholder={streetSuffix}
                            type="text"
                            value={formState.streetSuffix}
                        />
                        <div className="lower-label">e.g, Blvd</div>
                    </section>
                    <section className="address-input">
                        <div>
                            <span>&nbsp;</span>
                            {formState.streetDirection && (
                                <FadeLabel
                                    htmlFor="streetDirection"
                                    label={streetDirection}
                                />
                            )}
                        </div>
                        <input
                            className="input col-12"
                            id="streetDirection"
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
                <div className="address-input-container input-container-mobile">
                    <section className="address-input">
                        <div>
                            <span>&nbsp;</span>
                            {formState.apartment && (
                                <FadeLabel
                                    htmlFor="apartment"
                                    label={apartment}
                                />
                            )}
                        </div>
                        <input
                            className="input col-12"
                            id="apartment"
                            maxLength={17}
                            name="apartment"
                            onChange={handleOnChange}
                            placeholder={apartment}
                            type="text"
                            value={formState.apartment}
                        />
                        <div className="lower-label">e.g, 11B</div>
                    </section>
                    <section className="address-input">
                        <div>
                            <span>&nbsp;</span>
                            {formState.city && (
                                <FadeLabel htmlFor="city" label={city} />
                            )}
                        </div>
                        <input
                            className="input col-12"
                            id="city"
                            maxLength={24}
                            name="city"
                            onChange={handleOnChange}
                            required
                            placeholder={city}
                            type="text"
                            value={formState.city}
                        />
                    </section>
                    <section className="address-input select-menu-mobile-container">
                        <div>
                            <span>&nbsp;</span>
                            {formState.state && (
                                <FadeLabel htmlFor="state" label={state} />
                            )}
                        </div>
                        <select
                            value={formState.state}
                            className="select-menu select-menu-mobile"
                            id="state"
                            name="state"
                            onChange={handleOnChange}
                            required
                        >
                            <option>{state}</option>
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
                    <section className="address-input select-menu-mobile-container">
                        <div>
                            <span>&nbsp;</span>
                            {formState.zipCode && (
                                <FadeLabel htmlFor="zipCode" label={zipCode} />
                            )}
                        </div>
                        <input
                            className="input col-12"
                            id="zipCode"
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
                {/* this is the start of the upload section */}
                <div className="upload-container">
                    <label htmlFor="addressType">
                        <input
                            aria-label="New Address is also Mailing Address?"
                            className="checkbox"
                            checked={
                                formState.addressType === PRIMARY_AND_MAILING
                            }
                            id="addressType"
                            name="addressType"
                            onChange={handleOnChange}
                            type="checkbox"
                            value={PRIMARY_AND_MAILING}
                        />
                        {T({ key: "HA_PrimaryAddressChange_PU_edit_i_s1" })}
                    </label>
                    <div className="upload-directions mt-3 mb-5">
                        <h6>
                            <u>
                                {T({
                                    key: "HA_PrimaryAddressChange_PU_edit_i_s2"
                                })}
                            </u>
                        </h6>
                        <h6>
                            {T({ key: "HA_PrimaryAddressChange_PU_edit_i_s3" })}
                        </h6>
                        <h6>
                            {T({ key: "HA_PrimaryAddressChange_PU_edit_i_s4" })}
                        </h6>
                    </div>
                    <div className="mb-3">
                        <FileUpload
                            id="por"
                            label={uploadFile}
                            name="por"
                            por={por}
                            setPor={setPor}
                        />
                    </div>
                </div>
                <div className="action-container">
                    <button
                        aria-label="submit-button"
                        className="action-button"
                        id="action-close"
                        onClick={handleSubmit}
                        type="button"
                    >
                        {T({ key: "SubmitButton" })}
                    </button>
                </div>
            </form>
        </div>
    );
};

AddNewPrimaryHouseholdAddressForm.propTypes = {
    formState: PropTypes.objectOf(PropTypes.any).isRequired,
    dispatch: PropTypes.func.isRequired,
    handleClose: PropTypes.func.isRequired,
    handleSubmit: PropTypes.func.isRequired,
    por: PropTypes.objectOf(PropTypes.any),
    setPor: PropTypes.func.isRequired
};

AddNewPrimaryHouseholdAddressForm.defaultProps = {
    por: null
};

export default AddNewPrimaryHouseholdAddressForm;
