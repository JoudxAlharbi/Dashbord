import React from "react";
import Welcome from "./assets/welcome.png";
import Avatar from "./assets/avatar.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";

/* import all the icons in Free Solid, Free Regular, and Brands styles */
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
import News1 from "./assets/news-01.png";
import News2 from "./assets/news-02.png";
import News3 from "./assets/news-03.png";
import News4 from "./assets/news-04.png";
import pdf from "./assets/pdf.svg";
import png from "./assets/png.svg";
import eps from "./assets/eps.svg";
import avi from "./assets/avi.svg";
import dll from "./assets/dll.svg";
import psd from "./assets/psd.svg";
import zip from "./assets/zip.svg";
import project from "./assets/project.png";
import team1 from "./assets/team-01.png";
import team2 from "./assets/team-02.png";

import team3 from "./assets/team-03.png";

import team4 from "./assets/team-04.png";

import team5 from "./assets/team-05.png";

library.add(fas, far, fab);

export default function Container() {
  return (
    <div className="bg-slate-100 w-full h-full md:p-8 ">
      <h1 className="text-4xl font-semibold m-5 ">Dashboard</h1>
      <div className="flex flex-row items-center">
        <div className="bg-black w-10 h-1 ml-5"></div>
        <div className="bg-white w-24 h-1 "></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 gap-4 m-3 p-2  ">
        <div className=" bg-white rounded-2xl relative ">
          <div className="w-full h-39 bg-gray-200/70 rounded-t-2xl ">
            <div className=" flex flex-row justify-between">
              <div className="p-6 flex flex-col  relative">
                <h1 className="text-2xl font-semibold mb-2">Welcome</h1>
                <p className="text-gray-400">Joud</p>
              </div>
              <div></div>
              <img
                src={Welcome}
                alt="Welcome"
                className="hidden sm:block  right-2 top-1  absolute "
              />
            </div>
          </div>
          <img
            src={Avatar}
            alt="Welcome"
            className="w-15 border-white border-4 rounded-4xl mx-5  absolute  top-32.5 "
          />
          <div className="p-6 mt-10 ">
            <hr className="mb-4 text-gray-200" />

            <div className="flex flex-row justify-between mx-10 my-5 items-center text-center">
              <div>
                <div>Joud Hatim</div>
                <div className="text-gray-500">Developer</div>
              </div>

              <div>
                <div>80</div>
                <div className="text-gray-500">Projects</div>
              </div>
              <div>
                <div>$8500</div>
                <div className="text-gray-500">Earned</div>
              </div>
            </div>

            <hr className="mb-4 text-gray-200 " />
            <button className="bg-blue-600 text-white px-3 py-0.5 rounded-md ml-auto block">
              Profile
            </button>
          </div>
        </div>
        <div className=" bg-white  rounded-2xl p-6 flex flex-col">
          <div className="w-full">
            <div className=" flex flex-row ">
              <div className=" flex flex-col ">
                <h1 className="text-2xl font-semibold mb-2">Quick Draft</h1>
                <p className="text-gray-400">Write A Draft For Your Ideas</p>
              </div>
            </div>
          </div>
          <input
            type="text"
            placeholder="Title"
            className="outline-none bg-gray-100 px-4 rounded-md mt-4 w-full py-3 font-medium"
          />
          <textarea
            placeholder="Your Thoughts"
            className="outline-none bg-gray-100 px-4 rounded-md mt-4 w-full min-h-30 font-medium resize-none flex-1 "
          ></textarea>

          <button className="bg-blue-600 text-white px-3 py-0.5 rounded-md ml-auto block mt-5">
            Save
          </button>
        </div>

        <div className=" bg-white  rounded-2xl p-6 flex flex-col">
          <div className="w-full">
            <div className=" flex flex-row ">
              <div className=" flex flex-col ">
                <h1 className="text-2xl font-semibold mb-2">Yearly Targets</h1>
                <p className="text-gray-400">Targets Of The Year</p>
              </div>
            </div>
          </div>

          <div className="flex flex-row mt-5 w-full">
            <FontAwesomeIcon
              icon="fa-solid fa-dollar-sign"
              className="text-blue-600 text-xl  bg-blue-100 py-8 px-9 "
            />
            <div className="ml-3 flex flex-1 flex-col ">
              <p className="text-gray-500">Money</p>
              <h1 className="text-xl font-semibold">$20.000</h1>{" "}
              <div className="mt-3 flex">
                <div className="bg-blue-600 h-1 w-[80%] flex items-center relative ">
                  <div className="absolute bottom-2 right-[-20px] flex flex-col items-center ">
                    <div className="bg-blue-600 w-10 text-center text-white rounded-lg ">
                      80%
                    </div>
                    <div className="border-t-8 border-x-transparent border-x-8  border-blue-600  "></div>
                  </div>
                </div>
                <div className="bg-blue-100 h-1  w-[20%]"></div>
                <span className=""></span>
              </div>
            </div>
          </div>

          <div className="flex flex-row mt-5">
            <FontAwesomeIcon
              icon="fa-solid fa-code fa-lg"
              className="text-orange-400 text-xl  bg-orange-100 py-8 px-9"
            />
            <div className="ml-3 flex flex-1 flex-col ">
              <p className="text-gray-500">Projects</p>
              <h1 className="text-xl font-semibold">24</h1>
              <div className="mt-3 flex">
                <div className="bg-orange-400 h-1 w-[55%] flex items-center relative">
                  <div className="absolute bottom-2 right-[-20px] flex flex-col items-center">
                    <div className="bg-orange-400 w-10 text-center text-white rounded-lg  ">
                      55%
                    </div>
                    <div className="border-t-8 border-x-transparent border-x-8 border-orange-400 "></div>
                  </div>
                </div>
                <div className="bg-orange-100 h-1 w-[45%]"></div>
                <span className=""></span>
              </div>
            </div>
          </div>

          <div className="flex flex-row mt-5">
            <FontAwesomeIcon
              icon="fa-solid fa-user fa-lg"
              className="text-green-500 text-xl  bg-green-200/70 py-8 px-9"
            />
            <div className="ml-3 flex flex-1 flex-col ">
              <p className="text-gray-500">Team</p>
              <h1 className="text-xl font-semibold">12</h1>
              <div className="mt-3 flex">
                <div className="bg-green-500 h-1 w-[70%] flex items-center relative">
                  <div className="absolute bottom-2 flex flex-col items-center right-[-20px]">
                    <div className="bg-green-500 w-10 text-center text-white rounded-lg  ">
                      75%
                    </div>
                    <div className="border-t-8 border-x-transparent border-x-8 border-green-500 "></div>
                  </div>
                </div>
                <div className="bg-green-200 h-1 w-[30%]"></div>
                <span className=""></span>
              </div>
            </div>
          </div>
        </div>
        <div className=" bg-white  rounded-2xl p-6 flex flex-col">
          <div className="w-full">
            <div className=" flex flex-row ">
              <div className=" flex flex-col ">
                <h1 className="text-2xl font-semibold mb-2">
                  Tickets Statistics
                </h1>
                <p className="text-gray-400">
                  Everything About Support Tickets{" "}
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 ">
            <div
              className=" border-2 border-gray-300  my-2 mr-2 rounded-xl text-center grid-rows-3
             py-5"
            >
              <FontAwesomeIcon
                icon="   fa-regular fa-rectangle-list"
                className="text-orange-400 text-3xl mb-1 "
              />
              <h1 className="text-xl font-bold mb-1">2500</h1>
              <p className="text-gray-400">Total </p>
            </div>
            <div
              className=" border-2 border-gray-300  my-2 mr-2 rounded-xl text-center grid-rows-3
             py-5"
            >
              <FontAwesomeIcon
                icon="  fa-solid fa-spinner"
                className="text-blue-400 text-3xl mb-1 "
              />
              <h1 className="text-xl font-bold mb-1">500</h1>
              <p className="text-gray-400">Pending </p>
            </div>
            <div
              className=" border-2 border-gray-300  my-2 mr-2 rounded-xl text-center grid-rows-3
             py-5"
            >
              <FontAwesomeIcon
                icon="fa-regular fa-circle-check"
                className="text-green-500 text-3xl mb-1 "
              />
              <h1 className="text-xl font-bold mb-1">1900</h1>
              <p className="text-gray-400">Closed</p>
            </div>
            <div
              className=" border-2 border-gray-300  my-2 mr-2 rounded-xl text-center grid-rows-3
             py-5"
            >
              <FontAwesomeIcon
                icon="fa-regular fa-rectangle-xmark"
                className="text-red-600 text-3xl mb-1 "
              />
              <h1 className="text-xl font-bold mb-1">100</h1>
              <p className="text-gray-400">Deleted </p>
            </div>
          </div>
        </div>
        <div className=" bg-white  rounded-2xl p-6 flex flex-col">
          <div className="w-full">
            <h1 className="text-2xl font-semibold mb-2">Latest News</h1>
          </div>
          <div className=" flex flex-col sm:flex-row mt-2 items-center text-center sm:text-left">
            <img
              src={News1}
              alt="News 1"
              className=" w-30 h-15 sm:w-25 sm:h-13  rounded-lg mr-4"
            />
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">Created SASS Section</p>
              <p className="text-gray-500">New SAAS Examples & Tutorials</p>
            </div>
            <div className="mt-3 sm:mt-0 sm:ml-auto">
              <button className="bg-gray-200  text-black  p-1 rounded text-sm whitespace-nowrap">
                3 Days Ago{" "}
              </button>
            </div>
          </div>
          <hr className="text-gray-200 mt-5"></hr>
          <div className="flex flex-col sm:flex-row mt-2 items-center text-center sm:text-left">
            <img
              src={News2}
              alt="News 1"
              className=" w-30 h-15 sm:w-25 sm:h-13  rounded-lg mr-4"
            />
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">Changed The Design</p>
              <p className="text-gray-500">A Barnd New Website Design</p>
            </div>
            <div className="mt-3 sm:mt-0 sm:ml-auto">
              <button className="bg-gray-200  text-black  p-1 rounded text-sm whitespace-nowrap">
                5 Days Ago{" "}
              </button>
            </div>
          </div>
          <hr className="text-gray-200 mt-5"></hr>
          <div className="flex flex-col sm:flex-row mt-2 items-center text-center sm:text-left">
            <img
              src={News3}
              alt="News 1"
              className=" w-30 h-15 sm:w-25 sm:h-13  rounded-lg mr-4"
            />
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">Team Increased</p>
              <p className="text-gray-500"> 3 Developer Joined The Team</p>
            </div>
            <div className="mt-3 sm:mt-0 sm:ml-auto">
              <button className="bg-gray-200  text-black  p-1 rounded text-sm whitespace-nowrap">
                7 Days Ago{" "}
              </button>
            </div>
          </div>
          <hr className="text-gray-200 mt-5"></hr>
          <div className="flex flex-col sm:flex-row mt-2 items-center text-center sm:text-left">
            <img
              src={News4}
              alt="News 1"
              className=" w-30 h-15 sm:w-25 sm:h-13  rounded-lg mr-4"
            />
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">Added Payment Gateway</p>
              <p className="text-gray-500"> Many New Payment Getways Added</p>
            </div>
            <div className="mt-3 sm:mt-0 sm:ml-auto">
              <button className="bg-gray-200  text-black  p-1 rounded text-sm whitespace-nowrap">
                9 Days Ago{" "}
              </button>
            </div>
          </div>
        </div>
        <div className=" bg-white  rounded-2xl p-6 flex flex-col">
          <div className="w-full">
            <h1 className="text-2xl font-semibold mb-2">Latest Tasks</h1>
          </div>
          <div className="flex flex-row mt-2 items-center">
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">Record One New Video</p>
              <p className="text-gray-500">Record Python Create Exe Project</p>
            </div>
            <div className="flex flex-col mt-4 ml-auto">
              <FontAwesomeIcon
                icon="fa-regular fa-trash-can "
                className="text-gray-800 text-lg mb-1 hover:text-red-600 cursor-pointer"
              />
            </div>
          </div>
          <hr className="text-gray-200 mt-2"></hr>
          <div className="flex flex-row mt-2 items-center">
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">Write Article</p>
              <p className="text-gray-500">
                Write Low Level vs High Level Languages
              </p>
            </div>
            <div className="flex flex-col mt-4 ml-auto">
              <FontAwesomeIcon
                icon="fa-regular fa-trash-can "
                className="text-gray-800 text-lg mb-1 hover:text-red-600 cursor-pointer"
              />
            </div>
          </div>
          <hr className="text-gray-200 mt-2"></hr>
          <div className="flex flex-row mt-2 items-center">
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">Finish Project</p>
              <p className="text-gray-500">
                {" "}
                Publish Academy Programming Project
              </p>
            </div>
            <div className="flex flex-col mt-4 ml-auto">
              <FontAwesomeIcon
                icon="fa-regular fa-trash-can "
                className="text-gray-800 text-lg mb-1 hover:text-red-600 cursor-pointer"
              />
            </div>
          </div>
          <hr className="text-gray-200 mt-2"></hr>
          <div className="flex flex-row mt-2 items-center">
            <div className="flex flex-col mt-1">
              <p className="text-gray-500 font-medium line-through">
                Attend The Meeting
              </p>
              <p className="text-gray-400 line-through">
                {" "}
                Attend The Project Business Analysis Meeting
              </p>
            </div>
            <div className="flex flex-col mt-4 ml-auto">
              <FontAwesomeIcon
                icon="fa-regular fa-trash-can "
                className="text-gray-600 text-lg mb-1 hover:text-red-600 cursor-pointer"
              />
            </div>
          </div>
          <hr className="text-gray-200 mt-2"></hr>
          <div className="flex flex-row mt-2 items-center">
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">Finish Lesson</p>
              <p className="text-gray-500">Finish Teaching Flex Box</p>
            </div>
            <div className="flex flex-col mt-4 ml-auto">
              <FontAwesomeIcon
                icon="fa-regular fa-trash-can "
                className="text-gray-800 text-lg mb-1 hover:text-red-600 cursor-pointer"
              />
            </div>
          </div>
        </div>
        <div className=" bg-white rounded-2xl p-6 ">
          <div className="w-full">
            <h1 className="text-2xl font-semibold mb-2">Top Search Items</h1>
          </div>
          <div className="flex flex-row my-3 justify-between ">
            <p className="text-gray-600 ">Keyword</p>
            <p className="text-gray-600">Search Count</p>
          </div>
          <div className="flex flex-row  justify-between my-6">
            <p className="text-black font-medium text-lg ">Programming</p>
            <p className="text-black bg-gray-200 rounded-sm px-2 font-medium">
              220
            </p>
          </div>
          <div className="flex flex-row  justify-between my-6">
            <p className="text-black font-medium text-lg ">JavaScript</p>
            <p className="text-black bg-gray-200 rounded-sm px-2 font-medium">
              180
            </p>
          </div>
          <div className="flex flex-row justify-between my-6">
            <p className="text-black font-medium text-lg ">PHP</p>
            <p className="text-black bg-gray-200 rounded-sm px-2 font-medium">
              160
            </p>
          </div>
          <div className="flex flex-row justify-between my-6">
            <p className="text-black font-medium text-lg ">Code</p>
            <p className="text-black bg-gray-200 rounded-sm px-2 font-medium">
              145
            </p>
          </div>
          <div className="flex flex-row justify-between my-6">
            <p className="text-black font-medium text-lg ">Design</p>
            <p className="text-black bg-gray-200 rounded-sm px-2 font-medium">
              110
            </p>
          </div>
          <div className="flex flex-row  justify-between my-6">
            <p className="text-black font-medium text-lg ">Logic</p>
            <p className="text-black bg-gray-200 rounded-sm px-2.5 font-medium">
              95
            </p>
          </div>
        </div>
        <div className=" bg-white rounded-2xl p-6 flex flex-col">
          <div className="w-full">
            <h1 className="text-2xl font-semibold mb-2">Latest Uploads</h1>
          </div>
          <div className="flex flex-row mt-2 items-center ">
            <img src={pdf} className="w-10 h-10  mr-4" />
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">my-file.pdf</p>
              <p className="text-gray-500">Joud</p>
            </div>
            <div className="flex flex-col mt-4 ml-auto">
              <button className="bg-gray-200  text-black  p-1 rounded text-sm">
                2.9mb{" "}
              </button>
            </div>
          </div>
          <hr className="text-gray-200 mt-1"></hr>
          <div className="flex flex-row mt-1 items-center">
            <img src={avi} className="w-10 h-10  mr-4" />
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">My-Video.File.avi</p>
              <p className="text-gray-500">Admin</p>
            </div>
            <div className="flex flex-col mt-4 ml-auto">
              <button className="bg-gray-200  text-black  p-1 rounded text-sm">
                4.9mb{" "}
              </button>
            </div>
          </div>
          <hr className="text-gray-200 mt-1"></hr>
          <div className="flex flex-row mt-1 items-center">
            <img src={psd} className="w-10 h-10  mr-4" />
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">My-Psd-File.pdf</p>
              <p className="text-gray-500">Osama</p>
            </div>
            <div className="flex flex-col mt-4 ml-auto">
              <p className="bg-gray-200  text-black  p-1 rounded text-sm">
                4.5mb{" "}
              </p>
            </div>
          </div>
          <hr className="text-gray-200 mt-1"></hr>
          <div className="flex flex-row mt-1 items-center">
            <img src={zip} alt="News 1" className="w-10 h-10   mr-4" />
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">My-Zip-File.pdf</p>
              <p className="text-gray-500">User</p>
            </div>
            <div className="flex flex-col mt-4 ml-auto">
              <button className="bg-gray-200  text-black  p-1 rounded text-sm">
                8.9mb{" "}
              </button>
            </div>
          </div>
          <hr className="text-gray-200 mt-1"></hr>
          <div className="flex flex-row mt-1 items-center">
            <img src={dll} alt="News 1" className="w-10 h-10   mr-4" />
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">My-DLL-File.pdf</p>
              <p className="text-gray-500">Admin</p>
            </div>
            <div className="flex flex-col mt-4 ml-auto">
              <button className="bg-gray-200  text-black  p-1 rounded text-sm ">
                4.9mb{" "}
              </button>
            </div>
          </div>
          <hr className="text-gray-200 mt-1"></hr>
          <div className="flex flex-row mt-1 items-center">
            <img src={eps} alt="News 1" className="w-10 h-10   mr-4" />
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">My-Eps-File.pdf</p>
              <p className="text-gray-500">Designer</p>
            </div>
            <div className="flex flex-col mt-4 ml-auto">
              <button className="bg-gray-200  text-black  p-1 rounded text-sm">
                8.9mb{" "}
              </button>
            </div>
          </div>
        </div>
        <div className=" bg-white  rounded-2xl p-6 flex flex-col">
          <div className="w-full">
            <h1 className="text-2xl font-semibold mb-5">
              Last Project Progress
            </h1>
          </div>
          <ul className="font-medium text-lg relative ml-3 border-l-2 border-blue-500">
            <div className="relative pl-8 mb-5">
              <div className="bg-blue-500 -left-[13px]  rounded-full border-2 border-white  w-6 h-6 outline-1 outline-blue-500 absolute"></div>
              <li>Got The Project</li>
            </div>
            <div className=" relative pl-8 mb-5 ">
              <div className="bg-blue-500  rounded-full border-2 border-white  w-6 h-6 outline-1 outline-blue-500 -left-[13px] absolute"></div>
              <li>Started The Project</li>
            </div>
            <div className=" relative pl-8 mb-5">
              <div className="bg-blue-500  rounded-full border-2 border-white  w-6 h-6 outline-1 outline-blue-500 -left-[13px] absolute"></div>
              <li>The Project About To Finish</li>
            </div>
            <div className=" relative pl-8 mb-5">
              <div className="bg-blue-200  rounded-full border-2 border-white  w-6 h-6 outline-1 outline-blue-500 -left-[13px] absolute"></div>
              <li>Test The Project</li>
            </div>
            <div className="relative  pl-8  -mb-2">
              <div className="bg-white  rounded-full border-2 border-white w-6 h-6 outline-1 outline-blue-500 -left-[13px] absolute"></div>
              <li>Finish The Project & Get Money</li>
            </div>
            <img src={project} className="w-40 opacity-15 absolute right-2 hidden" />
          </ul>
        </div>
        <div className=" bg-white rounded-2xl p-6 flex flex-col">
          <div className="w-full">
            <h1 className="text-2xl font-semibold mb-5">Reminders</h1>
          </div>
          <div className=" flex flex-row gap-3 items-center mb-5">
            <div className=" bg-blue-600 w-5 h-5 rounded-full"></div>
            <div className=" bg-blue-600 w-0.5 h-15"></div>
            <div className="flex flex-col my-1">
              <p className="text-black font-medium">Check My Tasks List</p>
              <p className="text-gray-500">28/09/2022 - 12:00am</p>
            </div>
          </div>
          <div className=" flex flex-row gap-3 items-center mb-5">
            <div className=" bg-green-600 w-5 h-5 rounded-full"></div>
            <div className=" bg-green-600 w-0.5 h-15"></div>
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">Check My Project</p>
              <p className="text-gray-500">26/10/2022 - 12:00am</p>
            </div>
          </div>
          <div className=" flex flex-row gap-3 items-center mb-5">
            <div className=" bg-orange-400 w-5 h-5 rounded-full"></div>
            <div className=" bg-orange-400 w-0.5 h-15"></div>
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">Call All My Clients</p>
              <p className="text-gray-500">28/09/2022 - 12:00am</p>
            </div>
          </div>
          <div className=" flex flex-row gap-3 items-center mb-5">
            <div className=" bg-red-600 w-5 h-5 rounded-full"></div>
            <div className=" bg-red-600 w-0.5 h-15"></div>
            <div className="flex flex-col mt-1">
              <p className="text-black font-medium">
                Finish The Development Workshop
              </p>
              <p className="text-gray-500">28/09/2022 - 12:00am</p>
            </div>
          </div>
        </div>
        <div className=" bg-white  rounded-2xl p-6 flex flex-col">
          <div className="w-full">
            <h1 className="text-2xl font-semibold mb-5">Latest Post</h1>
          </div>
          <div className=" flex flex-row gap-3 items-center mb-5">
            <img src={Avatar} className="w-10 h-10  " />

            <div className="flex flex-col ">
              <p className="text-black font-medium">Osama Elzero</p>
              <p className="text-gray-500">About 3 Hours Ago</p>
            </div>
          </div>
          <hr className="text-gray-200 w-full"></hr>
          <p className="font-medium my-8 text-lg">
            You can fool all of the people some of the time, and some of the
            people all of the time, but you can't fool all of the people all of
            the time.
          </p>
          <hr className="text-gray-200 w-full"></hr>
          <div className=" flex flex-row justify-between mt-4">
            <div className="text-gray-400">
              <FontAwesomeIcon icon="fa-regular fa-heart" />
              <span> 1.8k</span>
            </div>
            <div className="text-gray-400">
              <FontAwesomeIcon icon="fa-regular fa-comments" />
              <span> 500</span>
            </div>
          </div>
        </div>
        <div className=" bg-white rounded-2xl p-6 flex flex-col">
          <div className="w-full">
            <h1 className="text-2xl font-semibold mb-2">Social Media Stats</h1>
          </div>
          <div className="flex flex-row mt-2 items-center bg-blue-100">
            <FontAwesomeIcon
              icon="fa-brands fa-twitter"
              className=" text-white bg-blue-500 py-4 px-2.5 mr-4"
              size="2xl"
            />

            <p className="text-blue-400 font-medium">90K Followers</p>

            <div className="ml-auto">
              <button className="bg-blue-500 px-2 py-0.5 font-medium text-white m-2 rounded text-sm">
                Follow
              </button>
            </div>
          </div>
          <div className="flex flex-row mt-2 items-center bg-blue-200/80">
            <FontAwesomeIcon
              icon="fa-brands fa-facebook-f"
              className=" text-white bg-blue-700 py-4 px-2.5 mr-4"
              size="2xl"
            />

            <p className="text-blue-500 font-medium">2M Likes</p>

            <div className="ml-auto">
              <button className="bg-blue-600 px-2 py-0.5 font-medium text-white m-2 rounded text-sm">
                Like
              </button>
            </div>
          </div>

          <div className="flex flex-row mt-2 items-center bg-red-100">
            <FontAwesomeIcon
              icon="fa-brands fa-youtube"
              className=" text-white bg-red-600 py-4 px-2.5 mr-4"
              size="2xl"
            />

            <p className="text-red-500 font-medium">1M Subs</p>

            <div className="ml-auto">
              <button className="bg-red-600 px-2 py-0.5 font-medium text-white m-2 rounded text-sm">
                Subscribe
              </button>
            </div>
          </div>

          <div className="flex flex-row mt-2 items-center bg-sky-100">
            <FontAwesomeIcon
              icon="fa-brands fa-linkedin "
              className=" text-white bg-sky-700 py-4 px-2.5 mr-4"
              size="2xl"
            />
            <p className="text-sky-700 font-medium">70K Followers</p>

            <div className="ml-auto">
              <button className="bg-sky-700 px-2 py-0.5 font-medium text-white m-2 rounded text-sm">
                Follow
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className=" bg-white  rounded-2xl p-6 flex flex-col gap-4 m-3 ">
        <div className="w-full">
          <h1 className="text-2xl font-semibold mb-2">Projects</h1>
        </div>
        <div className="overflow-x-auto w-full">
          <table class=" border-collapse border border-gray-200 w-full text-left  ">
            <thead>
              <tr className="font-medium   bg-gray-200">
                <td className="px-5 py-3">Name</td>
                <td className="px-5 py-3">Finish Date</td>
                <td className="px-5 py-3">Client</td>
                <td className="px-5 py-3">Price</td>
                <td className="px-5 py-3">Team</td>
                <td className="px-5 py-3">Status</td>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-gray-100">
                <td className="px-5 py-3 border border-gray-200 whitespace-nowrap">
                  Ministry Wikipedia
                </td>
                <td className="px-5 py-3 border border-gray-200 whitespace-nowrap">
                  10 May 2022
                </td>
                <td className="px-5 py-3 border border-gray-200">Ministry</td>
                <td className="px-5 py-3 border border-gray-200">$5300</td>
                <td className="px-5 py-3 border border-gray-200 ">
                  <div className="flex min-w-35">
                    <img
                      src={team1}
                      className=" w-10 h-10 rounded-full  border-2 border-white hover:z-10 "
                    />
                    <img
                      src={team2}
                      className=" w-10 h-10 rounded-full border-2 border-white -ml-4"
                    />
                    <img
                      src={team3}
                      className=" w-10 h-10 rounded-full border-2 border-white -ml-4"
                    />
                    <img
                      src={team5}
                      className=" w-10 h-10 rounded-full border-2 border-white -ml-4"
                    />
                  </div>
                </td>
                <td className=" px-5 py-3 border border-gray-200 ">
                  <span className="text-white bg-orange-400 px-3 py-1 rounded-md font-semibold whitespace-nowrap">
                    Pending
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="px-5 py-3 border border-gray-200 whitespace-nowrap">
                  Elzero Shop{" "}
                </td>
                <td className="px-5 py-3 border border-gray-200 whitespace-nowrap">
                  12 Oct 2021
                </td>
                <td className="px-5 py-3 border border-gray-200 whitespace-nowrap">
                  Elzero Company
                </td>
                <td className="px-5 py-3 border border-gray-200">$1500</td>
                <td className="px-5 py-3 border border-gray-200 ">
                  <div className="flex ">
                    <img
                      src={team1}
                      className=" w-10 h-10 rounded-full  border-2 border-white "
                    />
                    <img
                      src={team2}
                      className=" w-10 h-10 rounded-full border-2 border-white -ml-4"
                    />

                    <img
                      src={team5}
                      className=" w-10 h-10 rounded-full border-2 border-white -ml-4"
                    />
                  </div>
                </td>
                <td className=" px-5 py-3 border border-gray-200 ">
                  <span className="text-white bg-blue-700 px-3 py-1 rounded-md font-semibold whitespace-nowrap ">
                    In Progress
                  </span>
                </td>
              </tr>
              <tr className="hover:bg-gray-100">
                <td className="px-5 py-3 border border-gray-200">Bouba App </td>
                <td className="px-5 py-3 border border-gray-200">
                  05 Sep 2021
                </td>
                <td className="px-5 py-3 border border-gray-200">Bouba</td>
                <td className="px-5 py-3 border border-gray-200">$800</td>
                <td className="px-5 py-3 border border-gray-200 ">
                  <div className="flex">
                    <img
                      src={team2}
                      className=" w-10 h-10 rounded-full border-2 border-white "
                    />
                    <img
                      src={team3}
                      className=" w-10 h-10 rounded-full border-2 border-white -ml-4"
                    />
                  </div>
                </td>
                <td className=" px-5 py-3 border border-gray-200 ">
                  <span className="text-white bg-green-600/90 px-3 py-1 rounded-md font-semibold">
                    Completed
                  </span>
                </td>
              </tr>{" "}
              <tr className="hover:bg-gray-100">
                <td className="px-5 py-3 border border-gray-200 whitespace-nowrap">
                  Mohmoud Website{" "}
                </td>
                <td className="px-5 py-3 border border-gray-200">
                  22 May 2021
                </td>
                <td className="px-5 py-3 border border-gray-200">Mahmoud</td>
                <td className="px-5 py-3 border border-gray-200">$600</td>
                <td className="px-5 py-3 border border-gray-200 ">
                  <div className="flex">
                    <img
                      src={team1}
                      className=" w-10 h-10 rounded-full  border-2 border-white hover:z-10"
                    />
                    <img
                      src={team2}
                      className=" w-10 h-10 rounded-full border-2 border-white -ml-4"
                    />
                  </div>
                </td>
                <td className=" px-5 py-3 border border-gray-200 ">
                  <span className="text-white bg-green-600/90 px-3 py-1 rounded-md font-semibold">
                    Completed
                  </span>
                </td>
              </tr>{" "}
              <tr className="hover:bg-gray-100">
                <td className="px-5 py-3 border border-gray-200">
                  Sayed Website{" "}
                </td>
                <td className="px-5 py-3 border border-gray-200">
                  24 May 2021
                </td>
                <td className="px-5 py-3 border border-gray-200">Sayed</td>
                <td className="px-5 py-3 border border-gray-200">$300</td>
                <td className="px-5 py-3 border border-gray-200 ">
                  <div className="flex">
                    <img
                      src={team1}
                      className=" w-10 h-10 rounded-full  border-2 border-white hover:z-10"
                    />

                    <img
                      src={team3}
                      className=" w-10 h-10 rounded-full border-2 border-white -ml-4"
                    />
                  </div>
                </td>
                <td className=" px-5 py-3 border border-gray-200 ">
                  <span className="text-white bg-red-600 px-3 py-1 rounded-md font-semibold">
                    Rejected
                  </span>
                </td>
              </tr>{" "}
              <tr className="hover:bg-gray-100">
                <td className="px-5 py-3 border border-gray-200">
                  Arena Applaction{" "}
                </td>
                <td className="px-5 py-3 border border-gray-200">
                  01 May 2021
                </td>
                <td className="px-5 py-3 border border-gray-200">
                  Arena Company
                </td>
                <td className="px-5 py-3 border border-gray-200">$2600</td>
                <td className="px-5 py-3 border border-gray-200 ">
                  <div className="flex">
                    <img
                      src={team1}
                      className=" w-10 h-10 rounded-full  border-2 border-white hover:z-10"
                    />
                    <img
                      src={team2}
                      className=" w-10 h-10 rounded-full border-2 border-white -ml-4"
                    />
                    <img
                      src={team3}
                      className=" w-10 h-10 rounded-full border-2 border-white -ml-4"
                    />
                    <img
                      src={team4}
                      className=" w-10 h-10 rounded-full border-2 border-white -ml-4"
                    />
                  </div>
                </td>
                <td className=" px-5 py-3 border border-gray-200 ">
                  <span className="text-white bg-green-600/90 px-3 py-1 rounded-md font-semibold">
                    Completed
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
