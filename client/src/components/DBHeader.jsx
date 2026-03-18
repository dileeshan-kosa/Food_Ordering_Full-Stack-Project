import React from "react";
import { BsFillBellFill, BsToggles2, MdLogout, MdSearch } from "../assets/icons";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { buttonClick } from "../animations";
import { avatar } from "../assets";
import { getAuth } from "firebase/auth";
import { app } from "../config/firebase.config";
import { useNavigate } from "react-router-dom";
import { setUserNull } from "../context/actions/userActions";

const DBHeader = () => {
  const user = useSelector((state) => state.user);
  const firebaseAuth = getAuth(app);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const signOut = () => {
    firebaseAuth
      .signOut()
      .then(() => {
        dispatch(setUserNull())
        navigate("/login", { replace: true });
      })
      .catch((err) => console.log(err));
  };

  return (
    <div className="text-white w-full flex justify-between gap-3">
      <p className="text-2xl text-headingColor">
        Welcome to Food Deliveriya{" "}
        {user?.name && (
          <span className="block text-base text-white">{`Hello ${user?.name}...!`}</span>
        )}
      </p>

      <div className="flex items-center justify-center gap-4">
        <div className="flex items-center justify-center gap-3 px-4 py-2 bg-lightOverlay backdrop-blur-md rounded-md shadow-md bg-slate-800">
          <MdSearch className=" text-white text-2xl" />
          <input
            type="text"
            placeholder="Search Here..."
            className="border-none outline-none bg-transparent w-32 text-base font-semibold text-teal-50"
          />
          <BsToggles2 className=" text-white text-2xl" />
        </div>

        <motion.div
          {...buttonClick}
          className="w-10 h-10 rounded-md cursor-pointer bg-lightOverlay backdrop-blur-md shadow-md flex items-center justify-center bg-slate-800"
        >
          <BsFillBellFill className="text-white text-xl" />
        </motion.div>

        <div className="flex items-center justify-center gap-2">
          <div className="w-10 h-10 rounded-md shadow-md cursor-pointer overflow-hidden">
            <motion.img
              className="w-full h-full object-cover"
              src={user?.picture ? user?.picture : avatar}
              whileHover={{ scale: 1.15 }}
              referrerPolicy="no-referrer"
            />
          </div>
          <motion.div
            {...buttonClick}
            onClick={signOut}
            className="group flex items-center justify-center px-3 py-2 rounded-md shadow-md bg-headingColor hover:bg-red-600 gap-3"
          >
            <MdLogout className="text-2xl text-textColor group-hover::text-headingColor" />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DBHeader;
