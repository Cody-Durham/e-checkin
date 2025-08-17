import React, { useContext, useState } from "react";
import { Button, Link, Menu, MenuItem } from "@mui/material";
import { GlobalContext } from "../contextProvider/ContextProvider";
import { logout } from "../../utils/auth/Auth";
import Icon from "../icon/Icon";
import HamburgerMenu from "./HamburgerMenu";
import { ECHECKIN_SCHOOL_DOMAIN } from "../../utils/auth/config";
import T from "../translations/Translations";
import Spoofer from "../spoofer/Spoofer";

import "../../styles/Header.scss";

/**
 * This is returning the header content with buttons and links
 * @name Header
 * @return {JSX.Element}
 */
const Header = () => {
    const { state } = useContext(GlobalContext);
    const { userDetails } = state || {};
    const [anchorEl, setAnchorEl] = useState(null);
    // UserDetails is returning an object with keys, name, employeeNumber,
    // givenName, displayName, email, surname, uid, category, position, etc.
    const { givenName, surname } = userDetails || {};

    // This is for the @mui dropdown "Helpful Links"
    const open = Boolean(anchorEl);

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
        <nav className="header-container">
            <div className="header-dcsd-icon">
                <Link
                    aria-label="Guardian Dashboard Page Link"
                    href={ECHECKIN_SCHOOL_DOMAIN}
                    rel="noopener noreferrer"
                    sx={{
                        textDecoration: "none",
                        color: "black"
                    }}
                    tabIndex={0}
                >
                    <Icon
                        fill="#19608f"
                        height="60"
                        iconName="DCSD"
                        width="60"
                    />
                </Link>
            </div>
            {process.env.NODE_ENV !== "production" && (
                <div style={{ transform: "scale(0.7)" }}>
                    <Spoofer />
                </div>
            )}
            <div className="header-right">
                <div className="header-name-container">
                    <h5 className="header-name">
                        {/* Welcome {givenName} {surname} */}
                        {T({ key: "Main_Nav_Welcome" })} {givenName} {surname}
                    </h5>
                </div>

                <div className="nav-button-container">
                    {/*
                    /////////////////////////////////////////////////////////////////////
                    this is where the "Helpful Links" dropdown button STARTS (from @mui)
                    */}
                    <div className="btn-primary m-2 nav-button-links nav-button-links color-override">
                        <Button
                            aria-controls={open ? "basic-menu" : undefined}
                            aria-expanded={open ? "true" : undefined}
                            aria-haspopup="true"
                            id="basic-button"
                            onClick={handleClick}
                            onKeyDown={handleClick}
                            sx={{
                                color: "white",
                                fontFamily: "Montserrat"
                            }}
                            tabIndex={0}
                        >
                            {/* Helpful Links */}
                            {T({ key: "Main_Nav_HelpfulLinks" })}
                            <span>
                                <Icon
                                    fill="white"
                                    className="nav-button-icon"
                                    height="20"
                                    iconName="LIST_DCSD"
                                />
                            </span>
                        </Button>
                    </div>
                    <Menu
                        anchorEl={anchorEl}
                        id="basic-menu"
                        MenuListProps={{
                            "aria-labelledby": "basic-button"
                        }}
                        onClose={handleClose}
                        open={open}
                        sx={{
                            background: "black",
                            opacity: "80%"
                        }}
                    >
                        <a
                            href="https://www.dcsdk12.org/schools-academics/academic-calendars"
                            rel="noreferrer"
                            target="_blank"
                        >
                            <MenuItem
                                onClick={handleClose}
                                sx={{
                                    color: "#19608f",
                                    opacity: "100%"
                                }}
                            >
                                <Icon
                                    fill="#19608f"
                                    height="15"
                                    iconName="LINK"
                                />
                                {/* Academic Calendars */}
                                {T({ key: "Main_Nav_HelpfulLinks_LI_s2" })}
                            </MenuItem>
                        </a>
                        <a
                            href="https://www.dcsdk12.org/parents-students/resources"
                            rel="noreferrer"
                            target="_blank"
                        >
                            <MenuItem
                                onClick={handleClose}
                                sx={{
                                    color: "#19608f",
                                    opacity: "100%"
                                }}
                            >
                                <Icon
                                    fill="#19608f"
                                    height="15"
                                    iconName="LINK"
                                />
                                {/* Parent Resources */}
                                {T({ key: "Main_Nav_HelpfulLinks_LI_s3" })}
                            </MenuItem>
                        </a>
                        <a
                            href="https://www.dcsdk12.org/about/departments/transportation/bus-routes"
                            rel="noreferrer"
                            target="_blank"
                        >
                            <MenuItem
                                onClick={handleClose}
                                sx={{
                                    color: "#19608f",
                                    opacity: "100%"
                                }}
                            >
                                <Icon
                                    fill="#19608f"
                                    height="15"
                                    iconName="LINK"
                                />
                                {/* Bus Route */}
                                {T({ key: "Main_Nav_HelpfulLinks_LI_s4" })}
                            </MenuItem>
                        </a>
                        <a
                            href="https://www.myschoolbucks.com/ver2/getmain?requestAction=home"
                            rel="noreferrer"
                            target="_blank"
                        >
                            <MenuItem
                                onClick={handleClose}
                                sx={{
                                    color: "#19608f",
                                    opacity: "100%"
                                }}
                            >
                                <Icon
                                    fill="#19608f"
                                    height="15"
                                    iconName="LINK"
                                />
                                {/* Online Payments */}
                                {T({ key: "Main_Nav_HelpfulLinks_LI_s5" })}
                            </MenuItem>
                        </a>
                        <a
                            href="https://dcsd.nutrislice.com/menus-eula"
                            rel="noreferrer"
                            target="_blank"
                        >
                            <MenuItem
                                onClick={handleClose}
                                sx={{
                                    color: "#19608f",
                                    opacity: "100%"
                                }}
                            >
                                <Icon
                                    fill="#19608f"
                                    height="15"
                                    iconName="LINK"
                                />
                                {/* Lunch Menus */}
                                {T({ key: "Main_Nav_HelpfulLinks_LI_s6" })}
                            </MenuItem>
                        </a>
                    </Menu>
                    {/*
                    this is where the "Helpful Links" dropdown button ENDS (from @mui)
                    /////////////////////////////////////////////////////////////////////
                    */}
                    <button
                        aria-label="Exit Button"
                        className="btn btn-primary m-2 color-override"
                        onClick={closeTab}
                        onKeyDown={closeTab}
                        tabIndex={0}
                        type="button"
                    >
                        <span className="nav-button-text">
                            {/* EXIT */}
                            {T({ key: "Main_Nav_Exit" })}
                            <Icon
                                className="nav-button-icon"
                                fill="white"
                                height="20"
                                iconName="HOME"
                            />
                        </span>
                    </button>
                    <button
                        aria-label="Logout Button"
                        className="btn btn-primary m-2 color-override"
                        onClick={logout}
                        onKeyDown={logout}
                        tabIndex={0}
                        type="button"
                    >
                        <span className="nav-button-text">
                            {/* LOGOUT */}
                            {T({ key: "Main_Nav_LogOut" })}
                            <Icon
                                className="nav-button-icon"
                                fill="white"
                                height="20"
                                iconName="LOGOUT"
                                onClick={logout}
                                onKeyDown={logout}
                            />
                        </span>
                    </button>
                </div>
                <HamburgerMenu />
            </div>
        </nav>
    );
};

export default Header;
