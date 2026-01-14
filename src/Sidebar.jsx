import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
library.add(fas, far, fab);
function Sidebar() {
  const [open, setopen] = useState(true);

  return (
    <div
className={` ${open ? "w-64 md:w-80" : "w-20"} bg-white duration-300 shadow-xl z-10 min-h-screen`}    >
      <div className=" h-screen bg-white text-black p-5  relative  ">
        <h1 className={`text-xl font-bold text-center ${!open && "scale-0"} `}>
          Joud
        </h1>

        <div
          className={`flex items-center justify-center gap-2 mt-2 ${
            !open && "scale-0"
          }`}
        >
          <div className=" bg-black rounded-full w-8 h-0.5"></div>
          <div className=" bg-black rounded-full w-3 h-3"></div>
          <div className=" bg-black rounded-full w-8 h-0.5"></div>
        </div>
        <div
          className={`mt-10  list-none  ${
            !open ? "flex flex-col items-center" : "flex flex-col"
          }`}
        >
          <FontAwesomeIcon
            icon="fa-solid fa-bars"
            className=" block md:hidden absolute top-6 "
            onClick={() => setopen(!open)}
          />
          <li
            className={`cursor-pointer  p-3 rounded-xl flex items-center  hover:${
              !open && "bg-gray-100 w-10"
            } `}
          >
            <FontAwesomeIcon icon="fa-regular fa-chart-bar" />{" "}
            <h1 className={`ml-2 ${!open && "scale-0"}`}>Dashbord</h1>
          </li>
          <li
            className={`cursor-pointer  p-3 rounded-xl flex items-center  hover:${
              !open && "bg-gray-100 w-10"
            }`}
          >
            <FontAwesomeIcon icon="fa-solid fa-gear" />{" "}
            <h1 className={`ml-2 ${!open && "scale-0"}`}>Settings</h1>
          </li>
          <li
            className={`cursor-pointer  p-3 rounded-xl flex items-center  hover:${
              !open && "bg-gray-100 w-10"
            }`}
          >
            <FontAwesomeIcon icon="fa-regular fa-user" />{" "}
            <h1 className={`ml-2 ${!open && "scale-0"}`}>Porfile</h1>
          </li>
          <li
            className={`cursor-pointer  p-3 rounded-xl flex items-center  hover:${
              !open && "bg-gray-100 w-10"
            }`}
          >
            <FontAwesomeIcon icon="fa-solid fa-diagram-project" />{" "}
            <h1 className={`ml-2 ${!open && "scale-0"}`}>Projects</h1>
          </li>
          <li
            className={`cursor-pointer  p-3 rounded-xl flex items-center  hover:${
              !open && "bg-gray-100 w-10"
            }`}
          >
            <FontAwesomeIcon icon="fa-solid fa-graduation-cap" />{" "}
            <h1 className={`ml-2 ${!open && "scale-0"}`}>Courses</h1>
          </li>
          <li
            className={`cursor-pointer  p-3 rounded-xl flex items-center  hover:${
              !open && "bg-gray-100 w-10"
            }`}
          >
            <FontAwesomeIcon icon="fa-regular fa-circle-user" />{" "}
            <h1 className={`ml-2 ${!open && "scale-0"}`}>Friends</h1>
          </li>
          <li
            className={`cursor-pointer  p-3 rounded-xl flex items-center  hover:${
              !open && "bg-gray-100 w-10"
            }`}
          >
            <FontAwesomeIcon icon="fa-regular fa-file" />{" "}
            <h1 className={`ml-2 ${!open && "scale-0"}`}>Files</h1>
          </li>
          <li
            className={`cursor-pointer  p-3 rounded-xl flex items-center  hover:${
              !open && "bg-gray-100 w-10"
            }`}
          >
            <FontAwesomeIcon icon="fa-regular fa-credit-card" />{" "}
            <h1 className={`ml-2 ${!open && "scale-0"}`}>Plans</h1>
          </li>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
