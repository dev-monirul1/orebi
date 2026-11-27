import React, { useState } from 'react'
// import { Link, redirect } from 'react-router'
import Container from './Container'
import PrimaryButton from '../ui/PrimaryButton'
// import { NavLink } from "react-router";
import { useNavigate } from "react-router";
import Peragraph from '../ui/Peragraph';
import Input from '../ui/Input';
import { IoSearch } from 'react-icons/io5';

const CastomError = () => {

    const [searchValue, setSearchValue] = useState("")

    let navigate = useNavigate();
    const handleRedirect = () =>{
        navigate("/")
    }

    console.log(searchValue)

    return (

        <div className='mb-[140px]'>
            <Container>
                <div className="min-h-[20vh] flex items-center"></div>
                <div className="max-w-[652px]">
                    <span className='text-black1 text-[200px] font-bold'>404</span>
                    <Peragraph text="The page you were looking for couldn't be found. The page could be removed or you misspelled the word while searching for it. Maybe try a search?"/>
                    <div className="border border-gray2 p-5 mt-12.5 relative">
                        <Input value={searchValue} onChange={(e)=> setSearchValue(e.target.value)} type='text' placeholder='Search Here' className="outline-0 w-[88%]" />
                        <IoSearch className='absolute right-5 top-1/2 -translate-y-1/2 text-2xl ' />
                    </div>
                    <PrimaryButton text={"back to home"} onClick={handleRedirect} className='mt-18' />
                </div>
            </Container>

        </div>
    )
}

export default CastomError