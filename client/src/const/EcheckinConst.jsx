export const ECHECKIN_SERVICE = "/echeckin-sb/v0";
export const ECHECKIN_SCHOOL_FORMS = `${ECHECKIN_SERVICE}/school_form`;
export const ECHECKIN_SCHOOL_FORM_DOWNLOAD = `${ECHECKIN_SCHOOL_FORMS}/download`; // /<key>/file
export const ECHECKIN_SCHOOL_FORMS_GET = `${ECHECKIN_SCHOOL_FORMS}/by_location`;
export const ADDRESS_CHANGE = `${ECHECKIN_SERVICE}/address_change`;
export const ADDRESS_CHANGE_BY_MAPID = `${ADDRESS_CHANGE}/by_map_id`;
export const ADDRESS_CHANGE_CREATE = `${ADDRESS_CHANGE}/detail.json`;

export const CHECKIN_WINDOW = `${ECHECKIN_SERVICE}/checkin_window/school_year`; // /<schoolYearKey>/index.json (params = checkinType, locationId, windowType)
export const CHECKIN_WINDOW_DETAIL = `${ECHECKIN_SERVICE}/checkin_window`; // /<schoolYearKey>/PARENT_CHECKIN/detail.json (params locationId)
export const CHECKIN_WINDOW_PARENT = `${ECHECKIN_SERVICE}/checkin_window/parent`; // /<schoolYearKey>/<locationId>/detail.json

export const CONTACT_UPDATE = `${ECHECKIN_SERVICE}/contact_update`;
export const CONTACT_UPDATE_BY_PERSON_ID = `${CONTACT_UPDATE}/by_map_id`; // /<mapId>/<personId>/detail.json
export const ECHECKIN_PAGE_TRACKING = `${ECHECKIN_SERVICE}/page_completion_tracking`; // /<mapId>/index.json;
export const CUSTOM_ATTRIBUTE_CREATE = `${ECHECKIN_SERVICE}/ic_remote/customAttribute`; // <mapId>/detail.json
export const CUSTOM_ATTRIBUTE_GET = `${ECHECKIN_SERVICE}/ic_remote/customAttribute`; // <studentNumber>/detail.json
export const ECHECKIN_SCHOOL_MESSAGE_GET = `${ECHECKIN_SERVICE}/school_message/location/index.json`;

export const GUARDIAN_STUDENT_MAP = `${ECHECKIN_SERVICE}/guardian_student_map`; // <mapId>/detail.json || <studentNumber>/<username>/detail.json?locKey=<locKey>
export const GUARDIAN_MILITARY_CONNECTION = `${ECHECKIN_SERVICE}/ic_remote/militaryConnection`; // <mapId>/detail.json

export const ELECTRONIC_SIGNATURE = `${ECHECKIN_SERVICE}/electronic_signature/index.json`; // ?mapId=<mapId>&type=<type> || ?busPassId=<busPassId>&type=<type>
export const ELECTRONIC_SIGNATURE_BY_MAPID = `${ECHECKIN_SERVICE}/electronic_signature/mapId`; // /<mapId>/index.json
export const ELECTRONIC_SIGNATURE_BY_MAPID_AND_TYPE = `${ECHECKIN_SERVICE}/electronic_signature/mapId_and_type`; // /<mapId>/<type>/detail.json
export const ELECTRONIC_SIGNATURE_CREATE = `${ECHECKIN_SERVICE}/electronic_signature/detail.json`;
export const ELECTRONIC_SIGNATURE_UPDATE = `${ECHECKIN_SERVICE}/electronic_signature`; // /<key>/detail.json

export const LEP_ACCOMMODATION_CREATE = `${ECHECKIN_SERVICE}/ic_remote/lepAccommodation`; // <mapId>/detail.json
export const LEP_ACCOMMODATION_READ = `${ECHECKIN_SERVICE}/ic_remote/lepAccommodation`; // <studentNumber>/index.json
export const LEP_ACCOMMODATION_UPDATE = `${ECHECKIN_SERVICE}/ic_remote/lepAccommodation`; // <key>/detail.json

export const NEW_HEALTH_CONDITIONS = `${ECHECKIN_SERVICE}/new_health_condition`; // /<key>/detail.json
export const HEALTH_CONDITIONS_READ = `${NEW_HEALTH_CONDITIONS}/by_map_id`; // <mapId>/index.json

export const ECHECKIN_HEALTH_CONDITIONS_ADMIN = `${ECHECKIN_SERVICE}/admin_health_condition`;
export const ECHECKIN_HEALTH_CONDITIONS_ADMIN_GET = `${ECHECKIN_HEALTH_CONDITIONS_ADMIN}/index.json`;

export const HEALTH_CONDITIONS_ADMIN_READ = `${NEW_HEALTH_CONDITIONS}/admin/by_type_id`; // echeckin/admin_health_condition/by_type_id/{$typeId}/detail
export const NEW_HEALTH_CONDITION_CREATE = `${NEW_HEALTH_CONDITIONS}/detail.json`;
export const NEW_CONTACT = `${ECHECKIN_SERVICE}/new_contact`; // /<key>/detail;
export const NEW_CONTACT_CREATE = `${NEW_CONTACT}/detail.json`;
export const NEW_CONTACTS_BY_MAPID_READ = `${ECHECKIN_SERVICE}/new_contact/by_map_id`; // /<mapId>/index.json`
export const PARENT_VOLUNTEER = `${ECHECKIN_SERVICE}/parent_volunteers/index.json`; // ?mapId=<mapId>
export const PARENT_VOLUNTEER_CREATE = `${ECHECKIN_SERVICE}/parent_volunteers`; // /<mapId>/index.json
export const PROOF_OF_RESIDENCY_BY_MAPID = `${ECHECKIN_SERVICE}/proof_of_residency/by_map_id`; // /<mapId>/detail.json
export const PROOF_OF_RESIDENCY_CREATE = `${ECHECKIN_SERVICE}/proof_of_residency/detail.json`;
export const PROOF_OF_RESIDENCY_DOWNLOAD = `${ECHECKIN_SERVICE}/proof_of_residency/download`; // /<key>/form
export const PROOF_OF_RESIDENCY_UPLOAD = `${ECHECKIN_SERVICE}/proof_of_residency/upload/detail.json`; // ?mapId=<mapId>
export const RACE_ETHNICITY_CREATE = `${ECHECKIN_SERVICE}/ic_remote/raceEthnicity`; // <mapId>/detail.json
export const SCHOOL_VOLUNTEER_OPTION_BY_LOCATION = `${ECHECKIN_SERVICE}/school_volunteer_option/by_location`; // <locationKey>/index.json
export const SELECTED_VALUE = `${ECHECKIN_SERVICE}/selected_value/index.json`; // ?mapId=<mapID>&optionType=<optionType>
export const SELECTED_VALUES_BY_MAPID = `${ECHECKIN_SERVICE}/selected_value/mapId`; // /<mapId>/index.json
export const SELECTED_VALUES_READ = `${ECHECKIN_SERVICE}/selected_value/index.json`; // ?mapId=<mapId>&optionType=<optionType>
export const SELECTED_VALUE_UPDATE = `${ECHECKIN_SERVICE}/selected_value`; // <key>/detail.json

export const RESIDENCY_INFO = `${ECHECKIN_SERVICE}/residency_info`; // <mapId> /detail.json
export const RESIDENCY_CODES_READ = `${RESIDENCY_INFO}/code/index.json`; // retrieve all = true
export const RESIDENCY_INFO_CREATE = `${RESIDENCY_INFO}/detail.json`; // <dto> in body
