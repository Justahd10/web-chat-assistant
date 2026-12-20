import "./Input.css";
import { useFormValidation } from "../../../contexts/FormValidationContext.jsx";
import { useFormContext, useFormState } from "react-hook-form";
import { useEffect } from "react";

/**
 * @typedef {import("react").InputHTMLAttributes<HTMLInputElement> & {
 *   formRegister?: boolean,
 *   displayError?: boolean,
 *   name: string
 * }} InputProps
 */

/** @param {InputProps} props */
export default function Input({
  className,
  formRegister = false,
  displayError = false,
  type,
  name,
  onChange,
  ...inputProps
}) {

  if (!formRegister)
    return (
      <label className={className}>
        <input type={type} name={name} {...inputProps} onChange={onChange} />
      </label>
    );

  const context = useFormContext();
  const { errors } = useFormState();
  const errMsg = errors[name]?.message;
  const registration = context.register(name);
  const { appendFields } = useFormValidation();

  useEffect(() => appendFields([name]), []);

  return (
    <>
      <label className={className}>
        <input
          type={type}
          {...registration}
          {...inputProps}
          onChange={(event) => {
            registration.onChange(event);
            onChange?.(event);
          }}
        />
      </label>
      {displayError && errMsg && (
        <span>{errMsg}</span>
      )}
    </>
  );
}