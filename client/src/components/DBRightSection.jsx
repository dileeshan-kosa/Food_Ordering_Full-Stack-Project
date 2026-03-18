import React from "react";
import { DBHeader, DBHome, DBItems, DBNewItem, DBOders, DBUsers } from "../components";
import { Route, Routes } from "react-router-dom";

const DBRightSection = () => {
  return (
    <div className="flex flex-col py-12 px-12 flex-1 h-full bg-black">
      <DBHeader />
      <div className=" flex flex-col flex-1 overflow-scroll scrollbar-none">
      <Routes>
        <Route path="/home" element={<DBHome />}/>
        <Route path="/oders" element={<DBOders />}/>
        <Route path="/items" element={<DBItems />}/>
        <Route path="/newItem" element={<DBNewItem />}/>
        <Route path="/users" element={<DBUsers />}/>
      </Routes>
      </div>
    </div>
  );
};

export default DBRightSection;
