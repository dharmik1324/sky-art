const Categories = require("../../models/Categories");

const addToCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const checkCategory = await Categories.findOne({ name });
    if (checkCategory)
      return res.status(400).json({
        success: false,
        message:
          name +
          "already existing in database! please try with another Category",
      });
    const category = new Categories({ name });
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    console.log("error", error);
    res.status(400).json({ message: error.message });
  }
};

const fetchCategoryItem = async (req, res) => {
  try {
    const categories = await Categories.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteCategoryItem = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedCategory = await Categories.findByIdAndDelete(id);

    if (!deletedCategory) {
      return res.status(404).json({
        success: false,
        message: "Category not found with ID: " + id,
      });
    }

    res.status(200).json({
      success: true,
      message: "Category deleted successfully.",
      data: deletedCategory,
    });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};


module.exports = { addToCategory, fetchCategoryItem, deleteCategoryItem };
