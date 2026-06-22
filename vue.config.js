const { defineConfig } = require('@vue/cli-service')
const path = require('path')

const port = process.env.port || process.env.npm_config_port || 8080

module.exports = defineConfig({
  publicPath: '/',
  devServer: {
    host: '0.0.0.0',
    port: port,
    open: true,
    client: {
      overlay: false
    },
    ...(process.env.NODE_ENV === 'development' ? {
      proxy: {
        [process.env.VUE_APP_BASE_API]: {
          target: process.env.VUE_APP_TARGET_API,
          changeOrigin: true,
          pathRewrite: {
            ['^' + process.env.VUE_APP_BASE_API]: ''
          }
        },
        // 地图服务
        [process.env.VUE_APP_MAP_API]: {
          target: process.env.VUE_APP_MAP_TARGET,
          changeOrigin: true,
          pathRewrite: {
            ["^" + process.env.VUE_APP_MAP_API]: "/iserver"
          }
        }
      }
    } : {}),
    allowedHosts: 'all'
  },
  transpileDependencies: true,
  lintOnSave: false,
  chainWebpack: config => {
    config
      .plugin('html')
      .tap(args => {
        args[0].title = process.env.VUE_APP_TITLE
        return args
      })
  },
  configureWebpack: {
    resolve: {
      alias: {
        '@': path.resolve(__dirname, 'src')
      }
    }
  }
})
