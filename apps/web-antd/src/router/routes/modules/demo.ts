import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    meta: {
      icon: 'lucide:layout-list',
      order: 99,
      title: '示例',
    },
    name: 'Demo',
    path: '/demo',
    children: [
      {
        name: 'FormExample',
        path: '/demo/form-example',
        component: () => import('#/views/demo/form-example/index.vue'),
        meta: {
          icon: 'lucide:file-text',
          title: '表单示例',
        },
      },
    ],
  },
];

export default routes;
