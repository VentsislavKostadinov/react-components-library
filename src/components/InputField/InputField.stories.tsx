import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import SearchIcon from '@mui/icons-material/Search'
import { InputField } from './InputField'

const meta = {
    title: 'Components/InputField',
    component: InputField,
    tags: ['autodocs'],
    args: {
        label: 'Label',
    },
} satisfies Meta<typeof InputField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Mandatory: Story = {
    args: { mandatory: true },
}

export const WithError: Story = {
    args: { error: true, errorText: 'This field is invalid', value: 'abc' },
}

export const Disabled: Story = {
    args: { disabled: true, value: 'Disabled value' },
}

export const WithStartAdornment: Story = {
    args: { startIcon: SearchIcon },
}

export const WithEndIcon: Story = {
    args: { endIcon: SearchIcon, onEndIconClick: () => {} },
}

export const Password: Story = {
    args: { label: 'Password', type: 'password', mandatory: true },
}

export const HiddenLabel: Story = {
    args: { showLabel: false, placeholder: 'Placeholder only' },
}

const ClearableExample = (args: React.ComponentProps<typeof InputField>) => {
    const [value, setValue] = useState('Clear me')
    return (
        <InputField
            {...args}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            clearInput={() => setValue('')}
        />
    )
}

export const Clearable: Story = {
    render: (args) => <ClearableExample {...args} />,
}
