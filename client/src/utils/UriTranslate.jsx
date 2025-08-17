import { ECHECKIN_SCHOOL_FORMS_DOMAIN } from "./auth/config";

/**
 * Format a public or private filepath into the appropriate URL
 * @name UriTranslate
 * @param uri
 * @constructor
 */
const UriTranslate = (uri) => {
    let route = uri;
    if (!uri.includes("s3.amazonaws.com")) {
        if (uri.includes("public://")) {
            [, route] = uri.split("//");
            route = `sites/default/files/${route}`;
        }
        if (uri.includes("private://")) {
            [, route] = uri.split("//");
            route = `system/files/${route}`;
        }

        return `${ECHECKIN_SCHOOL_FORMS_DOMAIN}/${route}`;
    }

    return route;
};

export default UriTranslate;
