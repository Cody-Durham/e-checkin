import React from "react";
import FormContainer from "../../formComponents/FormContainer";
import ParentInformationAcknowledgment from "./ParentInformationAcknowledgment";
import T from "../../translations/Translations";

const ScienceSafetyPage = () => {
    return (
        <FormContainer title={T({ key: "Science_p1_header" })}>
            <ParentInformationAcknowledgment />
        </FormContainer>
    );
};

export default ScienceSafetyPage;
