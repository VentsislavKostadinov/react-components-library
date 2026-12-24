import Form from 'react-bootstrap/Form'
import type { BSInputFieldProps } from './BSInputField.types'

export const BSInputField = ({
    label,
    showLabel = true,
    mandatory,
    required,
    error,
    errorText,
    size,
    value,
    ...rest
}: BSInputFieldProps) => {
    const errorId =
        error && errorText && rest.id ? `${rest.id}-error` : undefined
    const descriptions = [rest['aria-describedby'], errorId]
        .filter(Boolean)
        .join(' ')

    return (
        <Form.Group>
            <Form.Label className="d-block">
                {showLabel && label}
                <Form.Control
                    {...rest}
                    htmlSize={size}
                    value={typeof value === 'object' ? [...value] : value}
                    required={mandatory || required}
                    aria-label={rest['aria-label'] ?? label}
                    aria-describedby={descriptions || undefined}
                    aria-invalid={error || rest['aria-invalid']}
                    isInvalid={error}
                />
                {error && errorText && (
                    <Form.Control.Feedback
                        id={errorId}
                        type="invalid"
                        role={errorId ? undefined : 'alert'}
                    >
                        {errorText}
                    </Form.Control.Feedback>
                )}
            </Form.Label>
        </Form.Group>
    )
}
