import React, { useContext, useEffect, useReducer, useState } from "react";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import FormContainer from "../../formComponents/FormContainer";
import RadioButton from "../../formComponents/RadioButton";
import FormReducer from "../../../utils/FormReducer";
import MilitaryExclusionSubmission from "./MilitaryExclusionSubmission";
import {
    ChangeSelection,
    IsComplete
} from "../../formComponents/SpecialPageCompletion";
import T from "../../translations/Translations";

const MilitaryExclusionPage = () => {
    const { state } = useContext(GlobalContext);
    const { currentPage, pageCompletionDto, selectedValuesDto } = state || {};

    const initialFormState = {
        militaryExclusion: ""
    };
    const [formState, dispatch] = useReducer(FormReducer, initialFormState);

    const [changeDetected, setChangeDetected] = useState(false);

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
     * on pageload filter through selected values dto and dispatch a new value (updateFormState) if no selected values exist
     */
    useEffect(() => {
        if (selectedValuesDto) {
            const match = selectedValuesDto.filter(
                (dto) => dto.optionType === "MILITARY_EXCLUSION_VALUE"
            );
            if (match.length) {
                const updateFormState = { militaryExclusion: match[0].value };
                dispatch({
                    type: "reset",
                    payload: updateFormState
                });
            }
        }
    }, [selectedValuesDto]);

    return (
        <FormContainer title={T({ key: "MilitaryEx_p1_header" })}>
            <section>
                {T({ key: "MilitaryEx_p1_s1" })}
                <br />
                {T({ key: "MilitaryEx_p1_s2" })}
            </section>
            <section className="mb-3">
                <br />
                {T({ key: "MilitaryEx_p1_s3" })}
                <div className="d-flex mt-3 mb-3">
                    <RadioButton
                        checked={formState.militaryExclusion === "Y"}
                        className="check-small-label ms-2"
                        handleOnChange={handleOnChange}
                        id="exclusionPermissionYes"
                        label={T({ key: "MilitaryEx_p1_s4" })}
                        name="militaryExclusion"
                        value="Y" // this value of "Y" is "true" on Java side
                    />
                </div>
                <div className=" mt-3 mb-3">
                    <RadioButton
                        checked={formState.militaryExclusion === "N"}
                        className="check-small-label ms-2"
                        handleOnChange={handleOnChange}
                        id="exclusionPermissionNo"
                        label={T({ key: "MilitaryEx_p1_s5" })}
                        name="militaryExclusion"
                        value="N" // this value of "N" is "false" on Java side
                    />
                </div>
            </section>
            {changeDetected && (
                <ChangeSelection setChangeDetected={setChangeDetected} />
            )}
            <MilitaryExclusionSubmission formState={formState} />
        </FormContainer>
    );
};

export default MilitaryExclusionPage;
