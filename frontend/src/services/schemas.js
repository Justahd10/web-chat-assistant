import { z } from "zod";

const schemas = {
  name: z.string().min(4, "Insira um nome válido"),
};

/** @param {string} field  */
export default function getSchemas(field){
    return field ? schemas[field] : schemas
};