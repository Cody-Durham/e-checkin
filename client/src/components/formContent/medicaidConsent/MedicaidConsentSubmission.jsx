import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import ContextUpdate from "../../../utils/ContextUpdate";
import EcheckinDao from "../../../dao/EcheckinDao";
import SpecialPageCompletion from "../../formComponents/SpecialPageCompletion";
import T from "../../translations/Translations";

import "../../../styles/pageCompletion/MedicaidConsent.scss";

/**
 * Handle the submission of Medicaid Consent
 * @name MedicaidConsentSubmission
 * @param formState
 * @return {JSX.Element|null}
 * @constructor
 */
const MedicaidConsentSubmission = ({ formState }) => {
    // need to bring in global context variables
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

    const toastError16 = T({ key: "Toast_s16" }) || "";

    /**
     * Return a new CustomStudentAttribute DTO
     * @name getCustomStudentAttributesDto
     * @return {{attributeId: null, enrollmentId, objectName: string, personId, value: (string|*), element: string}}
     */
    const getCustomStudentAttributesDto = () => {
        return {
            attributeId: null,
            element: "MedicaidConsent",
            enrollmentId: enrollmentDto.key,
            objectName: "Enrollment",
            personId: guardianStudentMap.studentPersonId,
            value: formState.medicaidConsent
        };
    };

    /**
     * Enforce that the radio group has a selection
     * @name validateForm
     * @return {boolean}
     */
    const validateForm = () => {
        return formState && ["0", "1"].includes(formState.medicaidConsent);
    };

    /**
     * If there is a form to submit, validate it and submit
     * @name handleSubmit
     * @return {boolean}
     */
    const handleSubmit = () => {
        if (pageDto && pageDto.status === "COMPLETE") {
            return true;
        }
        // if the parent has previously selected "Yes", we have no form to submit
        if (customStudentAttributesDto) {
            const match = customStudentAttributesDto.filter(
                (dto) => dto.element === "MedicaidConsent"
            );
            if (match.length) {
                const [myDto] = match;
                if (myDto.value === "1") {
                    return true;
                }
            }
        }
        if (!validateForm()) {
            // toast.error("Please select an option for Medicaid Authorization", {autoClose: 10000});
            toast.error(toastError16, { autoClose: 10000 });

            return false;
        }
        if (guardianStudentMap && enrollmentDto) {
            const customStudent = getCustomStudentAttributesDto();
            const options = {
                action: "customStudentAttributeCreate",
                customStudentDto: customStudent,
                mapId,
                token,
                subject: "Medicaid Reimbursement Selection"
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
                        optionType: "MEDICAID_VALUE",
                        lastUpdatedBy: username,
                        createdBy: username,
                        studentNumber,
                        mapId,
                        value: formState.medicaidConsent
                    };
                    if (selectedValuesDto) {
                        const svMatch = selectedValuesDto.filter(
                            (svdto) => svdto.optionType === "MEDICAID_VALUE"
                        );
                        if (svMatch.length) {
                            [selectedValue] = svMatch;
                            selectedValue.additionalDetailsDto =
                                additionalDetailsDto;
                            selectedValue.lastUpdatedBy = username;
                            selectedValue.studentNumber = studentNumber;
                            selectedValue.value = formState.medicaidConsent;
                        }
                    }
                    const svgOptions = {
                        action: "selectedValue",
                        dto: [selectedValue],
                        token
                    };
                    EcheckinDao(svgOptions).then((svgResponse) => {
                        if (svgResponse) {
                            const updateArray2 = selectedValuesDto || [];
                            const svUpdateOptions = {
                                payload: svgResponse.data.payload,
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
                (dto) => dto.shortName === "MEDICAID_CONSENT"
            );
            if (match.length) {
                setPageDto(match[0]);
            }
        }
    }, [pageCompletionDto, pageDto]);

    if (pageDto) {
        return (
            <div className="at-bottom-MedicaidConsent">
                <SpecialPageCompletion
                    pageDto={pageDto}
                    handleSubmit={handleSubmit}
                />
            </div>
        );
    }
    return null;
};

MedicaidConsentSubmission.propTypes = {
    formState: PropTypes.objectOf(PropTypes.any)
};

MedicaidConsentSubmission.defaultProps = {
    formState: null
};

export default MedicaidConsentSubmission;
