import React from "react";
import PropTypes from "prop-types";
import Icon from "../icon/Icon";

import "../../styles/TableTitle.scss";

const TableTitle = ({ className, title }) => {
    return (
        <div className={className}>
            <h5>{title}</h5>
            <Icon
                className="mb-2 ms-2"
                fill="#19608f"
                iconName="ERROR_WARNING"
                width="20"
            />
        </div>
    );
};

TableTitle.propTypes = {
    className: PropTypes.string,
    title: PropTypes.string
};

TableTitle.defaultProps = {
    className: "title-background",
    title: "Need to put a title here!"
};

export default TableTitle;
