// vue.config.js  (Vue CLI)
module.exports = {
  devServer: {
    port: 8080, // optional
    proxy: {
      '/api': {
        target: 'http://localhost:5000', // backend Express kamu
        changeOrigin: true,
        // Jika backend TIDAK punya prefix /api, buka komentar baris di bawah:
        // pathRewrite: { '^/api': '' },
      },
    },
  },
};
