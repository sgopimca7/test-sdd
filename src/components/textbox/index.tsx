import React from "react";
import { FormControl, TextField } from "@mui/material";
import type { TextFieldProps } from "@mui/material";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
  type PathValue,
} from "react-hook-form";

import { FieldErrorComponent } from "../error";
import styles from "./index.module.css";

interface TextBoxControlProps<TFieldValues extends FieldValues = FieldValues> {
  label?: string;
  placeholder?: string;
  control: Control<TFieldValues>;
  name: Path<TFieldValues>;
  type?: "text" | "email" | "number" | "color" | "password";
  defaultValue?: PathValue<TFieldValues, Path<TFieldValues>>;
  endAdornment?: React.ReactNode;
  insetLabel?: boolean;
  disabled?: boolean;
  size?: TextFieldProps["size"];
  readOnly?: boolean;
}

const TextBoxControl = <TFieldValues extends FieldValues = FieldValues>({
  label,
  name,
  placeholder,
  control,
  type = "text",
  defaultValue,
  endAdornment = null,
  disabled = false,
  size = "small",
  readOnly = false,
}: TextBoxControlProps<TFieldValues>) => {
  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const invalidKeys = ["ArrowUp", "ArrowDown"];

    if (invalidKeys.includes(e.key)) {
      e.preventDefault();
    }

    if (type === "number" && (e.key === "e" || e.key === "E")) {
      e.preventDefault();
    }
  };

  return (
    <FormControl fullWidth>
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        render={({ field, fieldState: { error } }) => (
          <>
            <TextField
              {...field}
              onKeyDown={onKeyDown}
              type={type}
              disabled={disabled}
              variant="outlined"
              label={label}
              size={size}
              autoComplete="off"
              className={styles.textField}
              error={!!error}
              placeholder={placeholder ?? ""}
              slotProps={{
                input: {
                  readOnly,
                  endAdornment,
                },
              }}
            />

            {error?.message && <FieldErrorComponent message={error.message} />}
          </>
        )}
      />
    </FormControl>
  );
};

export default TextBoxControl;
