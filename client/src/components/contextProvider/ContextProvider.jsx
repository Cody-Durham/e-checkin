import React, { useReducer } from "react";
import PropTypes from "prop-types";

// Set up our reducer function to act on Previous and Next selections
function reducer(state, action) {
    switch (action.type) {
        case "AdditionalDetailsDto":
            return {
                ...state,
                additionalDetailsDto: action.additionalDetailsDto
            };
        case "AllLanguages":
            return {
                ...state,
                allLanguages: action.allLanguages
            };
        case "CurrentPage":
            return {
                ...state,
                currentPage: action.currentPage
            };
        case "CustomStudentAttributesDto":
            return {
                ...state,
                customStudentAttributesDto:
                    action.customStudentAttributesDto || []
            };
        case "EcheckinComplete":
            return {
                ...state,
                echeckinComplete: action.echeckinComplete
            };
        case "EnrollmentDto":
            return {
                ...state,
                enrollmentDto: action.enrollmentDto
            };
        case "Get Username":
            return {
                ...state,
                username: action.username
            };
        case "GuardianAffirm":
            return {
                ...state,
                guardianAffirm: action.guardianAffirm
            };
        case "GuardianStudentMap":
            return {
                ...state,
                guardianStudentMap: action.guardianStudentMap
            };
        case "Guid":
            return {
                ...state,
                guid: action.guid
            };
        case "HouseholdDto":
            return {
                ...state,
                householdDto: action.householdDto
            };
        case "LocationDto":
            return {
                ...state,
                locationDto: action.locationDto
            };
        case "LocKey":
            return {
                ...state,
                locKey: action.locKey
            };
        case "Lang":
            return {
                ...state,
                lang: action.lang
            };
        case "MapId":
            return {
                ...state,
                mapId: action.mapId
            };
        case "PageCompletionDto":
            return {
                ...state,
                pageCompletionDto: action.pageCompletionDto
            };
        case "SchoolYearDto":
            return {
                ...state,
                schoolYearDto: action.schoolYearDto
            };
        case "SchoolYearKey":
            return {
                ...state,
                schoolYearKey: action.schoolYearKey
            };
        case "SelectedValuesDto":
            return {
                ...state,
                selectedValuesDto: action.selectedValuesDto || []
            };
        case "StudentImageUrl":
            return {
                ...state,
                studentImageUrl: action.studentImageUrl || null
            };
        case "StudentInfoDto":
            return {
                ...state,
                studentInfoDto: action.studentInfoDto
            };
        case "StudentMemberType":
            return {
                ...state,
                studentMemberType: action.studentMemberType
            };
        case "StudentNumber":
            return {
                ...state,
                studentNumber: action.studentNumber
            };
        case "Token Update":
            return {
                ...state,
                token: action.token
            };
        case "UserDetails":
            return {
                ...state,
                userDetails: action.userDetails
            };
        default:
            return { token: null };
    }
}

// Set the count to 0
const initialState = { token: null, username: null };
// Create a counter context, initially storing the initialState
const GlobalContext = React.createContext(initialState);
// Create a counter-provider to pass down the
const ContextProvider = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState);
    return (
        /**
         * Pass an object with the current state and dispatch values as props
         * to the context provider and allow all children of <CounterProvider/>
         * component to have these context values
         */
        // eslint-disable-next-line react/jsx-no-constructed-context-values
        <GlobalContext.Provider value={{ state, dispatch }}>
            {children}
        </GlobalContext.Provider>
    );
};

ContextProvider.propTypes = {
    children: PropTypes.node
};

ContextProvider.defaultProps = {
    children: null
};

export { GlobalContext, ContextProvider };
