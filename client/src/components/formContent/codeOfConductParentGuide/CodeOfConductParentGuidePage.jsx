import React from "react";
import FormContainer from "../../formComponents/FormContainer";
import CodeOfConductParentGuideSubmission from "./CodeOfConductParentGuideSubmission";
import T from "../../translations/Translations";

/**
 * @name CodeOfConductParentGuidePage
 * @return {JSX.Element}
 * @constructor
 */
const CodeOfConductParentGuidePage = () => {
    return (
        <>
            <FormContainer title={T({ key: "Code_p1_header" })}>
                <section>{T({ key: "Code_p1_s1" })}</section>
                <section>{T({ key: "Code_p1_s2_header" })}</section>
                <section>{T({ key: "Code_p1_s2" })}</section>
                <section className="mb-4">{T({ key: "Code_p1_link" })}</section>
            </FormContainer>
            <FormContainer title={T({ key: "Code_p2_header" })}>
                <section>{T({ key: "Code_p2_s1" })}</section>
                <section>{T({ key: "Code_p2_s2_header" })}</section>
                <section>{T({ key: "Code_p2_s2" })}</section>
                <section className="mb-4">{T({ key: "Code_p2_link" })}</section>
                <CodeOfConductParentGuideSubmission />
            </FormContainer>
        </>
    );
};

export default CodeOfConductParentGuidePage;
