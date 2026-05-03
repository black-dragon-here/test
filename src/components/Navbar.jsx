import React from "react";
import { NavLink } from "react-router";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav>
      <NavLink className={(e) => {return e.isActive?"red":""}} to="/">
        <li>Home</li>
      </NavLink>
      <NavLink className={(e) => {return e.isActive?"red":""}} to="/About">
        <li>About</li>
      </NavLink>
      <NavLink className={(e) => {return e.isActive?"red":""}} to="/LOGIN">
        <li>LOGIN</li>
      </NavLink>
    </nav>
    //    <ul>
    //     <a href="/"><li>Home</li></a>
    // <a href="/About"><li>About</li></a>
    //     <a href="/LOGIN"><li>LOGIN</li></a>
    //    </ul>
  );
};

export default Navbar;
