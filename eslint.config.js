import eslintPluginReact from 'eslint-plugin-react'
import eslintPluginReactHooks from 'eslint-plugin-react-hooks'
import eslintPluginImport from 'eslint-plugin-import'
import eslintPluginJsxA11y from 'eslint-plugin-jsx-a11y'
import eslintPluginTypescript from '@typescript-eslint/eslint-plugin'
import typescriptParser from '@typescript-eslint/parser'
import pluginNoOnlyTests from 'eslint-plugin-no-only-tests'

export default [
    {
        files: [
            'src/**/*.{js,jsx,ts,tsx}'
        ],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            parser: typescriptParser
        },
        plugins: {
            react: eslintPluginReact,
            'react-hooks': eslintPluginReactHooks,
            import: eslintPluginImport,
            'jsx-a11y': eslintPluginJsxA11y,
            typescript: eslintPluginTypescript,
            'no-only-tests': pluginNoOnlyTests,
            '@typescript-eslint': eslintPluginTypescript
        },
        rules: {
            ...eslintPluginReact.configs.recommended.rules,
            ...eslintPluginReactHooks.configs.recommended.rules,
            ...eslintPluginImport.configs.recommended.rules,
            ...eslintPluginJsxA11y.configs.recommended.rules,
            ...eslintPluginTypescript.configs.recommended.rules,
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',
            'react/react-in-jsx-scope': 'off',
            'import/named': 'off',
            'react/prop-types': 'off',
            '@typescript-eslint/no-unused-expressions': 'off',
            '@typescript-eslint/no-namespace': 'off',
            '@typescript-eslint/no-unused-vars': [
                'error',
                { ignoreRestSiblings: true },
            ],
            'no-only-tests/no-only-tests': [
                'error',
                {
                    block: ['describe', 'it', 'test', 'assert'],
                    focus: ['only', 'skip']
                },
            ],
        },
        settings: {
            react: {
                version: 'detect'
            },
            'import/resolver': {
                node: {
                    extensions: ['.js', '.jsx', '.ts', '.tsx', '.json']
                },
            },
        },
    },
]