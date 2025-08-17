import React, { useCallback, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import EcheckinDao from "../../../dao/EcheckinDao";
import StudentInfoDao from "../../../dao/StudentInfoDao";
import UserDao from "../../../dao/UserDao";
import BreadCrumb from "../../breadcrumb/BreadCrumb";
import StudentTile from "../../studentTile/StudentTile";
import FormContainer from "../../formComponents/FormContainer";
import GuardianForm from "./GuardianForm";
import T from "../../translations/Translations";
import LoadingMessagePopup from "../PopupDialogs/LoadingMessagePopup";
import { getEpoch, getToday } from "../../../utils/DateFormatter";

import "../../../styles/GuardianPage.scss";

/**
 * @name GuardianPage
 * @return {JSX.Element}
 * @constructor
 */
const GuardianPage = () => {
    const { dispatch, state } = useContext(GlobalContext);
    const {
        additionalDetailsDto,
        customStudentAttributesDto,
        guardianAffirm,
        guardianStudentMap,
        householdDto,
        locationDto,
        locKey,
        mapId,
        schoolYearDto,
        studentInfoDto,
        studentMemberType,
        studentNumber,
        token,
        userDetails,
        username
    } = state || {};

    const [checkinWindowDto, setCheckinWindowDto] = useState(null);
    const [inventoryFlag, setInventoryFlag] = useState(false);
    const [loader, setLoader] = useState(true);
    const [retrievedGSM, setRetrievedGSM] = useState(true);
    const [retrievedLocKey, setRetrievedLocKey] = useState(true);
    const [retrievedStudent, setRetrievedStudent] = useState(true);
    const [retrievedWindow, setRetrievedWindow] = useState(true);
    const [retrievedYear, setRetrievedYear] = useState(true);
    const [windowOpen, setWindowOpen] = useState(false);
    const [message, setMessage] = useState(null);

    const SchoolMessageHeader = T({ key: "SchMessage_Header" }) || "";
    const ReadAndSignHeader = T({ key: "Main_GA_header" }) || "";

    const isEcheckinAllowedLocation = useCallback(() => {
        const excludedLocKeys = [296, 297, 311, 383];
        return !excludedLocKeys.includes(parseInt(locKey, 10));
    }, [locKey]);

    /**
     * get the checkinWindowDto
     */
    useEffect(() => {
        if (schoolYearDto && locKey && !checkinWindowDto) {
            if (retrievedWindow) {
                setRetrievedWindow(false);
                const options = {
                    action: "checkinWindowParentCheckin",
                    locKey,
                    params: {
                        feederLocationId: locationDto.feederLocationId
                    },
                    schoolYearKey: schoolYearDto.key,
                    setResults: setCheckinWindowDto,
                    token
                };
                EcheckinDao(options).then();
            }
        }
    }, [
        checkinWindowDto,
        locationDto,
        locKey,
        retrievedWindow,
        schoolYearDto,
        token
    ]);

    /**
     * Retrieve or create the guardianStudentMap
     */
    useEffect(() => {
        if (
            locKey &&
            studentNumber &&
            token &&
            username &&
            !guardianStudentMap
        ) {
            if (retrievedGSM) {
                setRetrievedGSM(false);
                const options = {
                    action: "guardianStudentMapByStudentNumberRead",
                    params: {
                        locKey
                    },
                    studentNumber,
                    token,
                    username
                };
                EcheckinDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;
                        if (payload) {
                            dispatch({
                                type: "GuardianStudentMap",
                                guardianStudentMap: payload
                            });
                            dispatch({
                                type: "MapId",
                                mapId: payload.key
                            });
                        }
                    } else {
                        toast.error(
                            "You do not have permission to view this student's information. Please contact your student's school.",
                            { autoClose: false }
                        );
                    }
                });
            }
        }
    }, [
        dispatch,
        guardianStudentMap,
        locKey,
        retrievedGSM,
        studentNumber,
        token,
        username
    ]);

    /**
     * GET and SET STUDENT INFO DTO
     * Grab the StudentInfoDto using studentNumber
     */
    useEffect(() => {
        if (studentNumber && token && !studentInfoDto) {
            if (retrievedStudent) {
                setRetrievedStudent(false);
                // get the student's info
                // checkForActiveEnrollment is an optional param that causes
                // the studentInfo to return only a current enrollment
                const options = {
                    action: "studentInfoRead",
                    params: {
                        checkForActiveEnrollment: true
                    },
                    studentNumber,
                    token
                };
                StudentInfoDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;
                        const { enrollments } = payload;
                        dispatch({
                            type: "StudentInfoDto",
                            studentInfoDto: payload
                        });
                        dispatch({
                            type: "EnrollmentDto",
                            enrollmentDto: enrollments.pop()
                        });
                    } else {
                        toast.error(
                            "You do not have permission to view this student's information. Please contact your student's school.",
                            { autoClose: false }
                        );
                    }
                });
            }
        }
    }, [dispatch, retrievedStudent, studentInfoDto, studentNumber, token]);

    /**
     * Get and Set the Active School Year
     */
    useEffect(() => {
        if (token && !schoolYearDto) {
            if (retrievedYear) {
                setRetrievedYear(false);
                const options = {
                    action: "activeSchoolYearRead",
                    token
                };
                UserDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;
                        if (Object.keys(payload).length) {
                            dispatch({
                                type: "SchoolYearKey",
                                schoolYearKey: payload.key
                            });
                            dispatch({
                                type: "SchoolYearDto",
                                schoolYearDto: payload
                            });
                        }
                    }
                });
            }
        }
    }, [
        dispatch,
        retrievedYear,
        schoolYearDto,
        studentInfoDto,
        studentNumber,
        token
    ]);

    /**
     * GET and SET the locKey
     * Populate locations from the schoolId. This will net us a location key
     */
    useEffect(() => {
        if (studentInfoDto && token && !locKey) {
            if (retrievedLocKey) {
                setRetrievedLocKey(false);
                const options = {
                    action: "searchableLocationRead",
                    icId: studentInfoDto.schoolId,
                    token
                };
                UserDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;
                        const { results } = payload;
                        if (results && results.length) {
                            dispatch({
                                type: "LocationDto",
                                locationDto: results[0]
                            });
                            dispatch({
                                type: "LocKey",
                                locKey: results[0].key
                            });
                        }
                        // setRetrievedLocKey(true);
                    }
                });
            }
        }
    }, [dispatch, locKey, retrievedLocKey, studentInfoDto, token]);

    /**
     * SETTING THE CHECKIN MESSAGE
     * Display the pre / current / post checkin message
     */
    useEffect(() => {
        if (checkinWindowDto) {
            const {
                checkinStartDate,
                checkinEndDate,
                checkinMessage,
                preCheckinMessage,
                postCheckinMessage
            } = checkinWindowDto;
            if (
                getEpoch(checkinStartDate) < getEpoch(getToday()) &&
                getEpoch(checkinEndDate) > getEpoch(getToday())
            ) {
                if (isEcheckinAllowedLocation()) {
                    setMessage(checkinMessage);
                    setWindowOpen(true);
                } else {
                    setMessage(
                        "Your student's school is excluded from the online Express Check-In process. Please contact your school for additional information."
                    );
                    setWindowOpen(false);
                }
            }
            if (getEpoch(checkinStartDate) > getEpoch(getToday())) {
                setMessage(preCheckinMessage);
                setWindowOpen(false);
            } else if (getEpoch(checkinEndDate) < getEpoch(getToday())) {
                setMessage(postCheckinMessage);
                setWindowOpen(false);
            }
        }
    }, [message, checkinWindowDto, isEcheckinAllowedLocation]);

    /**
     * Another context EcheckinComplete - If we get to that point, set the GuardianAffirm true.
     * We won't need to affirm anything as the echeckin process is complete
     */
    useEffect(() => {
        if (householdDto && studentInfoDto && customStudentAttributesDto) {
            const { householdMembersDto } = householdDto;
            const match = householdMembersDto.filter(
                (dto) =>
                    parseInt(dto.key, 10) === parseInt(studentInfoDto.key, 10)
            );
            if (match.length) {
                const { memberType } = match[0];
                if (memberType) {
                    const elementName =
                        memberType === "PRIMARY"
                            ? "check_online"
                            : "check_online_sec";
                    const statusMatch = customStudentAttributesDto.filter(
                        (dto) =>
                            dto.element === elementName &&
                            dto.objectName === "Enrollment"
                    );
                    if (
                        statusMatch.length &&
                        parseInt(statusMatch[0].value, 10) === 1
                    ) {
                        dispatch({
                            type: "GuardianAffirm",
                            guardianAffirm: true
                        });
                        dispatch({
                            type: "EcheckinComplete",
                            echeckinComplete: true
                        });
                    }
                }
            }
            setInventoryFlag(true);
        }
    }, [
        customStudentAttributesDto,
        dispatch,
        guardianStudentMap,
        householdDto,
        studentInfoDto
    ]);

    useEffect(() => {
        if (householdDto && studentInfoDto && !studentMemberType) {
            const { householdMembersDto } = householdDto;
            const match = householdMembersDto.filter(
                (dto) =>
                    parseInt(dto.key, 10) === parseInt(studentInfoDto.key, 10)
            );
            if (match.length) {
                const { memberType } = match[0];
                dispatch({
                    type: "StudentMemberType",
                    studentMemberType: memberType
                });
            }
            setInventoryFlag(true);
        }
    }, [dispatch, householdDto, studentInfoDto, studentMemberType]);

    useEffect(() => {
        if (
            checkinWindowDto &&
            householdDto &&
            inventoryFlag &&
            locKey &&
            schoolYearDto &&
            studentInfoDto &&
            studentNumber
        ) {
            setTimeout(() => {
                setLoader(false);
            }, 4000);
        }
    }, [
        checkinWindowDto,
        householdDto,
        inventoryFlag,
        loader,
        locKey,
        schoolYearDto,
        studentInfoDto,
        studentNumber
    ]);

    useEffect(() => {
        if (
            locationDto &&
            schoolYearDto &&
            studentInfoDto &&
            userDetails &&
            !additionalDetailsDto
        ) {
            dispatch({
                type: "AdditionalDetailsDto",
                additionalDetailsDto: {
                    guardianEmail: userDetails.email,
                    guardianName: userDetails.displayName,
                    schoolYearKey: schoolYearDto.key,
                    studentFirstName: studentInfoDto.firstName,
                    studentLastName: studentInfoDto.lastName,
                    studentMiddleName: studentInfoDto.middleName,
                    studentPersonId: studentInfoDto.key,
                    locationName: locationDto.name,
                    studentNumber: studentInfoDto.studentNumber,
                    grade: studentInfoDto.gradeName,
                    schoolId: studentInfoDto.schoolId,
                    locKey: locationDto.key,
                    schoolYear: schoolYearDto.name,
                    userGuid: userDetails.uid
                }
            });
        }
    }, [
        additionalDetailsDto,
        dispatch,
        locationDto,
        schoolYearDto,
        studentInfoDto,
        userDetails
    ]);

    useEffect(() => {
        if (!loader && sessionStorage.getItem("devLogin") === "devLogin") {
            toast.info(`loaded: ${getToday()}`, { autoClose: false });
        }
    }, [loader]);

    return (
        <div>
            <BreadCrumb />
            <div className="guardian-container mt-3 gutter">
                {mapId && studentNumber && <StudentTile />}
                <div className="content-container mt-5 mb-5">
                    {!loader && message && (
                        <FormContainer title={SchoolMessageHeader}>
                            <div
                                id="broadcast-message"
                                className="optional-message-container info-font"
                            >
                                {message}
                            </div>
                        </FormContainer>
                    )}
                    <br />
                    {studentInfoDto && windowOpen && !guardianAffirm && (
                        <FormContainer title={ReadAndSignHeader}>
                            <GuardianForm windowOpen={windowOpen} />
                        </FormContainer>
                    )}
                </div>
            </div>
            {loader && <LoadingMessagePopup />}
        </div>
    );
};

export default GuardianPage;
