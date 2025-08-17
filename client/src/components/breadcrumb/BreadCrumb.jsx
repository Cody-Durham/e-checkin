import React, { useContext } from "react";
import Icon from "../icon/Icon";

import "../../styles/BreadCrumb.scss";
import { GlobalContext } from "../contextProvider/ContextProvider";
import T from "../translations/Translations";

/**
 * @todo language options need to be created
 * @name BreadCrumb
 * @return {JSX.Element}
 */
const BreadCrumb = () => {
    const { state } = useContext(GlobalContext);
    const { currentPage, pageCompletionDto } = state || {};

    /**
     * Grab the label of the currently active page and display it in the
     * breadcrumb
     * @name getActivePage
     * @return {string|*}
     */
    const getActivePage = () => {
        if (currentPage && currentPage !== "0") {
            const match = pageCompletionDto.filter(
                (dto) => currentPage === dto.key
            );
            if (match.length) {
                return match[0].label;
            }
        }

        return T({ key: "Main_BC_Location" });
    };

    return (
        <div>
            <Icon
                className="ms-3 mt-3 mb-3"
                iconName="ECHECKIN_STACKED"
                title="Express Check-in"
                viewBox="0 0 1024 423"
                width="150"
            />
            <div className="bc-location">
                <Icon
                    className="mb-2 ms-3"
                    fill="#19608f"
                    iconName="ARROW"
                    width="30"
                />
                <h6>{T({ key: getActivePage() })}</h6>
            </div>
        </div>
    );
};

export default BreadCrumb;
