import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import RadioButton from "../../formComponents/RadioButton";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import {
    ChangeSelection,
    IsComplete
} from "../../formComponents/SpecialPageCompletion";
import T from "../../translations/Translations";

import "../../../styles/global/globalStyles.scss";

/**
 * This is returning the content for the specific page
 * @name Authorization
 * @return {JSX.Element}
 */
const Authorization = ({ dispatch, formState }) => {
    const { state } = useContext(GlobalContext);
    const {
        currentPage,
        customStudentAttributesDto,
        pageCompletionDto,
        selectedValuesDto
    } = state || {};

    const [changeDetected, setChangeDetected] = useState(false);
    const [customStudentAttribute, setCustomStudentAttribute] = useState(null);

    const authorizationS1 = T({ key: "Medicaid_p2_s2.1" }) || "";
    const authorizationS2Header = T({ key: "Medicaid_p2_s2.2_header" }) || "";
    const authorizationS2 = T({ key: "Medicaid_p2_s2.2" }) || "";
    const authLabelYes = T({ key: "Yes" });
    const authLabelNo = T({ key: "No" });

    /**
     * Dispatch controlled input values
     * @name handleOnChange
     * @param e
     */
    const handleOnChange = (e) => {
        const { name, value } = e.target;

        if (IsComplete({ currentPage, pageCompletionDto })) {
            setChangeDetected(true);

            return false;
        }

        dispatch({
            type: "text",
            field: name,
            payload: value
        });

        return true;
    };

    /**
     * Do we already have the customStudentAttribute?
     */
    useEffect(() => {
        if (customStudentAttributesDto) {
            const match = customStudentAttributesDto.filter(
                (dto) => dto.element === "MedicaidConsent"
            );
            if (match.length) {
                const [myDto] = match;
                setCustomStudentAttribute(myDto);
            }
        }
    }, [customStudentAttributesDto]);

    /**
     * on pageload filter through selected values dto and dispatch a new value (updateFormState) if no selected values exist
     */
    useEffect(() => {
        if (selectedValuesDto) {
            const match = selectedValuesDto.filter(
                (dto) => dto.optionType === "MEDICAID_VALUE"
            );
            if (match.length) {
                const updateFormState = { medicaidConsent: match[0].value };
                dispatch({
                    type: "reset",
                    payload: updateFormState
                });
            }
        }
    }, [dispatch, selectedValuesDto]);

    return (
        <div>
            {/*
                - This is setting the ternary below. "0" means they HAVE NOT set a previous value in earlier checkin session
                - If we want to change the ternary (on/off), change "customStudentAttribute.value" to (or "0", "1")
            */}
            {customStudentAttribute && customStudentAttribute.value === "1" ? (
                <section>{authorizationS1}</section>
            ) : (
                <section>
                    {authorizationS2Header}
                    <form className="mt-3 mb-3 ms-2">
                        <div>
                            <RadioButton
                                checked={formState.medicaidConsent === "1"}
                                handleOnChange={handleOnChange}
                                id="medicaidConsentYes"
                                label={authLabelYes}
                                name="medicaidConsent"
                                value="1"
                            />
                        </div>
                        <div>
                            <RadioButton
                                checked={formState.medicaidConsent === "0"}
                                handleOnChange={handleOnChange}
                                id="medicaidConsentNo"
                                label={authLabelNo}
                                name="medicaidConsent"
                                value="0"
                            />
                        </div>
                    </form>
                    {authorizationS2}
                </section>
            )}
            {changeDetected && (
                <ChangeSelection setChangeDetected={setChangeDetected} />
            )}
        </div>
    );
};

Authorization.propTypes = {
    dispatch: PropTypes.func.isRequired,
    formState: PropTypes.oneOfType([PropTypes.object]).isRequired
};

export default Authorization;
