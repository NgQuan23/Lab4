<template>
    <div class="card" style="max-width:420px;margin:60px auto">
        <div class="card-title">Đăng nhập</div>
        <form @submit.prevent="login" style="display:flex;flex-direction:column;gap:12px">
            <div>
                <label>Username</label>
                <input v-model="username" placeholder="Username" required />
            </div>

            <div>
                <label>Password</label>
                <input v-model="password" type="password" placeholder="Password" required />
            </div>

            <div style="display:flex;gap:8px">
                <button type="submit" class="btn">Đăng nhập</button>
                <router-link to="/register" class="btn ghost" style="align-self:center">Đăng ký</router-link>
            </div>
        </form>
        <p class="muted" style="margin-top:10px">Bạn sẽ được chuyển sang trang quản lý sau khi đăng nhập.</p>
    </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";
import { useRouter } from "vue-router";

const router = useRouter();
const username = ref("");
const password = ref("");

const login = async () => {
    try {
        const res = await axios.post("http://localhost:5000/api/auth/login", {
        username: username.value,
        password: password.value,
        });
        localStorage.setItem("token", res.data.token);
        alert("Đăng nhập thành công!");
        router.push("/categories");
    } catch (err) {
        alert(err.response?.data?.message || "Sai tài khoản hoặc mật khẩu!");
    }
};
</script>

<style scoped>
.container {
    max-width: 400px;
    margin: 100px auto;
    text-align: center;
    background: #fff;
    padding: 20px;
    border-radius: 12px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}
input {
    display: block;
    margin: 10px auto;
    padding: 8px;
    width: 100%;
    border: 1px solid #ccc;
    border-radius: 8px;
}
button {
    padding: 8px 16px;
    background: #42b983;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
}
</style>
