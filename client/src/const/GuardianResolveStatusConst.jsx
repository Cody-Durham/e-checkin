export const PARENT_RESOLVED = "PARENT_RESOLVED";
export const NURSE_REVIEW_PENDING = "NURSE_REVIEW_PENDING";
export const NURSE_REVIEW_APPROVED = "NURSE_REVIEW_APPROVED";
export const NURSE_REVIEW_DENIED = "NURSE_REVIEW_DENIED";

export const getResolveStatusDisplay = (resolveStatus) => {
    switch (resolveStatus) {
        case PARENT_RESOLVED:
            return "Parent/Guardian Resolved the Condition";
        case NURSE_REVIEW_PENDING:
            return "Health Condition Requires Nurse Review to Resolve";
        case NURSE_REVIEW_APPROVED:
            return "Health Condition Resolution Request Approved by the Nurse";
        case NURSE_REVIEW_DENIED:
            return "Health Condition Resolution Request Denied by the Nurse";
        default:
            return "";
    }
};
