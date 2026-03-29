import ElTablePrepend from './src/table';

// 为组件提供 install 方法
ElTablePrepend.install = function(Vue) {
  Vue.component(ElTablePrepend.name, ElTablePrepend)
}

export default ElTablePrepend;
