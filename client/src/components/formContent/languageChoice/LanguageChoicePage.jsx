import React, { useContext, useEffect, useReducer, useState } from "react";
import { toast } from "react-toastify";
import FormContainer from "../../formComponents/FormContainer";
import LanguageInterpreterChoice from "./LanguageInterpreterChoice";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import { CommonLanguages } from "../../../const/GlobalLanguagesConst";
import FormReducer from "../../../utils/FormReducer";
import LanguageInterpreterChoiceSubmission from "./LanguageInterpreterChoiceSubmission";
import LoadingSvg from "../../loadingSvg/LoadingSvg";
import StudentInfoDao from "../../../dao/StudentInfoDao";
import {
    ChangeSelection,
    IsComplete
} from "../../formComponents/SpecialPageCompletion";
import T from "../../translations/Translations";

/**
 * @name LanguageChoicePage
 * @return {JSX.Element}
 * @constructor
 */
const LanguageChoicePage = () => {
    const { dispatch, state } = useContext(GlobalContext);
    const {
        allLanguages,
        currentPage,
        householdDto,
        pageCompletionDto,
        selectedValuesDto,
        studentNumber,
        token
    } = state || {};

    const { householdMembersDto } = householdDto;

    const guardians = householdMembersDto
        ? householdMembersDto.filter(
            (houseMember) => houseMember.isGuardian === true
        )
        : [];
    const initialFormattedFormState = guardians.map((guardian) => {
        const { firstName, lastName, personId } = guardian;
        const svDtoMatch = selectedValuesDto?.find(
            (svObj) =>
                svObj.optionType === "PARENT_INTERPRETER_ELECTION" &&
                svObj.guardianPersonId === personId
        );
        return {
            description: "",
            firstName,
            guardianPersonId: personId,
            lastName,
            lep_accommodation: svDtoMatch ? svDtoMatch.value : "",
            suggest: "",
            userWarning: ""
        };
    });
    const initialFormState = {
        guardians: [...initialFormattedFormState]
    };
    const [formState, formDispatch] = useReducer(FormReducer, initialFormState);

    const [changeDetected, setChangeDetected] = useState(false);
    const [lepAccommodationDtoList, setLepAccommodationDtoList] =
        useState(null);

    const [accommodationFlag, setAccommodationFlag] = useState(true);
    const [loader, setLoader] = useState(null);

    /**
     * @name getTodaysDate
     * @return {`${number}-${string}-${string}`}
     */
    const getTodaysDate = () => {
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, "0");
        const hh = String(today.getHours()).padStart(2, "0");
        const ii = String(today.getMinutes()).padStart(2, "0");
        // January is 0!
        const mm = String(today.getMonth() + 1).padStart(2, "0");
        const ss = String(today.getSeconds()).padStart(2, "0");
        const yyyy = today.getFullYear();

        return `${yyyy}-${mm}-${dd}T${hh}:${ii}:${ss}`;
    };

    const handleRadioChange = (e) => {
        const { name, value } = e.target;
        if (IsComplete({ currentPage, pageCompletionDto })) {
            setChangeDetected(true);

            return false;
        }
        const nameArr = name.split("-");
        const guardianPersonId = nameArr[0];
        const tempFormState = structuredClone(formState);

        tempFormState.guardians.map((guardian) => {
            const dto = guardian;
            if (
                parseInt(guardian.guardianPersonId, 10) ===
                parseInt(guardianPersonId, 10)
            ) {
                dto.lep_accommodation = value;
            }

            return true;
        });

        formDispatch({
            type: "reset",
            payload: { ...tempFormState }
        });

        return true;
    };

    /**
     * Controlled inputs change handler
     * @name handleOnChange
     * @param e
     * @return {boolean}
     */
    const handleOnChange = (e) => {
        const { name, options, selectedIndex, value } = e.target;
        if (IsComplete({ currentPage, pageCompletionDto })) {
            setChangeDetected(true);

            return false;
        }
        const nameArr = name.split("-");
        const guardianPersonId = nameArr[0];
        const tempFormState = formState;

        tempFormState.guardians.map((guardian) => {
            const dto = guardian;
            if (
                parseInt(guardian.guardianPersonId, 10) ===
                parseInt(guardianPersonId, 10)
            ) {
                if (value?.length > 0) {
                    dto.code = value;
                    dto.description = `${guardianPersonId}-ExChk-${getTodaysDate()}}`;
                    dto.name = options[selectedIndex].text.trim();
                    dto.userWarning = `${guardian.firstName}-${value}`;
                } else {
                    dto.code = "";
                    dto.description = "";
                    dto.name = "";
                    dto.userWarning = "";
                }
            }

            return true;
        });

        formDispatch({
            type: "reset",
            payload: { ...tempFormState }
        });

        return true;
    };

    useEffect(() => {
        if (lepAccommodationDtoList || !accommodationFlag || !token) {
            return;
        }

        setAccommodationFlag(false);

        const fetchLepAccommodations = async () => {
            try {
                const lepPromises = formState.guardians.map(
                    async (guardian) => {
                        const personId = guardian.guardianPersonId;
                        const options = {
                            action: "lepAccommodationContactRead",
                            personId,
                            token
                        };
                        try {
                            const response = await StudentInfoDao(options);
                            if (response && response?.data) {
                                const { payload } = response.data;
                                const guardianPayload = {
                                    ...guardian,
                                    code: payload?.code,
                                    name: payload?.name
                                };

                                return guardianPayload;
                            }
                        } catch (error) {
                            console.error(
                                `Error fetching LEP for guardian ${personId}:\n`,
                                error
                            );
                        }

                        return null;
                    }
                );

                // Resolve all promises and filter out null results
                const guardianLeps = (await Promise.all(lepPromises)).filter(
                    Boolean
                );
                setLepAccommodationDtoList(guardianLeps);
                if (guardianLeps.length > 0) {
                    const updateFormState = {
                        guardians: guardianLeps
                    };
                    formDispatch({
                        type: "reset",
                        payload: updateFormState
                    });
                }
            } catch (error) {
                console.error("Error retrieving LEP for guardians:\n", error);
            }
        };

        fetchLepAccommodations();
        /* eslint-disable */
    }, [
        accommodationFlag,
        householdMembersDto,
        lepAccommodationDtoList,
        studentNumber,
        token
    ]);
    /* eslint-enable */

    useEffect(() => {
        if (token && !allLanguages) {
            setLoader(true);
            const options = {
                action: "allLanguagesRead",
                token
            };
            StudentInfoDao(options).then((response) => {
                if (response) {
                    const { errors, payload } = response.data;
                    const otherLangs = [];
                    if (payload) {
                        const popularLangs = payload.reduce((results, dto) => {
                            const tmpDto = dto;
                            const idx = CommonLanguages.findIndex(
                                (item) => item.value === dto.name
                            );
                            if (idx !== -1) {
                                tmpDto.rank = idx;
                                results.push(tmpDto);
                            } else {
                                otherLangs.push(dto);
                            }

                            return results;
                        }, []);
                        popularLangs.sort((a, b) => {
                            return a.rank > b.rank ? 1 : -1;
                        });
                        otherLangs.sort((a, b) => {
                            return a.name > b.name ? 1 : -1;
                        });
                        const langs = {
                            popular: popularLangs,
                            other: otherLangs
                        };
                        dispatch({
                            type: "AllLanguages",
                            allLanguages: langs
                        });
                    } else if (errors && errors.length > 0) {
                        toast.error(errors.split("\n"));
                    }
                }
                setLoader(false);
            });
        }
    }, [allLanguages, dispatch, token]);

    return (
        <>
            <FormContainer title={T({ key: "Language_p1_header" })}>
                <LanguageInterpreterChoice
                    formDispatch={formDispatch}
                    formState={formState}
                    handleOnChange={handleOnChange}
                    handleRadioChange={handleRadioChange}
                    setChangeDetected={setChangeDetected}
                />
            </FormContainer>
            {changeDetected && (
                <ChangeSelection setChangeDetected={setChangeDetected} />
            )}
            <LanguageInterpreterChoiceSubmission
                formState={formState}
                lepAccommodationDtoList={lepAccommodationDtoList}
                setLepAccommodationDtoList={setLepAccommodationDtoList}
            />
            {loader && <LoadingSvg />}
        </>
    );
};

export default LanguageChoicePage;
