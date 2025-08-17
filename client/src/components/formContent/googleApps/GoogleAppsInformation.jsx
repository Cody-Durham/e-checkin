import React from "react";
import T from "../../translations/Translations";

const GoogleAppsInformation = () => {
    return (
        <>
            <section>
                {T({ key: "GoogleApps_p1_s1" })}
                {T({ key: "GoogleApps_p1_s2" })}
            </section>

            <section>
                <div>{T({ key: "GoogleApps_p1_s3_header" })}</div>
                {T({ key: "GoogleApps_p1_s3" })}
            </section>

            <section>
                <div>{T({ key: "GoogleApps_p1_s4_header" })}</div>
                {T({ key: "GoogleApps_p1_s4" })}
            </section>

            <section>
                <div>{T({ key: "GoogleApps_p1_s5_header" })}</div>
                {T({ key: "GoogleApps_p1_s5" })}
            </section>

            <section className="mb-4">
                <div>{T({ key: "GoogleApps_p1_s6_header" })}</div>
                {T({ key: "GoogleApps_p1_s6" })}
            </section>
        </>
    );
};

export default GoogleAppsInformation;
