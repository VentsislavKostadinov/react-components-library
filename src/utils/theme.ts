import { css } from 'styled-components'
import { poppins } from './fonts/fonts'

export const breakpoints = {
    xs: '0px',
    sm: '576px',
    md: '768px',
    lg: '992px',
    xl: '1200px',
    xxl: '1400px',
}

export const colors = {
    primary: '#0d6efd',
    secondary: '#6c757d',
    success: '#198754',
    danger: '#dc3545',
    warning: '#ffc107',
    info: '#0dcaf0',
    light: '#f8f9fa',
    dark: '#212529',
    white: '#ffffff',
    black: '#000000',
    border: '#dee2e6',
    text: '#212529',
    background: '#ffffff',
}

export const spacing = {
    xxs: '0.125rem',
    xs: '0.25rem',
    sm: '0.5rem',
    smd: '0.75rem',
    md: '1rem',
    mdl: '1.25rem',
    lg: '1.5rem',
    lgx: '1.75rem',
    xl: '2rem',
    xlx: '2.5rem',
    xxl: '3rem',
}

const typography = {
    fontFamily: 'Poppins, Helvetica, sans-serif',
    button: {
        textTransform: 'none',
    },
}

const fonts = {
    body: {
        md: {
            medium: css`
                ${poppins.medium}
                font-family: 'Poppins', Helvetica, sans-serif;
                font-style: normal;
                font-weight: 500;
                font-size: 1rem;
                letter-spacing: normal;
                line-height: 1.5;
            `,
            regular: css`
                ${poppins.regular}
                font-family: 'Poppins', Helvetica, sans-serif;
                font-style: normal;
                font-weight: 400;
                font-size: 1rem;
                letter-spacing: normal;
                line-height: 1.5;
            `,
        },
        sm: {
            medium: css`
                ${poppins.medium}
                font-family: 'Poppins', Helvetica, sans-serif;
                font-style: normal;
                font-weight: 500;
                font-size: 0.875rem;
                letter-spacing: normal;
                line-height: 1.5;
            `,
            regular: css`
                ${poppins.regular}
                font-family: 'Poppins', Helvetica, sans-serif;
                font-style: normal;
                font-weight: 400;
                font-size: 0.875rem;
                letter-spacing: normal;
                line-height: 1.5;
            `,
        },
        xs: {
            medium: css`
                ${poppins.medium}
                font-family: 'Poppins', Helvetica, sans-serif;
                font-style: normal;
                font-weight: 500;
                font-size: 0.75rem;
                letter-spacing: normal;
                line-height: 1.5;
            `,
            regular: css`
                ${poppins.regular}
                font-family: 'Poppins', Helvetica, sans-serif;
                font-style: normal;
                font-weight: 400;
                font-size: 0.75rem;
                letter-spacing: normal;
                line-height: 1.5;
            `,
        },
    },
}

const theme = {
    breakpoints: { ...breakpoints },
    colors: { ...colors },
    spacing: { ...spacing },
    typography: { ...typography },
    fonts: { ...fonts },
}

export { theme }
