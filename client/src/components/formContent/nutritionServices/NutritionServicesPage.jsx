import React from "react";
import FormContainer from "../../formComponents/FormContainer";
import ChildNutritionServiceProgram from "./ChildNutritionServiceProgram";
import DietaryRestrictions from "./DietaryRestrictions";
import ImportantNutritionInfo from "./ImportantNutritionInfo";
import T from "../../translations/Translations";

const NutritionServicesPage = () => {
    return (
        <>
            <FormContainer title={T({ key: "Nutrition_p1_header" })}>
                <ChildNutritionServiceProgram />
            </FormContainer>
            <FormContainer title={T({ key: "Nutrition_p2_header" })}>
                <ImportantNutritionInfo />
            </FormContainer>
            <FormContainer title={T({ key: "Nutrition_p3_header" })}>
                <DietaryRestrictions />
            </FormContainer>
        </>
    );
};

export default NutritionServicesPage;
