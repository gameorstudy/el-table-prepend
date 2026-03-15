// webpack.config.js
const path = require('path');
const VueLoaderPlugin = require('vue-loader/lib/plugin');
const TerserPlugin = require('terser-webpack-plugin');

// 基础配置
const baseConfig = {
  mode: 'production',
  entry: './packages/table/index.js',
  resolve: {
    extensions: ['.js', '.vue']
  },
  externals: [
    'vue',
    /^throttle-debounce(\/debounce)?$/,
    /^element-ui(\/|$)/
  ],
  module: {
    rules: [
      {
        test: /\.jsx?$/,
        include: process.cwd(),
        loader: 'babel-loader'
      },
      {
        test: /\.vue$/,
        loader: 'vue-loader',
        options: {
          compilerOptions: {
            preserveWhitespace: false
          }
        }
      }
    ]
  },
  plugins: [
    new VueLoaderPlugin(),
  ],
  optimization: {
    minimizer: [
      new TerserPlugin({
        terserOptions: {
          output: {
            comments: false
          }
        }
      })
    ]
  },
  performance: {
    hints: false
  },
  stats: {
    children: false,
    modules: false
  }
};

// 导出多个配置
module.exports = [
  // CommonJS 版本
  {
    ...baseConfig,
    output: {
      path: path.resolve(__dirname, 'lib'),
      filename: 'el-table-prepend.common.js',
      libraryTarget: 'commonjs2',
      library: 'ElTablePrepend',
      libraryExport: 'default'
    }
  },
  // UMD 版本
  {
    ...baseConfig,
    output: {
      path: path.resolve(__dirname, 'lib'),
      filename: 'index.js',
      libraryTarget: 'umd',
      library: 'ElTablePrepend',
      libraryExport: 'default',
      globalObject: 'typeof self !== \'undefined\' ? self : this'  // 兼容不同环境
    }
  }
];