import React, {
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useReducer,
    useState
} from "react";
import Button from "@mui/material/Button";
import FormContainer from "../../formComponents/FormContainer";
import RadioButton from "../../formComponents/RadioButton";
import FormReducer from "../../../utils/FormReducer";
import DialogDraggable from "../../dialog/DialogDraggable";
import MediaConsentDialog from "./MediaConsentDialog";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import MediaConsentSubmission from "./MediaConsentSubmission";
import {
    ChangeSelection,
    IsComplete
} from "../../formComponents/SpecialPageCompletion";
import T from "../../translations/Translations";

const MediaConsentPage = () => {
    const { state } = useContext(GlobalContext);
    const {
        currentPage,
        customStudentAttributesDto,
        pageCompletionDto,
        selectedValuesDto
    } = state || {};

    /**
     * values for customStudentAttribute & selectedValuesDto are the following:
     * true = "N"
     * false = "Y"
     */
    const initialFormState = {
        mediaBlackout: "Y",
        instructionalMedia: "Y",
        mediaCoverage: "Y"
    };
    const allTrueFormState = {
        mediaBlackout: "N",
        instructionalMedia: "N",
        mediaCoverage: "N"
    };
    const [formState, formDispatch] = useReducer(FormReducer, initialFormState);

    const [changeDetected, setChangeDetected] = useState(false);
    const [open, setOpen] = useState("false");
    const [mediaType, setMediaType] = useState("");
    const [renderFlag, setRenderFlag] = useState(true);

    const disabledClassName = formState.mediaBlackout === "N" ? "faded" : "";

    const customAttributeArray = useMemo(() => {
        return [
            "Publish Basic Student Info", //  mediaBlackout
            "Instructional Media", // instructionalMedia
            "Media Coverage" // mediaCoverage
        ];
    }, []);

    const selectedValueArray = useMemo(() => {
        return [
            "DIRECTORY_INFO_VALUE", // mediaBlackout
            "DIGITAL_MEDIA_LESSONS_VALUE", // instructionalMedia
            "SCH_DIST_MEDIA_USE_VALUE" // mediaCoverage
        ];
    }, []);

    const handleClickOpen = (id) => {
        setOpen(id);
    };

    /**
     * this takes the "name" attribute from the Radio button which is (camelCase) and replaces it with (Tile Case)
     * mediaBlackout => Media Blackout
     * instructionalMedia => Instructional Media
     * mediaCoverage => Media Coverage
     * @name convertNameToTileCase
     * @param {string} name
     */
    const convertNameToTileCase = (name) => {
        const result = name.replace(/([A-Z])/g, " $1");

        return result.charAt(0).toUpperCase() + result.slice(1);
    };

    /**
     * Dispatch radion button values and open dialog if appropriate
     * @name handleOnChange
     * @param e
     */
    const handleOnChange = (e) => {
        const { checked, name } = e.target;

        if (IsComplete({ currentPage, pageCompletionDto })) {
            setChangeDetected(true);

            return false;
        }

        if (name === "mediaBlackout" && checked) {
            formDispatch({
                type: "reset",
                payload: allTrueFormState
            });
            setMediaType(name);
            handleClickOpen("mediaDialog");

            return true;
        }
        formDispatch({
            type: "text",
            field: name,
            payload: checked ? "N" : "Y"
        });
        setMediaType(name);
        if (checked) {
            handleClickOpen("mediaDialog");
        }

        return true;
    };

    // if we have customStudent Attr... we need to initialize it to the following:
    // Publish Basic Student Info >  DIRECTORY_INFO_VALUE
    // Instructional Media > DIGITAL_MEDIA_LESSONS_VALUE
    // Media Coverage > SCH_DIST_MEDIA_USE_VALUE

    /**
     * CHECKING FOR PREVIOUS VALUES
     * @name hasPreviousSelectedValues
     * @param elementArray
     * @return {boolean|*}
     */
    const hasPreviousSelectedValues = useCallback(
        (elementArray) => {
            if (selectedValuesDto) {
                const match = selectedValuesDto.filter((dto) =>
                    elementArray.includes(dto.optionType)
                );
                if (match.length) {
                    if (match.length > 1) {
                        return true;
                    }
                    return match[0].value;
                }
            }
            return false;
        },
        [selectedValuesDto]
    );

    /**
     * CHECKING FOR PREVIOUS MEDIA CONSENT
     * @name hasPreviousMediaConsent
     * @param elementArray
     * @return {boolean|*}
     */
    const hasPreviousMediaConsent = useCallback(
        (elementArray) => {
            if (customStudentAttributesDto) {
                const match = customStudentAttributesDto.filter((dto) =>
                    elementArray.includes(dto.element)
                );
                if (match.length) {
                    if (match.length > 1) {
                        return true;
                    }
                    return match[0].value;
                }
            }
            return false;
        },
        [customStudentAttributesDto]
    );

    /**
     * Return the appropriate init value
     * @type {unknown}
     */
    const mediaBlackoutVal = useMemo(() => {
        return (
            hasPreviousSelectedValues([selectedValueArray[0]]) ||
            hasPreviousMediaConsent([customAttributeArray[0]]) ||
            "Y"
        );
    }, [
        customAttributeArray,
        hasPreviousMediaConsent,
        hasPreviousSelectedValues,
        selectedValueArray
    ]);

    /**
     * Return the appropriate init value
     * @type {unknown}
     */
    const instructionalMediaVal = useMemo(() => {
        return (
            hasPreviousSelectedValues([selectedValueArray[1]]) ||
            hasPreviousMediaConsent([customAttributeArray[1]]) ||
            "Y"
        );
    }, [
        customAttributeArray,
        hasPreviousMediaConsent,
        hasPreviousSelectedValues,
        selectedValueArray
    ]);

    /**
     * Return the appropriate init value
     * @type {unknown}
     */
    const mediaCoverageVal = useMemo(() => {
        return (
            hasPreviousSelectedValues([selectedValueArray[2]]) ||
            hasPreviousMediaConsent([customAttributeArray[2]]) ||
            "Y"
        );
    }, [
        customAttributeArray,
        hasPreviousMediaConsent,
        hasPreviousSelectedValues,
        selectedValueArray
    ]);

    /**
     * @name prePopFormState
     * @callback
     * @type {(function(): void)|*}
     */
    const prePopFormState = useCallback(() => {
        const resetFormState = {
            mediaBlackout: mediaBlackoutVal,
            instructionalMedia: instructionalMediaVal,
            mediaCoverage: mediaCoverageVal
        };
        formDispatch({
            type: "reset",
            payload: resetFormState
        });
    }, [instructionalMediaVal, mediaBlackoutVal, mediaCoverageVal]);

    /**
     * onEntry only, init the formState
     */
    useEffect(() => {
        if (renderFlag) {
            prePopFormState();
            setRenderFlag(false);
        }
    }, [prePopFormState, renderFlag]);

    return (
        <>
            <FormContainer title={T({ key: "Media_p1_header" })}>
                {hasPreviousMediaConsent(customAttributeArray) ? (
                    <section className="mt-2 mb-5">
                        {T({ key: "Media_p1_s1_YesRecordHeader" })}
                        {T({ key: "Media_p1_s1_YesRecord" })}
                    </section>
                ) : (
                    <section className="mb-5">
                        {T({ key: "Media_p1_s1_NoRecord" })}
                        {T({ key: "Media_p1_s2_NoRecord" })}
                        {T({ key: "Media_p1_s3_NoRecord" })}
                    </section>
                )}
                <div className="mt-3">
                    {T({ key: "Media_p1_BlackoutHeader" })}
                </div>
                <section>
                    <form className="mt-3">
                        <RadioButton
                            className="check-small-label"
                            checked={formState.mediaBlackout === "N"}
                            handleOnChange={handleOnChange}
                            id="mediaBlackout"
                            label={T({ key: "Media_p1_BlackoutMB" })}
                            name="mediaBlackout"
                            type="checkbox"
                            value="N"
                        />
                        <p className="ms-5">
                            {T({ key: "Media_p1_BlackoutMB_s1" })}
                        </p>
                        <RadioButton
                            className={`${disabledClassName} check-small-label`}
                            checked={formState.instructionalMedia === "N"}
                            disabled={formState.mediaBlackout === "N"}
                            handleOnChange={handleOnChange}
                            id="instructionalMedia"
                            label={T({ key: "Media_p1_BlackoutIM" })}
                            name="instructionalMedia"
                            type="checkbox"
                            value="N"
                        />
                        <p className={`${disabledClassName} ms-5`}>
                            {T({ key: "Media_p1_BlackoutIM_s1" })}
                        </p>
                        <RadioButton
                            className={`${disabledClassName} check-small-label`}
                            checked={formState.mediaCoverage === "N"}
                            disabled={formState.mediaBlackout === "N"}
                            handleOnChange={handleOnChange}
                            id="mediaCoverage"
                            label={T({ key: "Media_p1_BlackoutMC" })}
                            name="mediaCoverage"
                            type="checkbox"
                            value="N"
                        />
                        <p className={`${disabledClassName} ms-5`}>
                            {T({ key: "Media_p1_BlackoutMC_s1" })}
                        </p>
                    </form>
                </section>
                <br />
                <section>
                    <div>{T({ key: "Media_p1_s4_header" })}</div>
                    {T({ key: "Media_p1_s4" })}
                    {T({ key: "Media_p1_s5" })}
                </section>
            </FormContainer>
            {/* //////// Popup dialog for all media consent checkboxes below //////// */}
            <DialogDraggable
                // this action is passed to the DialogDraggable to switch the button text from "Submit" to "Confirm"
                actions={
                    <Button
                        className="submit-button-color ms-1"
                        autoFocus
                        onClick={() => {
                            setOpen("false");
                        }}
                    >
                        {T({ key: "ConfirmButton" })}
                    </Button>
                }
                id="mediaDialog"
                open={open}
                scrollType="body"
                setOpen={setOpen}
                titleName={T({ key: "PU_edit_header_MediaOpt" })}
            >
                <MediaConsentDialog
                    convertNameToTileCase={convertNameToTileCase(mediaType)}
                    mediaType={mediaType}
                />
            </DialogDraggable>
            {changeDetected && (
                <ChangeSelection setChangeDetected={setChangeDetected} />
            )}
            <MediaConsentSubmission
                customAttributeArray={customAttributeArray}
                formState={formState}
                setRenderFlag={setRenderFlag}
            />
        </>
    );
};

export default MediaConsentPage;
