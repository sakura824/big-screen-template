import Vue from 'vue'
import VueRouter from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Login from '../views/Login.vue'
import realTime from '../views/realTime/index.vue'
import history from '../views/history/index.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: Login,
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    component: Dashboard,
    meta: { requiresAuth: true },
    children: [
      {
        path: '',
        redirect: 'panel1'
      },
      {
        path: 'panel1',
        name: 'Panel1',
        component: realTime,
        meta: {
          title: '模块1',
          requiresAuth: true
        }
      },
      {
        path: 'panel2',
        name: 'Panel2',
        component: history,
        meta: {
          title: '模块2',
          requiresAuth: true
        }
      }
    ]
  },
  {
    path: '*',
    redirect: '/'
  }
]

const router = new VueRouter({
  mode: 'history',
  routes
})

// 路由守卫：实现自动登录跳转逻辑
router.beforeEach((to, from, next) => {
  const hasToken = sessionStorage.getItem('token');

  // 如果目标路由不需要验证权限 (比如登录页)
  if (to.path === '/login') {
    if (hasToken) {
      // 已经登录过，直接重定向到主页
      next({ path: '/' });
    } else {
      next();
    }
  } else {
    // 目标路由需要权限验证
    if (hasToken) {
      next();
    } else {
      // 没有登录态，强制跳转到登录页
      next({ path: '/login', query: { redirect: to.fullPath } });
    }
  }
});

export default router;
