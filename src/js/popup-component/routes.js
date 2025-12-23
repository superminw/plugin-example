import {createRouter, createWebHashHistory} from 'vue-router'

const routes = [
    {
        path: '/redirectUrl',
        name: 'redirectUrl',
        component: () => import("../../components/redirectUrl.vue"),
    }
]

const router = createRouter({
    history: createWebHashHistory(),
    routes
})

router.beforeEach((to, from, next) => {
    next()
});

export default router