import { useCallback, useState } from 'react'
import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { BSDebouncedInputField } from './BSDebouncedInputField'

const meta = {
    title: 'Components/Bootstrap/BSDebouncedInputField',
    component: BSDebouncedInputField,
    tags: ['autodocs'],
    args: {
        label: 'Search',
        onDebouncedValue: () => {},
    },
} satisfies Meta<typeof BSDebouncedInputField>

export default meta
type Story = StoryObj<typeof meta>

const DebouncedExample = (args: ComponentProps<typeof BSDebouncedInputField>) => {
    const [value, setValue] = useState<string>('')
    const { onDebouncedValue } = args
    const handleDebouncedValue = useCallback(
        (next: string) => {
            setValue(next)
            onDebouncedValue(next)
        },
        [onDebouncedValue],
    )

    return (
        <>
            <BSDebouncedInputField
                {...args}
                value={value}
                onDebouncedValue={handleDebouncedValue}
            />
            <p>Debounced value: {value}</p>
        </>
    )
}

export const Default: Story = {
    args: {
        id: 'bs-debounced-input',
        className: 'custom-input',
        'data-testid': 'bs-debounced-input',
        placeholder: 'Type here',
    },
    render: (args) => <DebouncedExample {...args} />,
}

export const SlowDebounce: Story = {
    args: { delay: 1500 },
    render: (args) => <DebouncedExample {...args} />,
}