module.exports = {
  plugins: [
    'transform-vue-jsx',  // 转换 Vue JSX
    ['module-resolver', {
      alias: {
        'element-ui/src': 'element-ui/lib'
      }
    }]
  ]
};