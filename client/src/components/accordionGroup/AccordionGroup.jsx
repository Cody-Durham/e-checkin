import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import SimpleAccordion from "./SimpleAccordion";
import { GlobalContext } from "../contextProvider/ContextProvider";

/**
 * With Block obj, display the appropriate accordions
 * @name AccordionGroup
 * @param {[]} selectedBlockGroup
 * @return {JSX.Element|null}
 * @constructor
 */
const AccordionGroup = ({ selectedBlockGroup }) => {
    const [expanded, setExpanded] = useState("0");

    const { dispatch, state } = useContext(GlobalContext);
    const { mapId, pageCompletionDto, studentNumber } = state || {};

    /**
     * When a user marks the page complete, collapse the accordion and scroll
     * to the top
     */
    useEffect(() => {
        const match = pageCompletionDto.filter((dto) => expanded === dto.key);
        if (match.length && match[0].status === "COMPLETE") {
            setExpanded("0");
            setTimeout(() => {
                window.scrollTo({
                    top: 175,
                    behavior: "smooth"
                });
            }, 500);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pageCompletionDto]);

    /**
     * set the currently expanded page in context
     */
    useEffect(() => {
        dispatch({
            type: "CurrentPage",
            currentPage: expanded
        });
    }, [dispatch, expanded]);

    if (studentNumber && mapId && selectedBlockGroup) {
        return (
            <>
                {selectedBlockGroup.map((blockGroupDto, index) => {
                    const uniqueIndex = `accordion-${index}`;
                    return (
                        <SimpleAccordion
                            blockGroupDto={blockGroupDto}
                            expanded={expanded}
                            key={uniqueIndex}
                            setExpanded={setExpanded}
                        />
                    );
                })}
            </>
        );
    }
    return null;
};

AccordionGroup.propTypes = {
    selectedBlockGroup: PropTypes.instanceOf(Array).isRequired
};

export default AccordionGroup;
