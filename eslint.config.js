import js from "@eslint/js";

export default [
    {
        files: ["**/*.js", "**/*.mjs", "**/*.cjs"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
        },
    },
    js.configs.recommended,
];
