import React, { useContext, useEffect, useState } from "react";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import FormContainer from "../../formComponents/FormContainer";
import Icon from "../../icon/Icon";
import EcheckinDao from "../../../dao/EcheckinDao";
import T from "../../translations/Translations";

import "../../../styles/global/globalStyles.scss";
import "../../../styles/SchoolFees.scss";

const OptionalFeesPage = () => {
    const [broadcastMessage, setBroadcastMessage] = useState(null);
    const [messageCalled, setMessageCalled] = useState(false);

    const { state } = useContext(GlobalContext);
    const { locKey, token } = state || {};

    const SchoolMessageHeader = T({ key: "SchMessage_Header" }) || "";
    const StudentFeeHeader = T({ key: "School Fees" }) || "";

    /**
     * The school may or may not have a broadcast message - try to retrieve it
     * only once. Also, set the location key (locKey)
     */
    useEffect(() => {
        if (locKey && token && !broadcastMessage && !messageCalled) {
            const options = {
                action: "schoolMessageRead",
                locKey,
                token,
                type: "FEES"
            };
            EcheckinDao(options).then((response) => {
                if (response) {
                    const { payload } = response.data;
                    if (payload.length) {
                        setBroadcastMessage(payload[0]);
                    }
                }
            });
            setMessageCalled(true);
        }
    }, [broadcastMessage, locKey, messageCalled, token]);

    /**
     * When and if the broadcast message comes in, parse it as HTML and place it
     * in the broadcast-message area
     */
    useEffect(() => {
        if (broadcastMessage) {
            document.getElementById("broadcast-message").innerHTML =
                broadcastMessage.message;
        }
    }, [broadcastMessage]);

    return (
        <>
            {broadcastMessage ? (
                <FormContainer title={SchoolMessageHeader}>
                    <div
                        id="broadcast-message"
                        className="optional-message-container info-font"
                    />
                </FormContainer>
            ) : null}
            {/* <FormContainer title="Student Fee Election / Payment"> */}
            <FormContainer title={StudentFeeHeader}>
                <section>
                    <div className="dialogue-bold">
                        {/* NOTE: */}
                        {T({ key: "NOTE" })}
                        <Icon
                            className="ms-2 mb-2"
                            fill="#00aeef"
                            iconName="ERROR_WARNING"
                            width="15"
                        />
                    </div>
                    <p>
                        {/* All optional fee selection and payment must be completed */}
                        {/* in MySchoolBucks as part of the Express Check-in */}
                        {/* process. Additionally, all required fees for the student */}
                        {/* will be available for payment in{" "} */}
                        {T({ key: "Fees_p2_s2" })}{" "}
                    </p>
                    <br />
                    <div
                        className="d-flex justify-content-center"
                        style={{ width: "220px" }}
                    >
                        <a
                            alt="My School Bucks Link"
                            className="msb-button"
                            href="https://www.myschoolbucks.com"
                            rel="noreferrer"
                            target="_blank"
                        >
                            <Icon
                                alt="My School Bucks Logo"
                                height="130"
                                iconName="MY_SCHOOL_BUCKS_NEW"
                                title="My School Bucks"
                            />
                        </a>
                    </div>
                    <br />
                </section>
            </FormContainer>
        </>
    );
};

export default OptionalFeesPage;
