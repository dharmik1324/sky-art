import React, { useState, Fragment, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addBrandFormData } from "@/config";
import { CommonForm } from "@/components/common/form";
import { addBrand, deleteBrand, fetchBrand  } from "@/store/admin/brands-slice";
import { Trash } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const initialFormData = { brand: "" };

export const AdminBrand = () => {
  const [formData, setFormData] = useState(initialFormData);
  const { data } = useSelector((state) => state.brand);
  const dispatch = useDispatch();
  const {toast} = useToast();

  useEffect(() => {
    dispatch(fetchBrand());
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();

    const trimmedBrand = formData.brand.trim();
    if (!trimmedBrand) {
      toast({ title: "Brand name is required.", type: "error" });
      return;
    }

    const newBrand = { name: trimmedBrand };

    try {
      await dispatch(addBrand(newBrand)).unwrap();
      toast({ title: "Brand added successfully!", type: "success" });
      setFormData(initialFormData);
    } catch (err) {
      toast({ title: err || "Failed to add brand.", type: "error" });
    }
  };

  function handleDeleteBrandItem(e, getCurrentBrandId) {
    dispatch(deleteBrand(getCurrentBrandId));
  }
  return (
    <Fragment>
      <h1 className="text-3xl font-bold mb-4">Add Brand</h1>

      <CommonForm
        onSubmit={onSubmit}
        formData={formData}
        setFormData={setFormData}
        buttonText="Add"
        formControls={addBrandFormData}
      />

      <div className="mt-6">
        {data?.length > 0 ? (
          data.map((brandItem) =>
          <div className=" gap-6 shadow-lg bg-gray-50">
            <div className="font-bold border flex justify-between border-gray-50 gap-2 p-2 rounded-md mt-4">
              <span>{brandItem.name}</span>
              <Trash onClick={() => handleDeleteBrandItem(brandItem._id)} className="cursor-pointer"/>
            </div>
          </div>)

        ) : (
          <p className="text-gray-500 mt-4">No brands added yet.</p>
        )}
      </div>
      
    </Fragment>
  );
};
