import React from "react";
import FormContainer from "../../formComponents/FormContainer";
import GoogleAppsInformation from "./GoogleAppsInformation";
import T from "../../translations/Translations";

const GoogleAppsPage = () => {
    return (
        <FormContainer title={T({ key: "GoogleApps_p1_header" })}>
            <GoogleAppsInformation />
        </FormContainer>
    );
};

export default GoogleAppsPage;
