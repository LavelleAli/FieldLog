import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser, faCircleInfo } from "@fortawesome/free-solid-svg-icons";

const NavBar = () => {
  return (
    <header>
      <nav>
        <div className="mx-auto mt-4 flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 px-4 sm:mt-10">
          <div className="">
            <Link href={"/"}>
              <div className="flex items-center gap-2 py-4 cursor-pointer">
                <Image
                  src="/field-log-icons/field-log-icon-32.png"
                  alt="FieldLog Logo"
                  width={30}
                  height={30}
                />
                FieldLog
              </div>
            </Link>
          </div>
          <div className="flex items-center gap-4 sm:gap-8">
            <Link href={"/account"}>
              <div className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faCircleUser}
                  style={{ color: "rgb(20, 88, 223)" }}
                />
                Account
              </div>
            </Link>
            <Link href={"/about"}>
              <div className="flex items-center gap-2">
                <FontAwesomeIcon
                  icon={faCircleInfo}
                  style={{ color: "rgb(20, 88, 223)" }}
                />
                About
              </div>
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default NavBar;
