import React, { useContext, useState, useEffect } from "react";
import PropTypes from "prop-types";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import SpecialPageCompletion from "../../formComponents/SpecialPageCompletion";
import EcheckinDao from "../../../dao/EcheckinDao";
import ContextUpdate from "../../../utils/ContextUpdate";
import T from "../../translations/Translations";

import "../../../styles/pageCompletion/MilitaryExclusion.scss";

/**
 * @param formState
 * @return {JSX.Element|null}
 * @constructor
 */
const MilitaryExclusionSubmission = ({ formState }) => {
    // these are context variables getting pulled from GlobalContext
    const { dispatch, state } = useContext(GlobalContext);
    const {
        // pulling each one of these out of state or an empty object
        additionalDetailsDto,
        customStudentAttributesDto,
        enrollmentDto,
        guardianStudentMap,
        mapId,
        pageCompletionDto,
        selectedValuesDto,
        studentNumber,
        token,
        username
    } = state || {};
    const [pageDto, setPageDto] = useState(null);

    const toastError17 = T({ key: "toastError17" }) || "";

    /**
     * Return a customStudentAttributeDto
     * @name getCustomStudentAttributeDto
     * @return {{attributeId: null, enrollmentId, objectName: string, personId, value: string, element: string}}
     */
    const getCustomStudentAttributeDto = () => {
        return {
            attributeId: null,
            element: "armed_forces",
            enrollmentId: enrollmentDto.key,
            objectName: "Enrollment",
            personId: guardianStudentMap.studentPersonId,
            value: formState.militaryExclusion
        };
    };

    const validateForm = () => {
        return formState && ["Y", "N"].includes(formState.militaryExclusion);
    };

    const handleSubmit = () => {
        if (pageDto && pageDto.status === "COMPLETE") {
            return true;
        }
        if (!validateForm()) {
            // toast.error("Please choose an option for Military Recruiting", {autoClose: 10000});
            toast.error(toastError17, { autoClose: 10000 });

            return false;
        }
        if (guardianStudentMap && enrollmentDto) {
            const customStudent = getCustomStudentAttributeDto();
            const options = {
                action: "customStudentAttributeCreate",
                customStudentDto: customStudent,
                mapId,
                token,
                subject: "Military Exclusion Selection"
            };
            EcheckinDao(options).then((response) => {
                if (response) {
                    const { payload } = response.data;
                    const updateArray = customStudentAttributesDto || [];
                    const csaUpdateOptions = {
                        payload,
                        updateArray
                    };
                    const updated = ContextUpdate(csaUpdateOptions);
                    dispatch({
                        type: "CustomStudentAttributesDto",
                        customStudentAttributesDto: updated
                    });
                    // this is Initializing a default selected value //
                    let selectedValue = {
                        additionalDetailsDto,
                        optionType: "MILITARY_EXCLUSION_VALUE",
                        lastUpdatedBy: username,
                        createdBy: username,
                        studentNumber,
                        mapId,
                        value: formState.militaryExclusion
                    };
                    // this is the selected value below in the "UPPERCASE_NAME_FROM_DRUPAL"
                    if (selectedValuesDto) {
                        const match = selectedValuesDto.filter(
                            (svdto) =>
                                svdto.optionType === "MILITARY_EXCLUSION_VALUE"
                        );
                        if (match.length) {
                            [selectedValue] = match;
                            selectedValue.additionalDetailsDto =
                                additionalDetailsDto;
                            selectedValue.lastUpdatedBy = username;
                            selectedValue.studentNumber = studentNumber;
                            selectedValue.value = formState.militaryExclusion;
                        }
                    }
                    const svOptions = {
                        action: "selectedValue",
                        dto: [selectedValue],
                        token
                    };
                    EcheckinDao(svOptions).then((svResponse) => {
                        // if we get a response, then set a key for each one
                        if (svResponse) {
                            const updateArray2 = selectedValuesDto || [];
                            const svUpdateOptions = {
                                payload: svResponse.data.payload,
                                updateArray: updateArray2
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
        }
        return true;
    };

    /**
     * Set the pageDto object to pass to SpecialPageCompletion
     */
    useEffect(() => {
        if (pageCompletionDto) {
            const match = pageCompletionDto.filter(
                (dto) => dto.shortName === "MILITARY_EXCLUSION"
            );
            if (match.length) {
                setPageDto(match[0]);
            }
        }
    }, [pageCompletionDto]);

    if (pageDto) {
        return (
            <div className="at-bottom-MilitaryExclusion">
                <SpecialPageCompletion
                    pageDto={pageDto}
                    handleSubmit={handleSubmit}
                />
            </div>
        );
    }
    return null;
};

MilitaryExclusionSubmission.propTypes = {
    formState: PropTypes.objectOf(PropTypes.any)
};

MilitaryExclusionSubmission.defaultProps = {
    formState: null
};

export default MilitaryExclusionSubmission;
