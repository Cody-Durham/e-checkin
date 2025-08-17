import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import SpecialPageCompletion from "../../formComponents/SpecialPageCompletion";
import EcheckinDao from "../../../dao/EcheckinDao";
import ContextUpdate from "../../../utils/ContextUpdate";
import T from "../../translations/Translations";

import "../../../styles/pageCompletion/MediaConsent.scss";

const MediaConsentSubmission = ({
    customAttributeArray,
    formState,
    setRenderFlag
}) => {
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

    const toastError15 = T({ key: "Toast_s15" }) || "";

    /**
     * Return a customStudentAttributeDto
     * @return {{attributeId: null, enrollmentId, objectName: string, personId: *, value, element}}
     */
    const getCustomStudentAttributeDto = (element, value) => {
        return {
            attributeId: null,
            element,
            enrollmentId: enrollmentDto.key,
            objectName: "Enrollment",
            personId: guardianStudentMap.studentPersonId,
            value
        };
    };

    const validateForm = () => {
        if (
            formState.mediaBlackout === "N" &&
            (formState.instructionalMedia === "Y" ||
                formState.mediaCoverage === "Y")
        ) {
            return false;
        }
        return true;
    };

    const handleSubmit = () => {
        if (pageDto && pageDto.status === "COMPLETE") {
            return true;
        }
        if (!validateForm()) {
            // toast.error("If Media Blackout is chosen, all 3 boxes must be checked", {autoClose: 10000});
            toast.error(toastError15, { autoClose: 10000 });

            return false;
        }
        if (guardianStudentMap && enrollmentDto) {
            customAttributeArray.forEach((element, index) => {
                let value = formState.mediaBlackout;
                if (index === 1) {
                    value = formState.instructionalMedia;
                }
                if (index === 2) {
                    value = formState.mediaCoverage;
                }
                const customStudent = getCustomStudentAttributeDto(
                    element,
                    value
                );
                const options = {
                    action: "customStudentAttributeCreate",
                    customStudentDto: customStudent,
                    mapId,
                    token,
                    subject: element
                };
                EcheckinDao(options).then((response) => {
                    /**
                     * if response is good, then grab the payload and merge it with globalContext (CUSTOM STUDENT ATTRIBUTES DTO)
                     */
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
                    }
                });
            });
            const dto = [
                {
                    additionalDetailsDto,
                    optionType: "DIRECTORY_INFO_VALUE",
                    lastUpdatedBy: username,
                    createdBy: username,
                    studentNumber,
                    mapId,
                    value: formState.mediaBlackout
                },
                {
                    additionalDetailsDto,
                    optionType: "DIGITAL_MEDIA_LESSONS_VALUE",
                    lastUpdatedBy: username,
                    createdBy: username,
                    studentNumber,
                    mapId,
                    value: formState.instructionalMedia
                },
                {
                    additionalDetailsDto,
                    optionType: "SCH_DIST_MEDIA_USE_VALUE",
                    lastUpdatedBy: username,
                    createdBy: username,
                    studentNumber,
                    mapId,
                    value: formState.mediaCoverage
                }
            ];
            // SELECTED VALUES (UPDATING / CREATING)
            if (selectedValuesDto) {
                const blackoutMatch = selectedValuesDto.filter(
                    (svDto) => svDto.optionType === "DIRECTORY_INFO_VALUE"
                );
                const instructionalMatch = selectedValuesDto.filter(
                    (svDto) =>
                        svDto.optionType === "DIGITAL_MEDIA_LESSONS_VALUE"
                );
                const mediaMatch = selectedValuesDto.filter(
                    (svDto) => svDto.optionType === "SCH_DIST_MEDIA_USE_VALUE"
                );
                if (blackoutMatch.length) {
                    // eslint-disable-next-line prefer-destructuring
                    dto[0] = blackoutMatch[0];
                    dto[0].additionalDetailsDto = additionalDetailsDto;
                    dto[0].lastUpdatedBy = username;
                    dto[0].studentNumber = studentNumber;
                    dto[0].value = formState.mediaBlackout;
                }
                if (instructionalMatch.length) {
                    // eslint-disable-next-line prefer-destructuring
                    dto[1] = instructionalMatch[0];
                    dto[1].additionalDetailsDto = additionalDetailsDto;
                    dto[1].lastUpdatedBy = username;
                    dto[1].studentNumber = studentNumber;
                    dto[1].value = formState.instructionalMedia;
                }
                if (mediaMatch.length) {
                    // eslint-disable-next-line prefer-destructuring
                    dto[2] = mediaMatch[0];
                    dto[2].additionalDetailsDto = additionalDetailsDto;
                    dto[2].lastUpdatedBy = username;
                    dto[2].studentNumber = studentNumber;
                    dto[2].value = formState.mediaCoverage;
                }
            }
            const svOptions = {
                action: "selectedValue",
                dto,
                token
            };
            EcheckinDao(svOptions).then((svResponse) => {
                /**
                 * (UPDATING) svResponse (selected Values) in CONTEXT
                 * if response is good, then grab the paylod and merge it with globalContext (selectedValuesDto)
                 */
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
                    setRenderFlag(true);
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
                (dto) => dto.shortName === "MEDIA_CONSENT"
            );
            if (match.length) {
                setPageDto(match[0]);
            }
        }
    }, [pageCompletionDto]);

    if (pageDto) {
        return (
            <div className="at-bottom-MediaConsent">
                <SpecialPageCompletion
                    handleSubmit={handleSubmit}
                    pageDto={pageDto}
                />
            </div>
        );
    }
    return null;
};

MediaConsentSubmission.propTypes = {
    customAttributeArray: PropTypes.instanceOf(Array).isRequired,
    formState: PropTypes.objectOf(PropTypes.any),
    setRenderFlag: PropTypes.func.isRequired
};

MediaConsentSubmission.defaultProps = {
    formState: null
};

export default MediaConsentSubmission;
