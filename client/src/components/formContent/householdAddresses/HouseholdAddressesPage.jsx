import React, { useContext, useEffect, useReducer, useState } from "react";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import FormContainer from "../../formComponents/FormContainer";
import LoadingSvg from "../../loadingSvg/LoadingSvg";
import AddNewPrimaryHouseholdAddressForm from "./AddNewPrimaryHouseholdAddressForm";
import AddSecondaryMailingAddressForm from "./AddSecondaryMailingAddressForm";
import EcheckinDao from "../../../dao/EcheckinDao";
import EditHouseholdPhone from "./EditHouseholdPhone";
import DialogDraggable from "../../dialog/DialogDraggable";
import FormReducer from "../../../utils/FormReducer";
import {
    PRIMARY,
    PRIMARY_AND_MAILING,
    SECONDARY_MAILING
} from "../../../const/AddressTypeConst";
import PendingAddressTable from "./PendingAddressTable";
import PrimaryAddressTable from "./PrimaryAddressTable";
import SecondaryAddressTable from "./SecondaryAddressTable";
import TableTitle from "../../table/TableTitle";
import TitleBarButton from "../../formInputs/buttons/TitleBarButton";
import T from "../../translations/Translations";

import "../../../styles/HouseholdAddressPage.scss";

/**
 * Display the Guardian Household Addresses Page
 * @name HouseholdAddressesPage
 * @return {JSX.Element}
 */
