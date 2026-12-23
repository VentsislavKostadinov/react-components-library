import type { InputFieldProps } from '../InputField/InputField.types'

export type DebouncedInputFieldProps = Omit<
    InputFieldProps,
    'value' | 'defaultValue' | 'onChange'
> & {
    value?: string
    onDebouncedChange: (value: string) => void
    debounceMs?: number
}
