import React from "react";
import Menu from "@mui/material/Menu";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import { Button, MenuItem } from "@mui/material";
import { logout } from "../../utils/auth/Auth";
import Icon from "../icon/Icon";
import { ECHECKIN_SCHOOL_DOMAIN } from "../../utils/auth/config";
import T from "../translations/Translations";

import "../../styles/Header.scss";

/**
 * This is returning a mobile view of the header
 * @name HamburgerMenu
 * @return {JSX.Element}
 */
const HamburgerMenu = () => {
    const [anchorEl, setAnchorEl] = React.useState(null);

    const closeTab = (e) => {
        // remove all sessionStorage
        if (
            e.type.toLowerCase() === "click" ||
            (e.type.toLowerCase() === "keydown" &&
                e.key?.toLowerCase() === "enter")
        ) {
            sessionStorage.clear();
            window.opener = null;
            window.open(ECHECKIN_SCHOOL_DOMAIN, "_self");
            window.close();
        }
    };

    const open = Boolean(anchorEl);
    const handleClick = (e) => {
        if (
            e.type.toLowerCase() === "click" ||
            (e.type.toLowerCase() === "keydown" &&
                e.key?.toLowerCase() === "enter")
        ) {
            setAnchorEl(e.currentTarget);
        }
    };
    const handleClose = (e) => {
        if (
            e.type.toLowerCase() === "click" ||
            (e.type.toLowerCase() === "keydown" &&
                e.key?.toLowerCase() === "enter")
        ) {
            setAnchorEl(null);
        }
    };

    return (
        <>
            <div className="mobile-hamburger">
                <IconButton
                    aria-controls={open ? "account-menu" : undefined}
                    aria-expanded={open ? "true" : undefined}
                    aria-haspopup="true"
                    onClick={handleClick}
                    onKeyDown={handleClick}
                    tabIndex={0}
                >
                    <Icon fill="#19608f" height="45" iconName="HAMBURGER" />
                </IconButton>
            </div>

            <Menu
                anchorEl={anchorEl}
                id="account-menu"
                onClick={handleClose}
                onClose={handleClose}
                onKeyDown={handleClose}
                open={open}
                sx={{
                    background: "black",
                    opacity: "85%",
                    display: "flex",
                    justifyContent: "flexStart"
                }}
                tabIndex={0}
            >
                {/* ////////////////////////////////////////////// */}
                {/* START of the dropdown items inside the button */}
                {/* ////////////////////////////////////////////// */}
                <div className="mobile-list-hamburger mobile-menu-bold">
                    <Icon
                        className=" mobile-dropdown-icon"
                        fill="#19608f"
                        height="25"
                        iconName="LIST_DCSD"
                        tabIndex={0}
                    />
                    {T({ key: "Main_Nav_HelpfulLinks" })}
                </div>
                <MenuItem>
                    <Divider />
                    <Button
                        sx={{
                            color: "black",
                            display: "flex",
                            justifyContent: "flex-start"
                        }}
                    >
                        <div className="helpful-links-dropdown">
                            <MenuItem
                                sx={{
                                    alignItems: "start",
                                    display: "flex",
                                    flexDirection: "column"
                                }}
                                tabIndex={0}
                            >
                                <div className="mobile-menu-links">
                                    <Icon
                                        fill="#19608f"
                                        height="15"
                                        iconName="LINK"
                                    />
                                    <a
                                        href="https://www.dcsdk12.org/schools-academics/academic-calendars"
                                        rel="noreferrer"
                                        tabIndex={0}
                                        target="_blank"
                                    >
                                        {T({
                                            key: "Main_Nav_HelpfulLinks_LI_s2"
                                        })}
                                    </a>
                                </div>
                                <div className="mobile-menu-links">
                                    <Icon
                                        fill="#19608f"
                                        height="15"
                                        iconName="LINK"
                                    />
                                    <a
                                        href="https://www.dcsdk12.org/parents-students/resources"
                                        rel="noreferrer"
                                        tabIndex={0}
                                        target="_blank"
                                    >
                                        {T({
                                            key: "Main_Nav_HelpfulLinks_LI_s3"
                                        })}
                                    </a>
                                </div>
                                <div className="mobile-menu-links">
                                    <Icon
                                        fill="#19608f"
                                        height="15"
                                        iconName="LINK"
                                    />
                                    <a
                                        href="https://www.dcsdk12.org/about/departments/transportation/bus-routes"
                                        rel="noreferrer"
                                        tabIndex={0}
                                        target="_blank"
                                    >
                                        {T({
                                            key: "Main_Nav_HelpfulLinks_LI_s4"
                                        })}
                                    </a>
                                </div>
                                <div className="mobile-menu-links">
                                    <Icon
                                        fill="#19608f"
                                        height="15"
                                        iconName="LINK"
                                    />
                                    <a
                                        href="https://www.myschoolbucks.com/ver2/getmain?requestAction=home"
                                        rel="noreferrer"
                                        tabIndex={0}
                                        target="_blank"
                                    >
                                        {T({
                                            key: "Main_Nav_HelpfulLinks_LI_s5"
                                        })}
                                    </a>
                                </div>
                                <div className="mobile-menu-links">
                                    <Icon
                                        fill="#19608f"
                                        height="15"
                                        iconName="LINK"
                                    />
                                    <a
                                        href="https://dcsd.nutrislice.com/menus-eula"
                                        rel="noreferrer"
                                        tabIndex={0}
                                        target="_blank"
                                    >
                                        {T({
                                            key: "Main_Nav_HelpfulLinks_LI_s6"
                                        })}
                                    </a>
                                </div>
                            </MenuItem>
                        </div>
                    </Button>
                </MenuItem>
                <Divider />
                <MenuItem
                    href="#"
                    onClick={closeTab}
                    onKeyDown={closeTab}
                    tabIndex={0}
                    type="button"
                >
                    <Icon
                        className="mobile-dropdown-icon"
                        fill="#19608f"
                        height="20"
                        iconName="HOME"
                    />
                    {T({ key: "Main_Nav_Exit" })}
                </MenuItem>
                <MenuItem
                    onClick={logout}
                    onKeyDown={logout}
                    href="#"
                    tabIndex={0}
                    type="button"
                >
                    <Icon
                        className="mobile-dropdown-icon"
                        fill="#19608f"
                        height="25"
                        iconName="LOGOUT"
                    />
                    {T({ key: "Main_Nav_LogOut" })}
                </MenuItem>
            </Menu>
        </>
    );
};

export default HamburgerMenu;
