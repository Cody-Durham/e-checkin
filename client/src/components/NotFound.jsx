import React from "react";
import Header from "./header/Header";

/**
 * Returns a 404 message
 * @name NotFound
 * @return {JSX.Element}
 */
const NotFound = () => {
    return (
        <>
            <Header />
            <div className="col-12 justify-content-center">
                <h1 style={{ textAlign: "center" }}>Page Not Found</h1>
                <p style={{ textAlign: "center" }}>
                    A student number is needed to view this site.
                </p>
            </div>
        </>
    );
};

export default NotFound;
