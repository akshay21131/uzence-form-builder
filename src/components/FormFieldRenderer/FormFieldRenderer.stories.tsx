import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { FormFieldRenderer } from "./FormFieldRenderer";
import type { TextFieldSchema } from "./FormFieldRenderer";

const meta: Meta<typeof FormFieldRenderer> = {
  title: "Form/FormFieldRenderer",
  component: FormFieldRenderer,
};

export default meta;

type Story = StoryObj<typeof FormFieldRenderer>;

export const TextFieldExample: Story = {
  render: () => {
    const [value, setValue] = useState("");

    const field: TextFieldSchema = {
      type: "text",
      id: "name",
      label: "Name",
      placeholder: "Enter your name",
    };

    return (
      <FormFieldRenderer
        field={field}
        value={value}
        onChange={setValue}
      />
    );
  },
};
