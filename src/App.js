import React, { useContext } from "react";
import Home from "./Pages/home/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import List from "./Pages/list/List";
import Login from "./Pages/login/Login";
import Single from "./Pages/single/Single"; 
import New from "./Pages/new/New";
import { productInputs, userInputs } from "./formSource";
import "./style/dark.css";
import { DarkModeContext } from "./contact/darkModeContact";

function App() {
  const {darkMode} = useContext(DarkModeContext)
  return (
    <div className={darkMode ? "app dark" :"app"}>
      <BrowserRouter>
        <Routes>
          <Route path="/">
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="users">
              <Route index element={<List />} />
              <Route path=":userId" element={<Single />} />
              <Route path="new" element={<New inputs={userInputs} title="Add New User" />} />
              
            </Route>
            <Route path="products">
              <Route index element={<List />} />
              <Route path=":productId" element={<Single />} />
              <Route path="new" element={<New  input={productInputs} title="Add New Product"/>} />
              
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;


