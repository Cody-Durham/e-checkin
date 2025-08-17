import React from "react";
import T from "../../translations/Translations";

const StudentResidencyDialog = () => {
    return (
        <>
            <div className="dialog-content-name">
                {T({ key: "Residency_SR_PU_s1" })}
            </div>
            <br />
            <section>
                <p>{T({ key: "Residency_SR_PU_s2" })}</p>
                <br />
                <p>{T({ key: "Residency_SR_PU_s3" })}</p>
            </section>
        </>
    );
};

export default StudentResidencyDialog;
