import React from "react";
import T from "../../translations/Translations";

const ImportantNutritionInfo = () => {
    return (
        <>
            {T({ key: "Nutrition_p2_s0" })}
            <div className="mt-4">{T({ key: "Nutrition_p2_s1" })}</div>
            <div className="mt-4">{T({ key: "Nutrition_p2_s2" })}</div>
            <div className="mt-4">{T({ key: "Nutrition_p2_s3" })}</div>
            <hr />
            <div className="mt-4">{T({ key: "Nutrition_p2_s4" })}</div>
        </>
    );
};

export default ImportantNutritionInfo;
