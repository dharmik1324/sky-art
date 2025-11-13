const express = require("express");
const router = express.Router();
const Brand = require("../../models/Brand");
const { fetchBrandyItem, addToBrand, deleteBrandItem } = require("../../controllers/admin/brand-controller");

router.post("/add", addToBrand);
router.get("/", fetchBrandyItem);
router.delete("/:id", deleteBrandItem);
module.exports = router;