import React, { useState, Fragment, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addCategoryFormData } from "@/config";
import { CommonForm } from "@/components/common/form";
import { addCategory, deleteCategory, fetchCategories } from "@/store/admin/categories-slice";
import { Trash } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const initialFormData = { category: "" };

export const AdminCategory = () => {
  const [formData, setFormData] = useState(initialFormData);
  const { data } = useSelector((state) => state.category);
  const dispatch = useDispatch();
  const {toast} = useToast();

  useEffect(() => {
    dispatch(fetchCategories());
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();

    const trimmedCategory = formData.category.trim();
    if (!trimmedCategory) {
      toast({ title: "Category name is required.", type: "error" });
      return;
    }

    const newCategory = { name: trimmedCategory };

    try {
      await dispatch(addCategory(newCategory)).unwrap();
      toast({ title: "Category added successfully!", type: "success" });
      setFormData(initialFormData);
    } catch (err) {
      toast({ title: err || "Failed to add category.", type: "error" });
    }
  };

  function handleDeleteCategory(getCurrentCategoryId) {
    dispatch(deleteCategory(getCurrentCategoryId));
  }
  
  return (
    <Fragment>
      <h1 className="text-3xl font-bold mb-4">Add Category</h1>

      <CommonForm
        onSubmit={onSubmit}
        formData={formData}
        setFormData={setFormData}
        buttonText="Add"
        formControls={addCategoryFormData}
      />

      <div className="mt-2">
        {data?.length > 0 ? (
          data.map((categoryItem) =>
          <div className="gap-4 shadow-lg bg-gray-50">
            <div className="font-bold border flex justify-between border-gray-50 gap-2 p-2 rounded-md mt-4">
            <span>{categoryItem.name}</span>
            <Trash onClick={() => handleDeleteCategory(categoryItem._id)} className="cursor-pointer" />
            </div>
          </div>)

        ) : (
          <p className="text-gray-500 mt-4">No categories added yet.</p>
        )}
      </div>
      
    </Fragment>
  );
};
