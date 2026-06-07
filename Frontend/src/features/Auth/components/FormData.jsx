import React from "react";

const FormData = ({ placeholder, label, type, set, value }) => {
  return (
    <>
      <label htmlFor={label}>{label}</label>
      <input
        onChange={function (e) {
          set(e.target.value);
        }}
        type={type}
        autocomplete="off"
        id={label}
        placeholder={placeholder}
        value={value}
      />
    </>
  );
};

export default FormData;
