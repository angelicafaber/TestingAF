# TestingAF Code Scanning Sample

This repository is an intentionally vulnerable sample used to generate GitHub code scanning output for demonstrations and testing.

The application is not intended to be run in production. It includes insecure patterns that static analysis tools such as CodeQL can identify, including unsafe command execution, path traversal, SQL string concatenation, weak randomness, and unsafe HTML rendering.

## Generate Alerts

1. Keep the repository public.
2. Push this code to the default branch.
3. Open **Settings > Code security and analysis** and confirm code scanning is enabled.
4. Open **Actions** and run the `CodeQL` workflow if it does not start automatically.
5. Review results under **Security > Code scanning**.

## Local Run

```bash
npm install
npm start
```

The app listens on `http://localhost:3000`.
