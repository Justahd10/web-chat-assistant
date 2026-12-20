import "./Select.css";
import { useFormValidation } from "../../../contexts/FormValidationContext.jsx";
import { useFormContext, useFormState } from "react-hook-form";
import { useEffect } from "react";

/**
 * @typedef {Omit<import("react").SelectHTMLAttributes<HTMLSelectElement>, "name"> & {
 *   formRegister?: boolean,
 *   displayError?: boolean,
 *   name: string
 * }} SelectProps
 */

/** @param {SelectProps} props */
export default function Select({
  children,
  formRegister = false,
  displayError = false,
  className,
  name,
  onChange,
  ...selectProps
}) {
  if (!formRegister)
    return (
      <label className={className}>
        <select
          {...selectProps}
          name={name}
          onChange={onChange}
        >
          {children}
        </select>
      </label>
    );

  const { appendFields } = useFormValidation();
  const context = useFormContext();
  const registration = context.register(name);
  const { errors } = useFormState();
  const errMsg = errors[name]?.message;

  useEffect(() => appendFields([name]), []);

  return (
    <>
      <label className={className}>
        <select
          {...registration}
          {...selectProps}
          onChange={(event) => {
            registration.onChange(event);
            onChange?.(event);
          }}
        >
          {children}
        </select>
      </label>
      {displayError && errMsg && (
        <span>{errMsg}</span>
      )}
    </>
  );
}
