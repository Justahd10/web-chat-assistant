import "./Checkbox.css";
import { useFormValidation } from "../../../contexts/FormValidationContext.jsx";
import { useFormContext, useFormState } from "react-hook-form";
import { useEffect } from "react";

/**
 * @typedef {Omit<import("react").InputHTMLAttributes<HTMLInputElement>, "name" | "type"> & {
 *   formRegister?: boolean,
 *   displayError?: boolean,
 *   name: string
 * }} CheckboxProps
 */

/** @param {CheckboxProps} props */
export default function Checkbox({
  className,
  formRegister = false,
  displayError = false,
  name,
  onChange,
  ...inputProps
}) {

  if (!formRegister)
    return (
      <label className={className}>
        <input
          type="checkbox"
          name={name}
          {...inputProps}
          onChange={onChange}
        />
      </label>
    );

  const { appendFields } = useFormValidation();
  const context = useFormContext();
  const { errors } = useFormState();
  const errMsg = errors[name]?.message;
  const registration = context.register(name);

  useEffect(() => appendFields([name]), []);

  return (
    <>
      <label className={className}>
        <input
          type="checkbox"
          {...registration}
          {...inputProps}
          onChange={(event) => {
            registration.onChange(event);
            onChange?.(event);
          }}
        />
      </label>
      {displayError && errMsg && <span>{errMsg}</span>}
    </>
  );
}
