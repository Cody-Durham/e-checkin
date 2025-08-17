import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Paper from "@mui/material/Paper";
import Draggable from "react-draggable";

import "../../styles/DialogDraggable.scss";

const PaperComponent = (props) => {
    return (
        <Draggable
            cancel={`[class*="MuiDialogContent-root"]`}
            handle="#draggable-dialog-title"
            pointer
        >
            <Paper
                /* eslint-disable-next-line react/jsx-props-no-spreading */
                {...props}
                className="paper-radius" // this class name controls the TOTAL WIDTH of the dialog
                sx={{
                    borderTopLeftRadius: "15px",
                    borderTopRightRadius: "15px",
                    borderBottomRightRadius: "15px",
                    borderBottomLeftRadius: "15px"
                }}
            />
        </Draggable>
    );
};

const BootstrapDialogTitle = (props) => {
    const { children, classes, closeButton, onClose } = props;

    return (
        <DialogTitle
            className={classes}
            style={{ cursor: "move" }}
            sx={{
                borderTopLeftRadius: "15px",
                borderTopRightRadius: "15px",
                "button:focus": {
                    outline: "1px solid transparent"
                }
            }}
        >
            {children}
            {onClose && closeButton ? (
                <IconButton
                    aria-label="close"
                    className={classes}
                    onClick={onClose}
                    role="button"
                    sx={{
                        position: "absolute",
                        right: 8,
                        top: 8
                    }}
                    tabIndex={0}
                >
                    <CloseIcon />
                </IconButton>
            ) : null}
        </DialogTitle>
    );
};

const NonDraggableTitle = (props) => {
    const { children, classes, closeButton, onClose } = props;

    return (
        <DialogTitle className={classes}>
            {children}
            {onClose && closeButton ? (
                <IconButton
                    aria-label="close"
                    className={classes}
                    onClick={onClose}
                    sx={{
                        position: "absolute",
                        right: 8,
                        top: 8,
                        "button:focus": {
                            outline: "1px solid transparent"
                        }
                    }}
                >
                    <CloseIcon />
                </IconButton>
            ) : null}
        </DialogTitle>
    );
};

const DialogDraggable = ({
    actions,
    children,
    classes,
    closeButton,
    stayOpen,
    id,
    maxWidth,
    open,
    setOpen,
    scrollType,
    // title,
    titleName
}) => {
    const descriptionElementRef = useRef();

    useEffect(() => {
        if (open === id) {
            const { current: descriptionElement } = descriptionElementRef;
            if (descriptionElement) {
                descriptionElement.focus();
            }
        }
    }, [descriptionElementRef, id, open]);

    const handleClose = (e) => {
        // stay open is a prop sent in if we want to lock the dialog open without capabality of clicking off (MissingHouseholdInfo.jsx)
        if (
            e.type.toLowerCase() === "click" ||
            (e.type.toLowerCase() === "keydown" &&
                e.key?.toLowerCase() === "enter")
        ) {
            if (!stayOpen) {
                setOpen("false");
            }
        }
    };

    const BootstrapDialog = styled(Dialog)(({ theme }) => ({
        "& .MuiDialogContent-root": {
            padding: theme.spacing(2)
        },
        "& .MuiDialogActions-root": {
            padding: theme.spacing(1)
        }
    }));

    if (scrollType === "body") {
        return (
            <Dialog
                aria-describedby="scroll-dialog-description"
                aria-labelledby="draggable-dialog-title"
                onClose={handleClose}
                open={open === id}
                scroll={scrollType}
            >
                <NonDraggableTitle
                    classes="dialog-title-bar dialog-close-button"
                    closeButton={closeButton}
                    id="draggable-dialog-title"
                    onClose={handleClose}
                >
                    <b>{titleName}</b>
                </NonDraggableTitle>
                <DialogContent
                    id="scroll-dialog-description"
                    ref={descriptionElementRef}
                    tabIndex={-1}
                >
                    {children}
                </DialogContent>
                {actions && (
                    <DialogActions className="dialog-button-container">
                        {actions}
                    </DialogActions>
                )}
            </Dialog>
        );
    }

    return (
        <div>
            <BootstrapDialog // this is Background (grey) of dialog popup
                aria-labelledby="draggable-dialog-title"
                fullWidth
                maxWidth={maxWidth}
                // this "onClose" below controls the window to close or not close when mouse is clicked outside the window.
                onClose={handleClose}
                open={open === id}
                PaperComponent={PaperComponent}
            >
                <BootstrapDialogTitle
                    classes={`${classes.title}`}
                    closeButton={closeButton}
                    id="draggable-dialog-title"
                    onClose={handleClose}
                >
                    {titleName}
                </BootstrapDialogTitle>
                <DialogContent classes={classes}>{children}</DialogContent>
                {actions && (
                    <DialogActions className="dialog-button-container mb-3">
                        {actions}
                    </DialogActions>
                )}
            </BootstrapDialog>
        </div>
    );
};

DialogDraggable.propTypes = {
    actions: PropTypes.node,
    children: PropTypes.node,
    classes: PropTypes.objectOf(PropTypes.any),
    closeButton: PropTypes.bool,
    id: PropTypes.string,
    open: PropTypes.string,
    scrollType: PropTypes.string,
    setOpen: PropTypes.func,
    stayOpen: PropTypes.bool,
    titleName: PropTypes.string,
    maxWidth: PropTypes.string
};

DialogDraggable.defaultProps = {
    actions: null,
    children: null,
    classes: {
        body: "",
        hidden: "",
        title: "dialog-title-bar"
    },
    closeButton: true,
    id: null,
    maxWidth: "lg",
    open: "false",
    scrollType: "paper",
    setOpen: null,
    stayOpen: false,
    titleName: ""
};
// children, classes, id, onClose, style, ...other }
BootstrapDialogTitle.propTypes = {
    children: PropTypes.node,
    classes: PropTypes.string,
    closeButton: PropTypes.bool,
    onClose: PropTypes.func
};

BootstrapDialogTitle.defaultProps = {
    children: [],
    classes: "",
    closeButton: true,
    onClose: null
};

// children, classes, id, onClose, style
NonDraggableTitle.propTypes = {
    children: PropTypes.node,
    classes: PropTypes.string,
    closeButton: PropTypes.bool,
    onClose: PropTypes.func
};

NonDraggableTitle.defaultProps = {
    children: [],
    classes: "",
    closeButton: true,
    onClose: null
};

export default DialogDraggable;
