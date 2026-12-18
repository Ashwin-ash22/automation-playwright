# automation-playwright

## Naming conventions

- Use lowercase kebab-case for directories and JavaScript files.
- Keep test and page-object directories aligned by feature:
  - `tests/<feature>/`
  - `page/<feature>/`
- Use `*.spec.js` for Playwright tests.
- Use kebab-case page-object filenames, such as `home-page.js` and `login-page.js`.
- Use lower camelCase for functions, methods, parameters, and properties.
- Use verb-first method names, such as `clickLoginButton()` and `insertEmailId()`.
- Use `Id`, `Otp`, and `Url` for acronyms in identifiers.