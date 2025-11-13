const express = require("express");
const router = express.Router();
const { addToCategory, fetchCategoryItem, deleteCategoryItem } = require("../../controllers/admin/category-controller");

router.post("/add", addToCategory);
router.get("/", fetchCategoryItem);
router.delete("/category/:id", deleteCategoryItem);

module.exports = router;
