const environment = process.env.PROXY_ENV || 'local';

const targets = {
  local: 'http://localhost:8080',
  docker: 'http://backend:8080',
}

const PROXY_CONFIG = {
  "/api": {
    "target": targets[environment],
    "secure": false,
    "changeOrigin": true,
    "pathRewrite": { "^/api": "" }
  }
}

module.exports = PROXY_CONFIG;
