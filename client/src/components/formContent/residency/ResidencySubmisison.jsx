import React, { useContext, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { toast } from "react-toastify";
import { GlobalContext } from "../../contextProvider/ContextProvider";
import EcheckinDao from "../../../dao/EcheckinDao";
import SpecialPageCompletion from "../../formComponents/SpecialPageCompletion";
import T from "../../translations/Translations";

import "../../../styles/pageCompletion/Residency.scss";

const ResidencySubmission = ({
    formState,
    setLoader,
    studentResidencyDto,
    setStudentResidencyDto
}) => {
    const { state } = useContext(GlobalContext);
    const { additionalDetailsDto, mapId, pageCompletionDto, token, username } =
        state || {};
    const [pageDto, setPageDto] = useState(null);

    const toastError1 = T({ key: "Toast_s1" }) || "";

    const validateForm = () => {
        const asArray = Object.entries(formState);
        const match = asArray.filter(([, value]) => value === "true");
        if (!match.length) {
            // toast.error("Please select at least one Living Selection", {
            toast.error(toastError1, { autoClose: 10000 });
            return false;
        }

        return true;
    };

    const getResidencyInfoDto = () => {
        const keys = Object.keys(formState).filter(
            (key) => formState[key] === "true"
        );

        if (!studentResidencyDto) {
            return {
                additionalDetailsDto,
                createdBy: username,
                lastUpdatedBy: username,
                mapId,
                parentContactedDate: null,
                residencyCodeId: keys[0],
                resolvedFlag: false
            };
        }
        const updateDto = studentResidencyDto;
        updateDto.additionalDetailsDto = additionalDetailsDto;
        updateDto.lastUpdatedBy = username;
        // eslint-disable-next-line prefer-destructuring
        updateDto.residencyCodeId = keys[0];

        return updateDto;
    };

    const handleSubmit = () => {
        if (pageDto && pageDto.status === "COMPLETE") {
            return true;
        }

        if (!validateForm()) {
            return false;
        }
        const action = studentResidencyDto
            ? "residencyInfoUpdate"
            : "residencyInfoCreate";
        const dto = getResidencyInfoDto();
        const key = studentResidencyDto ? studentResidencyDto.key : null;
        setLoader(true);
        const options = {
            action,
            dto,
            key,
            setLoader,
            setResults: setStudentResidencyDto,
            subject: "Residency Option",
            token
        };
        EcheckinDao(options).then();

        return true;
    };

    useEffect(() => {
        if (pageCompletionDto) {
            const match = pageCompletionDto.filter(
                (dto) => dto.shortName === "RESIDENCY"
            );
            if (match.length) {
                setPageDto(match[0]);
            }
        }
    }, [pageCompletionDto]);

    if (pageDto) {
        return (
            <div className="at-bottom-Residency">
                <SpecialPageCompletion
                    handleSubmit={handleSubmit}
                    pageDto={pageDto}
                />
            </div>
        );
    }

    return null;
};

ResidencySubmission.propTypes = {
    formState: PropTypes.objectOf(PropTypes.any),
    setLoader: PropTypes.func.isRequired,
    studentResidencyDto: PropTypes.objectOf(PropTypes.any),
    setStudentResidencyDto: PropTypes.func.isRequired
};

ResidencySubmission.defaultProps = {
    formState: null,
    studentResidencyDto: null
};

export default ResidencySubmission;
