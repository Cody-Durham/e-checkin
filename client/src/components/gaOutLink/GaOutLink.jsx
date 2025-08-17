import React from "react";
import PropTypes from "prop-types";
import ReactGA from "react-ga";

/**
 * @handleOutbound
 * @param {string} eventLabel
 */
const handleOutbound = (eventLabel) => {
    ReactGA.event({
        category: "Outbound",
        action: "click",
        label: eventLabel
    });
};

const GaOutLink = ({ children, href, target, className, label }) => {
    return (
        <a
            href={href}
            rel="noreferrer"
            target={target}
            className={className}
            tabIndex="0"
            aria-label={label}
            onClick={() => handleOutbound(label)}
        >
            {children}
        </a>
    );
};

GaOutLink.propTypes = {
    children: PropTypes.node.isRequired,
    href: PropTypes.string.isRequired,
    target: PropTypes.string,
    className: PropTypes.string,
    label: PropTypes.string.isRequired
};

GaOutLink.defaultProps = {
    className: null,
    target: "_blank"
};

export default GaOutLink;
