import React from "react";
import PropTypes from "prop-types";

import "../../styles/InfoDialog.scss";

const InfoDialog = ({ children, heading }) => {
    return (
        <>
            <div className="heading mt-2 mb-3">{heading}</div>
            {children}
        </>
    );
};

InfoDialog.propTypes = {
    children: PropTypes.node,
    heading: PropTypes.string
};

InfoDialog.defaultProps = {
    children: null,
    heading: ""
};

export default InfoDialog;
