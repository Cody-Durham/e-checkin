import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import SpecialPageCompletion from "../../formComponents/SpecialPageCompletion";
import EcheckinDao from "../../../dao/EcheckinDao";
import ContextUpdate from "../../../utils/ContextUpdate";
import T from "../../translations/Translations";

import StudentInfoDao from "../../../dao/StudentInfoDao";
import "../../../styles/pageCompletion/LanguageSelection.scss";

/**
 * Submit the parent volunteer selections
 * @name LanguageInterpreterChoiceSubmission
 * @param {{}} formState
 * @param {[]} lepAccommodationDtoList
 * @param {func} setLepAccommodationDtoList
 * @return {JSX.Element|null}
 * @constructor
 */
const LanguageInterpreterChoiceSubmission = ({
    formState,
    lepAccommodationDtoList,
    setLepAccommodationDtoList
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
    const toastError52 = T({ key: "Toast_s52" }) || "";

    const handleSelectedValueSubmit = () => {
        const selectedValueDto = formState.guardians.map((guardian) => {
            return {
                key:
                    selectedValuesDto?.find(
                        (sv) =>
                            parseInt(sv.guardianPersonId, 10) ===
                            parseInt(guardian.guardianPersonId, 10)
                    )?.key || null,
                additionalDetailsDto,
                createdBy: username,
                lastUpdatedBy: username,
                mapId: parseInt(mapId, 10),
                optionType: "PARENT_INTERPRETER_ELECTION",
                studentNumber,
                value: guardian.lep_accommodation,
                guardianPersonId: guardian.guardianPersonId
            };
        });
        const svOptions = {
            action: "selectedValue",
            dto: selectedValueDto,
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
                toast.success(
                    "Successfully saved the language interpreter choices"
                );
            }
        });
        return true;
    };

    const handleCreateLepAccommodationsSubmit = () => {
        const guardiansWithPastOrPresentLepAccommodations =
            formState.guardians.filter((guardian) => {
                return !(
                    (!guardian.key ||
                        guardian.key === null ||
                        guardian.key === "") &&
                    guardian.lep_accommodation === "0"
                );
            });

        const results = guardiansWithPastOrPresentLepAccommodations.map(
            (guardian) => {
                const personId = guardian.guardianPersonId;
                const languageCode = guardian.code || "";
                const options = {
                    action: "lepAccommodationContactCreate",
                    languageCode,
                    personId,
                    token
                };
                StudentInfoDao(options).then((response) => {
                    if (response && response?.data) {
                        return response.data.payload;
                    }

                    return null;
                });

                return null;
            }
        );
        if (results) {
            handleSelectedValueSubmit();
            setLepAccommodationDtoList(results);
        }
    };

    const newHandleLanguageSubmit = () => {
        if (pageDto && pageDto.status === "COMPLETE") {
            return true;
        }
        const validateAllGuardiansRadio = formState.guardians.every(
            (guardian) => guardian.lep_accommodation !== ""
        );
        if (!validateAllGuardiansRadio) {
            toast.error(toastError14, { autoClose: 10000 });
            return false;
        }

        const validateAllYesHaveLanguage = formState.guardians
            .filter((guardian) => {
                return guardian.lep_accommodation === "1";
            })
            .every(
                (guardianYes) =>
                    !["", null, undefined].includes(guardianYes.code)
            );
        if (!validateAllYesHaveLanguage) {
            toast.error(toastError52, { autoClose: 10000 });
            return false;
        }
        const lepCallNeeded =
            formState.guardians.some(
                (guardian) => parseInt(guardian.lep_accommodation, 10) === 1
            ) || lepAccommodationDtoList?.length > 0;
        if (lepCallNeeded) {
            handleCreateLepAccommodationsSubmit();
        } else {
            handleSelectedValueSubmit();
        }
        return true;
    };

    /**
     * Set the pageDto object to pass to SpecialPageCompletion
     */
    useEffect(() => {
        if (pageCompletionDto) {
            const match = pageCompletionDto.filter(
                (dto) => dto.shortName === "LANGUAGE_CHOICE"
            );
            if (match.length) {
                setPageDto(match[0]);
            }
        }
    }, [pageCompletionDto]);

    if (pageDto) {
        return (
            <div className="at-bottom-LanguageInterpreterChoice">
                <SpecialPageCompletion
                    handleSubmit={newHandleLanguageSubmit}
                    pageDto={pageDto}
                />
            </div>
        );
    }

    return null;
};

LanguageInterpreterChoiceSubmission.propTypes = {
    formState: PropTypes.objectOf(PropTypes.any),
    lepAccommodationDtoList: PropTypes.instanceOf(Array),
    setLepAccommodationDtoList: PropTypes.func.isRequired
};

LanguageInterpreterChoiceSubmission.defaultProps = {
    formState: null,
    lepAccommodationDtoList: null
};

export default LanguageInterpreterChoiceSubmission;
