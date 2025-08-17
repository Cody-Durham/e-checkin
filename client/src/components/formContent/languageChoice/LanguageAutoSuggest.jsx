import React, { useContext, useState } from "react";
import PropTypes from "prop-types";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import OptionList from "./OptionList";
import Icon from "../../icon/Icon";
import { IsComplete } from "../../formComponents/SpecialPageCompletion";

/**
 * Display a textfield that responds to user input by showing a list of
 * Employees matching the Name, Username, or Employee Number entered
 * @name LanguageAutoSuggest
 * @param {string} className
 * @param {func} formDispatch
 * @param {{}} formState
 * @param {string} id
 * @param {string} label
 * @param {string} name
 * @param {func} setSearchFlag
 * @return {JSX.element}
 * @constructor
 */
const LanguageAutoSuggest = ({
    formDispatch,
    formState,
    guardianPersonId,
    id,
    index,
    label,
    name,
    setChangeDetected,
    setSearchFlag
}) => {
    const { state } = useContext(GlobalContext);
    const { allLanguages, currentPage, pageCompletionDto } = state || {};

    // auto complete state setup
    const [activeOption, setActiveOption] = useState(0);
    const [filteredOptions, setFilteredOptions] = useState([]);
    const [showOptions, setShowOptions] = useState(false);

    const clearSearch = () => {
        if (IsComplete({ currentPage, pageCompletionDto })) {
            setChangeDetected(true);

            return false;
        }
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

        return true;
    };

    /**
     * On change, read input value and filter the studentAutoSuggest accordingly
     * @name handleChange
     * @param {{}} e
     */
    const handleChange = (e) => {
        const { value } = e.target;
        if (IsComplete({ currentPage, pageCompletionDto })) {
            setChangeDetected(true);

            return false;
        }
        if (value.length >= 2 && allLanguages && allLanguages.length > 0) {
            const filteredPayload = allLanguages.filter(
                (dto) =>
                    dto &&
                    dto.description &&
                    dto.description.toLowerCase().includes(value.toLowerCase())
            );
            const filteredArray = filteredPayload.reduce((results, dto) => {
                const { description, key, languageTag } = dto;
                const newObject = {
                    description,
                    key,
                    languageTag
                };
                results.push(newObject);

                return results;
            }, []);
            setFilteredOptions(filteredArray);
            setShowOptions(true);
        }
        const tempFormState = structuredClone(formState);
        const updatedArray = tempFormState.guardians.map((guardian) => {
            const dto = guardian;
            if (
                parseInt(guardian.guardianPersonId, 10) ===
                parseInt(guardianPersonId, 10)
            ) {
                dto.suggest = value;
            }

            return dto;
        });
        formDispatch({
            type: "reset",
            payload: { guardians: updatedArray }
        });

        return true;
    };

    return (
        <div>
            <label htmlFor={id} className="mt-1">
                {label}:{" "}
                <span className="deleteicon">
                    <input
                        className="auto-suggest-input"
                        id={id}
                        name={name}
                        onChange={handleChange}
                        type="text"
                        value={formState.guardians[index].suggest}
                    />
                    <span
                        onClick={() => {
                            clearSearch();
                        }}
                        onKeyDown={() => {
                            clearSearch();
                        }}
                        role="button"
                        tabIndex={0}
                    >
                        <Icon
                            className="clear-icon"
                            fill="#666666"
                            height="13"
                            iconName="DELETE"
                            width="13"
                        />
                    </span>
                </span>
            </label>
            <OptionList
                activeOption={activeOption}
                filteredOptions={filteredOptions}
                formDispatch={formDispatch}
                formState={formState}
                guardianPersonId={guardianPersonId}
                name={name}
                setActiveOption={setActiveOption}
                setChangeDetected={setChangeDetected}
                setSearchFlag={setSearchFlag}
                setShowOptions={setShowOptions}
                showOptions={showOptions}
            />
        </div>
    );
};

LanguageAutoSuggest.propTypes = {
    formDispatch: PropTypes.func.isRequired,
    formState: PropTypes.oneOfType([PropTypes.object]),
    guardianPersonId: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
        .isRequired,
    id: PropTypes.string,
    index: PropTypes.number.isRequired,
    label: PropTypes.string,
    name: PropTypes.string.isRequired,
    setChangeDetected: PropTypes.func.isRequired,
    setSearchFlag: PropTypes.func
};

LanguageAutoSuggest.defaultProps = {
    formState: null,
    id: "",
    label: "",
    setSearchFlag: null
};

export default LanguageAutoSuggest;
