import {
    STUDENT_INFO_CONTACT_LEP_CREATE,
    STUDENT_INFO_CONTACT_LEP_READ,
    STUDENT_INFO_CURRENT_ENROLLMENT,
    STUDENT_INFO_CUSTOM_ATTRIBUTES,
    STUDENT_INFO_END_RELATIONSHIP,
    STUDENT_INFO_GET,
    STUDENT_INFO_GUARDIAN_CONTACT_UPDATE,
    STUDENT_INFO_GUARDIAN_HOUSEHOLD,
    STUDENT_INFO_GUARDIAN_HOUSEHOLD_PHONE_UPDATE,
    STUDENT_INFO_GUARDIAN_SMS_UPDATE,
    STUDENT_INFO_NON_HOUSEHOLD_CONTACTS,
    STUDENT_INFO_STUDENT,
    STUDENT_INFO_INDIVIDUAL_PERSON_READ,
    STUDENT_INFO_REFERENCE_DATA,
    STUDENT_INFO_HEALTH_CONDITIONS,
    STUDENT_INFO_HEALTH_CONDITION_UPDATE,
    STUDENT_INFO_LANGUAGES,
    STUDENT_INFO_LEP_CREATE,
    STUDENT_INFO_LEP_CREATE_LIST,
    STUDENT_INFO_LEP_READ,
    STUDENT_INFO_GUARDIAN_MILITARY_CONNECTION_CREATE,
    STUDENT_INFO_GUARDIAN_MILITARY_CONNECTION_READ
} from "../const/StudentInfoConst";
import ServiceWrapper from "../utils/ServiceWrapper";

/**
 * Data Access for the User API
 * @name StudentInfoDao
 * @param props
 * @return {null|*}
 */
const StudentInfoDao = (props) => {
    const {
        action,
        attributeName,
        dto,
        dtoList,
        householdDto,
        individualDto,
        languageCode,
        objectName,
        params,
        personId,
        schoolYearKey,
        studentNumber,
        token,
        username
    } = props;
    const bearer = `Bearer ${token}`;
    // @TODO: add "Access-Control-Max-Age" as an allowed header on the User Service
    const options = {
        headers: {
            Authorization: bearer
        },
        withCredentials: true
    };
    switch (action) {
        case "allLanguagesRead":
            options.method = "GET";
            options.url = STUDENT_INFO_LANGUAGES;
            break;
        case "currentEnrollmentRead":
            options.method = "GET";
            options.url = `${STUDENT_INFO_CURRENT_ENROLLMENT}/${studentNumber}/detail.json`;
            break;
        case "customAttributeRead":
            options.method = "GET";
            options.params = params;
            options.url = `${STUDENT_INFO_CUSTOM_ATTRIBUTES}/${studentNumber}/${attributeName}/${objectName}/detail.json`;
            break;
        case "customAttributesRead":
            options.method = "GET";
            if (params) {
                options.params = params;
            }
            options.url = `${STUDENT_INFO_CUSTOM_ATTRIBUTES}/${studentNumber}/index.json`;
            break;
        case "guardianHouseholdFromUsernameRead":
            options.method = "GET";
            options.url = `${STUDENT_INFO_GUARDIAN_HOUSEHOLD}/${username}/detail.json`;
            break;
        case "guardianHouseholdPhoneUpdate":
            options.data = householdDto;
            options.method = "POST";
            options.url = STUDENT_INFO_GUARDIAN_HOUSEHOLD_PHONE_UPDATE;
            break;
        case "guardianMilitaryConnectionRead":
            options.method = "GET";
            options.url = `${STUDENT_INFO_GUARDIAN_MILITARY_CONNECTION_READ}/${personId}/detail.json`;
            break;
        case "guardianMilitaryConnectionCreate":
            options.data = dto;
            options.method = "POST";
            options.url = STUDENT_INFO_GUARDIAN_MILITARY_CONNECTION_CREATE;
            break;
        case "guardianSmsUpdate":
            options.data = individualDto;
            options.method = "POST";
            options.url = STUDENT_INFO_GUARDIAN_SMS_UPDATE;
            break;
        case "contactDelete":
            options.method = "POST";
            options.url = `${STUDENT_INFO_END_RELATIONSHIP}/${studentNumber}/${personId}/detail.json`;
            break;
        case "contactUpdate":
            options.data = individualDto;
            options.method = "POST";
            options.url = STUDENT_INFO_GUARDIAN_CONTACT_UPDATE;
            break;
        case "contactsRead":
            options.method = "GET";
            options.url = `${STUDENT_INFO_NON_HOUSEHOLD_CONTACTS}/${studentNumber}/index.json`;
            break;
        case "healthConditionsRead":
            options.method = "GET";
            options.url = `${STUDENT_INFO_HEALTH_CONDITIONS}/${studentNumber}/index.json`;
            break;
        case "existingHealthConditionUpdate":
            options.data = dto;
            options.method = "POST";
            options.url = STUDENT_INFO_HEALTH_CONDITION_UPDATE;
            break;
        case "studentImageRead":
            options.method = "GET";
            options.responseType = "blob";
            options.url = `${STUDENT_INFO_STUDENT}/${studentNumber}/${schoolYearKey}/image`;
            break;
        case "studentInfoRead":
            options.method = "GET";
            if (params) {
                options.params = params;
            }
            options.url = `${STUDENT_INFO_GET}/${studentNumber}/summary.json`;
            break;
        case "studentInfoIndividualPersonRead":
            options.method = "GET";
            options.url = `${STUDENT_INFO_INDIVIDUAL_PERSON_READ}/${personId}/detail.json`;
            break;
        case "lepAccommodationCreate":
            options.data = dto;
            options.method = "POST";
            options.url = STUDENT_INFO_LEP_CREATE;
            break;
        case "lepAccommodationContactCreate":
            options.method = "POST";
            options.url = `${STUDENT_INFO_CONTACT_LEP_CREATE}/${personId}/${languageCode}/detail.json`;
            break;
        case "lepAccommodationsCreate":
            options.data = dtoList;
            options.method = "POST";
            options.url = STUDENT_INFO_LEP_CREATE_LIST;
            break;
        case "lepAccommodationRead":
            options.method = "GET";
            options.url = `${STUDENT_INFO_LEP_READ}/${studentNumber}/index.json`;
            break;
        case "lepAccommodationContactRead":
            options.method = "GET";
            options.url = `${STUDENT_INFO_CONTACT_LEP_READ}/${personId}/detail.json`;
            break;
        case "studentInfoReferenceRead":
            options.method = "GET";
            options.url = `${STUDENT_INFO_REFERENCE_DATA}/${attributeName}/${objectName}/index.json`;
            break;
        default:
            return null;
    }

    return ServiceWrapper.serviceCall({
        options,
        ...props
    });
};

export default StudentInfoDao;
