import React, { useCallback, useContext, useEffect, useState } from "react";
import Fade from "react-reveal/Fade";
import { GlobalContext } from "../contextProvider/ContextProvider";
import LoadingSvg from "../loadingSvg/LoadingSvg";
import EcheckinDao from "../../dao/EcheckinDao";
import Block from "../block/Block";
import CompletionBar from "../completionBar/CompletionBar";
import ProgressUtility from "../../utils/ProgressUtility";
import ESignatureFinalForm from "../formContent/eSignature/ESignatureFinalForm";
import SectionsCompletePopup from "../formContent/PopupDialogs/SectionsCompletePopup";
import YellowEcheckinButton from "../formInputs/buttons/YellowEcheckinButton";
import ParentDirections from "../formContent/PopupDialogs/ParentDirections";

import "../../styles/BlockGroup.scss";
import AlternateAccordionGroup from "../accordionGroup/AlternateAccordionGroup";
import T from "../translations/Translations";

/**
 * Configure and display the group of Blocks
 * @name BlockGroup
 * @return {JSX.Element}
 */
const BlockGroup = () => {
    const { dispatch, state } = useContext(GlobalContext);
    const {
        echeckinComplete,
        guardianStudentMap,
        mapId,
        pageCompletionDto,
        token
    } = state || {};

    const [blocks, setBlocks] = useState(null);
    const [completionWidth, setCompletionWidth] = useState("0");
    const [eSignatureFlag, setESignatureFlag] = useState(false);
    const [loader, setLoader] = useState(true);
    const [selectedBlock, setSelectedBlock] = useState(null);
    const [selectedBlockGroup, setSelectedBlockGroup] = useState(null);
    const [showBlockGroup, setShowBlockGroup] = useState(false);
    const [finishCheckinButton, setFinishCheckinButton] = useState(false);
    const [, setOpen] = useState("false");
    const [pageCompletionFlag, setPageCompletionFlag] = useState(true);

    const yellowButtonLabel = T({ key: "CompleteCheckinButton" }) || "";

    /**
     * Handle click events on the individual Blocks
     * @name handleClick
     * @param id
     */
    const handleClick = (id) => {
        setSelectedBlock(id - 1);
        setSelectedBlockGroup(blocks[id - 1]);
    };
    const showFinishButton = () => {
        return finishCheckinButton && parseInt(completionWidth, 10) === 100;
    };

    /**
     * @name getAccordionGroupsByBlock
     * @callback
     * @type {(function(): void)|*}
     */
    const getAccordionGroupsByBlock = useCallback(() => {
        const uniqueBlocks = [
            ...new Set(pageCompletionDto.map((obj) => obj.blockGroup))
        ];
        const blockGroup = [];
        uniqueBlocks.forEach((b) => {
            blockGroup[b - 1] = pageCompletionDto.filter(
                (obj) => obj.blockGroup === b
            );
        });
        setBlocks(blockGroup);
    }, [pageCompletionDto]);

    /**
     * If we don't have a pageCompletionDto yet, go get it
     */
    useEffect(() => {
        if (mapId && token && !pageCompletionDto) {
            if (pageCompletionFlag) {
                setPageCompletionFlag(false);
                const options = {
                    action: "pageCompletionTrackingRead",
                    mapId,
                    retrieveAllFlag: true,
                    setLoader,
                    token
                };
                EcheckinDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;
                        dispatch({
                            type: "PageCompletionDto",
                            pageCompletionDto: payload
                        });
                        setPageCompletionFlag(true);
                    }
                });
            }
        }
    }, [
        dispatch,
        getAccordionGroupsByBlock,
        mapId,
        pageCompletionDto,
        pageCompletionFlag,
        token
    ]);

    /**
     * Set the completion width of the completion bar
     */
    useEffect(() => {
        if (pageCompletionDto) {
            getAccordionGroupsByBlock();
            const options = {
                action: "progressCompletionBar",
                pageCompletionDto
            };
            const completion = ProgressUtility(options);
            setCompletionWidth(completion.toString());
        }
    }, [getAccordionGroupsByBlock, pageCompletionDto]);

    useEffect(() => {
        if (eSignatureFlag) {
            setShowBlockGroup(false);
        } else if (blocks && guardianStudentMap) {
            setShowBlockGroup(!echeckinComplete);
        }
    }, [blocks, echeckinComplete, eSignatureFlag, guardianStudentMap]);

    if (echeckinComplete) {
        return <AlternateAccordionGroup />;
    }

    return (
        <div className="blockGroup-container">
            {showBlockGroup && (
                <>
                    {/*
                    ParentDirections is ready, just waiting to wire it up
                    NEEDS TO MAKE CALL TO IC SERVICE?
                    if ic service === true(complete) then show <SectionsCompletePopup />
                    */}
                    {parseInt(completionWidth, 10) === 100 && (
                        <SectionsCompletePopup
                            setESignatureFlag={setESignatureFlag}
                            setFinishCheckinButton={setFinishCheckinButton}
                        />
                    )}
                    {showFinishButton() && (
                        <Fade>
                            <YellowEcheckinButton
                                onClick={() => {
                                    setOpen("false");
                                    setESignatureFlag(true);
                                }}
                                label={yellowButtonLabel}
                            />
                        </Fade>
                    )}
                    {parseInt(completionWidth, 10) < 100 &&
                        !selectedBlock &&
                        selectedBlock !== 0 && <ParentDirections />}
                    <CompletionBar completionWidth={completionWidth} />
                    <div className="blocks">
                        {blocks.map((block, index) => {
                            const indexKey = `block-${index}`;
                            return (
                                <Block
                                    blockArray={block}
                                    blockIndex={index}
                                    handleClick={handleClick}
                                    id={index + 1}
                                    key={indexKey}
                                    numberOfBlocks={blocks.length}
                                    tabIndex={0}
                                    selectedBlock={selectedBlock}
                                    selectedBlockGroup={selectedBlockGroup}
                                />
                            );
                        })}
                    </div>
                </>
            )}
            {blocks &&
                guardianStudentMap &&
                !showBlockGroup &&
                eSignatureFlag && <ESignatureFinalForm />}
            {loader && <LoadingSvg />}
        </div>
    );
};

export default BlockGroup;
