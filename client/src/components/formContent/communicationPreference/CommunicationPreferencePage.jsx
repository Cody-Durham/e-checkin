import React from "react";
import FormContainer from "../../formComponents/FormContainer";
import CommunicationPreference from "./CommunicationPreference";
import T from "../../translations/Translations";

/**
 * @name CommunicationPreferencePage
 * @return {JSX.Element}
 * @constructor
 */
const CommunicationPreferencePage = () => {
    return (
        <FormContainer title={T({ key: "Communication_p1_header" })}>
            <CommunicationPreference />
        </FormContainer>
    );
};

export default CommunicationPreferencePage;
