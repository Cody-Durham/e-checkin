import React, { useContext, useReducer, useState } from "react";
import Button from "@mui/material/Button";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import DialogDraggable from "../../dialog/DialogDraggable";
import FormContainer from "../../formComponents/FormContainer";
import FormReducer from "../../../utils/FormReducer";
import RaceDialog from "./RaceDialog";
import RadioButton from "../../formComponents/RadioButton";
import SelectedValue from "../../../utils/SelectedValue";
import RaceEthnicitySubmission from "./RaceEthnicitySubmission";
import {
    ChangeSelection,
    IsComplete
} from "../../formComponents/SpecialPageCompletion";
import T from "../../translations/Translations";

/**
 * @name RaceEthnicityPage
 * @return {JSX.Element}
 * @constructor
 */
const RaceEthnicityPage = () => {
    const { state } = useContext(GlobalContext);
    const { currentPage, pageCompletionDto } = state || {};

    const declination = SelectedValue("getHasOwn", "RACE_ETHNICITY_DECLINATION")
        ? SelectedValue("getValue", "RACE_ETHNICITY_DECLINATION")
        : "N";
    const initialFormState = {
        IDENT_RACE_ETH_HIS_LAT:
            SelectedValue("getHasOwn", "IDENT_RACE_ETH_HIS_LAT") &&
            declination === "N"
                ? SelectedValue("getValue", "IDENT_RACE_ETH_HIS_LAT")
                : -1,
        IDENT_RACE_ETH_AM_IND:
            SelectedValue("getHasOwn", "IDENT_RACE_ETH_AM_IND") &&
            declination === "N"
                ? SelectedValue("getValue", "IDENT_RACE_ETH_AM_IND")
                : 0,
        IDENT_RACE_ETH_ASIAN:
            SelectedValue("getHasOwn", "IDENT_RACE_ETH_ASIAN") &&
            declination === "N"
                ? SelectedValue("getValue", "IDENT_RACE_ETH_ASIAN")
                : 0,
        IDENT_RACE_ETH_BLACK:
            SelectedValue("getHasOwn", "IDENT_RACE_ETH_BLACK") &&
            declination === "N"
                ? SelectedValue("getValue", "IDENT_RACE_ETH_BLACK")
                : 0,
        IDENT_RACE_ETH_HAW:
            SelectedValue("getHasOwn", "IDENT_RACE_ETH_HAW") &&
            declination === "N"
                ? SelectedValue("getValue", "IDENT_RACE_ETH_HAW")
                : 0,
        IDENT_RACE_ETH_WHITE:
            SelectedValue("getHasOwn", "IDENT_RACE_ETH_WHITE") &&
            declination === "N"
                ? SelectedValue("getValue", "IDENT_RACE_ETH_WHITE")
                : 0,
        RACE_ETHNICITY_DECLINATION: SelectedValue(
            "getHasOwn",
            "RACE_ETHNICITY_DECLINATION"
        )
            ? SelectedValue("getValue", "RACE_ETHNICITY_DECLINATION")
            : "N"
    };

    /**
     * If the user declines to identify their student, reset all options
     * @type {{IDENT_RACE_ETH_WHITE: number, IDENT_RACE_ETH_BLACK: number, IDENT_RACE_ETH_HIS_LAT: number, IDENT_RACE_ETH_AM_IND: number, RACE_ETHNICITY_DECLINATION: string, IDENT_RACE_ETH_HAW: number, IDENT_RACE_ETH_ASIAN: number}}
     */
    const resetFormState = {
        IDENT_RACE_ETH_HIS_LAT: 0,
        IDENT_RACE_ETH_AM_IND: 0,
        IDENT_RACE_ETH_ASIAN: 0,
        IDENT_RACE_ETH_BLACK: 0,
        IDENT_RACE_ETH_HAW: 0,
        IDENT_RACE_ETH_WHITE: 0,
        RACE_ETHNICITY_DECLINATION: "Y"
    };

    /**
     * If the user un-declines to identify their student, reset all options to selected values
     * @type {{IDENT_RACE_ETH_WHITE: number, IDENT_RACE_ETH_BLACK: number, IDENT_RACE_ETH_HIS_LAT: number, IDENT_RACE_ETH_AM_IND: number, RACE_ETHNICITY_DECLINATION: string, IDENT_RACE_ETH_HAW: number, IDENT_RACE_ETH_ASIAN: number}}
     */
    const reResetFormState = {
        IDENT_RACE_ETH_HIS_LAT: SelectedValue(
            "getHasOwn",
            "IDENT_RACE_ETH_HIS_LAT"
        )
            ? SelectedValue("getValue", "IDENT_RACE_ETH_HIS_LAT")
            : -1,
        IDENT_RACE_ETH_AM_IND: SelectedValue(
            "getHasOwn",
            "IDENT_RACE_ETH_AM_IND"
        )
            ? SelectedValue("getValue", "IDENT_RACE_ETH_AM_IND")
            : 0,
        IDENT_RACE_ETH_ASIAN: SelectedValue("getHasOwn", "IDENT_RACE_ETH_ASIAN")
            ? SelectedValue("getValue", "IDENT_RACE_ETH_ASIAN")
            : 0,
        IDENT_RACE_ETH_BLACK: SelectedValue("getHasOwn", "IDENT_RACE_ETH_BLACK")
            ? SelectedValue("getValue", "IDENT_RACE_ETH_BLACK")
            : 0,
        IDENT_RACE_ETH_HAW: SelectedValue("getHasOwn", "IDENT_RACE_ETH_HAW")
            ? SelectedValue("getValue", "IDENT_RACE_ETH_HAW")
            : 0,
        IDENT_RACE_ETH_WHITE: SelectedValue("getHasOwn", "IDENT_RACE_ETH_WHITE")
            ? SelectedValue("getValue", "IDENT_RACE_ETH_WHITE")
            : 0,
        RACE_ETHNICITY_DECLINATION: "N"
    };

    const [formState, formDispatch] = useReducer(FormReducer, initialFormState);

    const [changeDetected, setChangeDetected] = useState(false);
    const [open, setOpen] = useState("false");

    const disabledClass =
        formState.RACE_ETHNICITY_DECLINATION === "Y" ? "disabled" : "";

    /**
     * @name handleOnChange
     * @param e
     */
    const handleOnChange = (e) => {
        const { checked, name, value } = e.target;

        if (IsComplete({ currentPage, pageCompletionDto })) {
            setChangeDetected(true);

            return false;
        }
        if (name === "RACE_ETHNICITY_DECLINATION" && checked) {
            formDispatch({
                type: "reset",
                payload: resetFormState
            });
            setOpen("raceOptionalDialog");

            return true;
        }
        if (name === "RACE_ETHNICITY_DECLINATION" && !checked) {
            formDispatch({
                type: "reset",
                payload: reResetFormState
            });

            return true;
        }
        formDispatch({
            type: "text",
            field: name,
            payload: checked ? value : "0"
        });

        return true;
    };

    return (
        <form id="race-ethnicity-form">
            <FormContainer title={T({ key: "Race_p2_header" })}>
                <h6>{T({ key: "Race_p2_s1" })}</h6>
            </FormContainer>
            <FormContainer title={T({ key: "Race_p1_header" })}>
                <section className={`${disabledClass} mt-3`}>
                    {T({ key: "Race_p1_s1" })}
                    {T({ key: "Race_p1_s4" })}
                    <div className="d-flex ms-2 mb-1">
                        <RadioButton
                            checked={formState.IDENT_RACE_ETH_HIS_LAT === "1"}
                            className="check-small-label ms-2"
                            disabled={
                                formState.RACE_ETHNICITY_DECLINATION === "Y"
                            }
                            handleOnChange={handleOnChange}
                            id="originYes"
                            label={T({ key: "Yes" })}
                            name="IDENT_RACE_ETH_HIS_LAT"
                            value="1"
                        />
                    </div>
                    <div className="ms-2 mb-2">
                        <RadioButton
                            checked={
                                formState.IDENT_RACE_ETH_HIS_LAT === "0" &&
                                formState.RACE_ETHNICITY_DECLINATION !== "Y"
                            }
                            className="check-small-label ms-2"
                            disabled={
                                formState.RACE_ETHNICITY_DECLINATION === "Y"
                            }
                            handleOnChange={handleOnChange}
                            id="originNo"
                            label={T({ key: "No" })}
                            name="IDENT_RACE_ETH_HIS_LAT"
                            value="0"
                        />
                    </div>
                    <h6 className="mt-3">{T({ key: "Race_p1_s4" })}</h6>
                </section>
                <hr />
                <section className={`${disabledClass} mt-4`}>
                    <h6>{T({ key: "Race_p1_s5" })}</h6>
                    <div>
                        <RadioButton
                            checked={formState.IDENT_RACE_ETH_AM_IND === "1"}
                            // className="check-small-label ms-2 mb-2"
                            className="check-small-label ms-2"
                            disabled={
                                formState.RACE_ETHNICITY_DECLINATION === "Y"
                            }
                            handleOnChange={handleOnChange}
                            id="originAmericanIndian"
                            label={T({ key: "Race_p1_s6" })}
                            name="IDENT_RACE_ETH_AM_IND"
                            type="checkbox"
                            value="1"
                        />
                    </div>
                    <div>
                        <RadioButton
                            checked={formState.IDENT_RACE_ETH_ASIAN === "2"}
                            className="check-small-label ms-2 mb-2"
                            disabled={
                                formState.RACE_ETHNICITY_DECLINATION === "Y"
                            }
                            handleOnChange={handleOnChange}
                            id="originAsian"
                            label={T({ key: "Race_p1_s7" })}
                            name="IDENT_RACE_ETH_ASIAN"
                            type="checkbox"
                            value="2"
                        />
                    </div>
                    <div>
                        <RadioButton
                            checked={formState.IDENT_RACE_ETH_BLACK === "3"}
                            className="check-small-label ms-2 mb-2"
                            disabled={
                                formState.RACE_ETHNICITY_DECLINATION === "Y"
                            }
                            handleOnChange={handleOnChange}
                            id="originAfricanAmerican"
                            label={T({ key: "Race_p1_s8" })}
                            name="IDENT_RACE_ETH_BLACK"
                            type="checkbox"
                            value="3"
                        />
                    </div>
                    <div>
                        <RadioButton
                            checked={formState.IDENT_RACE_ETH_HAW === "4"}
                            className="check-small-label ms-2 mb-2"
                            disabled={
                                formState.RACE_ETHNICITY_DECLINATION === "Y"
                            }
                            handleOnChange={handleOnChange}
                            id="originHawaiian"
                            label={T({ key: "Race_p1_s9" })}
                            name="IDENT_RACE_ETH_HAW"
                            type="checkbox"
                            value="4"
                        />
                    </div>
                    <div>
                        <RadioButton
                            checked={formState.IDENT_RACE_ETH_WHITE === "5"}
                            className="check-small-label ms-2 mb-2"
                            disabled={
                                formState.RACE_ETHNICITY_DECLINATION === "Y"
                            }
                            handleOnChange={handleOnChange}
                            id="originWhite"
                            label={T({ key: "Race_p1_s10" })}
                            name="IDENT_RACE_ETH_WHITE"
                            type="checkbox"
                            value="5"
                        />
                    </div>
                </section>
                <hr />
                <section className="mb-3 mt-4">
                    <h6>{T({ key: "Race_p1_s11" })}</h6>
                    <div>
                        <RadioButton
                            checked={
                                formState.RACE_ETHNICITY_DECLINATION === "Y"
                            }
                            className="check-small-label ms-2 mb-2"
                            handleOnChange={handleOnChange}
                            id="identifyNo"
                            label={T({ key: "Race_p1_s12" })}
                            name="RACE_ETHNICITY_DECLINATION"
                            type="checkbox"
                            value="Y"
                        />
                    </div>
                </section>
                {changeDetected && (
                    <ChangeSelection setChangeDetected={setChangeDetected} />
                )}
            </FormContainer>
            <RaceEthnicitySubmission formState={formState} />
            <DialogDraggable
                // this action is passed to the DialogDraggable to switch the button copy from "Submit" to "Confirm"
                actions={
                    <Button
                        className="submit-button-color ms-1"
                        label="Confirm"
                        onClick={() => {
                            setOpen("false");
                        }}
                    >
                        {T({ key: "ConfirmButton" })}
                    </Button>
                }
                id="raceOptionalDialog"
                open={open}
                setOpen={setOpen}
                titleName={T({ key: "PU_Q_header_RaceOpt" })}
            >
                <RaceDialog />
            </DialogDraggable>
        </form>
    );
};

export default RaceEthnicityPage;
