import React, { useContext, useEffect, useReducer, useState } from "react";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import RadioButton from "../../formComponents/RadioButton";
import FormReducer from "../../../utils/FormReducer";
import EmailInput from "../../formInputs/EmailInputs/EmailInput";
import CommunicationPreferenceSubmission from "./CommunicationPreferenceSubmission";
import StudentInfoDao from "../../../dao/StudentInfoDao";
import {
    ChangeSelection,
    IsComplete
} from "../../formComponents/SpecialPageCompletion";
import T from "../../translations/Translations";

/**
 * Display the Communications Preference radio form
 * @name CommunicationPreference
 * @return {JSX.Element}
 * @constructor
 */
const CommunicationPreference = () => {
    const { state } = useContext(GlobalContext);
    const {
        currentPage,
        guardianStudentMap,
        mapId,
        pageCompletionDto,
        selectedValuesDto,
        studentInfoDto,
        token
    } = state || {};

    /**
     *
     * @type {{communicationPreference: string, communicationEmail: string}}
     */
    const initialFormState = {
        communicationPreference: "E",
        communicationEmail: ""
    };

    const [formState, formDispatch] = useReducer(FormReducer, initialFormState);

    const [changeDetected, setChangeDetected] = useState(false);
    const [individualDto, setIndividualDto] = useState(null);
    const [individualReceived, setIndividualReceived] = useState(true);

    /**
     * handle checkbox changes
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

        let myVal = value;
        if (name === "communicationPreference") {
            myVal = checked ? "P" : "E";
        }
        formDispatch({
            type: "text",
            field: name,
            payload: myVal
        });

        return true;
    };

    /**
     * on pageload filter through selected values dto and dispatch a new value (updateFormState) if no selected values exist
     */
    useEffect(() => {
        if (selectedValuesDto) {
            const match = selectedValuesDto.filter(
                (dto) => dto.optionType === "COMMUNICATION_PREFERENCE"
            );
            if (match.length) {
                const updateFormState = {
                    communicationPreference: match[0].value,
                    communicationEmail: formState.communicationEmail
                };
                formDispatch({
                    type: "reset",
                    payload: updateFormState
                });
            }
        }
    }, [formState.communicationEmail, selectedValuesDto]);

    /**
     * grab the individualDto and get their email address
     */
    useEffect(() => {
        if (!individualDto) {
            if (individualReceived) {
                setIndividualReceived(false);
                const options = {
                    action: "studentInfoIndividualPersonRead", // action set in studentInfoDao
                    personId: guardianStudentMap.guardianPersonId,
                    mapId,
                    setResults: setIndividualDto,
                    token
                };
                StudentInfoDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;
                        if (payload) {
                            const { email, secondaryEmail } = payload;
                            let userEmail = "";
                            if (email && email.length) {
                                userEmail = email;
                            } else if (
                                secondaryEmail &&
                                secondaryEmail.length
                            ) {
                                userEmail = secondaryEmail;
                            }
                            const updateFormState = {
                                communicationPreference:
                                    formState.communicationPreference,
                                communicationEmail: userEmail
                            };
                            formDispatch({
                                type: "reset",
                                payload: updateFormState
                            });
                        }
                    }
                });
            }
        }
    }, [
        formState.communicationPreference,
        guardianStudentMap.guardianPersonId,
        individualDto,
        individualReceived,
        mapId,
        token
    ]);

    return (
        <form>
            <section>
                <p>
                    <strong>{T({ key: "Communication_p1_s1" })}</strong>
                </p>
                <p>
                    <strong>{T({ key: "Communication_p1_s2" })}</strong>
                </p>
            </section>
            <br />
            <section>
                <div>
                    <u>
                        <strong>{T({ key: "Communication_p1_s3" })}</strong>
                    </u>
                </div>
                <div className="d-flex mt-3 mb-3">
                    <RadioButton
                        checked={formState.communicationPreference === "P"}
                        className="check-small-label ms-2"
                        handleOnChange={handleOnChange}
                        id="preference"
                        label={`${T({ key: "Communication_p1_s4" })} ${
                            studentInfoDto.firstName
                        } ${studentInfoDto.lastName}`}
                        name="communicationPreference"
                        type="checkbox"
                        value="P"
                    />
                </div>
            </section>
            <EmailInput
                className=" mt-4 mb-4"
                handleOnChange={handleOnChange}
                id="communicationEmail"
                label={T({ key: "PU_i_PrimaryE" })}
                name="communicationEmail"
                value={formState.communicationEmail}
            />
            {changeDetected && (
                <ChangeSelection setChangeDetected={setChangeDetected} />
            )}
            <CommunicationPreferenceSubmission
                formState={formState}
                individualDto={individualDto}
            />
        </form>
    );
};

export default CommunicationPreference;
