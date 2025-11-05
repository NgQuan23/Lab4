// routes/productRoutes.js
import express from "express";
import Product from "../models/productModel.js";

const router = express.Router();

// 📦 Lấy tất cả sản phẩm (kèm tên category)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().populate("category", "name"); // ✅ chỉ lấy field name
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ➕ Thêm sản phẩm mới
router.post("/", async (req, res) => {
  try {
    const newProduct = new Product(req.body);
    await newProduct.save();
    // Sau khi thêm xong, populate luôn để trả về đầy đủ thông tin
    const populated = await newProduct.populate("category", "name");
    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✏️ Cập nhật sản phẩm
router.put("/:id", async (req, res) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true })
      .populate("category", "name");
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ❌ Xóa sản phẩm
router.delete("/:id", async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
