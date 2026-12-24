import type { InputHTMLAttributes } from 'react'
import type { WithBaseProps } from '../../../types/WithBaseProps'

export type BSInputFieldProps = WithBaseProps<
    InputHTMLAttributes<HTMLInputElement> & {
        label: string
        showLabel?: boolean
        mandatory?: boolean
        error?: boolean
        errorText?: string
    }
>
