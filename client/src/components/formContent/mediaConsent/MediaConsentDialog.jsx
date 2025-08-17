import React from "react";
import PropTypes from "prop-types";
import Icon from "../../icon/Icon";
import T from "../../translations/Translations";

const MediaConsentDialog = ({ mediaType }) => {
    const MediaBlackoutDialogH1 = T({ key: "PU_edit_header_MediaOpt" });
    const InstructionalMediaDialogH1 = T({ key: "PU_edit_header_MediaOpt" });
    const MediaCoverageDialogH1 = T({ key: "PU_edit_header_MediaOpt" });

    let description = "";

    switch (mediaType) {
        case "mediaBlackout":
            description = T({ key: "Media_MB_PU_s2" });
            break;
        case "instructionalMedia":
            description = T({ key: "Media_IM_PU_s2" });
            break;
        case "mediaCoverage":
            description = T({ key: "Media_MC_PU_s2" });
            break;
        default:
            break;
    }
    /*
     * below is the content for Media Blackout checkbox
     * by choosing this option, the other 2 checkboxes below will "grey out" and the box will be "checked" and a popup dialog will appear
     * */
    if (mediaType === "mediaBlackout") {
        return (
            <>
                <div className="dialog-content-name">
                    {/* {convertNameToTileCase} */}
                    {MediaBlackoutDialogH1}
                </div>
                <div className="dialog-content-description">
                    {T({ key: description })}
                </div>
                <br />
                <section>
                    {T({ key: "Media_MB_PU_s3" })}
                    {T({ key: "Media_MB_PU_s4" })}
                    <div className="mt-5 dialogue-bold">
                        {T({ key: "NOTE" })}
                        <Icon
                            className="ms-2 mb-2"
                            fill="#00aeef"
                            iconName="ERROR_WARNING"
                            width="15"
                        />
                    </div>
                    {T({ key: "Media_PU_AsAResultNote" })}
                </section>
                <section>{T({ key: "Media_MB_PU_s6" })}</section>
                <section>
                    <br />
                    <div className="mt-1 dialogue-bold">
                        {T({ key: "NOTE" })}
                        <Icon
                            className="ms-2 mb-2"
                            fill="#00aeef"
                            iconName="ERROR_WARNING"
                            width="15"
                        />
                    </div>
                    {T({ key: "Media_MB_PU_s7" })}
                </section>
            </>
        );
    }
    /*
     * below is the content for Instructional Media checkbox
     * by choosing this option, only this box will be "checked" and a popup dialog will appear
     * */
    if (mediaType === "instructionalMedia") {
        return (
            <>
                <div className="dialog-content-name">
                    {/* {convertNameToTileCase} */}
                    {InstructionalMediaDialogH1}
                </div>
                <div className="dialog-content-description">
                    {T({ key: description })}
                </div>
                <br />
                <section>
                    {T({ key: "Media_IM_PU_s3" })}
                    {T({ key: "Media_IM_PU_s4" })}
                    <div className="mt-5 dialogue-bold">
                        {T({ key: "NOTE" })}
                        <Icon
                            className="ms-2 mb-2"
                            fill="#00aeef"
                            iconName="ERROR_WARNING"
                            width="15"
                        />
                    </div>
                    {T({ key: "Media_PU_AsAResultNote" })}
                </section>
                <section>
                    {T({ key: "Media_IM_PU_s5" })}
                    <div>{T({ key: "Media_IM_PU_s6" })}</div>
                </section>
                <section>
                    <br />
                    <div className="mt-3 dialogue-bold">
                        {T({ key: "NOTE" })}
                        <Icon
                            className="ms-2 mb-2"
                            fill="#00aeef"
                            iconName="ERROR_WARNING"
                            width="15"
                        />
                    </div>
                    {T({ key: "Media_IM_PU_s7" })}
                    {T({ key: "Media_IM_PU_s8" })}
                </section>
            </>
        );
    }
    /*
     * below is the content for Media Coverage checkbox
     * by choosing this option, only this box will be "checked" and a popup dialog will appear
     * */
    if (mediaType === "mediaCoverage") {
        return (
            <>
                <div className="dialog-content-name">
                    {/* {convertNameToTileCase} */}
                    {MediaCoverageDialogH1}
                </div>
                <div className="dialog-content-description">
                    {T({ key: description })}
                </div>
                <br />
                <section>
                    {T({ key: "Media_MC_PU_s3" })}
                    {T({ key: "Media_MC_PU_s4" })}
                    <div className="mt-5 dialogue-bold">
                        {T({ key: "NOTE" })}
                        <Icon
                            className="ms-2 mb-2"
                            fill="#00aeef"
                            iconName="ERROR_WARNING"
                            width="15"
                        />
                    </div>
                    {T({ key: "Media_PU_AsAResultNote" })}
                </section>
                <section>{T({ key: "Media_MC_PU_s5" })}</section>
                <section>
                    <br />
                    <div className="dialogue-bold">
                        {T({ key: "NOTE" })}
                        <Icon
                            className="ms-2 mb-2"
                            fill="#00aeef"
                            iconName="ERROR_WARNING"
                            width="15"
                        />
                    </div>
                    {T({ key: "Media_MC_PU_s6" })}
                </section>
            </>
        );
    }

    return null;
};

MediaConsentDialog.propTypes = {
    convertNameToTileCase: PropTypes.string,
    mediaType: PropTypes.string,
    mediaDescription: PropTypes.string
};

MediaConsentDialog.defaultProps = {
    convertNameToTileCase: "",
    mediaType: "Media Coverage Title Needs To Go Here!",
    mediaDescription: "This is where the description needs to go!"
};

export default MediaConsentDialog;
