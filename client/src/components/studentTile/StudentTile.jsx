import React, { useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";
import { GlobalContext } from "../contextProvider/ContextProvider";
import EcheckinDao from "../../dao/EcheckinDao";
import StudentImage from "./StudentImage";
import StudentInfoDao from "../../dao/StudentInfoDao";
import { getAttributeIds } from "../../const/StudentInfoConst";

import "../../styles/StudentTile.scss";

/**
 * This is returning a student tile containing name, school, grade, and image
 * This component also sets a number of global variables (context) including
 * locationDto, mapId, schoolYearKey, selectedValuesDto, studentInfoDto,
 * and studentNumber
 * @name StudentTile
 * @return {unknown}
 */
const StudentTile = () => {
    const { dispatch, state } = useContext(GlobalContext);
    const {
        additionalDetailsDto,
        customStudentAttributesDto,
        enrollmentDto,
        guardianStudentMap,
        locationDto,
        mapId,
        schoolYearDto,
        schoolYearKey,
        selectedValuesDto,
        studentInfoDto,
        studentNumber,
        token,
        userDetails
    } = state || {};

    const [retrievedCSA, setRetrievedCSA] = useState(true);
    const [retrievedSV, setRetrievedSV] = useState(true);

    /**
     * STUDENT INFO GET
     * Retrieve the studentInfoDto using mapId
     */
    useEffect(() => {
        if (mapId && token && !selectedValuesDto) {
            if (retrievedSV) {
                setRetrievedSV(false);
                const options = {
                    action: "selectedValuesByMapIdRead",
                    mapId,
                    retrieveAllFlag: true,
                    token
                };
                EcheckinDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;
                        dispatch({
                            type: "SelectedValuesDto",
                            selectedValuesDto: payload
                        });
                        setRetrievedSV(true);
                    }
                });
            }
        }
    }, [dispatch, mapId, retrievedSV, selectedValuesDto, token]);

    /**
     * CUSTOM STUDENT ATTRIBUTES > CONTEXT
     * Push the customStudentAttributes into context
     */
    useEffect(() => {
        if (
            guardianStudentMap &&
            enrollmentDto &&
            studentNumber &&
            token &&
            !customStudentAttributesDto
        ) {
            if (retrievedCSA) {
                setRetrievedCSA(false);
                const attributes = getAttributeIds(
                    guardianStudentMap.primSecFlag
                );
                const attributeIds = Object.keys(attributes).join();
                const options = {
                    action: "customAttributesRead",
                    params: {
                        attributeIds,
                        checkForActiveEnrollment: true
                    },
                    retrieveAllFlag: true,
                    studentNumber,
                    token
                };
                StudentInfoDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;
                        const match = payload.filter(
                            (dto) =>
                                parseInt(dto.enrollmentId, 10) ===
                                parseInt(enrollmentDto.key, 10)
                        );
                        if (match.length) {
                            dispatch({
                                type: "CustomStudentAttributesDto",
                                customStudentAttributesDto: match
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
        customStudentAttributesDto,
        dispatch,
        enrollmentDto,
        guardianStudentMap,
        retrievedCSA,
        studentNumber,
        token
    ]);

    /**
     * If we still do not have additionalDetailsDto, then create it
     */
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

    if (studentInfoDto && studentNumber && schoolYearKey) {
        return (
            <div className="student-container mb-4">
                <div className="student-photo">
                    <StudentImage className="ms-2 rounded-2" height="70px" />
                </div>
                <div className="student-text-container">
                    <p>
                        {`${studentInfoDto.firstName} ${studentInfoDto.lastName} (#${studentNumber})`}
                    </p>
                    <p>{`${studentInfoDto.schoolName}`}</p>
                    <p>{`Grade: ${studentInfoDto.gradeName}`}</p>
                </div>
            </div>
        );
    }

    return null;
};

export default StudentTile;
