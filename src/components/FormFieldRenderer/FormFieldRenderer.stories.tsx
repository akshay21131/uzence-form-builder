import React, { useState } from "react";
import FormFieldRenderer, { FieldSchema } from "./FormFieldRenderer";

export default {
  title: "Form/FormFieldRenderer",
  component: FormFieldRenderer,
};

const Wrapper = ({ schema }: { schema: FieldSchema[] }) => {
  const [values, setValues] = useState<Record<string, any>>({});

  return (
    <>
      {schema.map((field) => (
        <FormFieldRenderer
          key={field.id}
          field={field}
          value={values[field.id]}
          values={values}
          onChange={(val) =>
            setValues((prev) => ({ ...prev, [field.id]: val }))
          }
        />
      ))}
    </>
  );
};

export const BasicForm = {
  render: () => (
    <Wrapper
      schema={[
        {
          id: "name",
          type: "text",
          label: "Name",
          required: true,
          placeholder: "Enter your name",
        },
        {
          id: "subscribe",
          type: "checkbox",
          label: "Subscribe to newsletter",
        },
      ]}
    />
  ),
};

export const ConditionalField = {
  render: () => (
    <Wrapper
      schema={[
        {
          id: "subscribe",
          type: "checkbox",
          label: "Subscribe",
        },
        {
          id: "email",
          type: "text",
          label: "Email",
          placeholder: "Enter email",
          visibleWhen: { fieldId: "subscribe", equals: true },
        },
      ]}
    />
  ),
};

export const SelectField = {
  render: () => (
    <Wrapper
      schema={[
        {
          id: "country",
          type: "select",
          label: "Country",
          options: [
            { label: "India", value: "IN" },
            { label: "USA", value: "US" },
          ],
        },
      ]}
    />
  ),
};
