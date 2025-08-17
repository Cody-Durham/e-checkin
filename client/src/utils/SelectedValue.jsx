import { useContext } from "react";
import { GlobalContext } from "../components/contextProvider/ContextProvider";

/**
 * A simple utility
 * @name SelectedValue
 * @param action
 * @param optionType
 * @return {*|null}
 * @constructor
 */
const SelectedValue = (action, optionType) => {
    const { state } = useContext(GlobalContext);
    const { selectedValuesDto } = state || {};

    /**
     * Return the value of the optionType
     * @name getSelectedValue
     * @return {*|null}
     */
    const getSelectedValue = () => {
        if (selectedValuesDto) {
            const match = selectedValuesDto.filter(
                (svDto) => svDto.optionType === optionType
            );

            return match.length ? match[0].value : null;
        }

        return null;
    };

    /**
     * Return whether the property exists in the selectedValuesDto array
     * @name getHasOwn
     * @return {boolean}
     */
    const getHasOwn = () => {
        if (selectedValuesDto) {
            const match = selectedValuesDto.filter(
                (svDto) => svDto.optionType === optionType
            );
            return !!match.length;
        }

        return false;
    };

    switch (action) {
        case "getValue":
            return getSelectedValue();
        case "getHasOwn":
            return getHasOwn();
        default:
            return false;
    }
};

export default SelectedValue;
