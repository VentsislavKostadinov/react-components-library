# React Components Library

The library provides Material UI components `MUIInputField` and
`MUIDebouncedInputField`, and a React-Bootstrap `BSInputField`. The previous
`InputField` and `DebouncedInputField` exports remain available as deprecated
aliases for the MUI components.

Install the package's peer dependencies, including React-Bootstrap and Bootstrap.
Import Bootstrap's stylesheet once in your application to style the Bootstrap
components:

```ts
import 'bootstrap/dist/css/bootstrap.min.css'
```

`BSInputField` supports native input attributes, labels, required fields and
validation messages. MUI-specific icon and clear-button props are not supported
by the Bootstrap field. For `BSInputField`, an `id` links validation messages to
the input; without one, validation messages are announced as alerts. All fields
forward `id`, `className`, and `data-testid` to the input. Previously, the MUI
fields applied `className` and `data-testid` to the surrounding wrapper.

`useInputDebounce(value, delay)` returns the value after it stops changing for
the specified delay, which defaults to 500 ms. It works with values of any type.

## Development

### Testing in another local repository

The target repository must be a sibling folder of this one. From this
repository, run:

```powershell
npm run test:local -- <other-repo-folder-name>
```

This builds and packs the library, then installs it in the target repository
without saving the dependency. Run the command again after making changes.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
    "$schema": "./node_modules/oxlint/configuration_schema.json",
    "plugins": ["react", "typescript", "oxc"],
    "options": {
        "typeAware": true
    },
    "rules": {
        "react/rules-of-hooks": "error",
        "react/only-export-components": [
            "warn",
            { "allowConstantExport": true }
        ]
    }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
