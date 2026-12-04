import React from 'react'
import Container from '../common/Container'
import { Link, Outlet, useLocation } from 'react-router'
import BreadCrumb from '../common/BreadCrumb'

const data = [
    {
        id:1,
        label: "Dashboard",
        url: "/dashboard"
    },
    {
        id:2,
        label: "Others",
        url: "/others"
    },
    {
        id:3,
        label: "Downloads",
        url: "/downloads"
    },
    {
        id:4,
        label: "Addresses",
        url: "/addresses"
    },
    {
        id:5,
        label: "Account details",
        url: "/account-details"
    },
]

const MyAccountLayouts = () => {


    const pathname = useLocation();


  return (
    <div className='py-31'>
        <Container>
            <BreadCrumb label="My Account" rootUrl="/" rootLabel="home" />
            <div className="grid grid-cols-[232px_auto] gap-10 mt-32">
                <div className="">
                    <ul className='flex flex-col'>
                        {data.map((item, index)=>(
                            <li key={index} className={`border-b border-gray-200 py-4 font-semibold text-base  transition-all duration-300 cursor-pointer ${item.url=== pathname.pathname ? 'text-black' : 'text-[#767676] hover:text-black'}`}>
                                <Link to={item.url}>{item.label}</Link>
                            </li>
                        ))}
                        <li className='py-4'>
                            <button className='font-semibold text-base text-[#767676] hover:text-black transition-all duration-300 cursor-pointer'>Logout</button>
                            </li>
                    </ul>
                </div>
                {/* <div className=""></div> */}
                <Outlet/>
            </div>
        </Container>
    </div>
  )
}

export default MyAccountLayouts