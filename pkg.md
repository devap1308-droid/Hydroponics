# pkg.bat

`pkg.bat` is a Windows command-line wrapper for executing npm commands inside the Docker container.

It allows npm operations to be performed from the host terminal without requiring a local Node.js or npm installation.

## Commands

| Command | Description |
|---|---|
| `pkg start` | Starts Docker Compose Watch. |
| `pkg stop` | Stops and removes the Compose containers. |
| `pkg install <package>` | Installs an npm package inside the container. |
| `pkg uninstall <package>` | Uninstalls an npm package inside the container. |
| `pkg audit` | Checks dependencies for known vulnerabilities. |
| `pkg audit fix` | Attempts to fix dependency vulnerabilities. |

Additional npm arguments and flags can be passed through the wrapper.

## How it works

1. Changes to the project directory containing `pkg.bat`.
2. Checks whether the Docker daemon is available.
3. Starts or stops the Compose environment when requested.
4. For npm commands, checks whether the configured service is running.
5. Executes the requested npm command inside the container.
6. Synchronizes `package.json` and `package-lock.json` back to the host after successful package modifications.

## Package synchronization

The wrapper synchronizes package manifests after:

- `npm install`
- `npm uninstall`
- `npm audit fix`

This keeps the host-side project files updated while npm and its dependencies remain inside the container.

## Requirements

- Docker Desktop or a compatible Docker Engine.
- Docker Compose.
- A running Compose service for npm operations.
- `pkg.bat` located alongside the Compose configuration.

## Notes

- `pkg start` runs Docker Compose Watch in the foreground. Press `Ctrl+C` to stop the watch process.
- `pkg stop` runs `docker compose down`.
- npm commands require the configured container service to already be running.
- Failed npm commands do not trigger package-file synchronization.
- `pkg.bat` is intended for Windows environments.