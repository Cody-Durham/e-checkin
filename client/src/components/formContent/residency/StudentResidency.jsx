import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import Button from "@mui/material/Button";
import RadioButton from "../../formComponents/RadioButton";
import DialogDraggable from "../../dialog/DialogDraggable";
import StudentResidencyDialog from "./StudentResidencyDialog";
import EcheckinDao from "../../../dao/EcheckinDao";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import T from "../../translations/Translations";

const StudentResidency = ({
    dispatch,
    formState,
    handleOnChange,
    open,
    residencyCodesDto,
    studentResidencyDto,
    setChangeDetected,
    setStudentResidencyDto,
    setOpen
}) => {
    const { state } = useContext(GlobalContext);
    const { mapId, token } = state || {};

    const [studentResidencyFlag, setStudentResidencyFlag] = useState(true);
    /**
     * Getting the Student Residency DTO & Resident Codes  from Echeckin SB service
     */
    useEffect(() => {
        if (residencyCodesDto && !studentResidencyDto) {
            if (studentResidencyFlag) {
                setStudentResidencyFlag(false);
                const options = {
                    action: "residencyInfoRead",
                    mapId,
                    token
                };
                EcheckinDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;
                        setStudentResidencyDto(payload);
                        if (payload) {
                            const updateFormState = formState;
                            updateFormState[payload.residencyCodeId] = "true";
                            dispatch({
                                action: "reset",
                                payload: updateFormState
                            });
                        }
                    }
                });
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [
        dispatch,
        mapId,
        residencyCodesDto,
        studentResidencyDto,
        studentResidencyFlag,
        token
    ]);

    useEffect(() => {
        if (studentResidencyDto && residencyCodesDto) {
            const asArray = Object.entries(formState);
            const match = asArray.filter(([, value]) => value === "true");

            if (match.length) {
                const el = document.getElementsByName(match[0][0])[0];
                el.click();
                // This is setting the dialog (pop-up) to NOT OPEN on page load dropdown
                setOpen("false");
                // and yet another state variable opens a dialog - set it back to false
                setTimeout(() => {
                    setChangeDetected(false);
                }, 10);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [residencyCodesDto, studentResidencyDto]);

    return (
        <form id="student-residency-selections">
            <strong>
                <div>{T({ key: "Residency_p2_s1" })}</div>
            </strong>
            <section className="mb-3">
                {residencyCodesDto &&
                    residencyCodesDto.map((dto, index) => {
                        const divKey = `div-${index}`;
                        const { code, description, key } = dto;
                        // const label = T({ key: code });
                        /**
                         * @todo need to fix translations in map
                         */
                        return (
                            <div className="d-flex mb-3" key={divKey}>
                                <RadioButton
                                    checked={formState[key] === "true"}
                                    className="check-small-label ms-2"
                                    handleOnChange={handleOnChange}
                                    id={code}
                                    label={`${code} - ${description}`}
                                    name={key}
                                    value="true"
                                />
                            </div>
                        );
                    })}
            </section>
            <DialogDraggable
                // this action is passed to the DialogDraggable to switch the button copy from "Submit" to "Confirm"
                actions={
                    <Button
                        className="submit-button-color ms-1"
                        autoFocus
                        onClick={() => {
                            setOpen("false");
                        }}
                    >
                        {T({ key: "ConfirmButton" })}
                    </Button>
                }
                id="studentResidencyDialog"
                open={open}
                setOpen={setOpen}
                titleName={T({ key: "Residency_SR_PU_header" })}
            >
                <StudentResidencyDialog />
            </DialogDraggable>
        </form>
    );
};

StudentResidency.propTypes = {
    dispatch: PropTypes.func.isRequired,
    formState: PropTypes.objectOf(PropTypes.any),
    handleOnChange: PropTypes.func.isRequired,
    open: PropTypes.string,
    residencyCodesDto: PropTypes.instanceOf(Array),
    setChangeDetected: PropTypes.func.isRequired,
    setOpen: PropTypes.func.isRequired,
    studentResidencyDto: PropTypes.objectOf(PropTypes.any),
    setStudentResidencyDto: PropTypes.func.isRequired
};
StudentResidency.defaultProps = {
    formState: null,
    open: "false",
    residencyCodesDto: null,
    studentResidencyDto: null
};
export default StudentResidency;
