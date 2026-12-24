import React, { useId, useState } from 'react'
import ClearIcon from '@mui/icons-material/Clear'
import VisibilityIcon from '@mui/icons-material/Visibility'
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'
import type { MUIInputFieldProps } from './MUIInputField.types'

export const MUIInputField = ({
    error,
    errorText,
    clearInput,
    startIcon: StartIcon,
    endIcon,
    onEndIconClick,
    type,
    onChange,
    label,
    showLabel = true,
    mandatory,
    disabled,
    value,
    ...rest
}: MUIInputFieldProps) => {
    const generatedId = useId()
    const inputId = rest.id ?? generatedId
    const hasValue = value !== undefined && value !== null && value !== ''
    const showClear = Boolean(clearInput && hasValue && !disabled)
    const isPassword = type === 'password'
    const [showPassword, setShowPassword] = useState(false)
    const EndIcon =
        endIcon ??
        (isPassword
            ? showPassword
                ? VisibilityOffIcon
                : VisibilityIcon
            : undefined)
    const showEnd = showClear || Boolean(EndIcon)

    const handleEndIconClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        if (isPassword) setShowPassword((prev) => !prev)
        onEndIconClick?.(event)
    }
    const isEndIconClickable = isPassword || Boolean(onEndIconClick)

    return (
        <TextField
            id={inputId}
            label={showLabel ? label : undefined}
            value={value}
            onChange={onChange}
            error={error}
            helperText={error ? errorText : undefined}
            required={mandatory}
            disabled={disabled}
            variant="outlined"
            fullWidth
            slotProps={{
                inputLabel: {
                    sx: {
                        '& .MuiFormLabel-asterisk': { color: 'error.main' },
                    },
                },
                htmlInput: {
                    'aria-label': label,
                    ...rest,
                    id: inputId,
                    type: isPassword && showPassword ? 'text' : type,
                },
                input: {
                    startAdornment: StartIcon ? (
                        <InputAdornment position="start">
                            <StartIcon fontSize="small" />
                        </InputAdornment>
                    ) : undefined,
                    endAdornment: showEnd ? (
                        <InputAdornment position="end">
                            {clearInput && hasValue && !disabled && (
                                <IconButton
                                    aria-label="Clear input"
                                    size="small"
                                    onClick={clearInput}
                                >
                                    <ClearIcon fontSize="small" />
                                </IconButton>
                            )}
                            {EndIcon &&
                                (isEndIconClickable ? (
                                    <IconButton
                                        aria-label={
                                            isPassword
                                                ? showPassword
                                                    ? 'Hide password'
                                                    : 'Show password'
                                                : 'End icon action'
                                        }
                                        edge="end"
                                        size="small"
                                        disabled={disabled}
                                        onClick={handleEndIconClick}
                                    >
                                        <EndIcon fontSize="small" />
                                    </IconButton>
                                ) : (
                                    <EndIcon fontSize="small" />
                                ))}
                        </InputAdornment>
                    ) : undefined,
                },
            }}
        />
    )
}
