import React from "react";
import PropTypes from "prop-types";
import ExpandLessIcon from "@mui/icons-material/ExpandLess";

import "../../../styles/AutoSuggest.scss";

/**
 * Build the auto complete list
 * @name OptionList
 * @param {string} className
 * @param {[]} filteredOptions
 * @param {func} formDispatch
 * @param {{}} formState
 * @param {func} setActiveOption
 * @param {func} setSearchFlag
 * @param {func} setShowOptions
 * @param {bool} showOptions
 * @component
 */
const OptionList = ({
    className,
    filteredOptions,
    formDispatch,
    formState,
    guardianPersonId,
    setActiveOption,
    setSearchFlag,
    setShowOptions,
    showOptions
}) => {
    /**
     * @name getTodaysDate
     * @return {`${number}-${string}-${string}`}
     */
    const getTodaysDate = () => {
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, "0");
        const hh = String(today.getHours()).padStart(2, "0");
        const ii = String(today.getMinutes()).padStart(2, "0");
        // January is 0!
        const mm = String(today.getMonth() + 1).padStart(2, "0");
        const ss = String(today.getSeconds()).padStart(2, "0");
        const yyyy = today.getFullYear();

        return `${yyyy}-${mm}-${dd}T${hh}:${ii}:${ss}`;
    };
    /**
     * When an item of the options list is clicked enter the corresponding guid
     * into the search textfield
     * @name handleClick
     * @param {number} index
     */
    const handleClick = (index) => {
        setActiveOption(index);
        const language = filteredOptions[index].description;
        if (language) {
            // setSuggest(language);
            const tempFormState = structuredClone(formState);
            const updatedArray = tempFormState.guardians.map((guardian) => {
                const dto = guardian;
                if (
                    parseInt(guardian.guardianPersonId, 10) ===
                    parseInt(guardianPersonId, 10)
                ) {
                    dto.userWarning = `${guardian.firstName}-${language}`;
                    dto.description = `${guardianPersonId}-ExChk-${getTodaysDate()}}`;
                    dto.suggest = language;
                }

                return dto;
            });
            formDispatch({
                type: "reset",
                payload: { guardians: updatedArray }
            });
        }
        setShowOptions(false);
        if (setSearchFlag) {
            setSearchFlag(true);
        }
    };

    /**
     * Reset the text input to initial and remove the options list
     * @name resetAutoSuggest
     */
    const resetAutoSuggest = () => {
        setShowOptions(false);
        const tempFormState = structuredClone(formState);
        const updatedArray = tempFormState.guardians.map((guardian) => {
            const dto = guardian;
            if (
                parseInt(guardian.guardianPersonId, 10) ===
                parseInt(guardianPersonId, 10)
            ) {
                dto.suggest = "";
            }

            return dto;
        });
        formDispatch({
            type: "reset",
            payload: { guardians: updatedArray }
        });
    };

    if (showOptions) {
        if (filteredOptions?.length) {
            return (
                <div className="auto-suggest-contain">
                    <div className={className}>
                        <ul>
                            <li className="text-center border-bottom">
                                <ExpandLessIcon
                                    className="mb-2"
                                    onClick={resetAutoSuggest}
                                    onKeyDown={resetAutoSuggest}
                                />
                            </li>
                            {filteredOptions.map((dto, index) => {
                                const uniqueKey = `autoSuggest-${index}`;
                                return (
                                    <li className="names" key={uniqueKey}>
                                        <button
                                            className="btn btn-tex-link"
                                            onClick={() => handleClick(index)}
                                            onKeyDown={() => handleClick(index)}
                                            type="button"
                                        >
                                            <div className="single">
                                                {dto.description}
                                            </div>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>
            );
        }

        return (
            <div className="auto-suggest-contain">
                <div className={className}>
                    <ul>
                        <li className="text-center">
                            <ExpandLessIcon
                                className="mb-2"
                                onClick={resetAutoSuggest}
                            />
                        </li>
                        <li>
                            <div>Not Found!</div>
                            <div>Please Enter a Valid Language</div>
                        </li>
                    </ul>
                </div>
            </div>
        );
    }

    return null;
};

OptionList.propTypes = {
    className: PropTypes.string,
    filteredOptions: PropTypes.instanceOf(Array),
    formDispatch: PropTypes.func.isRequired,
    formState: PropTypes.oneOfType([PropTypes.object]).isRequired,
    guardianPersonId: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
        .isRequired,
    setActiveOption: PropTypes.func.isRequired,
    setSearchFlag: PropTypes.func,
    setShowOptions: PropTypes.func.isRequired,
    showOptions: PropTypes.bool
};

OptionList.defaultProps = {
    className: "auto-suggest",
    filteredOptions: [],
    setSearchFlag: null,
    showOptions: false
};

export default OptionList;
