import axios from "axios";
import { toast } from "react-toastify";

import { SERVICE_HOST } from "./auth/config";

/**
 * Uses axios - method, url, event listeners, etc. are passed into the options
 * param as an object.
 * @name ServiceWrapper
 * @param {{}} options
 * @return {Promise}
 */
const axiosInstance = axios.create({
    baseURL: SERVICE_HOST,
    timeout: 30000,
    headers: {
        "Content-Type": "application/json",
        "Access-Control-Max-Age": 86400
    }
});

const ServiceWrapper = (options) => axiosInstance(options);

/* eslint-disable no-underscore-dangle */
axiosInstance.interceptors.response.use(
    (response) => response,
    async (error) => {
        const { config } = error;

        // Add a custom retry count if it doesn't exist
        if (!config.__retryCount) {
            config.__retryCount = 0;
        }

        // Max number of retries
        const MAX_RETRIES = 2;

        if (
            error.response &&
            error.response.status >= 500 &&
            config.__retryCount < MAX_RETRIES
        ) {
            config.__retryCount += 1;

            // Optional: wait before retrying (simple backoff)
            await ServiceWrapper.wait(500 * config.__retryCount);

            // Retry the request
            return axiosInstance(config);
        }

        // Otherwise, reject the promise
        return Promise.reject(error);
    }
);
/* eslint-enable no-underscore-dangle */

/**
 * Do we have a workable status? If not, throw an error with the status text
 * @name checkStatus
 * @static
 * @param {{}} response
 * @return {{}} response
 * @throws {Error} error
 */
ServiceWrapper.checkStatus = (response) => {
    // Success status is any 200s response
    if (response.status >= 200 && response.status < 300) {
        return response;
    }
    throw new Error(response);
};

// Helper wait function
ServiceWrapper.wait = (ms) => {
    // eslint-disable-next-line
    return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Detect the type of error and return the appropriate message
 * @name errorHandler
 * @static
 * @param {{}|string|null} error
 * @return {string|*}
 */
ServiceWrapper.errorHandler = (error) => {
    if (error.response) {
        const { status, data } = error.response;

        return `${status}: ${
            typeof data === "string" ? data : JSON.stringify(data)
        }`;
    }
    if (error.request) {
        return "No response received from server";
    }
    if (error.message) {
        return error.message;
    }

    return "Unknown error";
};

/**
 * Convert response headers into an array
 * @name responseHeadersAsArray
 * @static
 * @param {{}} response
 * @return {[]} headers
 */
ServiceWrapper.responseHeadersAsArray = (response) => ({ ...response.headers });

/**
 * Perform CRUD operations with an API
 * @name serviceCall
 * @static
 * @param {string} actionOverride
 * @param {{}} options
 * @param {bool} retrieveAllFlag
 * @param {func} setLoader
 * @param {func} setResults
 * @param {string} subject
 * @return {*}
 */
ServiceWrapper.serviceCall = ({
    actionOverride,
    options,
    retrieveAllFlag,
    setLoader,
    setResults,
    subject
}) => {
    let action = "update";
    switch (options.method) {
        case "DELETE":
            action = "delete";
            break;
        case "POST":
            action = "create";
            break;
        case "PUT":
            action = "update";
            break;
        default:
            // method = GET
            action = "retrieve";
            break;
    }
    action = actionOverride || action;

    return ServiceWrapper(options)
        .then((response) => {
            if (setResults) {
                const { payload } = response.data;
                if (Array.isArray(payload) && !retrieveAllFlag) {
                    setResults(payload[0]);
                } else {
                    setResults(payload);
                }
            }
            if (setLoader) {
                setLoader(false);
            }
            if (subject) {
                toast.success(`Successfully ${action}d the ${subject}`, {
                    autoClose: 10000
                });
            }

            return response;
        })
        .catch((error) => {
            if (subject) {
                toast.error(ServiceWrapper.errorHandler(error));
            }
        });
};

export default ServiceWrapper;
