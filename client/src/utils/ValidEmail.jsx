import ValidationPatterns from "./ValidationPatterns";

/**
 * Checks to make sure any string is a valid email.
 * This component used ValidatePatterns RegEx patterns to verify.
 * @name ValidEmail
 * @param email
 * @return {boolean}
 * @constructor
 */
const ValidEmail = (email) => {
    return ValidationPatterns.email.test(email);
};

export default ValidEmail;
