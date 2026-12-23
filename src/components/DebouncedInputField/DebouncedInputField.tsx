import React, { useCallback, useEffect, useRef, useState } from 'react'
import { InputField } from '../InputField'
import type { DebouncedInputFieldProps } from './DebouncedInputField.types'

export const DebouncedInputField = ({
    value = '',
    onDebouncedChange,
    debounceMs = 500,
    clearInput,
    ...props
}: DebouncedInputFieldProps) => {
    const [localValue, setLocalValue] = useState(value)
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(
        undefined,
    )
    const callbackRef = useRef(onDebouncedChange)

    useEffect(() => {
        callbackRef.current = onDebouncedChange
    }, [onDebouncedChange])

    // Keep the field in sync when the parent changes the value
    useEffect(() => {
        setLocalValue(value)
    }, [value])

    useEffect(() => () => clearTimeout(timeoutRef.current), [])

    const handleChange = useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            const next = event.target.value
            setLocalValue(next)
            clearTimeout(timeoutRef.current)
            timeoutRef.current = setTimeout(
                () => callbackRef.current(next),
                debounceMs,
            )
        },
        [debounceMs],
    )

    const handleClear = useCallback(() => {
        clearTimeout(timeoutRef.current)
        setLocalValue('')
        callbackRef.current('')
        clearInput?.()
    }, [clearInput])

    return (
        <InputField
            {...props}
            value={localValue}
            onChange={handleChange}
            clearInput={handleClear}
        />
    )
}
