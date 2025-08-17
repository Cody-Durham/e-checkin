import React, { useContext, useState } from "react";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import DialogDraggable from "../../dialog/DialogDraggable";
import ActionButton from "../../formInputs/buttons/ActionButton";
import InfoDialog from "../../dialog/InfoDialog";
import T from "../../translations/Translations";

import { ECHECKIN_SCHOOL_DOMAIN } from "../../../utils/auth/config";

const MissingHouseholdInfo = () => {
    const { state } = useContext(GlobalContext);
    const { username } = state || {};

    const [open, setOpen] = useState("missingHouseholdInfo");

    return (
        <DialogDraggable
            closeButton={false}
            stayOpen
            id="missingHouseholdInfo"
            open={open}
            setOpen={setOpen}
            titleName="Important"
        >
            <InfoDialog heading={T({ key: "Main_MissingHousehold_s1" })}>
                <div
                    className="mt-4 mb-4"
                    style={{
                        background: "#febf31",
                        marginLeft: "-16px",
                        marginRight: "-16px",
                        padding: "10px 17px 10px 17px"
                    }}
                >
                    <strong>{T({ key: "Main_MissingHousehold_s2" })}</strong>
                    <p>username: {username}</p>
                </div>
                <div className="mb-5">
                    <p>{T({ key: "Main_MissingHousehold_s3" })}</p>
                </div>
                <a href={ECHECKIN_SCHOOL_DOMAIN}>
                    <ActionButton label="Back To Dashboard" />
                </a>
            </InfoDialog>
        </DialogDraggable>
    );
};

export default MissingHouseholdInfo;
