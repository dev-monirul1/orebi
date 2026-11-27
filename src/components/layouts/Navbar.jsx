import React, { useState } from "react";
import Container from "../common/Container";
import Image from "../ui/Image";
import logo from "../../assets/images/logo.png";
import { Link, NavLink, useLocation } from "react-router";
import { menuData } from "../dummyData/menuData";
import { HiBars3CenterLeft } from "react-icons/hi2";
import { FaCaretDown, FaShoppingCart, FaUser } from "react-icons/fa";
import Input from "../ui/Input";
import { IoSearch } from "react-icons/io5";


const Navbar = () => {
  const pathname = useLocation();
  const [searchValue, setSearchValue] = useState("")
  console.log(searchValue)

  return (
    <header>
      <Container className="py-6">
        <div className="flex justify-between">
          <Link>
            <Image src={logo} />
          </Link>
          <ul className="flex gap-20">
            {menuData.map((item, index) => (
              <li key={index}>
                <Link
                  to={item.url}
                  className={`font-medium uppercase ${item.url === pathname.pathname ? "text-blue-600" : "text=black"}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="bg-footerbg py-6.25">
            <Container>
                <div className="grid grid-cols-[auto_600px_auto] justify-between items-center">
                    <div className="flex gap-2 items-center">
                        <HiBars3CenterLeft />
                        <span className="font-normal text-sm text-black1">Shop by Category</span>
                    </div>
                    <div className=" bg-white relative">
                        <Input className='w-full pr-20 outline-0 pl-5.25 py-4 ' type='search' placeholder='Search Products' value={searchValue} onChange={(e)=> setSearchValue(e.target.value)} />
                        <IoSearch className='absolute right-5 top-1/2 -translate-y-1/2 text-2xl ' />
                    </div>
                    <div className="flex gap-10 items-center text-black1">
                        <div className="flex items-center gap-2">
                            <FaUser />
                            <FaCaretDown />
                        </div>
                        <FaShoppingCart />
                    </div>
                </div>
            </Container>
        </div>
    </header>
  );
};

export default Navbar;
