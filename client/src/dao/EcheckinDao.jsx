import ServiceWrapper from "../utils/ServiceWrapper";
import {
    ADDRESS_CHANGE,
    ADDRESS_CHANGE_BY_MAPID,
    ADDRESS_CHANGE_CREATE,
    CHECKIN_WINDOW,
    CHECKIN_WINDOW_PARENT,
    CONTACT_UPDATE,
    CONTACT_UPDATE_BY_PERSON_ID,
    CUSTOM_ATTRIBUTE_CREATE,
    CUSTOM_ATTRIBUTE_GET,
    ECHECKIN_HEALTH_CONDITIONS_ADMIN_GET,
    ECHECKIN_PAGE_TRACKING,
    ECHECKIN_SCHOOL_FORM_DOWNLOAD,
    ECHECKIN_SCHOOL_FORMS_GET,
    ECHECKIN_SCHOOL_MESSAGE_GET,
    ELECTRONIC_SIGNATURE_BY_MAPID_AND_TYPE,
    ELECTRONIC_SIGNATURE_CREATE,
    ELECTRONIC_SIGNATURE_UPDATE,
    GUARDIAN_MILITARY_CONNECTION,
    GUARDIAN_STUDENT_MAP,
    HEALTH_CONDITIONS_READ,
    LEP_ACCOMMODATION_CREATE,
    LEP_ACCOMMODATION_READ,
    LEP_ACCOMMODATION_UPDATE,
    NEW_CONTACT,
    NEW_CONTACT_CREATE,
    NEW_CONTACTS_BY_MAPID_READ,
    NEW_HEALTH_CONDITION_CREATE,
    NEW_HEALTH_CONDITIONS,
    PARENT_VOLUNTEER,
    PARENT_VOLUNTEER_CREATE,
    PROOF_OF_RESIDENCY_BY_MAPID,
    PROOF_OF_RESIDENCY_CREATE,
    PROOF_OF_RESIDENCY_DOWNLOAD,
    PROOF_OF_RESIDENCY_UPLOAD,
    RACE_ETHNICITY_CREATE,
    RESIDENCY_CODES_READ,
    RESIDENCY_INFO,
    RESIDENCY_INFO_CREATE,
    SCHOOL_VOLUNTEER_OPTION_BY_LOCATION,
    SELECTED_VALUE,
    SELECTED_VALUE_UPDATE,
    SELECTED_VALUES_BY_MAPID
} from "../const/EcheckinConst";

/**
 * Data Access for the Echeckin Service
 * @name EcheckinDao
 * @param props
 * @return {null|*}
 */
