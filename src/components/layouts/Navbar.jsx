import React from 'react'
import Container from '../common/Container'
import Image from '../ui/Image'
import logo from '../../assets/images/logo.png'
import { Link, NavLink, useLocation } from 'react-router'
import { menuData } from '../dummyData/menuData'

const Navbar = () => {


    const pathname = useLocation()

    return (
        <header>
            <Container className='py-6'>
                <div className="flex justify-between">
                    <Link>
                        <Image src={logo} />
                    </Link>
                    <ul className='flex gap-20'>
                    {menuData.map((item, index) => (
                        <li key={index}>
                            <Link  to={item.url} className={`font-medium uppercase ${item.url === pathname.pathname ? 'text-blue-600' : "text=black"}`}>
                                {item.label}
                            </Link>
                        </li>
                    ))}

                </ul>
                </div>
                
                <NavLink>

                </NavLink>

            </Container>
        </header>
    )
}

export default Navbar