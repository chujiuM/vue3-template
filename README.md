# Vue 3 Template Project

A modern Vue 3 project template with TypeScript, Vite, Pinia, Vue Router, and Ant Design Vue, featuring comprehensive engineering configurations.

## 技术栈

- **Vue 3** - Composition API
- **TypeScript** - Static typing
- **Vite** - Fast build tool
- **Pinia** - State management
- **Vue Router** - Client-side routing
- **Ant Design Vue** - Enterprise UI library

## 工程化配置

- **ESLint** - Code quality check
- **Prettier** - Code formatting
- **Stylelint** - CSS/SCSS linting
- **Husky** - Git hooks
- **Lint-staged** - Run lint on staged files
- **Commitizen** - Conventional commits
- **Commitlint** - Commit message validation

## 快速开始

### 安装依赖

```bash
npm install
```

### 开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产构建

```bash
npm run preview
```

## 工程化脚本

### 代码质量检查

```bash
# ESLint check and fix
npm run lint

# Stylelint check and fix
npm run stylelint

# Prettier format
npm run prettier
```

### 提交代码

```bash
# Conventional commit
npm run commit
```

## 项目结构

```
src/
├── assets/         # Static assets
├── components/     # Vue components
├── views/          # Page views
├── router/         # Router configuration
├── stores/         # Pinia stores
├── App.vue         # Root component
├── main.ts         # Entry point
└── env.d.ts        # TypeScript declarations
```

## 代码风格

- **Indentation**: 2 spaces
- **Quotes**: Single quotes
- **Semicolons**: Required
- **Trailing commas**: ES5 style
- **Line length**: 80 characters

## 提交规范

This project follows the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Commit message format

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### Types

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Changes that do not affect the meaning of the code
- **refactor**: A code change that neither fixes a bug nor adds a feature
- **perf**: A code change that improves performance
- **test**: Adding missing tests or correcting existing tests
- **chore**: Changes to the build process or auxiliary tools

## License

MIT
