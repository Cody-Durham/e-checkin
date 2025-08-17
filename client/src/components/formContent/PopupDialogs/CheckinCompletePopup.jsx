import React, { useState } from "react";
import DialogDraggable from "../../dialog/DialogDraggable";
import ActionButton from "../../formInputs/buttons/ActionButton";
import InfoDialog from "../../dialog/InfoDialog";
import T from "../../translations/Translations";

const CheckinComplete = () => {
    const [open, setOpen] = useState("CheckinComplete");

    const handleClick = (e) => {
        if (
            e.type.toLowerCase() === "click" ||
            (e.type.toLowerCase() === "keydown" &&
                e.key?.toLowerCase() === "enter")
        ) {
            setOpen("false");
        }
    };

    return (
        <DialogDraggable
            id="CheckinComplete"
            open={open}
            setOpen={setOpen}
            // titleName="Important"
            titleName={T({ key: "Main_PU_important" })}
        >
            <InfoDialog
                // heading="Check-In Complete!"
                heading={T({ key: "Main_FinalComplete_PU_s1" })}
            >
                <form id="checkin-complete-popup">
                    <div
                        className="mt-4 mb-4"
                        style={{
                            background: "#febf31",
                            marginLeft: "-16px",
                            marginRight: "-16px",
                            padding: "13px 17px 1px 17px"
                        }}
                    >
                        <p>
                            <strong>
                                {/* Your student is checked in and marked as done! */}
                                {T({ key: "Main_FinalComplete_PU_s2" })}
                            </strong>
                        </p>
                    </div>
                    <section className="mb-4">
                        <div>
                            {/* Sections below will remain available for updates during the school year as needed. */}
                            <p>{T({ key: "Main_FinalComplete_PU_s3" })}</p>
                        </div>
                        <strong>
                            {/* Important */}
                            {T({ key: "Main_FinalComplete_PU_s4" })}
                        </strong>
                        <p>
                            {/* Please remember to pay student fees as soon as possible. */}
                            <u>{T({ key: "Main_FinalComplete_PU_s5" })}</u>
                        </p>
                    </section>
                    <ActionButton
                        // label="Close"
                        label={T({ key: "CloseButton" })}
                        onClick={handleClick}
                    />
                </form>
            </InfoDialog>
        </DialogDraggable>
    );
};

export default CheckinComplete;
