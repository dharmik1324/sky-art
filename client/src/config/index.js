import { ChartBarStacked, Component } from "lucide-react";
import { LuBadgeCheck } from "react-icons/lu";
import { MdDashboard, MdProductionQuantityLimits } from "react-icons/md";

export const registerFormControls = [
  {
    name: "userName",
    label: "User Name",
    placeholder: "Enter your username",
    componentType: "input",
    type: "text",
  },
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const loginFormControls = [
  {
    name: "email",
    label: "Email",
    placeholder: "Enter your email",
    componentType: "input",
    type: "email",
  },
  {
    name: "password",
    label: "Password",
    placeholder: "Enter your password",
    componentType: "input",
    type: "password",
  },
];

export const adminSidebarMenuItems = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/admin/dashboard",
    icon: MdDashboard,
  },
  {
    id: "products",
    label: "Products",
    path: "/admin/products",
    icon: MdProductionQuantityLimits,
  },
  {
    id: "orders",
    label: "Orders",
    path: "/admin/orders",
    icon: LuBadgeCheck,
  },
  {
    id: "category",
    label: "Category",
    path: "/admin/categories",
    icon: ChartBarStacked,
  },
  {
    id: "brand",
    label: "Brand",
    path: "/admin/brand",
    icon: Component,
  },
];

export const addProductFormElement = [
  {
    label: "Title",
    name: "title",
    componentType: "input",
    type: "text",
    placeholder: "Enter product Title",
  },
  {
    label: "Description",
    name: "description",
    componentType: "textarea",
    placeholder: "Enter product description",
  },
  {
    label: "Category",
    name: "category",
    componentType: "select",
    options: [],
  },
  {
    label: "Brand",
    name: "brand",
    componentType: "select",
    options: [],
  },
  {
    label: "Price",
    name: "price",
    componentType: "input",
    type: "number",
    placeholder: "Enter product price",
  },
  {
    label: "Sale Price",
    name: "salePrice",
    componentType: "input",
    type: "number",
    placeholder: "Enter sale price(optional)",
  },
  {
    label: "Total Stock",
    name: "totalStock",
    componentType: "input",
    type: "number",
    placeholder: "Enter total stock",
  },
];

export const addCategoryFormData = [
  {
    label: "Category",
    name: "category",
    componentType: "input",
    type: "text",
    placeholder: "Enter category ...",
  }
];

export const addBrandFormData = [
  {
    label: "Brand",
    name: "brand",
    componentType: "input",
    type: "text",
    placeholder: "Enter brand ... ",
  }
];

export const shoppingHeaderMenuItems = [
  {
    id : "home",
    label: "Home",
    path: "/shop",
  },
  {
    id : "products",
    label: "Products",
    path: "/shop/listing",
  },
  {
    id : "68ae9cbd45b6475c72eff4b5",
    label: "Pencil",
    path: "/shop/listing",
  },
  {
    id : "68ae9d0345b6475c72eff4be",
    label: "Charcoal",
    path: "/shop/listing",
  },
  {
    id : "68ae9d2b45b6475c72eff4c8",
    label: "Brush",
    path: "/shop/listing",
  },
  {
    id : "68b1d3fce653a0f529bd09bc",
    label: "Eraser",
    path: "/shop/listing",
  },
  {
    id : "search",
    label: "Search",
    path: "/shop/search",
  },
];

export const filterOptions = {
  category: [],
  brand: []
}; 

export const sortOptions = [
  { id: "price-asc", label: "Price: Low to High" },
  { id: "price-desc", label: "Price: High to Low" },
  { id: "title-atoz", label: "Title: A to Z" },
  { id: "title-ztoa", label: "Title: Z to A" },
];

export const addressFormControls = [
  {
    name: "address",
    label: "Address",
    placeholder: "Enter your address",
    componentType: "input",
    type: "text",
  },
  {
    name: "city",
    label: "City",
    placeholder: "Enter your city",
    componentType: "input",
    type: "text",
  },
  {
    name: "pincode",
    label: "Pincode",
    placeholder: "Enter your pincode",
    componentType: "input",
    type: "text",
  },
  {
    name: "phone",
    label: "Phone",
    placeholder: "Enter your phone number",
    componentType: "input",
    type: "text",
  },
  {
    name: "notes",
    label: "Notes",
    placeholder: "Enter any additional notes",
    componentType: "textarea",
  },
];