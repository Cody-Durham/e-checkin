import React, {
    useContext,
    useEffect,
    useMemo,
    useReducer,
    useState
} from "react";
import FormContainer from "../../formComponents/FormContainer";
import HomelessStudentAssistanceAct from "./HomelessStudentAssistanceAct";
import StudentResidency from "./StudentResidency";
import FormReducer from "../../../utils/FormReducer";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import EcheckinDao from "../../../dao/EcheckinDao";
import LoadingSvg from "../../loadingSvg/LoadingSvg";
import ResidencySubmission from "./ResidencySubmisison";
import {
    ChangeSelection,
    IsComplete
} from "../../formComponents/SpecialPageCompletion";
import T from "../../translations/Translations";

const ResidencyPage = () => {
    const { state } = useContext(GlobalContext);
    const { currentPage, pageCompletionDto, token } = state || {};
    const initialFormState = useMemo(() => {
        return {};
    }, []);

    const [formState, dispatch] = useReducer(FormReducer, initialFormState);

    const [changeDetected, setChangeDetected] = useState(false);
    const [open, setOpen] = useState("false");
    const [loader, setLoader] = useState(false);
    const [residencyCodesDto, setResidencyCodesDto] = useState(null);
    const [residencyCodesFlag, setResidencyCodesFlag] = useState(true);
    const [studentResidencyDto, setStudentResidencyDto] = useState(null);

    const handleOnChange = (e) => {
        const dialogArray = ["C", "D", "E", "F", "G"];
        const { checked, id, name, value } = e.target;

        if (IsComplete({ currentPage, pageCompletionDto })) {
            setChangeDetected(true);

            return false;
        }

        Object.keys(formState).forEach((key) => {
            initialFormState[key] = "false";
        });

        dispatch({
            type: "reset",
            payload: initialFormState
        });

        if (dialogArray.includes(id)) {
            setOpen("studentResidencyDialog");
        }

        if (checked) {
            dispatch({
                type: "text",
                field: name,
                payload: value
            });
        }

        return true;
    };

    /**
     * Getting the RESIDENCY CODES from Echeckin
     */
    useEffect(() => {
        if (!residencyCodesDto) {
            if (residencyCodesFlag) {
                setResidencyCodesFlag(false);
                const options = {
                    action: "residencyCodesRead",
                    retrieveAllFlag: true,
                    token
                };
                EcheckinDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;
                        setResidencyCodesDto(payload);
                        if (payload.length) {
                            payload.forEach((dto) => {
                                initialFormState[dto.key] = "false";
                            });
                            dispatch({
                                type: "reset",
                                payload: initialFormState
                            });
                        }
                        setResidencyCodesFlag(true);
                    }
                });
            }
        }
    }, [initialFormState, residencyCodesDto, residencyCodesFlag, token]);

    return (
        <>
            <FormContainer title={T({ key: "Residency_p1_header" })}>
                <HomelessStudentAssistanceAct />
            </FormContainer>
            <FormContainer title={T({ key: "Residency_p2_header" })}>
                <StudentResidency
                    dispatch={dispatch}
                    formState={formState}
                    handleOnChange={handleOnChange}
                    open={open}
                    residencyCodesDto={residencyCodesDto}
                    setChangeDetected={setChangeDetected}
                    setOpen={setOpen}
                    studentResidencyDto={studentResidencyDto}
                    setStudentResidencyDto={setStudentResidencyDto}
                />
            </FormContainer>
            {changeDetected && (
                <ChangeSelection setChangeDetected={setChangeDetected} />
            )}
            <ResidencySubmission
                formState={formState}
                setLoader={setLoader}
                studentResidencyDto={studentResidencyDto}
                setStudentResidencyDto={setStudentResidencyDto}
            />
            {loader && <LoadingSvg />}
        </>
    );
};

export default ResidencyPage;
