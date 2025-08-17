import React from "react";
import "@fontsource/montserrat";
import { Route, Routes } from "react-router-dom";
import PrivateRoute from "./components/privateRoute/PrivateRoute";
import Main from "./components/Main";
import Interrupt from "./components/Interrupt";
import NotFound from "./components/NotFound";
import LoadTest from "./components/LoadTest";
import Login from "./components/Login";
import Spawn from "./components/Spawn";

import "./App.scss";

const App = () => {
    return (
        <Routes>
            <Route path="/" exact element={<PrivateRoute />}>
                <Route path="/" exact element={<Main />} />
            </Route>
            <Route path="/echeckin" exact element={<PrivateRoute />}>
                <Route path="/echeckin" exact element={<Main />} />
            </Route>
            <Route path="/echeckin/:studentNumber" element={<PrivateRoute />}>
                <Route path="/echeckin/:studentNumber" element={<Main />} />
            </Route>
            <Route path="/login-welcome" element={<Interrupt />} />
            <Route path="/notFound" element={<NotFound />} />
            <Route default element={<NotFound />} />
            {/* for LoadTest and Dev Logins */}
            {process.env.NODE_ENV !== "production" && (
                <>
                    <Route path="/backdoor" exact element={<Login />} />
                    <Route path="/spawn" exact element={<Spawn />} />
                    <Route path="/loadtest" exact element={<NotFound />}>
                        <Route
                            path="/loadtest/:userName"
                            element={<NotFound />}
                        />
                    </Route>
                    <Route
                        path="/loadtest/:userName/:studentNum"
                        element={<PrivateRoute />}
                    >
                        <Route
                            path="/loadtest/:userName/:studentNum"
                            element={<LoadTest />}
                        />
                    </Route>
                </>
            )}
        </Routes>
    );
};

export default App;
