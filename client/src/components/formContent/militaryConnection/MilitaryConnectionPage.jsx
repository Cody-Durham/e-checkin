import React, { useContext, useEffect, useReducer, useState } from "react";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import FormContainer from "../../formComponents/FormContainer";
import MilitaryConnectedStudent from "./MilitaryConnectedStudent";
import MilitaryConnectDetails from "./MilitaryConnectDetails";
import FormReducer from "../../../utils/FormReducer";
import MilitaryConnectionSubmission from "./MilitaryConnectionSubmission";
import LoadingSvg from "../../loadingSvg/LoadingSvg";
import StudentInfoDao from "../../../dao/StudentInfoDao";
import {
    ChangeSelection,
    IsComplete
} from "../../formComponents/SpecialPageCompletion";
import T from "../../translations/Translations";

/**
 * Page containing the Military Connection form
 * @name MilitaryConnectionPage
 * @return {JSX.Element}
 * @constructor
 */
const MilitaryConnectionPage = () => {
    const { state } = useContext(GlobalContext);
    const {
        currentPage,
        guardianStudentMap,
        mapId,
        pageCompletionDto,
        selectedValuesDto,
        token
    } = state || {};

    const initialFormState = {
        endDate: "",
        militaryBranch: "",
        militaryConnection: "",
        militaryStatus: "",
        startDate: ""
    };
    const [formState, formDispatch] = useReducer(FormReducer, initialFormState);

    const [loader, setLoader] = useState(false);
    const [changeDetected, setChangeDetected] = useState(false);
    const [connectionFlag, setConnectionFlag] = useState(true);
    const [militaryConnectionDto, setMilitaryConnectionDto] = useState(null);
    const [militaryReceived, setMilitaryReceived] = useState(true);

    const militaryP2Title = T({ key: "MilitaryCon_p2_header" });
    /**
     * Controlled form input handler
     * @name handleOnChange
     * @param e
     */
    const handleOnChange = (e) => {
        const { checked, name, value } = e.target;

        if (IsComplete({ currentPage, pageCompletionDto })) {
            setChangeDetected(true);

            return false;
        }

        if (name === "militaryConnection" && checked) {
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
            payload: value
        });

        return true;
    };

    /**
     * get MILITARY CONNECTION details
     */
    useEffect(() => {
        if (token && !militaryConnectionDto && !connectionFlag) {
            if (militaryReceived) {
                setMilitaryReceived(false);
                const options = {
                    action: "guardianMilitaryConnectionRead",
                    personId: guardianStudentMap.guardianPersonId,
                    setResults: setMilitaryConnectionDto,
                    token
                };
                StudentInfoDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;
                        if (payload) {
                            const {
                                endDate,
                                militaryBranch,
                                militaryStatus,
                                startDate
                            } = payload;

                            const startDateArray =
                                startDate && startDate.split("T");
                            const myStartDate = startDateArray.length
                                ? startDateArray[0]
                                : "";
                            const endDateArray = endDate && endDate.split("T");
                            const myEndDate = endDateArray
                                ? endDateArray[0]
                                : "";
                            const updateFormState = {
                                militaryConnection:
                                    formState.militaryConnection,
                                startDate: myStartDate,
                                endDate: myEndDate,
                                militaryStatus,
                                militaryBranch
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
        connectionFlag,
        formState,
        guardianStudentMap,
        mapId,
        militaryConnectionDto,
        militaryReceived,
        token
    ]);

    /**
     * Grab the volunteerAgreement Selected Value and re-init the formState
     */
    useEffect(() => {
        if (selectedValuesDto && connectionFlag) {
            const match = selectedValuesDto.filter(
                (dto) => dto.optionType === "MILITARY_CONNECTION_VALUE"
            );
            if (match.length) {
                const updateFormState = {
                    militaryConnection: match[0].value,
                    startDate: "",
                    endDate: "",
                    militaryStatus: "",
                    militaryBranch: ""
                };
                formDispatch({
                    type: "reset",
                    payload: updateFormState
                });
            }
            setConnectionFlag(false);
        }
    }, [connectionFlag, selectedValuesDto]);

    return (
        <>
            <FormContainer title={T({ key: "MilitaryCon_p1_header" })}>
                <MilitaryConnectedStudent
                    formState={formState}
                    handleOnChange={handleOnChange}
                />
            </FormContainer>

            {formState.militaryConnection === "Y" && (
                <FormContainer title={militaryP2Title}>
                    <MilitaryConnectDetails
                        formState={formState}
                        handleOnChange={handleOnChange}
                    />
                </FormContainer>
            )}
            {changeDetected && (
                <ChangeSelection setChangeDetected={setChangeDetected} />
            )}
            <MilitaryConnectionSubmission
                formState={formState}
                setLoader={setLoader}
                setMilitaryConnectionDto={setMilitaryConnectionDto}
            />
            {loader && <LoadingSvg />}
        </>
    );
};

export default MilitaryConnectionPage;
