import type { ChangeEvent } from 'react'
import { useEffect, useState } from 'react'
import { useDebouncedInputField } from '../../../hooks/useDebouncedInputField'
import { BSInputField } from '../BSInputField'
import type { BSDebouncedInputFieldProps } from './BSDebouncedInputField.types'

export const BSDebouncedInputField = ({
    value = '',
    onDebouncedValue,
    delay,
    ...rest
}: BSDebouncedInputFieldProps) => {
    const [localValue, setLocalValue] = useState<string>(value)
    const debouncedValue = useDebouncedInputField<string>(localValue, delay)

    useEffect(() => {
        setLocalValue(value)
    }, [value])

    useEffect(() => {
        onDebouncedValue(debouncedValue)
    }, [debouncedValue, onDebouncedValue])

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        setLocalValue(event.target.value)
    }

    return (
        <BSInputField {...rest} value={localValue} onChange={handleChange} />
    )
}