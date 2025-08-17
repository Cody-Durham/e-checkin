import React from "react";
import PropTypes from "prop-types";
import { Accordion, AccordionSummary, AccordionDetails } from "@mui/material";
import Icon from "../icon/Icon";
import FormPage from "../formComponents/FormPage";
import T from "../translations/Translations";

import "../../styles/SimpleAccordion.scss";
import "../../styles/global/Colors.scss";

/**
 * An Accordion element with descriptive text that opens to display children
 * @name SimpleAccordion
 * @param {{}} blockGroupDto
 * @param {node} children
 * @param {string} classes
 * @param {string} expanded
 * @param {func} setExpanded
 * @return {JSX.Element}
 */
const SimpleAccordion = ({ blockGroupDto, classes, expanded, setExpanded }) => {
    const handleChange = () => {
        const elems = document.querySelectorAll(".accordion-bar");
        setTimeout(() => {
            [].forEach.call(elems, (el) => {
                el.classList.add("accordion-bar-bottom-radius");
            });
        }, 450);
        if (expanded === blockGroupDto.key) {
            setExpanded("0");
        } else {
            setExpanded(blockGroupDto.key);
            document
                .getElementById(`accordion-bar-${blockGroupDto.key}`)
                .classList.remove("accordion-bar-bottom-radius");
        }
    };

    const isExpanded = () => {
        return expanded === blockGroupDto.key;
    };

    const completedClass =
        blockGroupDto.status === "COMPLETE" ? "finished" : "";

    return (
        <div>
            <Accordion
                className={classes.accordionBar}
                expanded={expanded === blockGroupDto.key}
                onChange={() => {
                    handleChange();
                }}
                sx={{
                    boxShadow: "0 0 0 white"
                }}
            >
                <div
                    className={`accordion-bar accordion-bar-bottom-radius mt-4 ${completedClass}`}
                    id={`accordion-bar-${blockGroupDto.key}`}
                >
                    <AccordionSummary
                        className={`${classes.accordionSummary} row-reverse`}
                        expandIcon={
                            blockGroupDto.status === "COMPLETE" ? (
                                <Icon
                                    fill="#ededed"
                                    iconName="DROPDOWN_ARROW"
                                    width="20"
                                    className="mt-2 ms-1"
                                />
                            ) : (
                                <Icon
                                    iconName="DROPDOWN_ARROW"
                                    width="20"
                                    className="mt-2 ms-1"
                                />
                            )
                        }
                        id={blockGroupDto.key}
                    >
                        <div className="accordion-bar-heading">
                            <div className="{classes.heading} label-container">
                                <div className="accordion-bar-left-label completed">
                                    {T({ key: blockGroupDto.label })}
                                </div>
                                {blockGroupDto && (
                                    <>
                                        {blockGroupDto.status ===
                                            "COMPLETE" && (
                                            <div className="accordion-bar-right-label completed">
                                                {T({
                                                    key: "Accord_header_status_c"
                                                })}
                                            </div>
                                        )}
                                        {blockGroupDto.status ===
                                            "INCOMPLETE" && (
                                            <div className="accordion-bar-right-label">
                                                <p>
                                                    {T({
                                                        key: "Accord_header_status_i"
                                                    })}
                                                </p>
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    </AccordionSummary>
                </div>
                <div className="accordion-bar-background">
                    {blockGroupDto && (
                        // eslint-disable-next-line react/jsx-no-useless-fragment
                        <>
                            {blockGroupDto.status === "COMPLETE" ? (
                                <section
                                    className={`${classes.accordionBody} finished`}
                                >
                                    <AccordionDetails>
                                        {isExpanded() && (
                                            <FormPage
                                                blockGroupDto={blockGroupDto}
                                            />
                                        )}
                                    </AccordionDetails>
                                </section>
                            ) : (
                                <section className={classes.accordionBody}>
                                    <AccordionDetails>
                                        {isExpanded() && (
                                            <FormPage
                                                blockGroupDto={blockGroupDto}
                                            />
                                        )}
                                    </AccordionDetails>
                                </section>
                            )}
                        </>
                    )}
                </div>
            </Accordion>
        </div>
    );
};

SimpleAccordion.propTypes = {
    blockGroupDto: PropTypes.objectOf(PropTypes.any).isRequired,
    children: PropTypes.node,
    classes: PropTypes.objectOf(PropTypes.any),
    expanded: PropTypes.string,
    setExpanded: PropTypes.func
};

SimpleAccordion.defaultProps = {
    children: null,
    classes: {
        accordionSummary: "testing",
        accordionBody: "not-started" // this is the main body background?
    },
    expanded: "0",
    setExpanded: null
};

export default SimpleAccordion;
