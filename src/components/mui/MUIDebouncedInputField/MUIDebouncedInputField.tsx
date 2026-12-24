import type React from 'react'
import { useEffect, useState } from 'react'
import { useDebouncedInputField } from '../../../hooks/useDebouncedInputField'
import { MUIInputField } from '../MUIInputField'
import type { MUIDebouncedInputFieldProps } from './MUIDebouncedInputField.types'

export const MUIDebouncedInputField = ({
    value = '',
    onDebouncedValue,
    delay,
    clearInput,
    ...rest
}: MUIDebouncedInputFieldProps) => {
    const [localValue, setLocalValue] = useState<string>(value)
    const debouncedValue = useDebouncedInputField<string>(localValue, delay)

    useEffect(() => {
        setLocalValue(value)
    }, [value])

    useEffect(() => {
        onDebouncedValue(debouncedValue)
    }, [debouncedValue, onDebouncedValue])

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setLocalValue(event.target.value)
    }

    const handleClear = () => {
        setLocalValue('')
        clearInput?.()
    }

    return (
        <MUIInputField
            {...rest}
            value={localValue}
            onChange={handleChange}
            clearInput={handleClear}
        />
    )
}
