<template>
  <div class="container">
    <h2>Quản lý danh mục</h2>

    <!-- Form thêm/sửa -->
    <form @submit.prevent="saveCategory">
      <input
        v-model="form.name"
        placeholder="Tên danh mục"
        required
      />
      <input
        v-model="form.description"
        placeholder="Mô tả"
      />
      <button type="submit">{{ editId ? "Cập nhật" : "Thêm mới" }}</button>
      <button v-if="editId" type="button" @click="cancelEdit" class="cancel">
        Hủy
      </button>
    </form>

    <hr />

    <!-- Danh sách -->
    <div v-if="loading">Đang tải dữ liệu...</div>
    <div v-else>
      <div v-if="categories.length === 0">Không có danh mục nào.</div>

      <ul v-else>
        <li v-for="cat in categories" :key="cat._id">
          <div>
            <strong>{{ cat.name }}</strong> — {{ cat.description }}
          </div>
          <div class="actions">
            <button @click="startEdit(cat)">Sửa</button>
            <button @click="deleteCategory(cat._id)" class="delete">Xóa</button>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import axios from "axios";
import { ref, onMounted } from "vue";

const categories = ref([]);
const loading = ref(true);

// Form thêm/sửa
const form = ref({ name: "", description: "" });
const editId = ref(null);

const fetchCategories = async () => {
  loading.value = true;
  try {
    const res = await axios.get("http://localhost:5000/api/categories");
    categories.value = res.data;
  } catch (err) {
    console.error("Lỗi khi tải danh mục:", err);
    alert("Không thể tải danh mục.");
  } finally {
    loading.value = false;
  }
};

// Lưu (thêm hoặc sửa)
const saveCategory = async () => {
  try {
    if (editId.value) {
      // Cập nhật
      await axios.put(`http://localhost:5000/api/categories/${editId.value}`, form.value);
      alert("Cập nhật danh mục thành công!");
    } else {
      // Thêm mới
      await axios.post("http://localhost:5000/api/categories", form.value);
      alert("Thêm danh mục thành công!");
    }
    await fetchCategories();
    form.value = { name: "", description: "" };
    editId.value = null;
  } catch (err) {
    console.error("Lỗi khi lưu danh mục:", err);
    alert("Không thể lưu danh mục.");
  }
};

// Bắt đầu sửa
const startEdit = (cat) => {
  form.value = { name: cat.name, description: cat.description };
  editId.value = cat._id;
};

// Hủy sửa
const cancelEdit = () => {
  form.value = { name: "", description: "" };
  editId.value = null;
};

// Xóa
const deleteCategory = async (id) => {
  if (!confirm("Bạn có chắc muốn xóa danh mục này?")) return;
  try {
    await axios.delete(`http://localhost:5000/api/categories/${id}`);
    alert("Đã xóa danh mục!");
    await fetchCategories();
  } catch (err) {
    console.error("Lỗi khi xóa:", err);
    alert("Không thể xóa danh mục.");
  }
};

onMounted(fetchCategories);
</script>

<style scoped>
.container {
  max-width: 700px;
  margin: 40px auto;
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
form {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 10px;
}
input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 6px;
}
button {
  background: #42b983;
  color: white;
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
}
button:hover {
  background: #36996e;
}
button.delete {
  background: #e74c3c;
}
button.cancel {
  background: #999;
}
ul {
  list-style: none;
  padding: 0;
}
li {
  padding: 10px;
  border-bottom: 1px solid #eee;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.actions {
  display: flex;
  gap: 10px;
}
</style>
