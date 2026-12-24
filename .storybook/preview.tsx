/// <reference types="vite/client" />

import { definePreview } from '@storybook/react-vite'
import addonA11y from '@storybook/addon-a11y'
import addonDocs from '@storybook/addon-docs'
import 'bootstrap/dist/css/bootstrap.min.css'

const preview = definePreview({
    addons: [addonA11y(), addonDocs()],
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
})

export default preview
