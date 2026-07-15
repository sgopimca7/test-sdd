/* eslint-disable @typescript-eslint/no-explicit-any */
import { FormControl, TextField, Typography } from '@mui/material';
import type { TextFieldProps } from '@mui/material';
import type { Control, FieldValues, Path } from 'react-hook-form';
import { Controller } from 'react-hook-form';
import { FieldErrorComponent } from '../error';

interface TextareaControlProps<TFieldValues extends FieldValues = FieldValues> {
    name: Path<TFieldValues>;
    control: Control<TFieldValues>;
    label?: string;
    placeholder?: string;
    defaultValue?: string;
    disabled?: boolean;
    rows?: number;
    minRows?: number;
    maxRows?: number;
    size?: TextFieldProps['size'];
}

const TextareaControl = <TFieldValues extends FieldValues = FieldValues>({
    name,
    control,
    label,
    placeholder,
    defaultValue = '',
    disabled = false,
    rows,
    minRows = 3,
    maxRows,
    size = 'small'
}: TextareaControlProps<TFieldValues>) => {
    return (
        <FormControl fullWidth>
            <Controller
                name={name}
                control={control}
                defaultValue={defaultValue as unknown as any}
                render={({ field, fieldState: { error } }) => (
                    <>
                        {/* ✅ Static label (no toggle) */}
                        {label && (
                            <Typography
                                variant="subtitle1"
                                sx={{ mb: 0.5, fontWeight: 500 }}
                            >
                                {label}
                            </Typography>
                        )}

                        <TextField
                            {...field}
                            multiline
                            rows={rows}
                            minRows={rows ? undefined : minRows}
                            maxRows={rows ? undefined : maxRows}
                            placeholder={placeholder}
                            disabled={disabled}
                            variant="outlined"
                            size={size}
                            autoComplete="off"
                            error={!!error}
                        />

                        {error?.message && (
                            <FieldErrorComponent message={error.message} />
                        )}
                    </>
                )}
            />
        </FormControl>
    );
};

export default TextareaControl;
