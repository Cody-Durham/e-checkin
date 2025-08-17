import React, { useContext, useEffect, useState } from "react";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import FormContainer from "../../formComponents/FormContainer";
import EcheckinDao from "../../../dao/EcheckinDao";
import SchoolFormsTable from "./SchoolFormsTable";
import LoadingSvg from "../../loadingSvg/LoadingSvg";
import T from "../../translations/Translations";

const SchoolFormsPage = () => {
    // inMemoryToken is stored in the GlobalContext as state
    const { state } = useContext(GlobalContext);
    const { locKey, token } = state || {};

    const [broadcastMessage, setBroadcastMessage] = useState(null);
    const [formsFlag, setFormsFlag] = useState(true);
    const [loader, setLoader] = useState(false);
    const [messageCalled, setMessageCalled] = useState(false);
    const [payload, setPayload] = useState(null);

    const schoolMessageHeader = `${T({
        key: "AdditionalSchoolForms_p1_header"
    })}`;
    const additionalFormsHeader = `${T({
        key: "AdditionalSchoolForms_p2_header"
    })}`;

    /**
     * The school may or may not have a broadcast message - try to retrieve it
     * only once. Also, set the location key (locKey)
     */
    useEffect(() => {
        if (!broadcastMessage && locKey && !messageCalled) {
            const options = {
                action: "schoolMessageRead",
                locKey,
                setResults: setBroadcastMessage,
                token,
                type: "ADDITIONAL_FORMS"
            };
            EcheckinDao(options).then();
            setMessageCalled(true);
        }
    }, [broadcastMessage, locKey, messageCalled, token]);

    /**
     * When and if the broadcast message comes in parse it as HTML and place it
     * in the broadcast-message space
     */
    useEffect(() => {
        if (broadcastMessage) {
            document.getElementById("broadcast-message").innerHTML =
                broadcastMessage.message;
        }
    }, [broadcastMessage]);

    /**
     * Retrieve this location's school forms
     */
    useEffect(() => {
        if (locKey && token && !payload) {
            if (formsFlag) {
                setFormsFlag(false);
                // get the school's forms
                const options = {
                    action: "schoolFormsRead",
                    locKey,
                    setLoader,
                    retrieveAllFlag: true,
                    setResults: setPayload,
                    token
                };
                EcheckinDao(options).then((response) => {
                    if (response) {
                        setFormsFlag(true);
                    }
                });
            }
        }
    }, [formsFlag, locKey, payload, token]);

    return (
        <>
            {broadcastMessage ? (
                <FormContainer title={schoolMessageHeader}>
                    <div
                        id="broadcast-message"
                        className="optional-message-container info-font"
                    />
                </FormContainer>
            ) : null}
            <FormContainer title={additionalFormsHeader}>
                {!payload ? (
                    <div className="dialogue-bold">
                        There are no additional forms shown for this student
                    </div>
                ) : (
                    <SchoolFormsTable payload={payload} />
                )}
            </FormContainer>
            {loader && <LoadingSvg />}
        </>
    );
};

export default SchoolFormsPage;
