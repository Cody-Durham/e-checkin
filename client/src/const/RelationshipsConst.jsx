export const EMERGENCY_CONTACT = "EMERGENCY_CONTACT";
export const EX_SPOUSE = "EX_SPOUSE";
export const GUARDIAN = "GUARDIAN";
export const FOSTER_PARENT_CHILD = "FOSTER_PARENT_CHILD";
export const HOST_PARENT = "HOST_PARENT";
export const LEGAL_GUARDIAN = "LEGAL_GUARDIAN";
export const PARENT_CHILD = "PARENT_CHILD";
export const PHYSICIAN = "PHYSICIAN";
export const SIBLING = "SIBLING";
export const SPOUSE = "SPOUSE";
export const STEP_PARENT_CHILD = "STEP_PARENT_CHILD";
export const TEMPORARY_GUARDIAN = "TEMPORARY_GUARDIAN";

export const relationshipArray = [
    {
        value: EMERGENCY_CONTACT,
        display: "Emergency Contact"
    },
    {
        value: EX_SPOUSE,
        display: "Ex-Spouse"
    },
    {
        value: FOSTER_PARENT_CHILD,
        display: "Foster Parent/Child"
    },
    {
        value: GUARDIAN,
        display: "Guardian"
    },
    {
        value: HOST_PARENT,
        display: "Host Parent"
    },
    {
        value: LEGAL_GUARDIAN,
        display: "Legal Guardian"
    },
    {
        value: PARENT_CHILD,
        display: "Parent/Child"
    },
    {
        value: PHYSICIAN,
        display: "Physician"
    },
    {
        value: SIBLING,
        display: "Sibling"
    },
    {
        value: SPOUSE,
        display: "Spouse"
    },
    {
        value: STEP_PARENT_CHILD,
        display: "Step Parent/Child"
    },
    {
        value: TEMPORARY_GUARDIAN,
        display: "Temporary Guardian"
    }
];

/**
 * pass a relationship const and return the english equivalent
 * @name getContactType
 * @param {string} contactType
 * @return {*}
 */
export const getContactType = (contactType) => {
    const match = relationshipArray.filter(
        (object) => object.value === contactType
    );
    if (match.length) {
        return match[0].display;
    }

    return contactType;
};
