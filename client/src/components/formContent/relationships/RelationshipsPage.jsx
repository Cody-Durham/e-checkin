import React, { useContext, useEffect, useState } from "react";

import { toast } from "react-toastify";

import ContactDeleteForm from "./ContactDeleteForm";
import ContactForm from "./ContactForm";
import ContactsTable from "./ContactsTable";
import DialogDraggable from "../../dialog/DialogDraggable";
import EcheckinDao from "../../../dao/EcheckinDao";
import FormContainer from "../../formComponents/FormContainer";
import Icon from "../../icon/Icon";
import MemberForm from "./MemberForm";
import MembersTable from "./MembersTable";
import NewContactDeleteForm from "./NewContactDeleteForm";
import NewContactForm from "./NewContactForm";
import NewContactsTable from "./NewContactsTable";
import StudentInfoDao from "../../../dao/StudentInfoDao";
import T from "../../translations/Translations";
import TitleBarButton from "../../formInputs/buttons/TitleBarButton";

import { CommonLanguages } from "../../../const/GlobalLanguagesConst";
import { GlobalContext } from "../../contextProvider/ContextProvider";

import "../../../styles/global/globalStyles.scss";

/**
 * @name RelationshipsPage
 * @return {JSX.Element}
 * @constructor
 */
const RelationshipsPage = () => {
    const { dispatch, state } = useContext(GlobalContext);
    const { allLanguages, householdDto, mapId, studentNumber, token } =
        state || {};

    const [contactsDto, setContactsDto] = useState(null);
    const [contactsFlag, setContactsFlag] = useState(true);
    const [contactsUpdateFlag, setContactsUpdateFlag] = useState(true);
    const [deleteFlag, setDeleteFlag] = useState(true);
    const [householdChangeFlag, setHouseholdChangeFlag] = useState(false);
    const [membersDto, setMembersDto] = useState(null);
    const [newContactsDto, setNewContactsDto] = useState(null);
    const [newContactsFlag, setNewContactsFlag] = useState(true);
    const [open, setOpen] = useState("false");
    const [selectedContactDto, setSelectedContactDto] = useState(null);
    const [selectedContactKey, setSelectedContactKey] = useState(null);
    const [selectedContactKeyDelete, setSelectedContactKeyDelete] =
        useState(null);
    const [selectedMemberDto, setSelectedMemberDto] = useState(null);
    const [selectedMemberKey, setSelectedMemberKey] = useState(null);
    const [selectedNewContactDto, setSelectedNewContactDto] = useState(null);
    const [selectedNewContactKey, setSelectedNewContactKey] = useState(null);
    const [selectedNewContactKeyDelete, setSelectedNewContactKeyDelete] =
        useState(null);

    const householdMemberHeader = T({ key: "Relationships_p1_header" }) || "";
    const currentContactsMemberHeader =
        T({ key: "Relationships_p2_header" }) || "";
    const newContactsHeader = T({ key: "Relationships_p3_header" }) || "";
    const newContactsPopupHeader1 = T({ key: "PU_edit_header_NNHC1" }) || "";
    const newContactsPopupHeader2 = T({ key: "PU_edit_header_NNHC2" }) || "";

    /**
     * Configure a button component to open an address creation/edit form
     * @name getButtonComponent
     * @param {func} eventHandler
     * @param {string} id
     * @param {string} label
     * @return {JSX.Element}
     */
    const getButtonComponent = (eventHandler, id, label) => {
        return (
            <TitleBarButton
                handleOnChange={eventHandler}
                id={id}
                label={label}
            />
        );
    };

    /**
     * Reset all keys and selectedDtos, so that useEffects do not re-open a
     * dialog
     * @name closeDialog
     */
    const closeDialog = () => {
        setSelectedContactDto(null);
        setSelectedContactKey(null);
        setSelectedContactKeyDelete(null);
        setSelectedMemberDto(null);
        setSelectedMemberKey(null);
        setSelectedNewContactDto(null);
        setSelectedNewContactKey(null);
        setSelectedNewContactKeyDelete(null);
        setOpen("false");
    };

    /**
     * Event handler for all add/update buttons on the page
     * @name handleClick
     * @param {string} id
     */
    const handleClick = (e, id) => {
        if (
            e.type.toLowerCase() === "click" ||
            (e.type.toLowerCase() === "keydown" &&
                e.key?.toLowerCase() === "enter")
        ) {
            closeDialog();
            setOpen(id);
        }
    };

    /**
     * Provided with the table name, do we have data to display in the table?
     * @param {string} name
     * @return {boolean|unknown}
     */
    const showTable = (name) => {
        switch (name) {
            case "members":
                return membersDto && membersDto.length > 0;
            case "contacts":
                return (
                    contactsDto && !contactsUpdateFlag && contactsDto.length > 0
                );
            case "newContacts":
                return newContactsDto && newContactsDto.length > 0;
            default:
                return false;
        }
    };

    /**
     * If we do not have the primaryAddressDto, go get it
     * Otherwise, if we do not have the table columns, get them
     */
    useEffect(() => {
        if (householdDto && !membersDto) {
            const { householdMembersDto } = householdDto;
            if (householdMembersDto) {
                setMembersDto(householdMembersDto);
            }
        }
    }, [householdDto, membersDto]);

    useEffect(() => {
        if (householdChangeFlag && householdDto && membersDto) {
            const tmpDto = householdDto;
            tmpDto.householdMembersDto = membersDto;
            dispatch({
                type: "HouseholdDto",
                householdDto: tmpDto
            });
            setHouseholdChangeFlag(false);
        }
    }, [dispatch, householdChangeFlag, householdDto, membersDto]);

    /**
     * Get the contactsDto
     */
    useEffect(() => {
        if (!contactsDto) {
            if (contactsFlag) {
                setContactsFlag(false);
                const options = {
                    action: "contactsRead",
                    retrieveAllFlag: true,
                    setResults: setContactsDto,
                    studentNumber,
                    token
                };
                StudentInfoDao(options).then((response) => {
                    if (response) {
                        setContactsFlag(true);
                    }
                });
            }
        }
    }, [contactsDto, contactsFlag, studentNumber, token]);

    /**
     * Get the newContactsDto
     */
    useEffect(() => {
        if (!newContactsDto) {
            if (newContactsFlag) {
                setNewContactsFlag(false);
                const options = {
                    action: "newContactsByMapIdRead",
                    retrieveAllFlag: true,
                    setResults: setNewContactsDto,
                    mapId,
                    token
                };
                EcheckinDao(options).then((response) => {
                    if (response) {
                        setNewContactsFlag(true);
                    }
                });
            }
        }
    }, [mapId, newContactsDto, newContactsFlag, token]);

    /**
     * If a Household Member is selected, open the edit dialog
     */
    useEffect(() => {
        if (selectedMemberKey) {
            const match = membersDto.filter(
                (dto) =>
                    parseInt(dto.key, 10) === parseInt(selectedMemberKey, 10)
            );
            if (match.length) {
                setSelectedMemberDto(match[0]);
                setOpen("member-dialog");
            }
        }
    }, [membersDto, selectedMemberKey]);

    /**
     * If a current contact is selected, open the edit dialog
     */
    useEffect(() => {
        if (selectedContactKey) {
            const match = contactsDto.filter(
                (dto) =>
                    parseInt(dto.key, 10) === parseInt(selectedContactKey, 10)
            );
            if (match.length) {
                setSelectedContactDto(match[0]);
                setOpen("contact-dialog");
            }
        }
    }, [contactsDto, selectedContactKey]);

    /**
     * If a current contact is selected, open the 'delete' dialog
     */
    useEffect(() => {
        if (selectedContactKeyDelete) {
            const match = contactsDto.filter(
                (dto) =>
                    parseInt(dto.key, 10) ===
                    parseInt(selectedContactKeyDelete, 10)
            );
            if (match.length) {
                setSelectedContactDto(match[0]);
                setOpen("contact-delete-dialog");
            }
        }
    }, [contactsDto, selectedContactKeyDelete]);

    /**
     * If a new contact is selected, open the edit dialog
     */
    useEffect(() => {
        if (selectedNewContactKey) {
            const match = newContactsDto.filter(
                (dto) =>
                    parseInt(dto.key, 10) ===
                    parseInt(selectedNewContactKey, 10)
            );
            if (match.length) {
                setSelectedNewContactDto(match[0]);
                setOpen("new-contact-dialog");
            }
        }
    }, [newContactsDto, selectedNewContactKey]);

    /**
     * If a new contact is selected, open the 'delete' dialog
     */
    useEffect(() => {
        if (selectedNewContactKeyDelete) {
            const match = newContactsDto.filter(
                (dto) =>
                    parseInt(dto.key, 10) ===
                    parseInt(selectedNewContactKeyDelete, 10)
            );
            if (match.length) {
                setSelectedNewContactDto(match[0]);
                setOpen("new-contact-delete-dialog");
            }
        }
    }, [newContactsDto, selectedNewContactKeyDelete]);

    useEffect(() => {
        if (token && !allLanguages) {
            const options = {
                action: "allLanguagesRead",
                token
            };
            StudentInfoDao(options).then((response) => {
                if (response) {
                    const { errors, payload } = response.data;
                    const otherLangs = [];
                    if (payload) {
                        const popularLangs = payload.reduce((results, dto) => {
                            const tmpDto = dto;
                            const idx = CommonLanguages.findIndex(
                                (item) => item.value === dto.name
                            );
                            if (idx !== -1) {
                                tmpDto.rank = idx;
                                results.push(tmpDto);
                            } else {
                                otherLangs.push(dto);
                            }

                            return results;
                        }, []);
                        popularLangs.sort((a, b) => {
                            return a.rank > b.rank ? 1 : -1;
                        });
                        otherLangs.sort((a, b) => {
                            return a.name > b.name ? 1 : -1;
                        });
                        const langs = {
                            popular: popularLangs,
                            other: otherLangs
                        };
                        dispatch({
                            type: "AllLanguages",
                            allLanguages: langs
                        });
                    } else if (errors && errors.length > 0) {
                        toast.error(errors.split("\n"));
                    }
                }
            });
        }
    }, [allLanguages, dispatch, token]);

    useEffect(() => {
        if (!contactsDto || !token) {
            return;
        }

        const fetchContactLep = async () => {
            try {
                const lepPromises = contactsDto.map(async (contact) => {
                    const { personId } = contact;
                    const options = {
                        action: "lepAccommodationContactRead",
                        personId,
                        token
                    };
                    try {
                        const response = await StudentInfoDao(options);
                        if (response && response?.data) {
                            const { payload } = response.data;
                            const commLang = payload
                                ? `${payload?.code}: ${payload?.name}`
                                : null;
                            const contactUpdate = {
                                ...contact,
                                communicationLanguage: commLang
                            };

                            return contactUpdate;
                        }
                    } catch (error) {
                        console.error(
                            "Error retrieving LEP for contact:\n",
                            error
                        );
                    }

                    return null;
                });
                const results = await Promise.all(lepPromises);
                setContactsDto(results);
            } catch (error) {
                console.error("Error retrieving LEP for contacts:\n", error);
            } finally {
                setContactsUpdateFlag(false);
            }
        };
        if (contactsUpdateFlag) {
            fetchContactLep();
        }
    }, [contactsDto, contactsUpdateFlag, token]);

    return (
        <>
            <FormContainer title={householdMemberHeader}>
                <section>
                    {showTable("members") && (
                        <MembersTable
                            id="members-table"
                            membersDto={membersDto}
                            setOpen={setOpen}
                            setSelectedMemberKey={setSelectedMemberKey}
                        />
                    )}
                    <br />
                    <div className="dialogue-bold">
                        {T({ key: "NOTE" })}
                        <Icon
                            className="ms-2 mb-2"
                            fill="#00aeef"
                            iconName="ERROR_WARNING"
                            width="15"
                        />
                    </div>
                    <p>{T({ key: "Relationships_p1_NOTE" })}</p>
                </section>
                <DialogDraggable
                    id="member-dialog"
                    open={open}
                    setOpen={setOpen}
                    titleName={T({ key: "PU_edit_header_HM" })}
                >
                    {selectedMemberDto && (
                        <MemberForm
                            closeDialog={closeDialog}
                            membersDto={membersDto}
                            selectedMemberDto={selectedMemberDto}
                            setHouseholdChangeFlag={setHouseholdChangeFlag}
                            setMembersDto={setMembersDto}
                        />
                    )}
                </DialogDraggable>
            </FormContainer>
            <FormContainer title={currentContactsMemberHeader}>
                <section>
                    {showTable("contacts") && (
                        <ContactsTable
                            id="contacts-table"
                            contactsDto={contactsDto}
                            deleteFlag={deleteFlag}
                            setDeleteFlag={setDeleteFlag}
                            setOpen={setOpen}
                            setSelectedContactKey={setSelectedContactKey}
                            setSelectedContactKeyDelete={
                                setSelectedContactKeyDelete
                            }
                        />
                    )}
                    <br />
                    <div className="dialogue-bold">
                        {T({ key: "NOTE" })}
                        <Icon
                            className="ms-2 mb-2"
                            fill="#00aeef"
                            iconName="ERROR_WARNING"
                            width="15"
                        />
                    </div>
                    <p>
                        {T({ key: "Relationships_p2_NOTE1" })}
                        <br />
                        {T({ key: "Relationships_p2_NOTE2" })}
                    </p>
                </section>
                <DialogDraggable
                    id="contact-dialog"
                    open={open}
                    setOpen={setOpen}
                    titleName={T({ key: "PU_edit_header_NHC" })}
                >
                    {selectedContactDto && (
                        <ContactForm
                            closeDialog={closeDialog}
                            selectedContactDto={selectedContactDto}
                        />
                    )}
                </DialogDraggable>
                <DialogDraggable
                    classes={{ title: "dialog-danger" }}
                    id="contact-delete-dialog"
                    open={open}
                    setOpen={setOpen}
                    titleName={T({ key: "delete_NHC" })}
                >
                    {selectedContactDto && (
                        <ContactDeleteForm
                            closeDialog={closeDialog}
                            contactsDto={contactsDto}
                            selectedContactDto={selectedContactDto}
                            setContactsDto={setContactsDto}
                            setDeleteFlag={setDeleteFlag}
                            studentNumber={studentNumber}
                        />
                    )}
                </DialogDraggable>
            </FormContainer>

            <FormContainer
                buttonComponent={getButtonComponent(
                    handleClick,
                    "new-contact-dialog",
                    T({ key: "Relationships_p3_header_button" })
                )}
                title={newContactsHeader}
            >
                {showTable("newContacts") && (
                    <NewContactsTable
                        aria-label="New Contacts Table"
                        id="new-contacts-table"
                        newContactsDto={newContactsDto}
                        setOpen={setOpen}
                        setSelectedNewContactKey={setSelectedNewContactKey}
                        setSelectedNewContactKeyDelete={
                            setSelectedNewContactKeyDelete
                        }
                    />
                )}
                <DialogDraggable
                    id="new-contact-dialog"
                    open={open}
                    setOpen={setOpen}
                    titleName={
                        selectedNewContactDto
                            ? newContactsPopupHeader1
                            : newContactsPopupHeader2
                    }
                >
                    <NewContactForm
                        closeDialog={closeDialog}
                        newContactsDto={newContactsDto}
                        selectedNewContactDto={selectedNewContactDto}
                        setNewContactsDto={setNewContactsDto}
                    />
                </DialogDraggable>
                <DialogDraggable
                    classes={{ title: "dialog-danger" }}
                    id="new-contact-delete-dialog"
                    open={open}
                    setOpen={setOpen}
                    titleName={T({ key: "delete_NNHC" })}
                >
                    {selectedNewContactDto && (
                        <NewContactDeleteForm
                            closeDialog={closeDialog}
                            newContactsDto={newContactsDto}
                            selectedNewContactDto={selectedNewContactDto}
                            setNewContactsDto={setNewContactsDto}
                        />
                    )}
                </DialogDraggable>
            </FormContainer>
        </>
    );
};

export default RelationshipsPage;
