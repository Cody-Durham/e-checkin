import React, { useContext, useEffect, useReducer, useState } from "react";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import FormContainer from "../../formComponents/FormContainer";
import VolunteerOpportunities from "./VolunteerOpportunities";
import EcheckinDao from "../../../dao/EcheckinDao";
import RadioButton from "../../formComponents/RadioButton";
import FormReducer from "../../../utils/FormReducer";
import VolunteerSubmission from "./VolunteerSubmission";
import LoadingSvg from "../../loadingSvg/LoadingSvg";
import {
    ChangeSelection,
    IsComplete
} from "../../formComponents/SpecialPageCompletion";
import T from "../../translations/Translations";

/**
 * Page constructor for the volunteer opportunities form
 * @name VolunteerSelectionPage
 * @return {JSX.Element}
 * @constructor
 */
const VolunteerSelectionPage = () => {
    const { state } = useContext(GlobalContext);
    const { currentPage, mapId, pageCompletionDto, selectedValuesDto, token } =
        state || {};

    const initialFormState = {
        volunteerAgreement: "",
        dateOfBirth: "",
        licenseNumber: "",
        firstName: "",
        lastName: "",
        gender: ""
    };

    const [formState, formDispatch] = useReducer(FormReducer, initialFormState);

    const [changeDetected, setChangeDetected] = useState(false);
    const [loader, setLoader] = useState(false);
    const [noOptionsFlag, setNoOptionsFlag] = useState(true);
    const [parentVolunteerDto, setParentVolunteerDto] = useState(null);
    const [volunteerReceived, setVolunteerReceived] = useState(true);

    const volunteerP2Header = T({ key: "Volunteer_p2_header" }) || "";

    const handleOnChange = (e) => {
        const { checked, name, value } = e.target;

        if (IsComplete({ currentPage, pageCompletionDto })) {
            setChangeDetected(true);

            return false;
        }

        if (checked) {
            formDispatch({
                type: "text",
                field: name,
                payload: value
            });
        }

        return true;
    };

    /**
     * getting the PARENTS previous selections from Echeckin
     */
    useEffect(() => {
        if (token && !parentVolunteerDto) {
            if (volunteerReceived) {
                setVolunteerReceived(false);
                const options = {
                    action: "parentVolunteerByMapIdRead",
                    mapId,
                    retrieveAllFlag: true,
                    setResults: setParentVolunteerDto,
                    token
                };
                EcheckinDao(options).then();
            }
        }
    }, [mapId, parentVolunteerDto, token, volunteerReceived]);

    /**
     * Grab the volunteerAgreement Selected Value and re-init the formState
     */
    useEffect(() => {
        if (selectedValuesDto) {
            const match = selectedValuesDto.filter(
                (dto) => dto.optionType === "VOLUNTEER_VALUE"
            );
            if (match.length) {
                const updateFormState = {
                    volunteerAgreement: match[0].value,
                    dateOfBirth: "",
                    licenseNumber: "",
                    firstName: "",
                    lastName: "",
                    gender: ""
                };
                formDispatch({
                    type: "reset",
                    payload: updateFormState
                });
            }
        }
    }, [selectedValuesDto]);

    return (
        <>
            <FormContainer title={T({ key: "Volunteer_p1_header" })}>
                <div>
                    <strong>{T({ key: "Volunteer_p1_s1" })}</strong>
                </div>
                <section>
                    <br />
                    <div className="d-flex mb-3">
                        <RadioButton
                            checked={formState.volunteerAgreement === "Y"}
                            className="check-small-label ms-2"
                            handleOnChange={handleOnChange}
                            id="volunteerYes"
                            label={T({ key: "Volunteer_p1_Yes" })}
                            name="volunteerAgreement"
                            value="Y"
                        />
                    </div>
                    <div className=" mt-3 mb-3">
                        <RadioButton
                            checked={formState.volunteerAgreement === "N"}
                            className="check-small-label ms-2"
                            handleOnChange={handleOnChange}
                            id="volunteerNo"
                            label={T({ key: "Volunteer_p1_No" })}
                            name="volunteerAgreement"
                            value="N"
                        />
                    </div>
                </section>
                <p>
                    <strong>
                        <u>{T({ key: "Volunteer_p1_s2" })}</u>
                    </strong>
                </p>
                <section className="mt-4">
                    <div>
                        <strong>{T({ key: "Volunteer_p1_s3_header" })}</strong>
                    </div>
                    <p>{T({ key: "Volunteer_p1_s3" })}</p>
                </section>
                <section className="mt-4">
                    <div>
                        <strong>{T({ key: "Volunteer_p1_s4_header" })}</strong>
                    </div>
                    <p>{T({ key: "Volunteer_p1_s4" })}</p>
                </section>
                <section className="mt-4">
                    <p>
                        <strong>
                            <u>{T({ key: "Volunteer_p1_s5" })}</u>
                        </strong>
                    </p>
                    <div className="dialogue-bold">
                        {T({ key: "Volunteer_p1_s6" })}
                    </div>
                </section>
            </FormContainer>
            {formState.volunteerAgreement === "Y" && parentVolunteerDto && (
                <FormContainer title={volunteerP2Header}>
                    <VolunteerOpportunities
                        formDispatch={formDispatch}
                        formState={formState}
                        parentVolunteerDto={parentVolunteerDto}
                        setChangeDetected={setChangeDetected}
                        setNoOptionsFlag={setNoOptionsFlag}
                    />
                </FormContainer>
            )}
            {changeDetected && (
                <ChangeSelection setChangeDetected={setChangeDetected} />
            )}
            <VolunteerSubmission
                formState={formState}
                noOptionsFlag={noOptionsFlag}
                setLoader={setLoader}
                setParentVolunteerDto={setParentVolunteerDto}
            />
            {loader && <LoadingSvg />}
        </>
    );
};

export default VolunteerSelectionPage;
