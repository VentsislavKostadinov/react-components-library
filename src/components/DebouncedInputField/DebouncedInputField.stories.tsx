import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import SearchIcon from '@mui/icons-material/Search'
import { DebouncedInputField } from './DebouncedInputField'

const meta = {
    title: 'Components/DebouncedInputField',
    component: DebouncedInputField,
    tags: ['autodocs'],
    args: {
        label: 'Search',
        debounceMs: 500,
        onDebouncedChange: () => {},
    },
} satisfies Meta<typeof DebouncedInputField>

export default meta
type Story = StoryObj<typeof meta>

const DebouncedExample = (
    args: React.ComponentProps<typeof DebouncedInputField>,
) => {
    const [debounced, setDebounced] = useState('')
    return (
        <>
            <DebouncedInputField
                {...args}
                onDebouncedChange={(value) => {
                    setDebounced(value)
                    args.onDebouncedChange(value)
                }}
            />
            <p>Debounced value: {debounced}</p>
        </>
    )
}

export const Default: Story = {
    render: (args) => <DebouncedExample {...args} />,
}

export const WithStartIcon: Story = {
    args: { startIcon: SearchIcon },
    render: (args) => <DebouncedExample {...args} />,
}

export const SlowDebounce: Story = {
    args: { debounceMs: 1500 },
    render: (args) => <DebouncedExample {...args} />,
}
