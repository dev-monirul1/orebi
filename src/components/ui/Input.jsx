import React from "react";

const Input = ({
  type = "text",
  name,
  id,
  value,
  defaultValue,
  placeholder,
  className = "",
  onChange,
  onBlur,
  onFocus,
  required = false,
  disabled = false,
  readOnly = false,
  autoComplete,
  min,
  max,
  minLength,
  maxLength,
  pattern,
  title,
  checked,
  defaultChecked,
  ...rest
}) => {
  return (
    <input
      type={type}
      name={name}
      id={id}
      value={value}
      defaultValue={defaultValue}
      placeholder={placeholder}
      className={className}
      onChange={onChange}
      onBlur={onBlur}
      onFocus={onFocus}
      required={required}
      disabled={disabled}
      readOnly={readOnly}
      autoComplete={autoComplete}
      min={min}
      max={max}
      minLength={minLength}
      maxLength={maxLength}
      pattern={pattern}
      title={title}
      checked={checked}
      defaultChecked={defaultChecked}
      {...rest}
    />
  );
};

export default Input;
