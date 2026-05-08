const PROXY_CONFIG = [
  {
    context: ['/auth', '/users', '/products', '/orders', '/categories'],
    target: 'http://localhost:3000',
    secure: false,
    changeOrigin: true,
    logLevel: 'debug',
    bypass: function (req) {
      if (req.headers['accept'] && req.headers['accept'].includes('text/html')) {
        return '/index.html';
      }
    }
  },
];

module.exports = PROXY_CONFIG;
