import React, { useContext, useEffect, useState } from "react";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import EcheckinDao from "../../../dao/EcheckinDao";
import SpecialPageCompletion from "../../formComponents/SpecialPageCompletion";
import ContextUpdate from "../../../utils/ContextUpdate";

import "../../../styles/pageCompletion/CodeOfConduct.scss";

/**
 * Submit the selected value - update the context and trigger the page completion
 * @name CodeOfConductParentGuideSubmission
 * @return {JSX.Element}
 * @constructor
 */
const CodeOfConductParentGuideSubmission = () => {
    const { dispatch, state } = useContext(GlobalContext);
    const {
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
    /**
     * Return a customStudentAttributeDto
     * @name getCustomStudentAttributeDto
     * @return {{attributeId: null, enrollmentId, objectName: string, personId, value: string, element: string}}
     */
    const getCustomStudentAttributeDtoCoc = () => {
        return {
            attributeId: null,
            element: "parent_code_of_conduct",
            enrollmentId: enrollmentDto.key,
            objectName: "Enrollment",
            personId: guardianStudentMap.studentPersonId,
            value: "Y"
        };
    };

    const createCodeOfConduct = () => {
        const customStudent = getCustomStudentAttributeDtoCoc();
        const options = {
            action: "customStudentAttributeCreate",
            customStudentDto: customStudent,
            mapId,
            token,
            subject: "Acknowledgment For Code Of Conduct"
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
                // init new selectedValue
                let selectedValue = {
                    additionalDetailsDto,
                    optionType: "PARENT_CODE_OF_CONDUCT",
                    lastUpdatedBy: username,
                    createdBy: username,
                    studentNumber,
                    mapId,
                    value: "Y"
                };
                if (selectedValuesDto) {
                    const match = selectedValuesDto.filter(
                        (svDto) => svDto.optionType === "PARENT_CODE_OF_CONDUCT"
                    );
                    if (match.length) {
                        // if it already exists, update the selectedValue
                        [selectedValue] = match;
                        selectedValue.additionalDetailsDto =
                            additionalDetailsDto;
                        selectedValue.lastUpdatedBy = username;
                        selectedValue.studentNumber = studentNumber;
                        selectedValue.value = "Y";
                    }
                }
                const svOptions = {
                    action: "selectedValue",
                    dto: [selectedValue],
                    token
                };
                EcheckinDao(svOptions).then((svResponse) => {
                    if (svResponse) {
                        const updateArray2 = selectedValuesDto || [];
                        const svUpdateOptions = {
                            payload: svResponse.data.payload,
                            updateArray: updateArray2
                        };
                        const newUpdate = ContextUpdate(svUpdateOptions);
                        dispatch({
                            type: "SelectedValuesDto",
                            selectedValuesDto: newUpdate
                        });
                    }
                });
            }
        });
    };

    const getCustomStudentAttributeDtoPg = () => {
        return {
            attributeId: null,
            element: "parent_guide",
            enrollmentId: enrollmentDto.key,
            objectName: "Enrollment",
            personId: guardianStudentMap.studentPersonId,
            value: "Y"
        };
    };

    const createParentGuide = () => {
        const customStudent = getCustomStudentAttributeDtoPg();
        const options = {
            action: "customStudentAttributeCreate",
            customStudentDto: customStudent,
            mapId,
            token,
            subject: "Acknowledgment For Parent Guide"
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
                // init new selectedValue
                let selectedValue = {
                    additionalDetailsDto,
                    optionType: "PARENT_GUIDE",
                    lastUpdatedBy: username,
                    createdBy: username,
                    studentNumber,
                    mapId,
                    value: "Y"
                };
                if (selectedValuesDto) {
                    const match = selectedValuesDto.filter(
                        (svDto) => svDto.optionType === "PARENT_GUIDE"
                    );
                    if (match.length) {
                        // if it already exists, update the selectedValue
                        [selectedValue] = match;
                        selectedValue.additionalDetailsDto =
                            additionalDetailsDto;
                        selectedValue.lastUpdatedBy = username;
                        selectedValue.studentNumber = studentNumber;
                        selectedValue.value = "Y";
                    }
                }
                const svOptions = {
                    action: "selectedValue",
                    dto: [selectedValue],
                    token
                };
                EcheckinDao(svOptions).then((svResponse) => {
                    if (svResponse) {
                        const updateArray2 = selectedValuesDto || [];
                        const svUpdateOptions = {
                            payload: svResponse.data.payload,
                            updateArray: updateArray2
                        };
                        const newUpdate = ContextUpdate(svUpdateOptions);
                        dispatch({
                            type: "SelectedValuesDto",
                            selectedValuesDto: newUpdate
                        });
                    }
                });
            }
        });
    };

    /**
     * Create a CustomStudentAttribute and a SelectedValue
     * @name handleSubmit
     */
    const handleSubmit = () => {
        if (pageDto && pageDto.status === "COMPLETE") {
            return true;
        }
        if (guardianStudentMap && enrollmentDto) {
            createCodeOfConduct();
            createParentGuide();
        }

        return true;
    };

    /**
     * Set the pageDto object to pass to SpecialPageCompletion
     */
    useEffect(() => {
        if (pageCompletionDto) {
            const match = pageCompletionDto.filter(
                (dto) => dto.shortName === "CODE_OF_CONDUCT_PARENT_GUIDE"
            );
            if (match.length) {
                setPageDto(match[0]);
            }
        }
    }, [pageCompletionDto]);

    if (pageDto) {
        return (
            <div className="at-bottom-CodeOfConduct">
                <SpecialPageCompletion
                    pageDto={pageDto}
                    handleSubmit={handleSubmit}
                />
            </div>
        );
    }

    return null;
};

export default CodeOfConductParentGuideSubmission;
