import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import ProgressUtility from "../../utils/ProgressUtility";
import T from "../translations/Translations";
import AccordionGroup from "../accordionGroup/AccordionGroup";

import "../../styles/Block.scss";

/**
 * Display a Block of content in the BlockGroup
 * @name Block
 * @param blockArray
 * @param blockIndex
 * @param handleClick
 * @param id
 * @param tabIndex
 * @param selectedBlock
 * @param selectedBlockGroup
 * @return {JSX.Element}
 */
const Block = ({
    blockArray,
    blockIndex,
    handleClick,
    id,
    numberOfBlocks,
    tabIndex,
    selectedBlock,
    selectedBlockGroup
}) => {
    const [completionBorder, setCompletionBorder] = useState("");
    const blockNumberClass = {
        1: "one",
        2: "two",
        3: "three",
        4: "four"
    };

    const blockLabel = (completedBorder, completedBackground, idxKey, obj) => {
        return (
            <p
                className={completedBorder}
                id={completedBackground}
                key={idxKey}
            >
                {T({ key: obj.label })}
                {blockArray && obj.status === "COMPLETE" ? (
                    <span>&#9989;</span>
                ) : (
                    ""
                )}
            </p>
        );
    };

    /**
     * If blockArray, then figure its completion status
     */
    useEffect(() => {
        if (blockArray) {
            const options = {
                action: "progressBlock",
                blockArray
            };
            const completion = ProgressUtility(options);
            if (completion === 100) {
                setCompletionBorder("complete-border");
            } else {
                setCompletionBorder("");
            }
        }
    }, [blockArray]);

    return (
        <>
            <div
                className={`block-container ${completionBorder}`}
                role="button"
                tabIndex={tabIndex}
                onClick={() => {
                    handleClick(id);
                }}
                onKeyDown={() => {
                    handleClick(id);
                }}
            >
                <div className="block-content-container">
                    <div className="block-forms">
                        {blockArray.map((obj, idx) => {
                            const completedBorder =
                                obj.status === "COMPLETE"
                                    ? "complete-border"
                                    : "";

                            const completedBackground =
                                obj.status === "COMPLETE"
                                    ? "complete-background"
                                    : "";

                            const idxKey = `${blockArray.key}-pageName-${idx}`;
                            return (
                                <div
                                    className={
                                        selectedBlock === null ||
                                        selectedBlock === blockIndex
                                            ? ""
                                            : "faded"
                                    }
                                    key={`${idxKey}-wrapper`}
                                >
                                    {blockLabel(
                                        completedBorder,
                                        completedBackground,
                                        idxKey,
                                        obj
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="block-container-enter">
                    <button className="enter-block" tabIndex={0} type="button">
                        {T({ key: "Enter" })}
                    </button>
                </div>
            </div>
            <div
                className={`accordion-container ${blockNumberClass[numberOfBlocks]}`}
            >
                {/* eslint-disable */}
                {selectedBlockGroup &&
                    selectedBlockGroup[0].key === blockArray[0].key && (
                        <div className="accordion-group-container">
                            <AccordionGroup
                                selectedBlockGroup={selectedBlockGroup}
                            />
                        </div>
                    )}
                {/* eslint-enable */}
            </div>
        </>
    );
};

Block.propTypes = {
    blockArray: PropTypes.instanceOf(Array).isRequired,
    blockIndex: PropTypes.number,
    handleClick: PropTypes.func,
    id: PropTypes.number,
    numberOfBlocks: PropTypes.number,
    tabIndex: PropTypes.number,
    selectedBlock: PropTypes.number,
    selectedBlockGroup: PropTypes.instanceOf(Array)
};

Block.defaultProps = {
    blockIndex: null,
    handleClick: null,
    id: 0,
    numberOfBlocks: 4,
    tabIndex: 0,
    selectedBlock: null,
    selectedBlockGroup: []
};

export default Block;
