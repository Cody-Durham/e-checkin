import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import studentInfoDao from "../../../dao/StudentInfoDao";
import FadeLabel from "../../fadeLabel/FadeLabel";
import T from "../../translations/Translations";

/**
 * FormContainer with the military connection detail form
 * @name MilitaryConnectDetails
 * @param formState
 * @param handleOnChange
 * @return {JSX.Element}
 * @constructor
 */
const MilitaryConnectDetails = ({ formState, handleOnChange }) => {
    const { state } = useContext(GlobalContext);
    const { token } = state || {};

    const [militaryBranches, setMilitaryBranches] = useState(null);
    const [militaryBranchesReceived, setMilitaryBranchesReceived] =
        useState(true);
    const [militaryStatuses, setMilitaryStatuses] = useState(null);
    const [militaryStatusesReceived, setMilitaryStatusesReceived] =
        useState(true);

    const militaryStatus = `${T({ key: "MilitaryCon_p2_i_Status" })}` || "";
    const militaryBranch = `${T({ key: "MilitaryCon_p2_i_Branch" })}` || "";
    const statusDD = `${T({ key: "MilitaryCon_p2_dd_Status" })}` || "";
    const branchDD = `${T({ key: "MilitaryCon_p2_dd_Branch" })}` || "";
    /**
     * get MILITARY BRANCH details
     */
    useEffect(() => {
        if (token && !militaryBranches) {
            if (militaryBranchesReceived) {
                setMilitaryBranchesReceived(false);
                // student info call
                const options = {
                    action: "studentInfoReferenceRead",
                    attributeName: "militaryBranch",
                    objectName: "ImpactAidEmployment",
                    retrieveAllFlag: true,
                    setResults: setMilitaryBranches,
                    token
                };
                studentInfoDao(options).then((response) => {
                    if (response) {
                        setMilitaryBranchesReceived(true);
                    }
                });
            }
        }
    }, [militaryBranches, militaryBranchesReceived, token]);

    /**
     * get MILITARY STATUSES details
     */
    useEffect(() => {
        // student info call
        if (token && !militaryStatuses) {
            if (militaryStatusesReceived) {
                setMilitaryStatusesReceived(false);
                const options = {
                    action: "studentInfoReferenceRead",
                    attributeName: "militaryStatus",
                    objectName: "ImpactAidEmployment",
                    retrieveAllFlag: true,
                    setResults: setMilitaryStatuses,
                    token
                };
                studentInfoDao(options).then((response) => {
                    if (response) {
                        setMilitaryStatusesReceived(true);
                    }
                });
            }
        }
    }, [militaryStatuses, militaryStatusesReceived, token]);

    return (
        <form id="military-connection-form">
            <div>
                <strong>{T({ key: "MilitaryCon_p2_s1" })}</strong>
            </div>
            <div className="military-dates-container mt-4">
                <div className="military-dates input-container-mobile">
                    <div>
                        <span>&nbsp;</span>
                        <FadeLabel
                            htmlFor="startDate"
                            label={T({ key: "MilitaryCon_p2_i_StartDate" })}
                        />
                    </div>
                    <input
                        onChange={handleOnChange}
                        type="date"
                        id="startDate"
                        name="startDate"
                        pattern="d{4}-d{2}-d{2}"
                        required
                        value={formState.startDate}
                    />
                </div>
                <div className="military-dates">
                    <div>
                        <span>&nbsp;</span>
                        <FadeLabel
                            htmlFor="endDate"
                            label={T({ key: "MilitaryCon_p2_i_EndDate" })}
                        />
                    </div>
                    <input
                        type="date"
                        onChange={handleOnChange}
                        id="endDate"
                        name="endDate"
                        pattern="d{4}-d{2}-d{2}"
                        value={formState.endDate}
                    />
                </div>
            </div>
            <div className="military-dropdown-container mb-4">
                <div className="military-status input-container-mobile">
                    <div>
                        {militaryStatuses && (
                            <label htmlFor="militaryStatus">
                                {militaryStatus}
                                <select
                                    className="select-menu"
                                    id="militaryStatus"
                                    onChange={handleOnChange}
                                    name="militaryStatus"
                                    required
                                    value={formState.militaryStatus}
                                >
                                    <option value="">{statusDD}</option>
                                    {militaryStatuses.map((dto, index) => {
                                        const key = `option-${index}`;
                                        return (
                                            <option value={dto.code} key={key}>
                                                {dto.name}
                                            </option>
                                        );
                                    })}
                                </select>
                            </label>
                        )}
                    </div>
                </div>
                <div className="input-container-mobile mt-2">
                    <div className="select-menu-width branch">
                        {militaryBranches && (
                            <label htmlFor="militaryBranch">
                                {militaryBranch}
                                <select
                                    className="select-menu"
                                    id="militaryBranch"
                                    onChange={handleOnChange}
                                    name="militaryBranch"
                                    required
                                    value={formState.militaryBranch}
                                >
                                    <option value="">{branchDD}</option>
                                    {militaryBranches.map((dto, index) => {
                                        const key = `option-${index}`;
                                        return (
                                            <option value={dto.code} key={key}>
                                                {dto.name}
                                            </option>
                                        );
                                    })}
                                </select>
                            </label>
                        )}
                    </div>
                </div>
            </div>
        </form>
    );
};

MilitaryConnectDetails.propTypes = {
    formState: PropTypes.objectOf(PropTypes.any),
    handleOnChange: PropTypes.func.isRequired
};

MilitaryConnectDetails.defaultProps = {
    formState: null
};

export default MilitaryConnectDetails;
