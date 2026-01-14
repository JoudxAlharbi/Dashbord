import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import Avatar from "./assets/avatar.png";

library.add(fas, far, fab);

function Navbar() {
  return (
    <div className="bg-white w-full h-15 flex flex-row items-center ">
      <div className="flex items-center ml-5 h-full  text-gray-400 ">
        <div className="rounded-xl border-2 border-gray-300 p-2  text-gray-400 gap-2 flex items-center w-48">
          <FontAwesomeIcon icon="fa-solid fa-magnifying-glass" />
          <input className="outline-none " placeholder="Type A keyword" />
        </div>
      </div>
      <div className="flex ml-auto mr-8 items-center gap-4 relative">
        <div className="bg-red-500 rounded-4xl w-3 h-3 mb-6 ml-6 absolute"></div>

        <FontAwesomeIcon
          className="text-2xl "
          icon="fa-regular fa-bell fa-lg "
        />

        <img src={Avatar} alt="Profile" className="w-10 h-10" />
      </div>
    </div>
  );
}

export default Navbar;
