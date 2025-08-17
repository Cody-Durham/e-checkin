import React from "react";
import PropTypes from "prop-types";

import "../../styles/CompletionBar.scss";

const CompletionBar = ({ completionWidth }) => {
    return (
        // "progress" class (bootstrap) is the "grey" bar in the background behind the color.
        <div className="progress">
            {/* "progress-bar" class (bootstrap) is the "colored" bar in the front / top. */}
            <div
                className="progress-bar"
                style={{
                    width: `${completionWidth}%`
                }}
            >
                <div className="progress-bar-percentage">
                    {`${completionWidth}%`}
                </div>
            </div>
        </div>
    );
};

export default CompletionBar;

CompletionBar.propTypes = {
    completionWidth: PropTypes.string
};

CompletionBar.defaultProps = {
    completionWidth: "0"
};
