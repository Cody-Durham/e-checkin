import React from "react";
import T from "../../translations/Translations";

const HomelessStudentAssistanceAct = () => {
    return (
        <>
            <section>
                <div>
                    <h6>{T({ key: "Residency_p1_s1" })}</h6>
                </div>
                <p>
                    <strong>{T({ key: "Residency_p1_s2" })}</strong>
                </p>
            </section>
            <section>
                <ul className="form-content-list">
                    <li>{T({ key: "Residency_p1_s3" })}</li>
                    <li>{T({ key: "Residency_p1_s4" })}</li>
                    <li>{T({ key: "Residency_p1_s5" })}</li>
                    <li>{T({ key: "Residency_p1_s6" })}</li>
                    <li>{T({ key: "Residency_p1_s7" })}</li>
                    <li>{T({ key: "Residency_p1_s8" })}</li>
                    <li>{T({ key: "Residency_p1_s9" })}</li>
                    <li>{T({ key: "Residency_p1_s10" })}</li>
                    <li>{T({ key: "Residency_p1_s11" })}</li>
                </ul>
                <p>
                    <strong>{T({ key: "Residency_p1_s12" })}</strong>
                </p>
            </section>
            <div>{T({ key: "Residency_p1_s13" })}</div>
            <h6 className="mt-5 mb-3">{T({ key: "Residency_p1_s14" })}</h6>
        </>
    );
};

export default HomelessStudentAssistanceAct;
