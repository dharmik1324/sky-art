import { ProductImageupload } from "@/components/adimn-view/image-upload";
import { AdminProductTile } from "@/components/adimn-view/product-tile";
import { CommonForm } from "@/components/common/form";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useToast } from "@/components/ui/use-toast";
import { addProductFormElement } from "@/config";
import { fetchBrand } from "@/store/admin/brands-slice";
import { fetchCategories } from "@/store/admin/categories-slice";
import {
  addNewProduct,
  deleteProduct,
  editProduct,
  fetchAllProducts,
} from "@/store/admin/products-slice";
import { Fragment, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const initialFormData = {
  image: null,
  title: "",
  description: "",
  category: "",
  brand: "",
  price: "",
  salePrice: "",
  totalStock: "",
};

export const AdminProducts = () => {
  const [openCreateProducts, setOpentCreateProducts] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [imageFile, setImageFile] = useState(null);
  const [uploadedImageUrl, setUploadedImageUrl] = useState("");
  const [imageLoadingState, setImageLoadingState] = useState(false);
  const [currentEditedId, setCurrentEditedId] = useState(null);
  const [formFieldData, setFormFieldData] = useState(addProductFormElement);
  const { productList } = useSelector((state) => state.adminProducts);
  const categoriesData = useSelector((state) => state.category.data);
  const brandsData = useSelector((state) => state.brand.data);

  const {toast} = useToast();
  const dispatch = useDispatch();

  const onSubmit = (e) => {
    e.preventDefault();

    if (currentEditedId !== null) {
      // Edit mode
      dispatch(
        editProduct({
          id: currentEditedId,
          formData: {
            ...formData,
            image: uploadedImageUrl || formData.image,
          },
        })
      ).then((data) => {
        if (data.payload?.success) {
          dispatch(fetchAllProducts());
          setOpentCreateProducts(false);
          setFormData(initialFormData);
          setCurrentEditedId(null);
          setImageFile(null);
          setUploadedImageUrl("");
        }
      });
    } else {
      // Add mode
      dispatch(
        addNewProduct({
          ...formData,
          image: uploadedImageUrl,
        })
      ).then((data) => {
        if (data.payload?.success) {
          dispatch(fetchAllProducts());
          setOpentCreateProducts(false);
          setImageFile(null);
          setFormData(initialFormData);
          setUploadedImageUrl("");
          toast({ title: "Product Added Successfully" });
        }
      });
    }
  };
  function handleDelete(getCurrentProductId) {
    dispatch(deleteProduct(getCurrentProductId)).then((data) => {
      if (data.payload?.success) {
        dispatch(fetchAllProducts());
      }
    });
  }

  function isFormvalid() {
    return Object.keys(formData)
      .map((key) => formData[key] !== "")
      .every((item) => item);
  }

  useEffect(() => {
    dispatch(fetchAllProducts());
  }, [dispatch]);

  useEffect(() => {
    if (categoriesData.length === 0) {
      dispatch(fetchCategories());
    } else {
      const result = formFieldData.map((data) => {
        if (data.name === "category") {
          return {
            ...data,
            options: categoriesData.map((cat) => {
              return { id: cat._id, label: cat.name };
            }),
          };
        } else {
          return data;
        }
      });
      setFormFieldData(result);
    }
  }, [categoriesData]);

  //   useEffect(() => {
  //   dispatch(fetchAllProducts());
  // }, [dispatch]);

  useEffect(() => {
    if (brandsData.length === 0) {
      dispatch(fetchBrand());
    } else {
      const result = formFieldData.map((data) => {
        if (data.name === "brand") {
          return {
            ...data,
            options: brandsData.map((cat) => {
              return { id: cat._id, label: cat.name };
            }),
          };
        } else {
          return data;
        }
      });
      setFormFieldData(result);
    }
  }, [brandsData]);

  return (
    <Fragment>
      <div className="top-0 w-full flex justify-end">
        <Button
          onClick={() => setOpentCreateProducts(true)}
          className="btn cursor-pointer"
          style={{ marginBottom: "5%", background: "#11172b" }}
        >
          Add New Product
        </Button>
      </div>
      <div className="grid grid-4 md:grid-cols-3 lg:grid-cols-4 gap-[40px]">
        {productList && productList.length > 0
          ? productList.map((productItem) => (
              <AdminProductTile
                product={productItem}
                setFormData={setFormData}
                setOpenCreateProducts={setOpentCreateProducts}
                setCurrentEditedId={setCurrentEditedId}
                handleDelete={handleDelete}
              />
            ))
          : null}
      </div>
      <Sheet
        open={openCreateProducts}
        onOpenChange={() => {
          setOpentCreateProducts(false);
          setCurrentEditedId(null);
          setFormData(initialFormData);
        }}
      >
        <SheetContent side="right" className="overflow-auto bg-white">
          <SheetHeader>
            <SheetTitle>
              {currentEditedId !== null ? "Edit Product" : "Add New Product"}
            </SheetTitle>
          </SheetHeader>
          <ProductImageupload
            imageFile={imageFile}
            setImageFile={setImageFile}
            uploadedImageUrl={uploadedImageUrl}
            setUploadedImageUrl={setUploadedImageUrl}
            imageLoadingState={imageLoadingState}
            setImageLoadingState={setImageLoadingState}
            isEditMode={currentEditedId !== null}
          />
          <div className="py-6 p-5 text-2xl ">
            <CommonForm
              onSubmit={onSubmit}
              formData={formData}
              setFormData={setFormData}
              buttonText={currentEditedId !== null ? "Edit" : "Add"}
              formControls={formFieldData}
            />
          </div>
        </SheetContent>
      </Sheet>
    </Fragment>
  );
};
