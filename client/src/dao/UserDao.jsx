import ServiceWrapper from "../utils/ServiceWrapper";
import {
    USER_ACTIVE_SCHOOL_YEAR,
    USER_LOCATION_SEARCHABLE_GET,
    USER_SERVICE
} from "../const/UserConst";

/**
 * Data Access for the User API
 * @name UserDao
 * @param props
 * @return {null|*}
 */
const UserDao = (props) => {
    const { action, icId, token, username } = props;
    const bearer = `Bearer ${token}`;
    // @TODO: add "Access-Control-Max-Age" as an allowed header on the User Service
    const options = {
        headers: {
            Authorization: bearer
        },
        withCredentials: true
    };
    switch (action) {
        case "activeSchoolYearRead":
            options.method = "GET";
            options.url = USER_ACTIVE_SCHOOL_YEAR;
            break;
        case "searchableLocationRead":
            options.method = "GET";
            options.url = USER_LOCATION_SEARCHABLE_GET;
            options.params = {
                icId
            };
            break;
        case "userDetailsRead":
            options.method = "GET";
            options.url = `${USER_SERVICE}/${username}/details.json`;
            break;
        default:
            return null;
    }

    return ServiceWrapper.serviceCall({
        options,
        ...props
    });
};

export default UserDao;
