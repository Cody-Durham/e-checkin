import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import SpecialPageCompletion from "../../formComponents/SpecialPageCompletion";
import EcheckinDao from "../../../dao/EcheckinDao";
import StudentInfoDao from "../../../dao/StudentInfoDao";
import ContextUpdate from "../../../utils/ContextUpdate";
import T from "../../translations/Translations";

import "../../../styles/pageCompletion/MilitaryConnection.scss";

/**
 * Submit the parent volunteer selections
 * @name MilitaryConnectionSubmission
 * @param {{}} formState
 * @param {func} setLoader
 * @param {func} setMilitaryConnectionDto
 * @return {JSX.Element|null}
 * @constructor
 */
const MilitaryConnectionSubmission = ({
    formState,
    setLoader,
    setMilitaryConnectionDto
}) => {
    // these are context variables getting pulled from GlobalContext
    const { dispatch, state } = useContext(GlobalContext);
    const {
        additionalDetailsDto,
        guardianStudentMap,
        mapId,
        pageCompletionDto,
        selectedValuesDto,
        studentNumber,
        token,
        username
    } = state || {};

    const [pageDto, setPageDto] = useState(null);

    const toastError14 = T({ key: "Toast_s14" }) || "";

    /**
     * Construct the DTO to submit Military Connection selections
     * @name getMilitaryConnectionDto
     * @return {*[]}
     */
    const getMilitaryConnectionDto = () => {
        const { endDate, militaryBranch, militaryStatus, startDate } =
            formState;

        return {
            comments: "Record Set Through Express Check-in",
            endDate: endDate ? `${endDate}T00:00:00` : null,
            militaryBranch,
            militaryConnection: 1,
            militaryStatus,
            personId: guardianStudentMap.guardianPersonId,
            startDate: `${startDate}T00:00:00`
        };
    };

    /**
     * Validate that the Military Connections has been selected (Yes or No)
     * If "No", submit a Selected Value
     * @name agreementHandleSubmit
     * @return {boolean}
     */
    const noConnectionHandleSubmit = () => {
        if (pageDto && pageDto.status === "COMPLETE") {
            return true;
        }
        if (
            !(
                formState.militaryConnection === "Y" ||
                formState.militaryConnection === "N"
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
            optionType: "MILITARY_CONNECTION_VALUE",
            studentNumber,
            value: "N"
        };
        if (selectedValuesDto) {
            const match = selectedValuesDto.filter(
                (dto) => dto.optionType === "MILITARY_CONNECTION_VALUE"
            );
            if (match.length) {
                [singleSelectedValue] = match;
                singleSelectedValue.additionalDetailsDto = additionalDetailsDto;
                singleSelectedValue.lastUpdatedBy = username;
                singleSelectedValue.studentNumber = studentNumber;
                singleSelectedValue.value = "N";
            }
        }
        const options = {
            action: "selectedValue",
            dto: [singleSelectedValue],
            subject: "Military Connection",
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
            }
        });

        return true;
    };

    /**
     * If the parent is going to volunteer, validate that they have selected at
     * least one opportunity, submit a SelectedValue ("Y") and submit the
     * selection(s)
     * @name connectionHandleSubmit
     * @return {boolean}
     */
    const connectionHandleSubmit = () => {
        if (pageDto && pageDto.status === "COMPLETE") {
            return true;
        }
        // checking for validation for any required form inputs (first, last, DOB, DL)
        const connectionsForm = document.getElementById(
            "military-connection-form"
        );
        const checkStatus = connectionsForm.checkValidity();
        connectionsForm.reportValidity();
        if (!checkStatus) {
            return false;
        }
        if (checkStatus) {
            const dto = getMilitaryConnectionDto();
            const options = {
                action: "guardianMilitaryConnectionCreate",
                dto,
                mapId,
                retrieveAllFlag: true,
                setLoader,
                setResults: setMilitaryConnectionDto,
                subject: "Military Connection",
                token
            };
            setLoader(true);
            StudentInfoDao(options).then((response) => {
                if (response) {
                    let singleSelectedValue = {
                        additionalDetailsDto,
                        createdBy: username,
                        lastUpdatedBy: username,
                        mapId,
                        optionType: "MILITARY_CONNECTION_VALUE",
                        studentNumber,
                        value: "Y"
                    };

                    if (selectedValuesDto) {
                        const match = selectedValuesDto.filter(
                            (svDto) =>
                                svDto.optionType === "MILITARY_CONNECTION_VALUE"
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
                         * if response is good, then grab the payload and merge it with globalContext (selectedValuesDto)
                         */
                        if (svResponse) {
                            const { payload } = svResponse.data;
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
                (dto) => dto.shortName === "MILITARY_CONNECTION"
            );
            if (match.length) {
                setPageDto(match[0]);
            }
        }
    }, [pageCompletionDto]);

    if (pageDto) {
        return (
            <div className="at-bottom-MilitaryConnection">
                <SpecialPageCompletion
                    handleSubmit={
                        formState.militaryConnection === "N" ||
                        formState.militaryConnection === ""
                            ? noConnectionHandleSubmit
                            : connectionHandleSubmit
                    }
                    pageDto={pageDto}
                />
            </div>
        );
    }

    return null;
};

MilitaryConnectionSubmission.propTypes = {
    formState: PropTypes.objectOf(PropTypes.any),
    setLoader: PropTypes.func.isRequired,
    setMilitaryConnectionDto: PropTypes.func.isRequired
};

MilitaryConnectionSubmission.defaultProps = {
    formState: null
};

export default MilitaryConnectionSubmission;
