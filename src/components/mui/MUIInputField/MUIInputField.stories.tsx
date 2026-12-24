import React, { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import SearchIcon from '@mui/icons-material/Search'
import { MUIInputField } from './MUIInputField'

const meta = {
    title: 'Components/MUI/MUIInputField',
    component: MUIInputField,
    tags: ['autodocs'],
    args: {
        label: 'Label',
    },
} satisfies Meta<typeof MUIInputField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    args: {
        id: 'mui-input',
        className: 'custom-input',
        'data-testid': 'mui-input',
        placeholder: 'Type here',
    },
}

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

const ClearableExample = (args: React.ComponentProps<typeof MUIInputField>) => {
    const [value, setValue] = useState('Clear me')
    return (
        <MUIInputField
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
