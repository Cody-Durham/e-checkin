import React from "react";
import T from "../../translations/Translations";
import LoadingSvg from "../../loadingSvg/LoadingSvg";

import "../../../styles/LoadingMessagePopup.scss";

const LoadingMessagePopup = () => {
    return (
        <div className="loading-message-container">
            <div className="text-container col-12 col-md-6">
                <div className="loading-message">
                    {T({ key: "LoadingSVGMessage_s1" })}
                </div>
            </div>
            <LoadingSvg />
        </div>
    );
};

export default LoadingMessagePopup;
