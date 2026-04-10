import React, { useState } from "react";
import Userinfo from "./Userinfo";
import Wellnesstool from "./Wellnesstool";
import Admininfo from "./Admininfo";
import Addblogs from "./Addblogs";
import "./Adminnav.css";

const Adminnav = () => {
  const [blogs, setBlogs] = useState(true);
  const [users, setUsers] = useState(false);
  const [wellness, setWellness] = useState(false);
  const [admin, setAdmin] = useState(false);

  return (
    <>
      <nav className="Adminnav">
        <ul>
          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setBlogs(true);
                 setUsers(false);
                setWellness(false);
                setAdmin(false);
              }}
            >
               Blogs
            </a>
          </li>

          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setBlogs(false);
                setUsers(true);
                setWellness(false);
                setAdmin(false);
              }}
            >
              User Info
            </a>
          </li>

          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setBlogs(false);
            setUsers(false);
                 setWellness(true);
                 setAdmin(false);
              }}
            >
              Wellness Tools
            </a>
          </li>

          <li>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                 setBlogs(false);
                setUsers(false);
                 setWellness(false);
                setAdmin(true);
              }}
            >
              Admin Info
            </a>
          </li>
        </ul>
      </nav>

    
      {
      blogs && <Addblogs />
      }
      {
      users && <Userinfo />
      }
      {
      wellness && <Wellnesstool />
      }
      {
      admin && <Admininfo />
      }
    </>
  );
};

export default Adminnav;
