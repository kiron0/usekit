export function packageCommands(npm: string) {
  if (npm.startsWith("npx create-")) {
    return {
      pnpm: npm.replace("npx create-", "pnpm create "),
      npm,
      yarn: npm.replace("npx create-", "yarn create "),
      bun: npm.replace("npx", "bunx --bun"),
    }
  }
  if (npm.startsWith("npx ")) {
    return {
      pnpm: npm.replace("npx", "pnpm dlx"),
      npm,
      yarn: npm.replace("npx", "yarn dlx"),
      bun: npm.replace("npx", "bunx --bun"),
    }
  }
  if (npm.startsWith("npm install ")) {
    return {
      pnpm: npm.replace("npm install", "pnpm add"),
      npm,
      yarn: npm
        .replace("npm install", "yarn add")
        .replace("yarn add -g ", "yarn global add "),
      bun: npm.replace("npm install", "bun add"),
    }
  }
  if (npm.startsWith("npm create ")) {
    return {
      pnpm: npm.replace("npm create", "pnpm create"),
      npm,
      yarn: npm.replace("npm create", "yarn create"),
      bun: npm.replace("npm create", "bun create"),
    }
  }
}
