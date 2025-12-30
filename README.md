# File Extension Enforcer

Maintain project consistency by strictly enforcing allowed or disallowed file extensions in your repository. Perfect for migrations (e.g., stop adding `.js` files when moving to `.ts`).

## Features

-   **Blacklist/Whitelist**: Block specific extensions or only allow specific ones.
-   **Path Filtering**: Only enforce rules in specific directories.
-   **Fail Build**: Automatically fails CI if rules are violated.

## Usage

Create a workflow file (e.g., `.github/workflows/extension-enforce.yml`):

```yaml
name: Check Extensions
on: [pull_request]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Enforce Extensions
        uses: ./
        with:
          token: ${{ secrets.GITHUB_TOKEN }}
          extensions: '.js,.jsx' # Comma separated
          mode: 'blacklist' # or 'whitelist'
          path_pattern: 'src/**' # Only check src folder
```

## Inputs

| Input | Description | Default |
| :--- | :--- | :--- |
| `token` | GITHUB_TOKEN | `${{ github.token }}` |
| `extensions` | Comma-separated list of extensions (e.g. .js,.ts) | `` |
| `mode` | `blacklist` or `whitelist` | `blacklist` |
| `path_pattern` | Glob pattern to filter files | `**` |

## Contact

Developed for Anunzio International by Anzul Aqeel.
Contact +971545822608 or +971585515742.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


---
### 🔗 Part of the "Ultimate Utility Toolkit"
This tool is part of the **[Anunzio International Utility Toolkit](https://github.com/anzulaqeel-anunzio/ultimate-utility-toolkit)**.
Check out the full collection of **180+ developer tools, scripts, and templates** in the master repository.

Developed for Anunzio International by Anzul Aqeel.
