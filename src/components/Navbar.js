"use client";
import React from "react";
import { useRouter, usePathname } from "next/navigation";

const Navbar = () => {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Title */}
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent tracking-tight text-center md:text-left">
          School Directory
        </h1>

        {/* Button */}
        <div className="flex justify-center w-full md:w-auto">
          {pathname === "/addSchool" ? (
            <button
              onClick={() => router.push("/showSchools")}
              className="px-5 py-2 rounded-xl font-semibold text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md hover:shadow-lg w-full sm:w-auto"
            >
              Show Schools
            </button>
          ) : (
            <button
              onClick={() => router.push("/addSchool")}
              className="px-5 py-2 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-purple-700 hover:to-indigo-700 transition-all shadow-md hover:shadow-lg w-full sm:w-auto"
            >
              Add New School
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