const EcheckinDao = (props) => {
    const {
        action,
        addressChangeDto,
        contactUpdateDto,
        customStudentDto,
        dto,
        key,
        locKey,
        mapId,
        newContactDto,
        optionType,
        pageAccessId,
        params,
        personId,
        schoolYearKey,
        selectedFile,
        studentNumber,
        token,
        type,
        username
    } = props;
    const bearer = `Bearer ${token}`;
    const options = {
        headers: {
            Authorization: bearer,
            "Access-Control-Max-Age": 86400
        },
        withCredentials: true
    };
    // in order to upload a file, you must init form-data
    if (selectedFile) {
        const formData = new FormData();
        formData.append("file", selectedFile, selectedFile.name);
        options.data = formData;
    }
    switch (action) {
        case "addressChangeByMapIdRead":
            options.method = "GET";
            if (params) {
                options.params = params;
            }
            options.url = `${ADDRESS_CHANGE_BY_MAPID}/${mapId}/index.json`;
            break;
        case "addressChangeCreate":
            options.data = addressChangeDto;
            options.method = "POST";
            options.url = ADDRESS_CHANGE_CREATE;
            break;
        case "addressChangeUpdate":
            options.data = addressChangeDto;
            options.method = "PUT";
            options.url = `${ADDRESS_CHANGE}/${key}/detail.json`;
            break;
        case "checkinWindowParentCheckin":
            options.method = "GET";
            if (params) {
                options.params = params;
            }
            options.url = `${CHECKIN_WINDOW_PARENT}/${schoolYearKey}/${locKey}/detail.json`;
            break;
        case "checkinWindowBySchoolYearAndType":
            options.method = "GET";
            options.params = params;
            options.url = `${CHECKIN_WINDOW}/${schoolYearKey}/index.json`;
            break;
        case "contactUpdateByPersonIdRead":
            options.method = "GET";
            options.params = {
                personId
            };
            options.url = `${CONTACT_UPDATE_BY_PERSON_ID}/${mapId}/index.json`;
            break;
        case "contactUpdateCreate":
            options.data = contactUpdateDto;
            options.method = "POST";
            options.url = `${CONTACT_UPDATE}/detail.json`;
            break;
        case "contactUpdateUpdate":
            options.data = contactUpdateDto;
            options.method = "PUT";
            options.url = `${CONTACT_UPDATE}/${key}/detail.json`;
            break;
        case "customStudentAttributeCreate":
            options.data = customStudentDto;
            options.method = "POST";
            options.url = `${CUSTOM_ATTRIBUTE_CREATE}/${mapId}/detail.json`;
            break;
        case "customStudentAttributeRead":
            options.params = params;
            options.method = "GET";
            options.url = `${CUSTOM_ATTRIBUTE_GET}/${studentNumber}/detail.json`;
            break;
        case "eSignatureCreate":
            options.data = dto;
            options.method = "POST";
            options.url = ELECTRONIC_SIGNATURE_CREATE;
            break;
        case "eSignatureRead":
            options.method = "GET";
            options.url = `${ELECTRONIC_SIGNATURE_BY_MAPID_AND_TYPE}/${mapId}/${type}/detail.json`;
            break;
        case "eSignatureUpdate":
            options.data = dto;
            options.method = "PUT";
            options.url = `${ELECTRONIC_SIGNATURE_UPDATE}/${dto.key}/detail.json`;
            break;
        case "guardianStudentMapByStudentNumberRead":
            options.method = "GET";
            options.params = params;
            options.url = `${GUARDIAN_STUDENT_MAP}/${studentNumber}/${username}/detail.json`;
            break;
        case "guardianStudentMapCreate":
            options.data = dto;
            options.method = "POST";
            options.url = `${GUARDIAN_STUDENT_MAP}/detail.json`;
            break;
        case "guardianStudentMapRead":
            options.method = "GET";
            options.url = `${GUARDIAN_STUDENT_MAP}/${mapId}/detail.json`;
            break;
        case "guardianStudentMapUpdate":
            options.data = dto;
            options.method = "PUT";
            options.url = `${GUARDIAN_STUDENT_MAP}/${dto.key}/detail.json`;
            break;
        case "guardianMilitaryConnectionRead":
            options.method = "GET";
            options.url = `${GUARDIAN_MILITARY_CONNECTION}/${mapId}/detail.json`;
            break;
        case "guardianMilitaryConnectionCreate":
            options.data = dto;
            options.method = "POST";
            options.url = `${GUARDIAN_MILITARY_CONNECTION}/${mapId}/detail.json`;
            break;
        case "lepAccommodationCreate":
            options.method = "POST";
            options.data = dto;
            options.url = `${LEP_ACCOMMODATION_CREATE}/${mapId}/detail.json`;
            break;
        case "lepAccommodationRead":
            options.method = "GET";
            options.url = `${LEP_ACCOMMODATION_READ}/${studentNumber}/index.json`; // retrieve all flag
            break;
        case "lepAccommodationUpdate":
            options.method = "PUT";
            options.data = dto;
            options.url = `${LEP_ACCOMMODATION_UPDATE}/${key}/detail.json`;
            break;
        case "healthConditionsAdminRead":
            options.method = "GET";
            options.url = ECHECKIN_HEALTH_CONDITIONS_ADMIN_GET;
            break;
        case "healthConditionsByMapIdRead":
            options.method = "GET";
            options.params = params;
            options.url = `${HEALTH_CONDITIONS_READ}/${mapId}/index.json`;
            break;
        case "newHealthConditionCreate":
            options.data = dto;
            options.method = "POST";
            options.url = NEW_HEALTH_CONDITION_CREATE;
            break;
        case "newHealthConditionDelete":
            options.data = dto;
            options.method = "DELETE";
            options.url = `${NEW_HEALTH_CONDITIONS}/${dto.key}/detail.json`;
            break;
        case "newHealthConditionUpdate":
            options.data = dto;
            options.method = "PUT";
            options.url = `${NEW_HEALTH_CONDITIONS}/${dto.key}/detail.json`;
            break;
        case "newContactsByMapIdRead":
            options.method = "GET";
            options.url = `${NEW_CONTACTS_BY_MAPID_READ}/${mapId}/index.json`;
            break;
        case "newContactCreate":
            options.data = newContactDto;
            options.method = "POST";
            options.url = NEW_CONTACT_CREATE;
            break;
        case "newContactDelete":
            options.method = "DELETE";
            options.url = `${NEW_CONTACT}/${newContactDto.key}/detail.json`;
            break;
        case "newContactUpdate":
            options.data = newContactDto;
            options.method = "PUT";
            options.url = `${NEW_CONTACT}/${newContactDto.key}/detail.json`;
            break;
        case "pageCompletionTrackingRead":
            options.method = "GET";
            options.url = `${ECHECKIN_PAGE_TRACKING}/${mapId}/index.json`;
            break;
        case "pageCompletionTrackingUpdate":
            options.method = "PUT";
            options.params = params;
            options.url = `${ECHECKIN_PAGE_TRACKING}/${mapId}/${pageAccessId}/detail.json`;
            break;
        case "parentVolunteerByMapIdCreate":
            options.data = dto;
            options.method = "POST";
            options.url = `${PARENT_VOLUNTEER_CREATE}/${mapId}/index.json`;
            break;
        case "parentVolunteerByMapIdRead":
            options.method = "GET";
            options.params = {
                mapId
            };
            options.url = PARENT_VOLUNTEER;
            break;
        case "porCreate":
            options.data = dto;
            options.method = "POST";
            options.url = PROOF_OF_RESIDENCY_CREATE;
            break;
        case "porDownload":
            options.method = "GET";
            options.responseType = "blob";
            options.url = `${PROOF_OF_RESIDENCY_DOWNLOAD}/${key}/file`;
            break;
        case "porRead":
            options.method = "GET";
            options.url = `${PROOF_OF_RESIDENCY_BY_MAPID}/${mapId}/detail.json`;
            break;
        case "porUpload":
            options.method = "POST";
            options.params = {
                mapId
            };
            options.url = `${PROOF_OF_RESIDENCY_UPLOAD}`;
            break;
        case "residencyCodesRead":
            options.method = "GET";
            options.url = RESIDENCY_CODES_READ;
            break;
        case "residencyInfoCreate":
            options.method = "POST";
            options.data = dto;
            options.url = RESIDENCY_INFO_CREATE;
            break;
        case "residencyInfoRead":
            options.method = "GET";
            options.url = `${RESIDENCY_INFO}/map/${mapId}/detail.json`;
            break;
        case "residencyInfoUpdate":
            options.method = "PUT";
            options.data = dto;
            options.url = `${RESIDENCY_INFO}/${key}/detail.json`;
            break;
        case "raceEthnicityCreate":
            options.method = "POST";
            options.data = dto;
            options.url = `${RACE_ETHNICITY_CREATE}/${mapId}/detail.json`;
            break;
        case "schoolFormsRead":
            options.method = "GET";
            options.url = `${ECHECKIN_SCHOOL_FORMS_GET}/${locKey}/index.json`;
            break;
        case "schoolFormDownload":
            options.method = "GET";
            options.responseType = "blob";
            options.url = `${ECHECKIN_SCHOOL_FORM_DOWNLOAD}/${key}/file`;
            break;
        case "schoolMessageRead":
            options.method = "GET";
            options.params = {
                locKey,
                type
            };
            options.url = ECHECKIN_SCHOOL_MESSAGE_GET;
            break;
        case "schoolVolunteerOptionByLocationRead":
            options.method = "GET";
            options.params = {
                activeFlag: true
            };
            options.url = `${SCHOOL_VOLUNTEER_OPTION_BY_LOCATION}/${locKey}/index.json`;
            break;
        case "selectedValueByMapIdAndTypeRead":
            options.method = "GET";
            options.params = {
                mapId,
                optionType
            };
            options.url = SELECTED_VALUE;
            break;
        case "selectedValuesByMapIdRead":
            options.method = "GET";
            options.url = `${SELECTED_VALUES_BY_MAPID}/${mapId}/index.json`;
            break;
        case "selectedValue": // BE java service will determine this case
            options.method = "POST";
            options.data = dto; // must be an ARRAY of DTOs !!
            options.url = SELECTED_VALUE;
            break;
        case "selectedValueCreate": // BE java service will determine this case
            options.data = dto;
            options.method = "POST";
            options.url = SELECTED_VALUE;
            break;
        case "selectedValueUpdate":
            options.data = dto;
            options.method = "PUT";
            options.url = `${SELECTED_VALUE_UPDATE}/${dto.key}/detail.json`;
            break;
        default:
            return null;
    }

    return ServiceWrapper.serviceCall({
        options,
        ...props
    });
};

export default EcheckinDao;
