import React, { useEffect, useReducer, useState } from "react";
import { Button } from "@mui/material";
import "react-toastify/dist/ReactToastify.min.css";
import { toast, ToastContainer } from "react-toastify";
import FormReducer from "../utils/FormReducer";
import { getToday } from "../utils/DateFormatter";

const Spawn = () => {
    const initialFormState = {
        users: `
        { "studentNumber": 283478, "username": "adamj3320" },
        { "studentNumber": 314045, "username": "adamj3320" },
        { "studentNumber": 316271, "username": "adamj3320" },
        { "studentNumber": 357134, "username": "allie0430" },
        { "studentNumber": 357274, "username": "allie0430" },
        { "studentNumber": 363213, "username": "allie0430" },
        { "studentNumber": 344601, "username": "ashley_cammack" },
        { "studentNumber": 279606, "username": "ashlinschnell" },
        { "studentNumber": 292495, "username": "ashlinschnell" },
        { "studentNumber": 260665, "username": "bc4alysa" },
        { "studentNumber": 228670, "username": "bconner1" },
        { "studentNumber": 282475, "username": "bconner1" },
        { "studentNumber": 259836, "username": "bradykids123" },
        { "studentNumber": 260885, "username": "bradykids123" },
        { "studentNumber": 358316, "username": "briannajcassel5" },
        { "studentNumber": 362059, "username": "briannajcassel5" },
        { "studentNumber": 275505, "username": "bridgetantony" },
        { "studentNumber": 276384, "username": "bridgetantony" },
        { "studentNumber": 237049, "username": "cadenafamily" },
        { "studentNumber": 295242, "username": "cadenafamily" },
        { "studentNumber": 356271, "username": "cherylwilson0310" },
        { "studentNumber": 362479, "username": "cherylwilson0310" },
        { "studentNumber": 325778, "username": "chkmwilson" },
        { "studentNumber": 343765, "username": "chkmwilson" },
        { "studentNumber": 344290, "username": "confisk8d131" },
        { "studentNumber": 349997, "username": "cyletaylor" },
        { "studentNumber": 349996, "username": "cyletaylor" },
        { "studentNumber": 235971, "username": "dawnmauzy" },
        { "studentNumber": 294462, "username": "dawnmauzy" },
        { "studentNumber": 285013, "username": "diegocruz427" },
        { "studentNumber": 349246, "username": "diegocruz427" },
        { "studentNumber": 344385, "username": "donann639" },
        { "studentNumber": 353751, "username": "donann639" },
        { "studentNumber": 358637, "username": "drama1985" },
        { "studentNumber": 358640, "username": "drama1985" },
        { "studentNumber": 324354, "username": "echorney" },
        { "studentNumber": 345009, "username": "edwardledford" },
        { "studentNumber": 227502, "username": "fletcher" },
        { "studentNumber": 242503, "username": "fletcher" },
        { "studentNumber": 234785, "username": "frankellis" },
        { "studentNumber": 284016, "username": "g72anderson" },
        { "studentNumber": 315400, "username": "g72anderson" },
        { "studentNumber": 344620, "username": "g72anderson" },
        { "studentNumber": 258682, "username": "hoojyodaddy" },
        { "studentNumber": 296581, "username": "hoojyodaddy" },
        { "studentNumber": 333474, "username": "jaarod79" },
        { "studentNumber": 333473, "username": "jaarod79" },
        { "studentNumber": 260941, "username": "jbeckley8908" },
        { "studentNumber": 286170, "username": "jbeckley8908" },
        { "studentNumber": 317111, "username": "jbeckley8908" },
        { "studentNumber": 359357, "username": "jeaninet62280" },
        { "studentNumber": 359425, "username": "jeaninet62280" },
        { "studentNumber": 359427, "username": "jeaninet62280" },
        { "studentNumber": 359465, "username": "jeaninet62280" },
        { "studentNumber": 358212, "username": "jeanna5110" },
        { "studentNumber": 358211, "username": "jeanna5110" },
        { "studentNumber": 360346, "username": "jeffb2121" },
        { "studentNumber": 359826, "username": "jeffb2121" },
        { "studentNumber": 283708, "username": "jenn.inzana" },
        { "studentNumber": 304190, "username": "jenn.inzana" },
        { "studentNumber": 304054, "username": "jenn.inzana" },
        { "studentNumber": 358984, "username": "jordanvilla" },
        { "studentNumber": 358996, "username": "jordanvilla" },
        { "studentNumber": 308985, "username": "jossssslin" },
        { "studentNumber": 344307, "username": "jossssslin" },
        { "studentNumber": 344308, "username": "jossssslin" },
        { "studentNumber": 363331, "username": "kalaikkumaran1987" },
        { "studentNumber": 347903, "username": "kaylaellisor" },
        { "studentNumber": 346471, "username": "kelleef7" },
        { "studentNumber": 305226, "username": "kevinmindy08" },
        { "studentNumber": 309189, "username": "kevinmindy08" },
        { "studentNumber": 360244, "username": "ktdotson101318" },
        { "studentNumber": 360243, "username": "ktdotson101318" },
        { "studentNumber": 259764, "username": "madams77" },
        { "studentNumber": 295340, "username": "madams77" },
        { "studentNumber": 360377, "username": "mattlynn1981" },
        { "studentNumber": 359796, "username": "mfabiola91" },
        { "studentNumber": 359797, "username": "mfabiola91" },
        { "studentNumber": 360805, "username": "mfabiola91" },
        { "studentNumber": 328602, "username": "monkin612" },
        { "studentNumber": 253410, "username": "msultan" },
        { "studentNumber": 283049, "username": "msultan" },
        { "studentNumber": 350043, "username": "myragurich" },
        { "studentNumber": 358213, "username": "natalieperetz35" },
        { "studentNumber": 326063, "username": "pearson21" },
        { "studentNumber": 343605, "username": "pearson21" },
        { "studentNumber": 346584, "username": "perlman1518" },
        { "studentNumber": 347532, "username": "randallfam85" },
        { "studentNumber": 347531, "username": "randallfam85" },
        { "studentNumber": 346687, "username": "sahillala" },
        { "studentNumber": 277224, "username": "sarah926" },
        { "studentNumber": 320525, "username": "sarah926" },
        { "studentNumber": 328512, "username": "sarah926" },
        { "studentNumber": 339608, "username": "sarah926" },
        { "studentNumber": 242150, "username": "sjohnson119766" },
        { "studentNumber": 293072, "username": "sjohnson119766" },
        { "studentNumber": 304412, "username": "sjohnson119766" },
        { "studentNumber": 300143, "username": "slenskermaxcy" },
        { "studentNumber": 336655, "username": "slenskermaxcy" },
        { "studentNumber": 347002, "username": "slenskermaxcy" },
        { "studentNumber": 308575, "username": "stormmolluk" },
        { "studentNumber": 334067, "username": "stormmolluk" },
        { "studentNumber": 351157, "username": "stormmolluk" },
        { "studentNumber": 293187, "username": "twillhoit" },
        { "studentNumber": 343753, "username": "twillhoit" },
        { "studentNumber": 291972, "username": "wilso4lm" },
        { "studentNumber": 318385, "username": "wilso4lm" },
        { "studentNumber": 348647, "username": "wnorth2nd2010" },
        { "studentNumber": 263632, "username": "rileystephenson" }`
    };
    const [formState, formDispatch] = useReducer(FormReducer, initialFormState);

    const [rows, setRows] = useState(0);

    const handleOnChange = (e) => {
        const { name, value } = e.target;
        formDispatch({
            type: "text",
            field: name,
            payload: value
        });
    };

    const handleSubmit = () => {
        const { users } = formState;
        if (users.length) {
            const parsed = JSON.parse(JSON.stringify(users));
            const splitStr = parsed.split("},");
            const cleaned = splitStr.reduce((results, str) => {
                const tmp = `${str.trim("\n")}`;
                const tmp2 = tmp.split("{");
                if (tmp2.length > 1) {
                    const tmp3 = tmp2[1].trim();
                    const tmp4 = tmp3.split("}");
                    if (tmp4.length) {
                        const tmp5 = tmp4[0].trim();
                        const tmp6 = `{${tmp5}}`;
                        results.push(JSON.parse(tmp6));
                    }
                }

                return results;
            }, []);
            if (cleaned.length) {
                sessionStorage.clear();
                sessionStorage.setItem("devLogin", "devLogin");
                cleaned.forEach((user) => {
                    window.open(
                        `/loadtest/${user.username}/${user.studentNumber}`,
                        "_blank"
                    );
                });
                toast.info(`Spawned at: ${getToday()}`, { autoClose: false });
            }
        }
    };

    useEffect(() => {
        if (formState) {
            const { users } = formState;
            const userArr = users.split("\n");
            setRows(userArr.length);
        }
    }, [formState, rows]);

    return (
        <div style={{ width: "80%", margin: "0 auto" }}>
            <ToastContainer />
            <div style={{ width: "100%", margin: "0 auto", marginTop: "50px" }}>
                <h2>Welcome to the Load Tester</h2>
                <h4>Instructions:</h4>
                <p>
                    Using a new Google Chrome window, open web devloper tools.
                    Click on Settings. Under <b>Global</b>, find and enable the
                    option: <b>Auto-open DevTools for popups</b> and exit
                    settings.
                </p>
                <p>
                    In the DevTools, select the <b>Network</b> tab, then select{" "}
                    <b>Fetch/XHR</b>.
                </p>
                <p>
                    Next, edit the textarea to include only the entries you
                    want, and hit the <b>SPAWN</b> button.
                </p>
                <p>
                    <strong>
                        NOTE: Normal login to this dev environment is
                        deprecated. To use this site requires entry through the
                        SPAWN tool!
                    </strong>
                </p>
                <div style={{ width: "100%" }}>
                    <label htmlFor="users">
                        Enter or Remove User/StudentNumber Pairs
                        <textarea
                            className="m-4 p-4 col-12"
                            id="users"
                            name="users"
                            onChange={handleOnChange}
                            style={{ resize: "none", overflow: "hidden" }}
                            rows={rows}
                            value={formState.users}
                        />
                    </label>
                </div>
                <Button
                    className="ms-5 mb-5 p-3 col-3 bg-warning"
                    onClick={() => {
                        handleSubmit();
                    }}
                    role="button"
                >
                    <b>SPAWN</b>
                </Button>
            </div>
        </div>
    );
};

export default Spawn;
