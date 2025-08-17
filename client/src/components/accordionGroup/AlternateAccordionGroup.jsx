import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import SimpleAccordion from "./SimpleAccordion";
import CheckinCompletePopup from "../formContent/PopupDialogs/CheckinCompletePopup";
import LoadingSvg from "../loadingSvg/LoadingSvg";
import { getToday } from "../../utils/DateFormatter";

import "../../styles/AlternateBlockGroup.scss";

const AlternateAccordionGroup = () => {
    const [expanded, setExpanded] = useState(null);
    const [loader, setLoader] = useState(true);

    // make an array of objs and map
    const newBlockGroupDto = [
        {
            blockGroup: 1,
            key: "-1",
            label: "School Fees",
            mapId: 185229,
            pageAccessId: 2,
            shortName: "OPTIONAL_FEES",
            status: "ALT"
        },
        {
            blockGroup: 1,
            key: "77",
            label: "Household Addresses",
            mapId: 185229,
            pageAccessId: 4,
            shortName: "HOUSEHOLD_ADDRESSES",
            status: "ALT"
        },
        {
            blockGroup: 1,
            key: "78",
            label: "Relationships",
            mapId: 185229,
            pageAccessId: 4,
            shortName: "RELATIONSHIPS",
            status: "ALT"
        },
        {
            blockGroup: 1,
            key: "80",
            label: "Additional School Forms",
            mapId: 185229,
            pageAccessId: 8,
            shortName: "SCHOOL_FORMS",
            status: "ALT"
        }
    ];

    useEffect(() => {
        if (!expanded) {
            setTimeout(() => {
                setExpanded("-1");
                setLoader(false);
            }, 3000);
        }
    }, [expanded]);

    /**
     * Show load time for spawn
     */
    useEffect(() => {
        if (sessionStorage.getItem("devLogin") === "devLogin" && !loader) {
            toast.info(`loading complete: ${getToday()}`, { autoClose: false });
        }
    }, [loader]);

    return (
        <div className="mb-5">
            {expanded && !loader && <CheckinCompletePopup />}
            {expanded &&
                newBlockGroupDto.map((blockGroupDtos, index) => {
                    const uniqueIndex = `accordion-${index}`;
                    return (
                        <div
                            className="alternateBlockGroup-container"
                            key={uniqueIndex}
                        >
                            <SimpleAccordion
                                blockGroupDto={blockGroupDtos}
                                expanded={expanded}
                                key={uniqueIndex}
                                setExpanded={setExpanded}
                            />
                        </div>
                    );
                })}
            {loader && <LoadingSvg />}
        </div>
    );
};

export default AlternateAccordionGroup;
