export default { build: { target: 'es2022', chunkSizeWarningLimit: 900, assetsInlineLimit: 0 }, server: { proxy: { '/api': 'http://127.0.0.1:8787' } } };
