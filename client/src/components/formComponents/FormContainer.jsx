import React from "react";
import PropTypes from "prop-types";
import "../../styles/FormContainer.scss";

/**
 * Wrapper for FormContent (text inside of the box)
 * @name FormContainer
 * @param {node} buttonComponent
 * @param {node} children
 * @param {string} title
 * @return {JSX.Element}
 */
const FormContainer = ({ buttonComponent, children, title }) => {
    return (
        <div>
            <div className="form-container mt-3">
                <div className="form-title-bar">
                    <h6 className="ms-3">{title}</h6>
                </div>
                <div className="button-container">
                    {buttonComponent && (
                        <div className="ms-auto">{buttonComponent}</div>
                    )}
                </div>
                <div className="form-content-container p-3">{children}</div>
            </div>
        </div>
    );
};

FormContainer.propTypes = {
    buttonComponent: PropTypes.node,
    children: PropTypes.node,
    className: PropTypes.string,
    title: PropTypes.string.isRequired,
    titleColor: PropTypes.string
};

FormContainer.defaultProps = {
    buttonComponent: null,
    children: null,
    className: "",
    titleColor: "#febf31"
};

export default FormContainer;
