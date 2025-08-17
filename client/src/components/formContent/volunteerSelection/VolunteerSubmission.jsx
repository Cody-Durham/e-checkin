import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import SpecialPageCompletion from "../../formComponents/SpecialPageCompletion";
import EcheckinDao from "../../../dao/EcheckinDao";
import ContextUpdate from "../../../utils/ContextUpdate";
import T from "../../translations/Translations";

import "../../../styles/pageCompletion/VolunteerSelection.scss";

/**
 * Submit the parent volunteer selections
 * @name VolunteerSubmission
 * @param {{}} formState
 * @param {boolean} noOptionsFlag
 * @param {func} setLoader
 * @param {func} setParentVolunteerDto
 * @return {JSX.Element|null}
 * @constructor
 */
const VolunteerSubmission = ({
    formState,
    noOptionsFlag,
    setLoader,
    setParentVolunteerDto
}) => {
    // these are context variables getting pulled from GlobalContext
    const { dispatch, state } = useContext(GlobalContext);
    const {
        additionalDetailsDto,
        mapId,
        pageCompletionDto,
        selectedValuesDto,
        studentNumber,
        token,
        username
    } = state || {};

    const [pageDto, setPageDto] = useState(null);

    const toastError14 = T({ key: "Toast_s14" }) || "";
    const toastError25 = T({ key: "Toast_s25" }) || "";
    const toastError26 = T({ key: "Toast_s26" }) || "";

    const validateForm = () => {
        if (!formState.gender || formState.gender === "") {
            // toast.error("Please select a Gender", { autoClose: 10000 });
            toast.error(toastError25, { autoClose: 10000 });

            return false;
        }

        const asArray = Object.entries(formState);
        const match = asArray.filter(([, value]) => value === "true");
        if (!match.length) {
            // toast.error("Please select at least one Opportunity", {autoClose: 10000});
            toast.error(toastError26, { autoClose: 10000 });

            return false;
        }

        return true;
    };

    /**
     * Construct the dto to submit parent volunteer selections
     * @name getParentVolunteerDtos
     * @return {*[]}
     */
    const getParentVolunteerDtos = () => {
        const { dateOfBirth, firstName, gender, lastName, licenseNumber } =
            formState;

        // these selections (volunteer opportunities) are left in separate array
        const asArray = Object.entries(formState);
        const dto = asArray.filter(([, value]) => value === "true");
        const asObject = Object.fromEntries(dto);

        return Object.keys(asObject).reduce((results, value) => {
            const newDto = {
                additionalDetailsDto,
                createdBy: username,
                dateOfBirth,
                firstName,
                gender,
                lastName,
                lastUpdatedBy: username,
                licenseNumber,
                mapId,
                optionId: value
            };
            results.push(newDto);

            return results;
        }, []);
    };

    /**
     * Validate that the Volunteer Agreement has been selected (Yes or No)
     * If "No", submit a Selected Value
     * @name agreementHandleSubmit
     * @return {boolean}
     */
    const agreementHandleSubmit = () => {
        if (pageDto && pageDto.status === "COMPLETE") {
            return true;
        }
        if (
            !(
                formState.volunteerAgreement === "Y" ||
                formState.volunteerAgreement === "N"
            )
        ) {
            // toast.error("Please select Yes or No", { autoClose: 10000 });
            toast.error(toastError14, { autoClose: 10000 });

            return false;
        }
        let singleSelectedValue = {
            additionalDetailsDto,
            createdBy: username,
            lastUpdatedBy: username,
            mapId,
            optionType: "VOLUNTEER_VALUE",
            studentNumber,
            value: formState.volunteerAgreement
        };
        if (selectedValuesDto) {
            const match = selectedValuesDto.filter(
                (dto) => dto.optionType === "VOLUNTEER_VALUE"
            );
            if (match.length) {
                [singleSelectedValue] = match;
                singleSelectedValue.additionalDetailsDto = additionalDetailsDto;
                singleSelectedValue.lastUpdatedBy = username;
                singleSelectedValue.studentNumber = studentNumber;
                singleSelectedValue.value = formState.volunteerAgreement;
            }
        }
        const options = {
            action: "selectedValue",
            dto: [singleSelectedValue],
            subject: "Volunteer Agreement",
            token
        };
        EcheckinDao(options).then((response) => {
            /**
             * if response is good, then grab the payload and merge it with globalContext (selectedValuesDto)
             */
            if (response) {
                const { payload } = response.data;
                const updateArray = selectedValuesDto || [];
                const svUpdateOptions = {
                    payload,
                    updateArray
                };
                const svUpdated = ContextUpdate(svUpdateOptions);
                dispatch({
                    type: "SelectedValuesDto",
                    selectedValuesDto: svUpdated
                });
                const dto = [];
                const pvOptions = {
                    action: "parentVolunteerByMapIdCreate",
                    dto,
                    mapId,
                    retrieveAllFlag: true,
                    setLoader,
                    setResults: setParentVolunteerDto,
                    token
                };
                setLoader(true);
                EcheckinDao(pvOptions).then();
            }
        });

        return true;
    };

    /**
     * If the parent is going to volunteer, validate that they have selected at
     * least one opportunity, submit a SelectedValue ("Y") and submit the
     * selection(s)
     * @name opportunitiesHandleSubmit
     * @return {boolean}
     */
    const opportunitiesHandleSubmit = () => {
        if (pageDto && pageDto.status === "COMPLETE") {
            return true;
        }
        if (noOptionsFlag) {
            return agreementHandleSubmit();
        }
        // checking for validation for any required form inputs (first, last, DOB, DL)
        const opportunitiesForm = document.getElementById(
            "volunteer-opportunities-form"
        );
        const checkStatus = opportunitiesForm.checkValidity();
        opportunitiesForm.reportValidity();
        if (!checkStatus) {
            toast.error("Please fill out all fields");
            return false;
        }
        if (checkStatus) {
            if (!validateForm()) {
                return false;
            }
            // submit selected value volunteer value === y
            // then submit elections to parent Volunteer service dto
            const dto = getParentVolunteerDtos();
            const options = {
                action: "parentVolunteerByMapIdCreate",
                dto,
                mapId,
                retrieveAllFlag: true,
                setLoader,
                setResults: setParentVolunteerDto,
                subject: "Parent Volunteer Opportunities",
                token
            };
            setLoader(true);
            EcheckinDao(options).then((response) => {
                if (response) {
                    let singleSelectedValue = {
                        additionalDetailsDto,
                        createdBy: username,
                        lastUpdatedBy: username,
                        mapId,
                        optionType: "VOLUNTEER_VALUE",
                        studentNumber,
                        value: "Y"
                    };

                    if (selectedValuesDto) {
                        const match = selectedValuesDto.filter(
                            (svDto) => svDto.optionType === "VOLUNTEER_VALUE"
                        );
                        if (match.length) {
                            [singleSelectedValue] = match;
                            singleSelectedValue.additionalDetailsDto =
                                additionalDetailsDto;
                            singleSelectedValue.lastUpdatedBy = username;
                            singleSelectedValue.value = "Y";
                        }
                    }
                    const svOptions = {
                        action: "selectedValue",
                        dto: [singleSelectedValue],
                        token
                    };
                    EcheckinDao(svOptions).then((svResponse) => {
                        /**
                         * if response is good, then grab the paylod and merge it with globalContext (selectedValuesDto)
                         */
                        if (svResponse) {
                            const { payload } = svResponse.data;
                            const updateDto = [
                                ...selectedValuesDto,
                                ...payload
                            ];
                            dispatch({
                                type: "SelectedValuesDto",
                                selectedValuesDto: updateDto
                            });
                        }
                    });
                }
            });

            return true;
        }

        return false;
    };

    /**
     * Set the pageDto object to pass to SpecialPageCompletion
     */
    useEffect(() => {
        if (pageCompletionDto) {
            const match = pageCompletionDto.filter(
                (dto) => dto.shortName === "VOLUNTEER_SELECTION"
            );
            if (match.length) {
                setPageDto(match[0]);
            }
        }
    }, [pageCompletionDto]);

    if (pageDto) {
        return (
            <div className="at-bottom-VolunteerSelection">
                <SpecialPageCompletion
                    handleSubmit={
                        formState.volunteerAgreement === "N" ||
                        formState.volunteerAgreement === ""
                            ? agreementHandleSubmit
                            : opportunitiesHandleSubmit
                    }
                    pageDto={pageDto}
                />
            </div>
        );
    }

    return null;
};

VolunteerSubmission.propTypes = {
    formState: PropTypes.objectOf(PropTypes.any),
    noOptionsFlag: PropTypes.bool.isRequired,
    setLoader: PropTypes.func.isRequired,
    setParentVolunteerDto: PropTypes.func.isRequired
};

VolunteerSubmission.defaultProps = {
    formState: null
};

export default VolunteerSubmission;
