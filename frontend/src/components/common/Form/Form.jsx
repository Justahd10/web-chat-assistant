import { useFormSubmit } from "../../../contexts/FormSubmitContext.jsx";
import { useFormValidation } from "../../../contexts/FormValidationContext.jsx";
import { useForm, FormProvider, useFormState } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import "./Form.css";

/**
 * @typedef {Omit<import("react").FormHTMLAttributes<HTMLFormElement>, "onSubmit"> & {
 *   formKey: string
 * }} FormRootProps
 */

/**
 * @typedef {import("react").FieldsetHTMLAttributes<HTMLFieldSetElement> & {
 *   displayError?: boolean
 * }} FormFieldSetProps
 */

/** @param {FormRootProps} props */
function FormRoot({ children, formKey, ...formProps }) {
  const { submitFn } = useFormSubmit();
  const {
    schema: { schemaObj },
  } = useFormValidation();
  const methods = useForm({ resolver: zodResolver(schemaObj) });
  const onSubmit = (data) => submitFn[formKey](data);

  return (
    <form {...formProps} onSubmit={methods.handleSubmit(onSubmit)}>
      <FormProvider {...methods}>{children}</FormProvider>
    </form>
  );
}

/** @param {FormFieldSetProps} props */
function FormFieldSet({ children, displayError = false, ...fieldsetProps }) {
  const { errors } = useFormState();
  const err = errors[Object.keys(errors)[0]]?.message;

  return (
    <fieldset {...fieldsetProps}>
      {children}
      {displayError && err && <span>{err}</span>}
    </fieldset>
  );
}

export default {
  Root: FormRoot,
  FieldSet: FormFieldSet,
};
