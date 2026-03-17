import { type SchemaTypeDefinition } from "sanity";
import { film } from "./film";
import { merch } from "./merch";

export const schema: { types: SchemaTypeDefinition[] } = {
    types: [film, merch],
};
