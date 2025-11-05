<template>
    <header class="navbar">
        <div class="container nav-inner">
            <div class="nav-left">
                <div class="brand">My Shop</div>
                <nav class="nav-links" aria-label="main navigation">
                    <router-link to="/categories">Danh mục</router-link>
                    <router-link to="/products">Sản phẩm</router-link>
                </nav>
            </div>

            <div class="nav-actions">
                <button v-if="!isAuth" class="btn ghost" @click="goLogin">Đăng nhập</button>
                <button v-if="isAuth" class="btn" @click="logout">Đăng xuất</button>
                <button class="mobile-toggle" @click="toggleMobile">☰</button>
            </div>
        </div>

        <!-- Mobile menu (simple) -->
        <div v-if="mobileOpen" class="container card" style="margin-top:12px">
            <div style="display:flex;flex-direction:column;gap:8px">
                <router-link to="/categories" @click.native="closeMobile">Danh mục</router-link>
                <router-link to="/products" @click.native="closeMobile">Sản phẩm</router-link>
                <div style="display:flex;gap:8px;margin-top:6px">
                    <button v-if="!isAuth" class="btn ghost" @click="goLogin">Đăng nhập</button>
                    <button v-if="isAuth" class="btn" @click="logout">Đăng xuất</button>
                </div>
            </div>
        </div>
    </header>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";

const router = useRouter();
const mobileOpen = ref(false);

const isAuth = computed(() => !!localStorage.getItem("token"));

const toggleMobile = () => (mobileOpen.value = !mobileOpen.value);
const closeMobile = () => (mobileOpen.value = false);

const logout = () => {
    localStorage.removeItem("token");
    closeMobile();
    router.push("/login");
};

const goLogin = () => {
    closeMobile();
    router.push("/login");
};
</script>

<style scoped>
/* component relies on global classes defined in main.css; local overrides here if needed */
.mobile-toggle{border:0;background:transparent;color:white}
</style>