const HouseholdAddressesPage = () => {
    const { state } = useContext(GlobalContext);
    const { additionalDetailsDto, householdDto, mapId, token, username } =
        state || {};

    /**
     * @name initialPrimaryFormState
     * @type {{streetPrefix: string, zipCode: string, streetName: string, streetNumber: string, city: string, streetSuffix: string, state: string, apartment: string, streetDirection: string}}
     */
    const initialPrimaryFormState = {
        addressType: "",
        apartment: "",
        city: "",
        poBoxFlag: false,
        state: "",
        streetDirection: "",
        streetNumber: "",
        streetName: "",
        streetPrefix: "",
        streetSuffix: "",
        zipCode: ""
    };

    /**
     * @name initialSecondaryFormState
     * @type {{streetPrefix: string, zipCode: string, streetName: string, streetNumber: string, city: string, streetSuffix: string, state: string, apartment: string, streetDirection: string}}
     */
    const initialSecondaryFormState = {
        addressType: SECONDARY_MAILING,
        apartment: "",
        city: "",
        poBoxFlag: "false",
        state: "",
        streetDirection: "",
        streetName: "",
        streetNumber: "",
        streetPrefix: "",
        streetSuffix: "",
        zipCode: ""
    };

    /**
     * Register states for the forms that appear in this page
     */
    const [primaryFormState, primaryDispatch] = useReducer(
        FormReducer,
        initialPrimaryFormState
    );
    const [secondaryFormState, secondaryDispatch] = useReducer(
        FormReducer,
        initialSecondaryFormState
    );

    const [addressPendingFlag, setAddressPendingFlag] = useState(true);
    const [editPhone, setEditPhone] = useState(false);
    const [loader, setLoader] = useState(false);
    const [open, setOpen] = useState("false");
    const [por, setPor] = useState(null);
    const [porFlag, setPorFlag] = useState(true);
    const [priAddressDto, setPriAddressDto] = useState(null);
    const [priPendingDto, setPriPendingDto] = useState(null);
    const [priPendingFlag, setPriPendingFlag] = useState(true);
    const [secAddressDto, setSecAddressDto] = useState(null);
    const [secPendingDto, setSecPendingDto] = useState(null);
    const [secPendingFlag, setSecPendingFlag] = useState(true);
    const [updateFlag, setUpdateFlag] = useState(true);

    // this is the header values passed into the form container
    const primaryHouseholdHeader =
        `${T({ key: "HouseholdAddresses_p1_header" })}: ${
            householdDto.householdName
        }` || "";
    const secondaryHouseholdHeader =
        T({ key: "HouseholdAddresses_p2_header" }) || "";
    const primaryChangeRequestHeader =
        T({ key: "HouseholdAddress_p1_PrimaryAddressChange" }) || "";
    const secondaryChangeRequestHeader =
        T({ key: "HouseholdAddress_p2_SecondaryAddressChange" }) || "";
    const editHouseholdPhoneHeader = T({ key: "PU_edit_header_HP" }) || "";

    /**
     * Close the one and only dialog and tell the table to update its contents
     * @name closeDialog
     */
    const closeDialog = () => {
        setEditPhone(false);
        setOpen("false");
        setUpdateFlag(true);
    };

    /**
     * Create the AddressChangeRequestDto
     * @name createAddressChangeDto
     * @param type
     * @return {{lastUpdatedBy: *, zipCode: (string|*|string), notes: string, city: (Document.city|string|string|*|string), streetNumber: (string|*|string), addressType, poBoxFlag: boolean, streetDirection: (string|*|string), streetPrefix: (string|*|string), streetName: (string|*|string), addressIcFlag: boolean, parentContactedDate: string, createdBy: *, mapId: *, streetSuffix: (string|*|string), state: string, apartment: (string|*|string)}}
     */
    const createAddressChangeDto = (type) => {
        let tmpDto = null;
        const tmpFormState =
            type === SECONDARY_MAILING ? secondaryFormState : primaryFormState;
        if (type !== SECONDARY_MAILING && priPendingDto) {
            tmpDto = priPendingDto;
        } else if (type === SECONDARY_MAILING && secPendingDto) {
            tmpDto = secPendingDto;
        }
        if (tmpDto) {
            tmpDto.additionalDetailsDto = additionalDetailsDto;
            tmpDto.addressIcFlag = false;
            tmpDto.addressType = type;
            tmpDto.apartment = tmpFormState.apartment.toUpperCase();
            tmpDto.city = tmpFormState.city.toUpperCase();
            tmpDto.lastUpdatedBy = username;
            tmpDto.parentContactedDate = null;
            tmpDto.poBoxFlag = tmpFormState.poBoxFlag || false;
            tmpDto.state = tmpFormState.state;
            tmpDto.streetDirection = tmpFormState.streetDirection.toUpperCase();
            tmpDto.streetName = tmpFormState.streetName.toUpperCase();
            tmpDto.streetNumber = tmpFormState.streetNumber.toUpperCase();
            tmpDto.streetPrefix = tmpFormState.streetPrefix.toUpperCase();
            tmpDto.streetSuffix = tmpFormState.streetSuffix.toUpperCase();
            tmpDto.zipCode = tmpFormState.zipCode;

            return tmpDto;
        }

        return {
            additionalDetailsDto,
            addressIcFlag: false,
            addressType: type,
            apartment: tmpFormState.apartment.toUpperCase(),
            city: tmpFormState.city.toUpperCase(),
            createdBy: username,
            lastUpdatedBy: username,
            mapId,
            notes: "",
            parentContactedDate: null,
            poBoxFlag:
                type === SECONDARY_MAILING ? tmpFormState.poBoxFlag : false,
            state: tmpFormState.state,
            streetDirection: tmpFormState.streetDirection
                ? tmpFormState.streetDirection.toUpperCase()
                : "",
            streetName: tmpFormState.streetName
                ? tmpFormState.streetName.toUpperCase()
                : "",
            streetNumber: tmpFormState.streetNumber
                ? tmpFormState.streetNumber.toUpperCase()
                : "",
            streetPrefix: tmpFormState.streetPrefix
                ? tmpFormState.streetPrefix.toUpperCase()
                : "",
            streetSuffix: tmpFormState.streetSuffix
                ? tmpFormState.streetSuffix.toUpperCase()
                : "",
            zipCode: tmpFormState.zipCode
        };
    };

    /**
     * Configure a button component to open an address creation/edit form
     * @name getButtonComponent
     * @param {func} eventHandler
     * @param {string} id
     * @param {string} label
     * @return {JSX.Element}
     */
    const getButtonComponent = (eventHandler, id, label) => {
        if (
            (!priPendingDto && id === "primaryAddressCreate") ||
            (!secPendingDto && id === "secondaryAddressCreate")
        ) {
            return (
                <TitleBarButton
                    handleOnChange={eventHandler}
                    id={id}
                    label={label}
                />
            );
        }

        return null;
    };

    const showForm = (id) => {
        document.getElementById(id).classList.remove("hidden");
    };

    const hideForm = (e, id) => {
        if (
            e.type.toLowerCase() === "click" ||
            (e.type.toLowerCase() === "keydown" &&
                e.key?.toLowerCase() === "enter")
        ) {
            document.getElementById(id).classList.add("hidden");
        }
    };
    /**
     * Event handler for all add/update buttons on the page
     * @name handleClick
     * @param {string} id
     */
    const handleClick = (e, id) => {
        if (
            e.type.toLowerCase() === "click" ||
            (e.type.toLowerCase() === "keydown" &&
                e.key?.toLowerCase() === "enter")
        ) {
            if (id === "primaryAddressCreate") {
                showForm("primary-address-form-container");
            }
            if (id === "secondaryAddressCreate") {
                showForm("secondary-address-form-container");
            }
        }
    };

    /**
     * @name handlePrimarySubmit
     * @param {{}} e
     */
    const handlePrimarySubmit = (e) => {
        e.preventDefault();
        const primaryForm = e.target.form;
        const checkStatus = primaryForm.checkValidity();
        primaryForm.reportValidity();
        if (checkStatus) {
            const addressType =
                primaryFormState.addressType === PRIMARY_AND_MAILING
                    ? PRIMARY_AND_MAILING
                    : PRIMARY;
            const dto = createAddressChangeDto(addressType);
            const action = priPendingDto
                ? "addressChangeUpdate"
                : "addressChangeCreate";
            const options = {
                action,
                addressChangeDto: dto,
                key: dto.key,
                setLoader,
                setResults: setPriPendingDto,
                subject: "Address Change Request",
                token
            };
            EcheckinDao(options).then(() => {
                setPriPendingFlag(true);
                hideForm(e, "primary-address-form-container");
            });
        }
    };

    /**
     * Create or Update a Secondary Mailing Address
     * @name handleSecondarySubmit
     * @param {{}} e
     */
    const handleSecondarySubmit = (e) => {
        e.preventDefault();
        if (
            e.type.toLowerCase() === "click" ||
            (e.type.toLowerCase() === "keydown" &&
                e.key?.toLowerCase() === "enter")
        ) {
            const secondaryForm = e.target.form;
            const checkStatus = secondaryForm.checkValidity();
            secondaryForm.reportValidity();
            if (checkStatus) {
                const dto = createAddressChangeDto(SECONDARY_MAILING);
                const action = secPendingDto
                    ? "addressChangeUpdate"
                    : "addressChangeCreate";
                const options = {
                    action,
                    addressChangeDto: dto,
                    key: dto.key || null,
                    setLoader,
                    setResults: setSecPendingDto,
                    subject: "Address Change Request",
                    token
                };
                EcheckinDao(options).then(() => {
                    // setSecPendingDto(null);
                    setSecPendingFlag(true);
                    hideForm(e, "secondary-address-form-container");
                });
            }
        }
    };

    /**
     * If there are no data for a table, do not show it
     * @name showTable
     * @param {string} table
     * @return {boolean|unknown}
     */
    const showTable = (table) => {
        if (table === "primary") {
            return priAddressDto && Object.keys(priAddressDto).length > 0;
        }
        if (table === "priPending") {
            return priPendingDto && Object.keys(priPendingDto).length > 0;
        }
        if (table === "secondary") {
            return secAddressDto && Object.keys(secAddressDto).length > 0;
        }
        if (table === "secPending") {
            return secPendingDto && Object.keys(secPendingDto).length > 0;
        }

        return false;
    };

    /**
     * If we do not have the primaryAddressDto, go get it
     * Otherwise, if we do not have the table columns, get them
     */
    useEffect(() => {
        if (householdDto) {
            const { primaryAddressDto, secondaryMailingAddressDto } =
                householdDto;
            if (primaryAddressDto) {
                setPriAddressDto(primaryAddressDto);
            }
            if (secondaryMailingAddressDto) {
                setSecAddressDto(secondaryMailingAddressDto);
            }
        }
    }, [householdDto]);

    /**
     * If we have a pending primary address set the formState
     */
    useEffect(() => {
        if (priPendingDto) {
            const priPendingFormState = {
                addressType: priPendingDto.addressType,
                apartment: priPendingDto.apartment,
                city: priPendingDto.city,
                state: priPendingDto.state,
                streetDirection: priPendingDto.streetDirection,
                streetName: priPendingDto.streetName,
                streetNumber: priPendingDto.streetNumber,
                streetPrefix: priPendingDto.streetPrefix,
                streetSuffix: priPendingDto.streetSuffix,
                zipCode: priPendingDto.zipCode
            };
            primaryDispatch({
                type: "reset",
                payload: priPendingFormState
            });
        }
    }, [priPendingDto]);

    useEffect(() => {
        if (secPendingDto) {
            const secPendingFormState = {
                apartment: secPendingDto.apartment,
                city: secPendingDto.city,
                poBoxFlag: secPendingDto.poBoxFlag ? "true" : "false",
                state: secPendingDto.state,
                streetNumber: secPendingDto.streetNumber,
                streetPrefix: secPendingDto.streetPrefix,
                streetName: secPendingDto.streetName,
                streetSuffix: secPendingDto.streetSuffix,
                streetDirection: secPendingDto.streetDirection,
                zipCode: secPendingDto.zipCode
            };
            secondaryDispatch({
                type: "reset",
                payload: secPendingFormState
            });
        }
    }, [secPendingDto]);

    /**
     * Try to retrieve the primary address change request - but only once
     * (they may not have made one)
     */
    useEffect(() => {
        if (addressPendingFlag && token && !priPendingDto) {
            setAddressPendingFlag(false);
            const options = {
                action: "addressChangeByMapIdRead",
                mapId,
                token
            };
            EcheckinDao(options).then((response) => {
                if (response) {
                    const { payload } = response.data;
                    if (payload.length) {
                        const match = payload.filter(
                            (dto) =>
                                dto.addressType === PRIMARY ||
                                dto.addressType === PRIMARY_AND_MAILING
                        );
                        if (match.length) {
                            setPriPendingDto(match[0]);
                        }
                        const match2 = payload.filter(
                            (dto) => dto.addressType === SECONDARY_MAILING
                        );
                        if (match2.length) {
                            setSecPendingDto(match2[0]);
                        }
                    }
                }
            });
        }
    }, [addressPendingFlag, priPendingDto, mapId, token]);

    /**
     * Try to retrieve a POR - but only once (they may not have uploaded one)
     */
    useEffect(() => {
        if (porFlag && token && !por) {
            setPorFlag(false);
            const options = {
                action: "porRead",
                mapId,
                setResults: setPor,
                token
            };
            EcheckinDao(options).then();
        }
    }, [mapId, por, porFlag, token]);

    /**
     * If the editPhone flag is triggered, open the edit phone dialog
     */
    useEffect(() => {
        if (editPhone) {
            setOpen("phone-form-dialog");
        }
    }, [editPhone]);

    if (householdDto) {
        return (
            <>
                <FormContainer
                    buttonComponent={getButtonComponent(
                        handleClick,
                        "primaryAddressCreate",
                        // "Add NEW Primary Address"
                        T({ key: "Household_p1_header_button" })
                    )}
                    title={primaryHouseholdHeader}
                >
                    <div className="dialogue-bold">
                        {T({ key: "HouseholdAddresses_p1_s1" })}
                    </div>
                    <br />
                    {showTable("primary") && (
                        <PrimaryAddressTable
                            handleClick={handleClick}
                            householdPhone={householdDto.householdPhone}
                            open={open}
                            priAddressDto={priAddressDto}
                            setEditPhone={setEditPhone}
                            setOpen={setOpen}
                            setUpdateFlag={setUpdateFlag}
                            updateFlag={updateFlag}
                        />
                    )}
                    {showTable("priPending") && (
                        <>
                            <TableTitle title={primaryChangeRequestHeader} />
                            <PendingAddressTable
                                addressDto={priPendingDto}
                                classNames="address-table"
                                flag={priPendingFlag}
                                handleClick={handleClick}
                                id="priPendingAddressTable"
                                setFlag={setPriPendingFlag}
                            />
                        </>
                    )}
                    <div className="hidden" id="primary-address-form-container">
                        <AddNewPrimaryHouseholdAddressForm
                            dispatch={primaryDispatch}
                            formState={primaryFormState}
                            handleClose={hideForm}
                            handleSubmit={handlePrimarySubmit}
                            por={por}
                            setPor={setPor}
                        />
                    </div>
                </FormContainer>
                <FormContainer
                    buttonComponent={getButtonComponent(
                        handleClick,
                        "secondaryAddressCreate",
                        // "Add Secondary Mailing Address"
                        T({ key: "Household_p2_header_button" })
                    )}
                    title={secondaryHouseholdHeader}
                >
                    <div className="dialogue-bold">
                        {T({ key: "HouseholdAddresses_p2_s1" })}
                    </div>
                    <br />
                    {showTable("secondary") && (
                        <SecondaryAddressTable
                            addressDto={secAddressDto}
                            classNames="address-table"
                            handleClick={handleClick}
                            id="secondaryAddressTable"
                        />
                    )}
                    {showTable("secPending") && (
                        <>
                            <TableTitle title={secondaryChangeRequestHeader} />
                            <PendingAddressTable
                                addressDto={secPendingDto}
                                classNames="address-table"
                                flag={secPendingFlag}
                                handleClick={handleClick}
                                id="secPendingAddressTable"
                                setFlag={setSecPendingFlag}
                            />
                        </>
                    )}
                    <div
                        className="hidden"
                        id="secondary-address-form-container"
                    >
                        <AddSecondaryMailingAddressForm
                            dispatch={secondaryDispatch}
                            formState={secondaryFormState}
                            handleClose={hideForm}
                            handleSubmit={handleSecondarySubmit}
                        />
                    </div>
                </FormContainer>
                <DialogDraggable
                    id="phone-form-dialog"
                    maxWidth="sm"
                    open={open}
                    setOpen={setOpen}
                    titleName={editHouseholdPhoneHeader}
                >
                    <EditHouseholdPhone
                        closeDialog={closeDialog}
                        householdDto={householdDto}
                    />
                </DialogDraggable>
                {loader && <LoadingSvg />}
            </>
        );
    }

    return <LoadingSvg />;
};

export default HouseholdAddressesPage;
