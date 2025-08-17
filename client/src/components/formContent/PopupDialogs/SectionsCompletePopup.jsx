import React, { useState } from "react";
import PropTypes from "prop-types";
import { DialogActions } from "@mui/material";
import DialogDraggable from "../../dialog/DialogDraggable";
import ActionButton from "../../formInputs/buttons/ActionButton";
import InfoDialog from "../../dialog/InfoDialog";

import "../../../styles/Popups.scss";
import T from "../../translations/Translations";

/**
 * @name SectionsCompletePopup
 * @param {func} setESignatureFlag
 * @param {func} setFinishCheckinButton
 * @return {JSX.Element}
 * @constructor
 */
const SectionsCompletePopup = ({
    setESignatureFlag,
    setFinishCheckinButton
}) => {
    const [open, setOpen] = useState("SectionsCompletePopup");
    return (
        <DialogDraggable
            closeButton={false}
            id="SectionsCompletePopup"
            open={open}
            setOpen={setOpen}
            stayOpen
            titleName="Important"
        >
            <InfoDialog heading={T({ key: "Main_Complete_PU_s1" })}>
                <div>
                    <p>{T({ key: "Main_Complete_PU_s2" })}</p>
                </div>
                <div>
                    <p>
                        <strong>{T({ key: "Main_Complete_PU_s3" })}</strong>
                    </p>
                </div>
                {/*
                ///////////////////////////////////////////////////////////////////////////// !!!
                This button needs to route to the Esignature form
                ///////////////////////////////////////////////////////////////////////////// !!!
                */}
                {/* showing the Guardian eSignature button */}
                <div className="test2">
                    <ActionButton
                        label={T({ key: "GuardianESignatureButton" })}
                        onClick={() => {
                            setOpen("false");
                            setESignatureFlag(true);
                        }}
                    />
                    {/* showing the Dismiss button */}
                    <DialogActions>
                        <ActionButton
                            className="delete-button"
                            label={T({ key: "DismissButton" })}
                            onClick={() => {
                                setOpen("false");
                                setFinishCheckinButton(true);
                            }}
                        />
                    </DialogActions>
                </div>
            </InfoDialog>
        </DialogDraggable>
    );
};

SectionsCompletePopup.propTypes = {
    setESignatureFlag: PropTypes.func.isRequired,
    setFinishCheckinButton: PropTypes.func.isRequired
};

export default SectionsCompletePopup;
