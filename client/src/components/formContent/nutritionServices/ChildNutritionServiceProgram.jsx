import React from "react";
import T from "../../translations/Translations";

const ChildNutritionServiceProgram = () => {
    return (
        <>
            <section>{T({ key: "Nutrition_p1_s1" })}</section>
            <section>{T({ key: "Nutrition_p1_s2" })}</section>
            <section>{T({ key: "Nutrition_p1_s3" })}</section>
            <section>{T({ key: "Nutrition_p1_s4" })}</section>
            <section>{T({ key: "Nutrition_p1_s5" })}</section>
            <section>{T({ key: "Nutrition_p1_s6" })}</section>
            <section className="mb-4">{T({ key: "Nutrition_p1_s7" })}</section>
        </>
    );
};

export default ChildNutritionServiceProgram;
