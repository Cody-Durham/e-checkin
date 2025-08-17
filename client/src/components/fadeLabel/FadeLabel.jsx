import React from "react";
import PropTypes from "prop-types";
import Fade from "react-reveal/Fade";

const FadeLabel = ({ className, htmlFor, label }) => {
    return (
        <Fade>
            <label className={className} htmlFor={htmlFor}>
                {label}
            </label>
        </Fade>
    );
};

FadeLabel.propTypes = {
    className: PropTypes.string,
    htmlFor: PropTypes.string.isRequired,
    label: PropTypes.string.isRequired
};

FadeLabel.defaultProps = {
    className: "hidden-label"
};

export default FadeLabel;
