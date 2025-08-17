import React, { useReducer } from "react";

import Authorization from "./Authorization";
import FormContainer from "../../formComponents/FormContainer";
import FormReducer from "../../../utils/FormReducer";
import MedicaidConsent from "./MedicaidConsent";
import MedicaidConsentSubmission from "./MedicaidConsentSubmission";
import HealthInsuranceSupport from "./HealthInsuranceSupport";
import T from "../../translations/Translations";

const MedicaidConsentPage = () => {
    const initialFormState = {
        medicaidConsent: ""
    };

    const [formState, dispatch] = useReducer(FormReducer, initialFormState);

    return (
        <>
            <FormContainer title={T({ key: "Medicaid_p1_header" })}>
                <MedicaidConsent />
            </FormContainer>
            <FormContainer title={T({ key: "Medicaid_p2_header" })}>
                <Authorization dispatch={dispatch} formState={formState} />
            </FormContainer>
            <FormContainer title={T({ key: "Medicaid_p3_header" })}>
                <HealthInsuranceSupport />
            </FormContainer>
            <div className="ms-4 ps-2 mt-2 mb-4">
                {T({ key: "Medicaid_NOTE" })}
            </div>
            <MedicaidConsentSubmission formState={formState} />
        </>
    );
};

export default MedicaidConsentPage;
