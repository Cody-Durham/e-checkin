import React from "react";
import T from "../../translations/Translations";

const RaceDialog = () => {
    return (
        <>
            <div className="dialog-content-name">
                {T({ key: "Race_Q_Prefer_PU_s1" })}
            </div>
            <section>
                <p className="dialogue-bold">
                    {T({ key: "Race_Q_Prefer_PU_s2" })}
                </p>
            </section>
        </>
    );
};

export default RaceDialog;
