import getSchemas  from "../services/schemas.js";
import { useEffect, useReducer, createContext, useContext } from "react";
import { z } from "zod";

const FormValidationContext = createContext();

function schemaReducer(state, action) {
  const stateCopy = { ...state, fields: [...state.fields] };

  switch (action.type) {
    case "append":
      const currentFields = stateCopy.fields;

      action.fields.forEach((field) => {
        if (!currentFields.includes(field)) {
          currentFields.push(field);
        }
      });
      break;

    case "remove":
      stateCopy.fields.filter((field) => !action.fields.includes(field));
      break;

    case "schemaObj":
      return { ...state, schemaObj: action.value };
  }

  return stateCopy;
}

export function FormValidationProvider({ children }) {
  const [schema, dispatch] = useReducer(schemaReducer, {
    fields: [],
    schemaObj: z.object({}),
  });

  const appendFields = (fields) => dispatch({ type: "append", fields });
  const removeFields = (fields) => dispatch({ type: "remove", fields });

  useEffect(() => {
    dispatch({ type: "schemaObj", value: createSchema(schema.fields) });
  }, [schema.fields]);

  return (
    <FormValidationContext.Provider
      value={{
        schema,
        appendFields,
        removeFields,
      }}
    >
      {children}
    </FormValidationContext.Provider>
  );
}

function createSchema(fields) {
  const fieldSchemas = getSchemas();
  const shape = {};

  fields.forEach((field) => {
    if (fieldSchemas[field]) shape[field] = fieldSchemas[field];
  });

  let schema = z.object(shape);

  if (fields.includes("usrPassConfirm")) {
    schema = validatePassword(schema);
  }

  return schema;
}

function validatePassword(schema) {
  return schema.refine(
    (data) => {
      return data.usrPass === data.usrPassConfirm;
    },
    {
      error: "Senhas não coincidem",
    },
  );
}

export function useFormValidation() {
  const context = useContext(FormValidationContext);

  if (!context)
    throw new Error(
      "Canont use context withouht a provider: FormValidationContext",
    );

  return context;
}