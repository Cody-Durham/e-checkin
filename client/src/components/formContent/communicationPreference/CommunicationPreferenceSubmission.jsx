import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import ContextUpdate from "../../../utils/ContextUpdate";
import EcheckinDao from "../../../dao/EcheckinDao";
import SpecialPageCompletion from "../../formComponents/SpecialPageCompletion";
import StudentInfoDao from "../../../dao/StudentInfoDao";
import ValidEmail from "../../../utils/ValidEmail";
import T from "../../translations/Translations";

import "../../../styles/pageCompletion/CommunicationPreference.scss";

/**
 * Use the SpecialPageCompletion component to submit the page
 * @name CommunicationPreferenceSubmission
 * @param formState
 * @param individualDto
 * @return {JSX.Element|null}
 * @constructor
 */
const CommunicationPreferenceSubmission = ({ formState, individualDto }) => {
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

    const toastError2 = T({ key: "Toast_s2" }) || "";
    const toastError3 = T({ key: "Toast_s3" }) || "";

    /**
     * Populate a default customStudentAttributeDto for submission
     * @name getCustomStudentAttributesDto
     * @return {{attributeId: null, enrollmentId, objectName: string, personId, value: (string|string|*), element: (string)}}
     */
    const getCustomStudentAttributesDto = () => {
        return {
            attributeId: null,
            element:
                guardianStudentMap.primSecFlag === "PRIMARY"
                    ? "CommOptionPrimary"
                    : "CommOptionSecondary",
            enrollmentId: enrollmentDto.key,
            objectName: "Enrollment",
            personId: guardianStudentMap.studentPersonId,
            value: formState.communicationPreference
        };
    };

    /**
     * Validate the communications preference form
     * @name validateForm
     * @return {boolean}
     */
    const validateForm = () => {
        if (
            formState.communicationPreference === "E" &&
            formState.communicationEmail === ""
        ) {
            // toast.error("Please provide an email or select checkbox to receive paper communications", {autoClose: 10000});
            toast.error(toastError2, { autoClose: 10000 });
            return false;
        }
        if (
            formState.communicationEmail !== "" &&
            !ValidEmail(formState.communicationEmail)
        ) {
            // toast.error("Please enter a valid email address", {autoClose: 10000});
            toast.error(toastError3, { autoClose: 10000 });
            return false;
        }
        return true;
    };

    /**
     * Populate the customStudentAttributesDto - submit it and the SelectedValue
     * @name handleSubmit
     * @return {boolean}
     */
    const handleSubmit = () => {
        if (pageDto && pageDto.status === "COMPLETE") {
            return true;
        }
        if (!validateForm()) {
            return false;
        }
        if (guardianStudentMap && enrollmentDto) {
            const customStudent = getCustomStudentAttributesDto();
            const options = {
                action: "customStudentAttributeCreate",
                customStudentDto: customStudent,
                mapId,
                token,
                subject: "Communication Preference"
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
                        optionType: "COMMUNICATION_PREFERENCE",
                        lastUpdatedBy: username,
                        createdBy: username,
                        studentNumber,
                        mapId,
                        value: formState.communicationPreference
                    };
                    // this is the selected value below in the "UPPERCASE_NAME_FROM_DRUPAL"
                    if (selectedValuesDto) {
                        const match = selectedValuesDto.filter(
                            (svdto) =>
                                svdto.optionType === "COMMUNICATION_PREFERENCE"
                        );
                        if (match.length) {
                            [selectedValue] = match;
                            selectedValue.additionalDetailsDto =
                                additionalDetailsDto;
                            selectedValue.lastUpdatedBy = username;
                            selectedValue.studentNumber = studentNumber;
                            selectedValue.value =
                                formState.communicationPreference;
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
                            if (formState.communicationEmail) {
                                const updateIndividualDto = individualDto;
                                updateIndividualDto.email =
                                    formState.communicationEmail;

                                const icOptions = {
                                    action: "contactUpdate",
                                    individualDto: updateIndividualDto,
                                    subject: "Contact Email",
                                    token
                                };
                                StudentInfoDao(icOptions).then();
                            }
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
                (dto) => dto.shortName === "COMMUNICATION_PREFERENCE"
            );
            if (match.length) {
                setPageDto(match[0]);
            }
        }
    }, [pageCompletionDto, pageDto]);

    if (pageDto) {
        return (
            <div className="at-bottom-CommunicationPreference">
                <SpecialPageCompletion
                    pageDto={pageDto}
                    handleSubmit={handleSubmit}
                />
            </div>
        );
    }
    return null;
};

CommunicationPreferenceSubmission.propTypes = {
    formState: PropTypes.objectOf(PropTypes.any),
    individualDto: PropTypes.objectOf(PropTypes.any)
};

CommunicationPreferenceSubmission.defaultProps = {
    formState: null,
    individualDto: null
};

export default CommunicationPreferenceSubmission;
