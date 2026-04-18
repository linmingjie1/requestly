module.exports = {
  apps: [
    {
      name: "@requestly/app",
      cwd: "./app",
      script: "bash",
      args: "-c 'npm run --prefix ../shared build && npx vite --host'",
      autorestart: false,
      watch: false,
    },
  ],
};
