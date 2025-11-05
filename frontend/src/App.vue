<template>
  <div id="app">
    <!-- Navbar ẩn ở trang login/register -->
    <Navbar v-if="showNavbar" />

    <main class="app-main">
      <div class="container">
        <router-view />
      </div>
    </main>

    <footer class="app-footer">
      <div class="container">
        <div>© {{ new Date().getFullYear() }} My Shop • Built with Vue 3</div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import Navbar from "./components/Navbar.vue";

const route = useRoute();
const hideOn = ["/login", "/register"];
const showNavbar = computed(() => !hideOn.includes(route.path));
</script>

<style>
/* small page-level adjustments handled in global CSS */
</style>
