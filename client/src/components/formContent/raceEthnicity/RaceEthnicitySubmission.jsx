import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import EcheckinDao from "../../../dao/EcheckinDao";
import ContextUpdate from "../../../utils/ContextUpdate";
import SpecialPageCompletion from "../../formComponents/SpecialPageCompletion";

import "../../../styles/pageCompletion/RaceEthnicity.scss";
import T from "../../translations/Translations";

/**
 * Handle Submission procedure for the Race/Ethnicity page
 * @name RaceEthnicitySubmission
 * @param formState
 * @return {JSX.Element|null}
 * @constructor
 */
const RaceEthnicitySubmission = ({ formState }) => {
    // these are context variables getting pulled from GlobalContext
    const { dispatch, state } = useContext(GlobalContext);
    const {
        // pulling each one of these out of state or an empty object
        additionalDetailsDto,
        mapId,
        pageCompletionDto,
        selectedValuesDto,
        studentNumber,
        token,
        username
    } = state || {};

    const [pageDto, setPageDto] = useState(null);

    const toastError19 = T({ key: "Toast_s19" }) || "";
    const toastError20 = T({ key: "Toast_s20" }) || "";

    /**
     * Construct the studentRaceDto
     * @return {{hispanicLatino: (number|number|*), hawPac: (number|number|*), amerIndian: (number|number|*), white: (number|number|*), studentNumber: *, asian: (number|number|*), black: (number|number|*)}}
     */
    const getStudentRaceDto = () => {
        return {
            amerIndian: formState.IDENT_RACE_ETH_AM_IND,
            asian: formState.IDENT_RACE_ETH_ASIAN,
            black: formState.IDENT_RACE_ETH_BLACK,
            hawPac: formState.IDENT_RACE_ETH_HAW,
            hispanicLatino: formState.IDENT_RACE_ETH_HIS_LAT,
            studentNumber,
            white: formState.IDENT_RACE_ETH_WHITE
        };
    };

    /**
     * The user must select latin/hispanic origin AND at least one race, unless they are declining
     * @name validateRaceEthnicity
     * @return {boolean}
     */
    const validateRaceEthnicity = () => {
        if (
            !formState.RACE_ETHNICITY_DECLINATION ||
            formState.RACE_ETHNICITY_DECLINATION === "N"
        ) {
            if (
                !formState.IDENT_RACE_ETH_HIS_LAT ||
                formState.IDENT_RACE_ETH_HIS_LAT === -1
            ) {
                // toast.error("Please indicate if the student is of Hispanic/Latino origin!", { autoClose: 10000 });
                toast.error(toastError19, { autoClose: 10000 });
                return false;
            }
            if (
                formState.IDENT_RACE_ETH_AM_IND.toString() === "0" &&
                formState.IDENT_RACE_ETH_ASIAN.toString() === "0" &&
                formState.IDENT_RACE_ETH_BLACK.toString() === "0" &&
                formState.IDENT_RACE_ETH_HAW.toString() === "0" &&
                formState.IDENT_RACE_ETH_WHITE.toString() === "0"
            ) {
                // toast.error("Please select at least one option to indicate your student's race!", { autoClose: 10000 });
                toast.error(toastError20, { autoClose: 10000 });
                return false;
            }
        }

        return true;
    };

    /**
     * Submit the Selected Values and update the context variable
     * @name handleSubmit
     * @return {boolean}
     */
    const handleSubmit = () => {
        if (pageDto && pageDto.status === "COMPLETE") {
            return true;
        }
        // 1. validate that hispanic/latino has been selected and at least one
        //    race - or else that identifyNo has been checked
        if (!validateRaceEthnicity()) {
            return false;
        }
        // 2. construct the new dtos for create/update
        if (
            !formState.RACE_ETHNICITY_DECLINATION ||
            formState.RACE_ETHNICITY_DECLINATION === "N"
        ) {
            const selectedValues = Object.keys(formState).reduce(
                (results, field) => {
                    const selectedValue = {
                        additionalDetailsDto,
                        optionType: field,
                        lastUpdatedBy: username,
                        createdBy: username,
                        studentNumber,
                        mapId,
                        value: formState[field]
                    };
                    if (selectedValuesDto) {
                        const match = selectedValuesDto.filter(
                            (svDto) => svDto.optionType === field
                        );
                        if (match.length) {
                            const [myDto] = match;
                            myDto.additionalDetailsDto = additionalDetailsDto;
                            myDto.lastUpdatedBy = username;
                            myDto.studentNumber = studentNumber;
                            myDto.value = formState[field];
                            results.push(myDto);

                            return results;
                        }
                    }
                    results.push(selectedValue);

                    return results;
                },
                []
            );
            // ic update
            const studentRaceDto = getStudentRaceDto();
            const options = {
                action: "raceEthnicityCreate",
                dto: studentRaceDto,
                mapId,
                subject: "Race Ethnicity Selections",
                token
            };
            EcheckinDao(options).then((response) => {
                if (response) {
                    // echeckin
                    const svOptions = {
                        action: "selectedValue",
                        dto: selectedValues,
                        token
                    };
                    EcheckinDao(svOptions).then((svResponse) => {
                        if (svResponse) {
                            const updateArray = selectedValuesDto || [];
                            const svUpdateOptions = {
                                payload: svResponse.data.payload,
                                updateArray
                            };
                            const svUpdated = ContextUpdate(svUpdateOptions);
                            dispatch({
                                type: "SelectedValuesDto",
                                selectedValuesDto: svUpdated
                            });
                        }
                    });
                }
            });
        } else {
            let dto = {
                additionalDetailsDto,
                optionType: "RACE_ETHNICITY_DECLINATION",
                lastUpdatedBy: username,
                createdBy: username,
                studentNumber,
                mapId,
                value: "Y"
            };
            if (selectedValuesDto) {
                const match = selectedValuesDto.filter(
                    (svDto) => svDto.optionType === "RACE_ETHNICITY_DECLINATION"
                );
                if (match.length) {
                    [dto] = match;
                    dto.additionalDetailsDto = additionalDetailsDto;
                    dto.lastUpdatedBy = username;
                    dto.studentNumber = studentNumber;
                    dto.value = "Y";
                }
            }
            // echeckin
            const svOptions = {
                action: "selectedValue",
                dto: [dto],
                token
            };
            EcheckinDao(svOptions).then((svResponse) => {
                if (svResponse) {
                    const updateArray = selectedValuesDto || [];
                    const svUpdateOptions = {
                        payload: svResponse.data.payload,
                        updateArray
                    };
                    const svUpdated = ContextUpdate(svUpdateOptions);
                    dispatch({
                        type: "SelectedValuesDto",
                        selectedValuesDto: svUpdated
                    });
                }
            });
        }

        return true;
    };

    /**
     * Set the pageDto object to pass to SpecialPageCompletion
     */
    useEffect(() => {
        if (pageCompletionDto) {
            const match = pageCompletionDto.filter(
                (dto) => dto.shortName === "RACE_ETHNICITY"
            );
            if (match.length) {
                setPageDto(match[0]);
            }
        }
    }, [pageCompletionDto]);

    if (pageDto) {
        return (
            <div className="at-bottom-RaceEthnicity">
                <SpecialPageCompletion
                    pageDto={pageDto}
                    handleSubmit={handleSubmit}
                />
            </div>
        );
    }
    return null;
};

RaceEthnicitySubmission.propTypes = {
    formState: PropTypes.objectOf(PropTypes.any)
};

RaceEthnicitySubmission.defaultProps = {
    formState: null
};

export default RaceEthnicitySubmission;
