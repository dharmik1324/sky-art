import { ProductFilter } from "@/components/shopping-view/filter";
import { ProductDetails } from "@/components/shopping-view/product-details";
import { ShoppingProductTile } from "@/components/shopping-view/product-tile";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/use-toast";
import { sortOptions } from "@/config";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { fetchAllFilteredProducts, fetchProductsDetails } from "@/store/shop/products-slice";
import { ArrowUpDownIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";

const createSearchParamsHelper = (filterParams) => {
    const queryParams = [];

    for(const [key,value] of Object.entries(filterParams)){
        if (Array.isArray(value) && value.length > 0) {
            const paramsValue = value.join(',')
            queryParams.push(`${key}=${encodeURIComponent(paramsValue)}`)
        }
    }
    return queryParams.join("&");
}

export const ShoppingListing = () => {
  const dispatch = useDispatch();
  const { ProductList, productDetails } = useSelector((state) => state.shopProducts);
  const {cartItems} = useSelector(state=> state.shopCart)
  const {user} = useSelector(state => state.auth);
  const [filters, setFilter] = useState({});
  const [sort, setSort] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const {toast} = useToast();

  const categorySearchParam = searchParams.get('category')

  useEffect(() => {
    if(filters && Object.keys(filters).length > 0){
        const createQueryString = createSearchParamsHelper(filters);
        setSearchParams(new URLSearchParams(createQueryString))
    }
  },[filters]);

  useEffect(() => {
    if (filters !== null && sort !== null) 
    dispatch(fetchAllFilteredProducts({filterParams: filters, sortParams: sort}));
  }, [dispatch, sort, filters]);

  const handleSort = (value) => {
    setSort(value);
  };

  const handleFilter = (getSectionId, getCurrentOptions) => {
    let cpyFilters = { ...filters };
    const indexOfCurrentSection = Object.keys(cpyFilters).indexOf(getSectionId);
    if (indexOfCurrentSection === -1) {
      cpyFilters = {
        ...cpyFilters,
        [getSectionId]: [getCurrentOptions],
      };
    } else {
      const indexOfCurrentOptions =
        cpyFilters[getSectionId].indexOf(getCurrentOptions);
      if (indexOfCurrentOptions === -1)
        cpyFilters[getSectionId].push(getCurrentOptions);
      else cpyFilters[getSectionId].splice(indexOfCurrentOptions, 1);
    }
    setFilter(cpyFilters);
    sessionStorage.setItem("filters", JSON.stringify(cpyFilters));
  };

  useEffect(() => {
    if(productDetails !== null) setOpenDetailsDialog(true);
  },[productDetails])

  const handleGetProductDetails = (getCurrentProductId) => {
    console.log("getCurrentProductId", getCurrentProductId);
    dispatch(fetchProductsDetails(getCurrentProductId))
    
  }

const handleAddToCart = (productId, getTotalStock) => {

  let getCartItems = cartItems.items || [];
  
  if(getCartItems.length) {
    const indexOfCurrentItem = getCartItems.findIndex(item => item.productId === productId);
    console.log(indexOfCurrentItem);
    
    if (indexOfCurrentItem > -1) {
      const getQuantity = getCartItems[indexOfCurrentItem].quantity;
      if (getQuantity + 1 > getTotalStock) {
        toast({
          title :  `Only ${getQuantity} quantity can be added for this item`,
        })

        return;
      }  
    }

  }
  
  dispatch(addToCart({
    userId: user.id,
    productId,
    quantity: 1
  })).then((data) => {
    if(data.payload?.success){
      dispatch(fetchCartItems(user?.id))
      toast({
        title : 'Product is added to cart',
      })
    }
  });
};

  useEffect(() => {
    setSort("price-asc");
    setFilter(JSON.parse(sessionStorage.getItem("filters")) || {});
  }, [categorySearchParam]);

  
  return (
    <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 p-4 md:p-6">
      <ProductFilter filters={filters} handleFilter={handleFilter} />
      <div className="bg-background rounded-lg w-full shadow-sm">
        <div className="p-4 border-b-gray-400 border-b flex items-center justify-between">
          <h2 className="text-lg font-extrabold">All Products</h2>
          <div className="flex items-center gap-4">
            <span className="text-muted-foreground">
              {ProductList?.length} Products
            </span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex cursor-pointer font-semibold items-center gap-1 p-2 border border-gray-200  rounded-lg hover:bg-gray-200"
                >
                  <ArrowUpDownIcon className="h-4 w-4 " />
                  <span>Sort by</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                align="end"
                className="w-[200px] border-none shadow-lg "
              >
                <DropdownMenuRadioGroup value={sort} onValueChange={handleSort}>
                  {sortOptions.map((sortItem) => (
                    <DropdownMenuRadioItem
                      className="bg-white cursor-pointer hover:bg-gray-50"
                      value={sortItem.id}
                      key={sortItem.id}
                    >
                      {sortItem.label}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-[30px] p-4">
          {ProductList && ProductList.length > 0
            ? ProductList.map((productItem) => (
                <ShoppingProductTile
                  handleGetProductDetails={handleGetProductDetails}
                  product={productItem}
                  handleAddToCart={handleAddToCart}
                />
              ))
            : null}
        </div>
      </div>
      <ProductDetails
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
  );
};
