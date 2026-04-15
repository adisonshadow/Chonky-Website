const path = require('node:path');
const { defineConfig } = require('vite');
const react = require('@vitejs/plugin-react');
const { chonkyVitePlugin } = require('@chonkylang/vite-plugin');

const projectRoot = __dirname;

module.exports = defineConfig({
  plugins: [chonkyVitePlugin({ projectRoot }), react()],
  root: projectRoot,
});
