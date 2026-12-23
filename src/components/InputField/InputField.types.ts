import React from 'react'
import type { SvgIconComponent } from '@mui/icons-material'
import type { BaseProps } from '../../types/BaseProps'

export type InputFieldProps = BaseProps &
    React.InputHTMLAttributes<HTMLInputElement> & {
        error?: boolean
        errorText?: string
        clearInput?: () => void
        onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void
        label: string
        showLabel?: boolean
        mandatory?: boolean
        startIcon?: SvgIconComponent
        endIcon?: SvgIconComponent
        onEndIconClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
    }

export type InputContainerProps = {
    $error?: boolean
    disabled?: boolean
}
