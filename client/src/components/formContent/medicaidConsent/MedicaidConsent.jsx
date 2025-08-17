import React from "react";
import T from "../../translations/Translations";

/**
 * This is returning the content for the specific page
 * @name MedicaidConsent
 * @return {JSX.Element}
 */
const MedicaidConsent = () => {
    return (
        <>
            <section className="mb-3">
                {T({ key: "Medicaid_p1_s1_link" })}
            </section>
            <section>
                <div>{T({ key: "Medicaid_p1_s1_header" })}</div>
                {T({ key: "Medicaid_p1_s1" })}
                {T({ key: "Medicaid_p1_s2" })}
                {T({ key: "Medicaid_p1_s3" })}
            </section>
            <section>
                {T({ key: "Medicaid_p1_s4_header" })}
                {T({ key: "Medicaid_p1_s5" })}
            </section>
            <section>
                {T({ key: "Medicaid_p1_s6_header" })}
                {T({ key: "Medicaid_p1_s6" })}
            </section>
        </>
    );
};

export default MedicaidConsent;
