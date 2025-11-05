import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/Login.vue";
import Register from "../views/Register.vue";
import Category from "../views/Category.vue";
import Product from "../views/Product.vue";

const routes = [
    { path: "/", redirect: "/login" },
    { path: "/login", component: Login },
    { path: "/register", component: Register },
    { path: "/products", component: Product },
    {
    path: "/categories",
    component: Category,
    meta: { requiresAuth: true }, // 👈 yêu cầu đăng nhập
    },
];


const router = createRouter({
    history: createWebHistory(),
    routes,
});

// ✅ Navigation Guard: kiểm tra đăng nhập
router.beforeEach((to, from, next) => {
    const isLoggedIn = !!localStorage.getItem("token");
    if (to.meta.requiresAuth && !isLoggedIn) {
        next("/login"); // nếu chưa đăng nhập → về login
    } else {
        next(); // cho phép đi tiếp
    }
});

export default router;
