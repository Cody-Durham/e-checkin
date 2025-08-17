export const STUDENT_INFO = "student-info/v1";
export const STUDENT_INFO_CURRENT_ENROLLMENT = `${STUDENT_INFO}/currentEnrollment`; // {$studentNumber}/detail.json
export const STUDENT_INFO_CUSTOM_ATTRIBUTES = `${STUDENT_INFO}/attributes`; // get all = {$studentNumber}/index.json || get element = /{studentNumber}/{attributeElement}/{objectName}/detail.json
export const STUDENT_INFO_GET = `${STUDENT_INFO}/studentNumber`;
export const STUDENT_INFO_STUDENT = `${STUDENT_INFO}/student`;
export const STUDENT_INFO_GUARDIAN = `${STUDENT_INFO}/guardian`;
export const STUDENT_INFO_GUARDIAN_CONTACT_UPDATE = `${STUDENT_INFO_GUARDIAN}/updateContact/detail.json`;
export const STUDENT_INFO_END_RELATIONSHIP = `${STUDENT_INFO_GUARDIAN}/endRelationship`; // /{$studentNumber}/{$contactPersonId}/detail.json
export const STUDENT_INFO_GUARDIAN_HOUSEHOLD = `${STUDENT_INFO_GUARDIAN}/household`;
export const STUDENT_INFO_GUARDIAN_HOUSEHOLD_PHONE_UPDATE = `${STUDENT_INFO_GUARDIAN}/updateHouseholdPhone/detail.json`;
export const STUDENT_INFO_GUARDIAN_MILITARY_CONNECTION_CREATE = `${STUDENT_INFO_GUARDIAN}/military_connection/detail.json`;
export const STUDENT_INFO_GUARDIAN_MILITARY_CONNECTION_READ = `${STUDENT_INFO_GUARDIAN}/military_connection`; // /<personId>/detail.json
export const STUDENT_INFO_GUARDIAN_SMS_UPDATE = `${STUDENT_INFO_GUARDIAN}/setSms/detail.json`;
export const STUDENT_INFO_HEALTH_CONDITIONS = `${STUDENT_INFO}/healthConditions`; // {studentNumber}/index.json
export const STUDENT_INFO_HEALTH_CONDITION_UPDATE = `${STUDENT_INFO}/setHealthCondition/detail.json`;
export const STUDENT_INFO_LANGUAGES = `${STUDENT_INFO_GUARDIAN}/languages/index.json`;
// Returns all guardians for a student with their LEP accommodations - deprecated
export const STUDENT_INFO_LEP_READ = `${STUDENT_INFO}/lep_accommodation`; // /<studentNumber>/index.json
// Returns a contact's or guardian's LEP Accommodation per personId
export const STUDENT_INFO_CONTACT_LEP_READ = `${STUDENT_INFO_GUARDIAN}/language`; // /{personId}/detail.json
// POSTS a contact's or guardian's LEP Accommodation per personId
export const STUDENT_INFO_CONTACT_LEP_CREATE = `${STUDENT_INFO_GUARDIAN}/setPreferredLanguage`; // /{personId}/{languageCode}/detail.json
export const STUDENT_INFO_LEP_CREATE = `${STUDENT_INFO}/setLepAccommodation/detail.json`;
export const STUDENT_INFO_LEP_CREATE_LIST = `${STUDENT_INFO}/setLepAccommodations/index.json`;
export const STUDENT_INFO_NON_HOUSEHOLD_CONTACTS = `${STUDENT_INFO}/nonHouseholdContacts`; // /{studentNumber}/index.json
export const STUDENT_INFO_REFERENCE_DATA = `${STUDENT_INFO}/reference_data/campus_dictionary`; // {attributeName}/{objectName}/ index.json
export const STUDENT_INFO_INDIVIDUAL_PERSON_READ = `${STUDENT_INFO}/reference_data/individual`; // <personId> detail.json

export const CUSTOM_STUDENT_ATTRIBUTE_IDS_PRI = {
    772: "armed_forces",
    921: "check_online",
    7182: "CommOptionPrimary",
    1669: "Instructional Media",
    1670: "Media Coverage",
    586: "MedicaidConsent",
    1131: "parent_code_of_conduct",
    7469: "parent_guide",
    1668: "Publish Basic Student Info"
};

export const CUSTOM_STUDENT_ATTRIBUTE_IDS_SEC = {
    1281: "check_online_sec",
    7183: "CommOptionSecondary"
};

export const getAttributeIds = (primSecFlag) => {
    if (primSecFlag === "PRIMARY") {
        return CUSTOM_STUDENT_ATTRIBUTE_IDS_PRI;
    }
    if (primSecFlag === "SECONDARY") {
        return CUSTOM_STUDENT_ATTRIBUTE_IDS_SEC;
    }

    return null;
};
