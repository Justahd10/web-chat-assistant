import { useFormContext, useFormState } from "react-hook-form";

/**
 * @typedef {import('react').TextareaHTMLAttributes<HTMLTextAreaElement> & {
 *   formRegister?: boolean,
 *   displayError?: boolean,
 *   name: string
 * }} TextAreaProps
 */

/** @param {TextAreaProps} props */
export default function TextArea({
  children,
  className,
  formRegister = false,
  displayError = false,
  name,
  onChange,
  ...props
}) {

  if (!formRegister) {
    return (
      <label name={name} className={className}>
        <textarea {...props} onChange={onChange}>
          {children}
        </textarea>
      </label>
    );
  }

  const context = useFormContext();
  const { errors } = useFormState();
  const errMsg = errors[name]?.message;
  const registration = context.register(name);

  return (
    <>
      <label className={className}>
        <textarea
          name={name}
          {...registration}
          {...textareaProps}
          onChange={(event) => {
            registration.onChange(event);
            onChange?.(event);
          }}
        >
          {children}
        </textarea>
      </label>
      {displayError && errMsg && <span>{errMsg}</span>}
    </>
  );
}
