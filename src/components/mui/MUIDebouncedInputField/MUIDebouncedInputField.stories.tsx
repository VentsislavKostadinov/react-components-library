import React, { useCallback, useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import SearchIcon from '@mui/icons-material/Search'
import { MUIDebouncedInputField } from './MUIDebouncedInputField'

const meta = {
    title: 'Components/MUI/MUIDebouncedInputField',
    component: MUIDebouncedInputField,
    tags: ['autodocs'],
    args: {
        label: 'Search',
        delay: 500,
        onDebouncedValue: () => {},
    },
} satisfies Meta<typeof MUIDebouncedInputField>

export default meta
type Story = StoryObj<typeof meta>

const DebouncedExample = (
    args: React.ComponentProps<typeof MUIDebouncedInputField>,
) => {
    const [debounced, setDebounced] = useState<string>('')
    const { onDebouncedValue } = args
    const handleDebouncedValue = useCallback(
        (value: string) => {
            setDebounced(value)
            onDebouncedValue(value)
        },
        [onDebouncedValue],
    )
    return (
        <>
            <MUIDebouncedInputField
                {...args}
                onDebouncedValue={handleDebouncedValue}
            />
            <p>Debounced value: {debounced}</p>
        </>
    )
}

export const Default: Story = {
    args: {
        id: 'mui-debounced-input',
        className: 'custom-input',
        'data-testid': 'mui-debounced-input',
        placeholder: 'Type here',
        delay: 500,
    },
    render: (args) => <DebouncedExample {...args} />,
}

export const WithStartIcon: Story = {
    args: { startIcon: SearchIcon },
    render: (args) => <DebouncedExample {...args} />,
}

export const ClearPendingChange: Story = {
    args: { delay: 500 },
}

export const SlowDebounce: Story = {
    args: { delay: 1500 },
    render: (args) => <DebouncedExample {...args} />,
}
