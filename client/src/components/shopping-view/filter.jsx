import { useEffect, useState, Fragment } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "@/store/admin/categories-slice";
import { fetchBrand } from "@/store/admin/brands-slice";
import { filterOptions } from "@/config";
import { Label } from "@progress/kendo-react-labels";
import { Checkbox } from "@/components/ui/checkbox";
import { fetchAllProducts } from "@/store/admin/products-slice";

export const ProductFilter = ({ filters, handleFilter }) => {
  const dispatch = useDispatch();
  const { data: categories } = useSelector((state) => state.category);
  const { data: brands } = useSelector((state) => state.brand);
  const { productList } = useSelector((state) => state.shopProducts);
  const [filtersData, setFiltersData] = useState(filterOptions);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchBrand());
  }, [dispatch]);

  useEffect(() => {
    const updatedFilters = { ...filtersData };

    if (categories && categories.length > 0) {
      updatedFilters.category = categories.map((cat) => ({
        id: cat._id,
        label: cat.name,
      }));
    }

    if (brands && brands.length > 0) {
      updatedFilters.brand = brands.map((brand) => ({
        id: brand._id,
        label: brand.name,
      }));
    }

    setFiltersData(updatedFilters);
  }, [categories, brands]);
  
  return (
    <div className="bg-background rounded-lg shadow-sm">
      <div className="p-4 border-b-gray-400 border-b">
        <h2 className="text-xl font-extrabold">Filters</h2>
      </div>
      <div className="p-4 space-y-4">
        {Object.keys(filtersData).map((keyItem) => (
          <Fragment key={keyItem}>
            <div>
              <h3 className="text-base font-bold">{keyItem}</h3>
              <div className="grid grid-2 mt-2">
                {filtersData[keyItem].map((option) => (
                  <Label
                    key={option.id}
                    className="flex items-center gap-2 font-medium"
                  >
                    <Checkbox
                      checked={filters?.[keyItem]?.includes(option?.id)}
                      onCheckedChange={() => handleFilter(keyItem, option?.id)}
                    />
                    {option.label}
                  </Label>
                ))}
              </div>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
};
