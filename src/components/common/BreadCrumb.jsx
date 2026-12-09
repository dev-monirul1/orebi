import React from 'react'
import { FaAngleRight } from 'react-icons/fa'
import { Link } from 'react-router'

const BreadCrumb = ({label, rootLabel, rootUrl}) => {
  return (
    <div>
        <h3 className='text-[49px] font-bold text-black1 capitalize'>{label}</h3>
        <h6 className='flex gap-2 items-center mt-2.75'>
            <Link className='capitalize' to={rootUrl}>{rootLabel}</Link>
             <FaAngleRight /> {label}</h6>
    </div>
  )
}

export default BreadCrumb