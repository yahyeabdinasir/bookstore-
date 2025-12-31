import React from "react";
import { FaRegSquarePlus } from "react-icons/fa6";
import { FaHome } from "react-icons/fa";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <>
      <div className="  bg-blue-100 ">
        <div className=" container mx-auto  flex  justify-between items-center p-2 md:flex-row ">
          <Link to="/">
            <h2 className="text-3xl  font-bold  bg-gradient-to-r from-cyan-400 to-blue-950 bg-clip-text text-transparent ">
              BookStore
            </h2>
          </Link>
          <div className="">
            <Link to="/">
              <button className="text-lg mr-2 border-2 border-blue-200 rounded-lg">
                <span className="flex items-center gap-2">
                  <FaHome className="inline-block " />
                  Home
                </span>
              </button>
            </Link>
            <Link to="/add-books">
              <button className="text-lg mr-2 border-2 border-blue-200 rounded-lg">
                {" "}
                <span className="flex items-center gap-2">
                  <FaRegSquarePlus className="inline-block" />
                  AddBooks
                </span>
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;
