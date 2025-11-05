<template>
  <div class="container">
    <h2>Product List</h2>

    <!-- Form thêm/sửa sản phẩm -->
    <form @submit.prevent="handleSubmit" class="product-form">
      <input v-model="form.name" placeholder="Name" required />
      <input v-model.number="form.price" placeholder="Price" type="number" required />
      <input v-model="form.image" placeholder="Image URL" required />

      <select v-model="form.category" required>
        <option value="">-- Select Category --</option>
        <option v-for="c in categories" :key="c._id" :value="c._id">
          {{ c.name }}
        </option>
      </select>

      <button type="submit">{{ editingId ? "Update" : "Add" }} Product</button>
      <button v-if="editingId" type="button" @click="cancelEdit">Cancel</button>
    </form>

    <!-- Danh sách sản phẩm -->
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
          <th>Category</th>
          <th>Image</th>
          <th>Menu</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in products" :key="p._id">
          <td>{{ p.name }}</td>
          <td>${{ p.price }}</td>
          <td>{{ p.category?.name || "Unknown" }}</td>
          <td><img :src="p.image" alt="" class="product-img" /></td>
          <td>
            <button class="edit-btn" @click="editProduct(p)">EDIT</button>
            <button class="delete-btn" @click="deleteProduct(p._id)">DELETE</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import axios from "axios";
import { ref, onMounted } from "vue";

const products = ref([]);
const categories = ref([]);
const form = ref({ name: "", price: "", image: "", category: "" });
const editingId = ref(null);

const fetchProducts = async () => {
  const res = await axios.get("http://localhost:5000/api/products");
  products.value = res.data;
};

const fetchCategories = async () => {
  const res = await axios.get("http://localhost:5000/api/categories");
  categories.value = res.data;
};

// 🟢 Thêm hoặc cập nhật sản phẩm
const handleSubmit = async () => {
  try {
    if (editingId.value) {
      // Cập nhật
      await axios.put(`http://localhost:5000/api/products/${editingId.value}`, form.value);
      alert("Product updated!");
    } else {
      // Thêm mới
      await axios.post("http://localhost:5000/api/products", form.value);
      alert("Product added!");
    }
    form.value = { name: "", price: "", image: "", category: "" };
    editingId.value = null;
    await fetchProducts();
  } catch (err) {
    alert("Error: " + (err.response?.data?.message || err.message));
  }
};

// ✏️ Chọn sản phẩm để sửa
const editProduct = (p) => {
  editingId.value = p._id;
  form.value = {
    name: p.name,
    price: p.price,
    image: p.image,
    category: p.category?._id || p.category,
  };
};

// ❌ Hủy chỉnh sửa
const cancelEdit = () => {
  editingId.value = null;
  form.value = { name: "", price: "", image: "", category: "" };
};

// ❌ Xóa sản phẩm
const deleteProduct = async (id) => {
  if (!confirm("Are you sure you want to delete this product?")) return;
  await axios.delete(`http://localhost:5000/api/products/${id}`);
  await fetchProducts();
};

onMounted(() => {
  fetchProducts();
  fetchCategories();
});
</script>

<style scoped>
.container {
  max-width: 900px;
  margin: 50px auto;
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

h2 {
  text-align: center;
  color: #42b983;
  margin-bottom: 20px;
}

.product-form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  margin-bottom: 20px;
}

.product-form input,
.product-form select {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 6px;
}

button {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

button[type="submit"] {
  background-color: #42b983;
  color: white;
}

.edit-btn {
  background-color: #007bff;
  color: white;
  margin-right: 5px;
}

.delete-btn {
  background-color: #ff4d4d;
  color: white;
}

.product-img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 6px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  border-bottom: 1px solid #eee;
  padding: 10px;
  text-align: center;
}
</style>
