/**
 * Extract only numbers from the $phone_number and reformat it as (xxx) xxx-xxxx for IC
 * @param {string} phoneNumber
 * @return {string | null}
 */
const PhoneFormat = (phoneNumber) => {
    if (phoneNumber) {
        // eslint-disable-next-line react/destructuring-assignment
        const strippedNumber = phoneNumber.replace(/[^0-9]/g, "");
        strippedNumber.trim();
        if (strippedNumber.length !== 10) {
            return null;
        }
        /* eslint-disable */
        return `(${strippedNumber.substring(0, 3)})${strippedNumber.substring(
            3,
            6
        )}-${strippedNumber.substring(strippedNumber.length-4)}`;
        /* eslint-enable */
    }

    return null;
};

export default PhoneFormat;
