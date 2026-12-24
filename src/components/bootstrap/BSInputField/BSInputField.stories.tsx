import { useState } from 'react'
import type { ComponentProps } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useDebouncedInputField } from '../../../hooks/useDebouncedInputField'
import { BSInputField } from './BSInputField'

const meta = {
    title: 'Components/Bootstrap/BSInputField',
    component: BSInputField,
    tags: ['autodocs'],
    args: { id: 'bootstrap-input', label: 'Label' },
} satisfies Meta<typeof BSInputField>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
    args: {
        id: 'bootstrap-input',
        className: 'custom-input',
        'data-testid': 'bootstrap-input',
        placeholder: 'Type here',
    },
}
export const Mandatory: Story = {
    args: { mandatory: true },
}
export const WithError: Story = {
    args: {
        id: 'invalid-input',
        error: true,
        errorText: 'This field is invalid',
        value: 'abc',
        readOnly: true,
        'aria-describedby': 'additional-description',
    },
    render: (args) => (
        <>
            <p id="additional-description">Additional description</p>
            <BSInputField {...args} />
        </>
    ),
}
export const Disabled: Story = {
    args: { disabled: true, value: 'Disabled value' },
}
export const HiddenLabel: Story = {
    args: { showLabel: false, placeholder: 'Placeholder only' },
}

const DebouncedExample = (args: ComponentProps<typeof BSInputField>) => {
    const [value, setValue] = useState<string>('')
    const debouncedValue = useDebouncedInputField<string>(value)

    return (
        <>
            <BSInputField
                {...args}
                value={value}
                onChange={(event) => setValue(event.target.value)}
            />
            <button type="button" onClick={() => setValue('')}>
                Clear
            </button>
            <p data-testid="debounced-value">{debouncedValue}</p>
        </>
    )
}

export const Debounced: Story = {
    render: (args) => <DebouncedExample {...args} />,
}
