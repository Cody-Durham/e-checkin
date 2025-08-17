import React, { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { GlobalContext } from "./contextProvider/ContextProvider";

/**
 * IMPORTANT - This is for Testing only - this component will only load when NODE_ENV !== "production"
 * Take a username and student number to store in Context and redirect to the student's echeckin page
 * @name LoadTest
 * @constructor
 * @return {JSX.Element}
 */
const LoadTest = () => {
    const { userName, studentNum } = useParams();
    const navigate = useNavigate();

    const { dispatch, state } = useContext(GlobalContext);
    const { username, studentNumber } = state || {};

    /**
     * set testUsername in context
     */
    useEffect(() => {
        if (userName && !username) {
            dispatch({
                type: "Get Username",
                username: userName
            });
        }
    }, [dispatch, userName, username]);

    /**
     * set testStudentNumber in context
     */
    useEffect(() => {
        if (studentNum && !studentNumber) {
            dispatch({
                type: "StudentNumber",
                studentNumber: studentNum
            });
        }
    }, [dispatch, studentNum, studentNumber]);

    /**
     * when they are set go to the correct route
     */
    useEffect(() => {
        if (username && studentNumber) {
            sessionStorage.setItem("uname", username);
            navigate(`/echeckin/${studentNumber}`);
        }
    }, [navigate, username, studentNumber]);

    return (
        <div>
            <h2>Welcome to the Load Tester - setting values...</h2>
        </div>
    );
};

export default LoadTest;
