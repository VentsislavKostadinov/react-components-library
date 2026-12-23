import type { BaseProps } from './BaseProps'

/**
 * A utility generic type that extends any component's props (`T`)
 * with the shared `BaseProps` type.
 *
 * Use this to automatically include common DOM-related props
 * like `className`, `id`, `data-testid` across all reusable components.
 *
 * Example"
 * ```tsx
 * type MyComponentProps = {
 * label: string
 * }
 *
 * const MyComponent: React.FC<WithBaseProps<MyComponentProps>> = ({ label, className, id, 'data-testid': dataTestId }) => {
 *     return (
 *         <div className={className} id={id} data-testid={dataTestId}>
 *             {label}
 *         </div>
 *     )
 * }
 *
 */

export type WithBaseProps<T> = T & BaseProps
