const Brand = require("../../models/Brand");

const addToBrand = async (req, res) => {
    try {
        const { name } = req.body;
        const checkBrand = await Brand.findOne({name});
        if (checkBrand) 
            return res.status(400).json({
                success: false,
                message: name + " already existing in database! please try with another Brand Name"
            });
            const brand = new Brand({name});
            await brand.save();
            res.status(201).json(brand);
    } catch (error) {
        console.log("error", error);
        res.status(400).json({ message: error.message });
    }
};

const fetchBrandyItem = async (req, res) => {
    try {
        const brand = await Brand.find();
        res.json(brand);
    } catch (error) {
        res.status(500).json({message: error.message});
    }
};

const deleteBrandItem = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedBrand = await Brand.findByIdAndDelete(id);

    if (!deletedBrand) {
      return res.status(404).json({
        success: false,
        message: "Category not found with ID: " + id,
      });
    }

    res.status(200).json({
      success: true,
      message: "Category deleted successfully.",
      data: deletedBrand,
    });
  } catch (error) {
    console.error("Delete error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};


module.exports = { addToBrand, fetchBrandyItem, deleteBrandItem };
