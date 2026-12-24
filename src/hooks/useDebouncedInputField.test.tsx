import { act, cleanup, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useDebouncedInputField } from './useDebouncedInputField'

const HookHarness = ({ value, delay }: { value: string; delay?: number }) => {
    const debouncedValue = useDebouncedInputField(value, delay)
    return <span>{debouncedValue}</span>
}

describe('useDebouncedInputField', () => {
    beforeEach(() => {
        vi.useFakeTimers()
    })

    afterEach(() => {
        cleanup()
        vi.useRealTimers()
    })

    it('returns the initial value immediately', async () => {
        render(<HookHarness value="initial" />)

        expect(screen.getByText('initial')).toBeTruthy()
    })

    it('updates the debounced value after the default delay', async () => {
        const { rerender } = render(<HookHarness value="initial" />)
        rerender(<HookHarness value="updated" />)

        expect(screen.getByText('initial')).toBeTruthy()

        await act(async () => {
            await vi.advanceTimersByTimeAsync(499)
        })
        expect(screen.getByText('initial')).toBeTruthy()

        await act(async () => {
            await vi.advanceTimersByTimeAsync(1)
        })
        expect(screen.getByText('updated')).toBeTruthy()
    })

    it('cancels a pending update when the value changes again', async () => {
        const { rerender } = render(<HookHarness value="initial" />)
        rerender(<HookHarness value="first" />)

        await act(async () => {
            await vi.advanceTimersByTimeAsync(250)
        })

        rerender(<HookHarness value="second" />)

        await act(async () => {
            await vi.advanceTimersByTimeAsync(499)
        })
        expect(screen.getByText('initial')).toBeTruthy()

        await act(async () => {
            await vi.advanceTimersByTimeAsync(1)
        })
        expect(screen.getByText('second')).toBeTruthy()
    })
})
