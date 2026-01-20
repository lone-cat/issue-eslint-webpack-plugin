const eslint = require("@eslint/js");
const globals = require("globals");
const tseslint = require("typescript-eslint");
const pluginReact = require("eslint-plugin-react");
const pluginReactHooks = require("eslint-plugin-react-hooks");
const { defineConfig } = require("eslint/config");

module.exports = defineConfig([
    {
        extends: [
            eslint.configs.recommended,
            tseslint.configs.recommended,
            pluginReact.configs.flat.recommended,
            pluginReactHooks.configs.flat.recommended
        ],
        files: [ "src/**/*.{js,mjs,cjs,jsx,ts,mts,cts,tsx}" ],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node
            }
        },
        settings: {
            react: {
                version: "detect",
            },
        },
        rules: {
            "@typescript-eslint/no-unused-vars": "off",
            "@typescript-eslint/ban-ts-comment": "warn",
            "@typescript-eslint/no-explicit-any": "warn",
            "react-hooks/exhaustive-deps": "off",
            "no-control-regex": "off",
            "no-useless-escape": "off",
            "react-hooks/preserve-manual-memoization": "off",
        }
    },
    {
        files: [ "src/**/*.{js,mjs,cjs,jsx}" ],
        extends: [ tseslint.configs.disableTypeChecked ],
    },
]);
