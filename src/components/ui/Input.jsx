import React from 'react'

const Input = ({type, name, id, value, placeholder, className, onChange}) => {
  return (
    <input className={`${className}`} value={value} type={type} name={name} id={id} placeholder={placeholder} onChange={onChange}  />
  )
}

export default Input