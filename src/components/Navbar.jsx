import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <>
      <div className="nav flex h-24 w-full flex-row justify-between gap-20 bg-yellow-200 px-24">
        <div className="nav-left flex items-center justify-start font-medium">
          <div className="flex flex-row justify-evenly gap-6">
          <div className="flex flex-row items-center justify-evenly text-black gap-1">
            <div>Product</div>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="ml-1"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M2.55806 6.29544C2.46043 6.19781 2.46043 6.03952 2.55806 5.94189L3.44195 5.058C3.53958 4.96037 3.69787 4.96037 3.7955 5.058L8.00001 9.26251L12.2045 5.058C12.3021 4.96037 12.4604 4.96037 12.5581 5.058L13.4419 5.94189C13.5396 6.03952 13.5396 6.19781 13.4419 6.29544L8.17678 11.5606C8.07915 11.6582 7.92086 11.6582 7.82323 11.5606L2.55806 6.29544Z"
                />
              </svg>
            </div>
          </div>

          <div className="flex flex-row items-center justify-evenly text-black gap-1">
            <div>Product</div>
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="ml-1"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M2.55806 6.29544C2.46043 6.19781 2.46043 6.03952 2.55806 5.94189L3.44195 5.058C3.53958 4.96037 3.69787 4.96037 3.7955 5.058L8.00001 9.26251L12.2045 5.058C12.3021 4.96037 12.4604 4.96037 12.5581 5.058L13.4419 5.94189C13.5396 6.03952 13.5396 6.19781 13.4419 6.29544L8.17678 11.5606C8.07915 11.6582 7.92086 11.6582 7.82323 11.5606L2.55806 6.29544Z"
                />
              </svg>
            </div>
          </div>

          <div className="flex flex-row items-center justify-evenly text-black">
            <div>Product</div>
          </div>
        </div>
        </div>

        <div className="nav-logo">
          <img
          src="https://cdn.prod.website-files.com/66557da95006d9608d1d9932/66557da95006d9608d1d9959_Group%20787.svg"
          alt=""
        />
        </div>

        <div className="nav-right flex items-center">
          <div className="flex flex-row gap-6">
          <button className="bg-gray-300 px-4 py-1 rounded-[20px]">Login</button>
          <button className="bg-green-500 px-4 py-1 rounded-[20px]">Stat 14-day free trail</button>
        </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
