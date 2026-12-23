module.exports = {
  lintOnSave: false,
  configureWebpack: {
    module: {
      rules: [
        {
          test: /node_modules[\\/]vue-router[\\/]dist[\\/]vue-router\.mjs$/u,
          sideEffects: true,
        },
      ],
    },
  },
};
