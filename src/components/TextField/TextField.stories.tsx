import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { TextField } from "./TextField";

const meta: Meta<typeof TextField> = {
  title: "Form/TextField",
  component: TextField,
};

export default meta;

type Story = StoryObj<typeof TextField>;

export const Default: Story = {
  render: () => {
    const [value, setValue] = useState("");

    return (
      <TextField
        id="name"
        label="Name"
        value={value}
        placeholder="Enter your name"
        onChange={setValue}
      />
    );
  },
};

export const WithError: Story = {
  render: () => {
    const [value, setValue] = useState("");

    return (
      <TextField
        id="name"
        label="Name"
        value={value}
        placeholder="Enter your name"
        error="Name is required"
        onChange={setValue}
      />
    );
  },
};
