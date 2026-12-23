import { css } from 'styled-components'
import RegularWoff from './400.woff'
import RegularWoff2 from './400.woff2'
import MediumWoff from './500.woff'
import MediumWoff2 from './500.woff2'

const poppins = {
    regular: css`
        @font-face {
            font-family: 'Poppins';
            font-weight: 400;
            src:
                url(${RegularWoff2}) format('woff2'),
                url(${RegularWoff}) format('woff');
            font-weight: 400;
            font-style: normal;
        }
    `,
    medium: css`
        @font-face {
            font-family: 'Poppins';
            font-weight: 500;
            src:
                url(${MediumWoff2}) format('woff2'),
                url(${MediumWoff}) format('woff');
            font-weight: 500;
            font-style: normal;
        }
    `,
}

export { poppins }
