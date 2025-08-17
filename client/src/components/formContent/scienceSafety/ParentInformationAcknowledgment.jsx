import React from "react";
import T from "../../translations/Translations";

const ParentInformationAcknowledgment = () => {
    return (
        <>
            <section>{T({ key: "Science_p1_s1" })}</section>
            <section className="mb-4">{T({ key: "Science_p1_s2" })}</section>
        </>
    );
};

export default ParentInformationAcknowledgment;
