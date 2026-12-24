export type DebouncedInputFieldProps<T> = Omit<
    T,
    'value' | 'defaultValue' | 'onChange'
> & {
    value?: string
    onDebouncedValue: (value: string) => void
    delay?: number
}
