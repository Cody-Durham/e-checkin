import React, { lazy, Suspense, useContext } from "react";
import PropTypes from "prop-types";
import { Fade } from "@mui/material";
import { GlobalContext } from "../contextProvider/ContextProvider";
import LoadingSvg from "../loadingSvg/LoadingSvg";
import PageCompletion from "./PageCompletion";

import "../../styles/FormPage.scss";

/**
 * Returns one or more FormContainers
 * @name FormPage
 * @param {{}} blockGroupDto
 * @return {JSX.Element}
 */
const FormPage = ({ blockGroupDto }) => {
    const { state } = useContext(GlobalContext);
    const { echeckinComplete } = state || {};

    const getLazyComponent = () => {
        const lowerCaseShortName = blockGroupDto.shortName.toLowerCase();
        const shortNameArray = lowerCaseShortName.split("_");
        const compNameArray = shortNameArray.reduce((results, shortName) => {
            results.push(
                `${shortName.charAt(0).toUpperCase()}${shortName.slice(1)}`
            );

            return results;
        }, []);
        let compString = compNameArray.join("");
        const compDir = `${compString
            .charAt(0)
            .toLowerCase()}${compString.slice(1)}`;
        compString = `${compString}Page`;

        return lazy(() => import(`../formContent/${compDir}/${compString}`));
    };

    const Component = getLazyComponent();

    return (
        <div className="form-page-container">
            <Suspense
                fallback={
                    <div style={{ height: "100px" }}>
                        <LoadingSvg height="60px" />
                    </div>
                }
            >
                <Fade>
                    <>
                        <Component />
                        {!echeckinComplete && (
                            <div className="ms-4 mb-2">
                                <PageCompletion blockGroupDto={blockGroupDto} />
                            </div>
                        )}
                    </>
                </Fade>
            </Suspense>
        </div>
    );
};

FormPage.propTypes = {
    blockGroupDto: PropTypes.objectOf(PropTypes.any).isRequired
};

export default FormPage;
