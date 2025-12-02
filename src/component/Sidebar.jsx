import React from "react";
import { questions } from "../data";

const Sidebar = () => {
  return (
    <div className="bg-black flex flex-col items-start p-4 h-screen">
      <div className="flex items-center w-full p-1 rounded-lg hover:bg-amber-200">
        <div className="flex items-center space-x-2 cursor-pointer">
          <div className="bg-[#ececf1] rounded-full p-1 h-8 w-8">
            <img src="./public/images/asset 2.svg" alt="chat" />
          </div>
          <h2 className="text-white font-semibold">New Chat</h2>
        </div>
      </div>
      <div className="flex flex-col justify-between h-full w-full">
        <div>
          <p className="text-[#666666] text-sm mt-12">Today</p>
          <div className="text-white text-sm space-y-4 mt-4 w-full">
            {questions.map((q, index) => (
              <div
                key={index}
                className="p-1 w-full rounded-lg cursor-pointer hover:bg-black"
              >
                {q}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-2 cursor-pointer">
            <div className="bg-white rounded-full p-1 h-8 w-8">
              <img src="./public/images/asset 2.svg" alt="" />
            </div>
            <div className="text-white ">
              <p className="font-bold text-sm">Upgade</p>
              <p className="text-sm">Get GPT-4, DALL-E and more</p>
            </div>
            <div className="flex items-center space-x-2 cursor-pointer">
              <img src="./public/images/asset 0.png" alt="img" className="h-8 w-8 rounded-full" />
              <p className="text-white">Suhan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
