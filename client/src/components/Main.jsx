import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "react-toastify/dist/ReactToastify.min.css";
import { toast, ToastContainer } from "react-toastify";
import { Fade } from "react-reveal";

import BlockGroup from "./blockGroup/BlockGroup";
import BreadCrumb from "./breadcrumb/BreadCrumb";
import GuardianPage from "./formContent/guardian/GuardianPage";
import Header from "./header/Header";
import MissingHouseholdInfo from "./formContent/PopupDialogs/MissingHouseholdInfo";
import RbA from "./rba/RbA";
import StudentInfoDao from "../dao/StudentInfoDao";
import StudentTile from "./studentTile/StudentTile";
import T from "./translations/Translations";
import TranslationButton from "./formInputs/buttons/TranslationButton";

import { getToday } from "../utils/DateFormatter";
import { GlobalContext } from "./contextProvider/ContextProvider";

import "../styles/Main.scss";

/**
 * Scaffolding page
 * @name Main
 * @return {JSX.Element}
 */
const Main = () => {
    const { studentNumber } = useParams();
    const { dispatch, state } = useContext(GlobalContext);
    const { guardianAffirm, householdDto, mapId, token, username } =
        state || {};

    const [blankHouse, setBlankHouse] = useState(false);
    const [responseFlag, setResponseFlag] = useState(true);

    const allowedRolesArray =
        process.env.NODE_ENV !== "production"
            ? ["EMPLOYEE", "GUARDIAN"]
            : ["ECHECKIN_ADMIN", "GUARDIAN"];

    const navigate = useNavigate();

    /**
     * If we do not have the householdDto, go get it;
     * Otherwise, if it still does not exist, we will post message
     * telling them to contact the district
     */
    useEffect(() => {
        if (token && username && !householdDto) {
            if (responseFlag) {
                setResponseFlag(false);
                const options = {
                    action: "guardianHouseholdFromUsernameRead",
                    token,
                    username
                };
                StudentInfoDao(options).then((response) => {
                    if (response) {
                        const { payload } = response.data;
                        dispatch({
                            type: "HouseholdDto",
                            householdDto: payload
                        });
                    } else {
                        setTimeout(() => {
                            setBlankHouse(true);
                            toast.error(
                                "Your household information is missing. Please contact your student's school.",
                                { autoClose: false }
                            );
                        }, 3000);
                    }
                });
            }
        }
    }, [dispatch, householdDto, responseFlag, token, username]);

    /**
     * STUDENT NUMBER > CONTEXT
     * Push the studentNumber into context
     */
    useEffect(() => {
        if (studentNumber) {
            dispatch({
                type: "StudentNumber",
                studentNumber
            });
        } else {
            const sn = sessionStorage.getItem("student-number");
            if (sn) {
                navigate(`/echeckin/${sn}`);
            } else {
                navigate("/notFound");
            }
        }
    }, [dispatch, navigate, studentNumber]);

    useEffect(() => {
        if (
            guardianAffirm &&
            sessionStorage.getItem("devLogin") === "devLogin" &&
            !(householdDto && studentNumber)
        ) {
            toast.info(`loading complete: ${getToday()}`, { autoClose: false });
        }
    }, [guardianAffirm, householdDto, studentNumber]);

    return (
        <RbA allowedRoles={allowedRolesArray} redirect="/notFound">
            <ToastContainer />
            <Header />
            <section className="translation-container">
                <div className="translation-buttons-container">
                    <TranslationButton
                        label="English"
                        onClick={() => {
                            dispatch({
                                type: "Lang",
                                lang: "en"
                            });
                        }}
                    />
                    <TranslationButton
                        label="Español"
                        onClick={() => {
                            dispatch({
                                type: "Lang",
                                lang: "es"
                            });
                        }}
                    />
                    <TranslationButton
                        label="普通話"
                        onClick={() => {
                            dispatch({
                                type: "Lang",
                                lang: "zh"
                            });
                        }}
                    />
                    <TranslationButton
                        label="Русский"
                        onClick={() => {
                            dispatch({
                                type: "Lang",
                                lang: "ru"
                            });
                        }}
                    />
                </div>
                <div className="experimental-text">
                    *{T({ key: "Experimental" })}
                </div>
            </section>
            {guardianAffirm ? (
                householdDto && studentNumber ? (
                    <div>
                        <BreadCrumb />
                        {mapId && (
                            <div className="gutter">
                                <StudentTile />
                                <div>
                                    <BlockGroup />
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <MissingHouseholdInfo />
                )
            ) : (
                <GuardianPage />
            )}
            {blankHouse && (
                <Fade>
                    <MissingHouseholdInfo />
                </Fade>
            )}
        </RbA>
    );
};

export default Main;
