import { useState, useContext, createContext } from "react";

const FormSubmitContext = createContext();

export function FormSubmitProvider({ children }) {
  const [submitFn, setController] = useState({});

  function matchForm(keyName) {
    return Object.keys(submitFn).find(key => key === keyName);
  }

  function addFn(formKey, submitResolver) {
    setController((prev) => {
      if (!matchForm(formKey)) {
        return { ...prev, ...{ [formKey]: submitResolver } };
      }

      return prev;
    });
  }

  function deleteFn(formKey) {
    setController((prev) => {
      if (matchForm(formKey)) prev.delete(formKey);

      return prev;
    });
  }

  return (
    <FormSubmitContext
      value={{
        submitFn,
        addFn,
        deleteFn,
      }}
    >
      {children}
    </FormSubmitContext>
  );
}

export function useFormSubmit() {
  const context = useContext(FormSubmitContext);

  if (!context)
    throw Error("Canot use context without a provider: FormSubmitContext");

  return context;
}
