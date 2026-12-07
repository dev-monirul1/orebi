import React, { useState } from "react";
import Container from "../common/Container";
import { Link, Outlet, useLocation } from "react-router";
import BreadCrumb from "../common/BreadCrumb";

const data = [
  {
    id: 1,
    label: "Dashboard",
    url: "/dashboard",
  },
  {
    id: 2,
    label: "Others",
    url: "/others",
  },
  {
    id: 3,
    label: "Downloads",
    url: "/downloads",
  },
  {
    id: 4,
    label: "Addresses",
    url: "/addresses",
  },
  {
    id: 5,
    label: "Account details",
    url: "/account-details",
  },
];

const MyAccountLayouts = () => {
  const pathname = useLocation();

  const [showModal, setShowModal] = useState(false);

  const handleLogout = () => {
    console.log("Logout Successfully");
    setShowModal(false);
  };

  return (
    <div className="py-31">
      <Container>
        <BreadCrumb label="My Account" rootUrl="/" rootLabel="home" />
        <div className="grid grid-cols-[232px_auto] gap-10 mt-32">
          <div className="">
            <ul className="flex flex-col">
              {data.map((item, index) => (
                <li
                  key={index}
                  className={`border-b border-gray-200 py-4 font-semibold text-base  transition-all duration-300 cursor-pointer ${item.url === pathname.pathname ? "text-black" : "text-[#767676] hover:text-black"}`}
                >
                  <Link to={item.url}>{item.label}</Link>
                </li>
              ))}
              <li className="py-4">
                <button
                  onClick={() => setShowModal(true)}
                  className="font-semibold text-base text-[#767676] hover:text-black transition-all duration-300 cursor-pointer"
                >
                  Logout
                </button>
                {showModal && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
                    <div className="bg-white w-[400px] p-6 rounded-xl shadow-xl">
                      <h2 className="text-2xl font-bold mb-3">Are you sure?</h2>

                      <p className="text-gray-500 mb-6">
                        Do you really want to logout?
                      </p>

                      <div className="flex justify-end gap-3">
                        <button
                          onClick={() => setShowModal(false)}
                          className="bg-gray-200 px-5 py-2 rounded-lg"
                        >
                          Cancel
                        </button>

                        <button
                          onClick={handleLogout}
                          className="bg-red-500 text-white px-5 py-2 rounded-lg"
                        >
                          Yes, Logout
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            </ul>
          </div>
          {/* <div className=""></div> */}
          <Outlet />
        </div>
      </Container>
    </div>
  );
};

export default MyAccountLayouts;
