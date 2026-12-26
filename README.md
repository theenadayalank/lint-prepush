# lint-prepush: Automate Code Quality Before Every Push 🚀

**lint-prepush** ensures that linters are automatically run on committed files before you push to a remote, maintaining code quality and consistency within teams.

## ⚙️ Prerequisites

Make sure you have:

- **Node.js** `>=24.0.0` (LTS recommended) – [Download Node.js](https://nodejs.org/)
- **Git Hook Manager** – [Husky](https://github.com/typicode/husky) is recommended to integrate with your Git hooks

## 🚀 Installation

### Using npm

```bash
npm install --save-dev lint-prepush
```

### Using yarn

```bash
yarn add --dev lint-prepush
```

### Using pnpm

```bash
pnpm add --save-dev lint-prepush
```

### Setting up the pre-push hook

If you use [Husky](https://github.com/typicode/husky), set it up once and then add a pre-push hook so **lint-prepush** runs before each push:

```bash
npx husky init
echo "npx lint-prepush" > .husky/pre-push
```

`husky init` also creates a `.husky/pre-commit` hook that runs your tests. Delete it if you don't need it.

## 🛠️ Configuration

Once installed, configure **lint-prepush** to check specific file types before pushing. Use a `"lint-prepush"` key in `package.json`, or any config file in your project root that [cosmiconfig supports](https://github.com/cosmiconfig/cosmiconfig#cosmiconfig) for the name `lint-prepush`, such as `.lint-prepushrc`.

### Basic Example: Lint JavaScript Files with ESLint

```json
"lint-prepush": {
  "base": "main",
  "tasks": {
    "*.js": [
      "eslint"
    ]
  }
}
```

This ensures that **eslint** runs on all `.js` files in your commit, blocking pushes if any errors are found.

**Supported patterns:** any file type, e.g. `*.js`, `*.{js,ts}`, `*.js,*.ts`, `src/**/*.ts`, `*.js,!*.test.js`. See [micromatch's matching features](https://github.com/micromatch/micromatch#matching-features) for the full syntax. Nested braces are not supported.

### ⚡ Concurrent Task Execution

You can run multiple tasks simultaneously on the same file type for faster processing:

```json
"lint-prepush": {
  "tasks": {
    "*.js": {
      "concurrent": ["eslint", "jest"]
    }
  }
}
```

### 📢 Verbose Logging

Want more details during the lint process? Enable verbose mode:

```json
"lint-prepush": {
  "verbose": true,
  "tasks": { ... }
}
```

This will log every step in the process, even when there are no errors.

## 🎯 How It Works

- **Hooks into Git's Pre-Push**: By using [Husky](https://github.com/typicode/husky), **lint-prepush** leverages Git hooks to automatically run specified tasks on your code before it leaves your local environment.
- **Ensures Code Quality**: Stop bad code from being pushed by enforcing linting standards.
- **Faster Feedback**: Concurrent task execution helps you catch problems quickly, reducing the time spent in code review.

## 🤝 Acknowledgments

This project draws inspiration from:

- [Husky](https://github.com/typicode/husky) for handling Git hooks
- [Lint-staged](https://github.com/okonet/lint-staged) for ideas on managing tasks effectively

We appreciate the efforts of these projects!

## 🔑 Keywords

- lint
- lint-prepush
- prepush
- husky
- linter
- git
- hooks

## 📜 License

This project is licensed under the [MIT License](https://opensource.org/licenses/MIT).
