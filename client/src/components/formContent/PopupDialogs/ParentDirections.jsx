import React, { useContext, useState } from "react";
import DialogActions from "@mui/material/DialogActions";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import DialogDraggable from "../../dialog/DialogDraggable";
import ActionButton from "../../formInputs/buttons/ActionButton";
import InfoDialog from "../../dialog/InfoDialog";
import T from "../../translations/Translations";
import TranslationButton from "../../formInputs/buttons/TranslationButton";

const ParentDirections = () => {
    const { dispatch } = useContext(GlobalContext);

    const [open, setOpen] = useState("parentDirections");

    const handleClick = () => {
        setOpen("false");
    };

    return (
        <DialogDraggable
            id="parentDirections"
            open={open}
            setOpen={setOpen}
            // titleName="Important"
            titleName={T({ key: "Main_PU_important" })}
        >
            {/* <InfoDialog heading="Welcome to Express Check-In"> */}
            <InfoDialog heading={T({ key: "Main_PD_s1" })}>
                <div>
                    <p>
                        {/* Please complete all sections for your student to be */}
                        {/* checked in for the year. Each section has many pages */}
                        {/* that you may complete in any order. After you complete */}
                        {/* your review of each page, you will click the checkbox to */}
                        {/* track your completion status. */}
                        {T({ key: "Main_PD_s2" })}
                    </p>
                </div>
                <div
                    className="mt-4 mb-4"
                    style={{
                        background: "#febf31",
                        marginLeft: "-16px",
                        marginRight: "-16px",
                        padding: "3px 17px 1px 17px"
                    }}
                >
                    <p>
                        <strong>
                            {/* Once the progress bar reaches 100 percent, you will */}
                            {/* provide your electronic signature to confirm that */}
                            {/* check-in is complete for the school year. You will */}
                            {/* complete check-in separately for each of your */}
                            {/* students. */}
                            {T({ key: "Main_PD_s3" })}
                        </strong>
                    </p>
                </div>
                <DialogActions className="dialog-button-container mb-3 ms-auto">
                    <ActionButton
                        // label="Close"
                        label={T({ key: "CloseButton" })}
                        onClick={handleClick}
                    />
                    <section
                        className="translation-buttons-container mb-3"
                        style={{ transform: "scale(0.7)" }}
                    >
                        <TranslationButton
                            label="English"
                            onClick={() => {
                                dispatch({
                                    type: "Lang",
                                    lang: "en"
                                });
                            }}
                        />
                        <TranslationButton
                            label="Español"
                            onClick={() => {
                                dispatch({
                                    type: "Lang",
                                    lang: "es"
                                });
                            }}
                        />
                        <TranslationButton
                            label="普通話"
                            onClick={() => {
                                dispatch({
                                    type: "Lang",
                                    lang: "zh"
                                });
                            }}
                        />
                        <TranslationButton
                            label="Русский"
                            onClick={() => {
                                dispatch({
                                    type: "Lang",
                                    lang: "ru"
                                });
                            }}
                        />
                    </section>
                </DialogActions>
            </InfoDialog>
        </DialogDraggable>
    );
};

export default ParentDirections;
