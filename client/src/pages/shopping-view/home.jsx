import { Button } from "@/components/ui/button";
import {
  Brush,
  ChevronLeftIcon,
  ChevronRightIcon,
  Dice2,
  Handbag,
  LoaderPinwheel,
  PaintBucket,
  Pencil,
  Ribbon,
  Scale,
  StickyNote,
  Target,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAllFilteredProducts,
  fetchProductsDetails,
} from "@/store/shop/products-slice";
import { ShoppingProductTile } from "@/components/shopping-view/product-tile";
import { useNavigate } from "react-router-dom";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { ProductDetails } from "@/components/shopping-view/product-details";
import { useToast } from "@/components/ui/use-toast";
import { getFeatureImages } from "@/store/common-slice";

export const ShoppingHome = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const dispatch = useDispatch();
  const { ProductList, productDetails } = useSelector(
    (state) => state.shopProducts
  );
  const { featureImageList } = useSelector((state) => state.commonFeature);
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const { user } = useSelector((state) => state.auth);
  const { toast } = useToast();
  const navigate = useNavigate();

  const categoriesWithIcon = [
    { id: "68ae9cbd45b6475c72eff4b5", label: "Pencil", icon: Pencil },
    { id: "68ae9cb545b6475c72eff4b1", label: "Papers", icon: StickyNote },
    { id: "68ae9d2b45b6475c72eff4c8", label: "Brush", icon: Brush },
    { id: "68ae9d0c45b6475c72eff4c1", label: "Colors", icon: PaintBucket },
    { id: "68ae9c9f45b6475c72eff4ac", label: "Measuring", icon: Scale },
  ];

  const brandWithIcon = [
    { id: "68ac922143635e5a1ed8e200", label: "Camlin", icon: Dice2 },
    { id: "68ac92783937c3bbad2c5a2e", label: "Doms", icon: Ribbon },
    { id: "68ac98783937c3bbad2c5aca", label: "Faber-Castell", icon: Target },
    { id: "68ac98c43937c3bbad2c5ad0", label: "Staedtler", icon: Handbag },
    { id: "68ac98cd3937c3bbad2c5ad4", label: "Derwent", icon: LoaderPinwheel },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(
        (prevSlide) => (prevSlide + 1) % featureImageList.length
      );
    }, 5000);
    return () => clearInterval(timer);
  }, [featureImageList]);

  useEffect(() => {
    dispatch(
      fetchAllFilteredProducts({ filterParams: {}, sortParams: "price-asc" })
    );
  }, []);

  useEffect(() => {
    dispatch(getFeatureImages());
  }, []);

  const handleNavigateToListingPage = (getCurrentItem, section) => {
    sessionStorage.removeItem("filters");
    const currentFilter = {
      [section]: [getCurrentItem.id],
    };
    sessionStorage.setItem("filters", JSON.stringify(currentFilter));
    navigate(`/shop/listing`);
  };

  const handleGetProductDetails = (getCurrentProductId) => {
    dispatch(fetchProductsDetails(getCurrentProductId));
  };

  const handleAddToCart = (productId) => {
    dispatch(
      addToCart({
        userId: user.id,
        productId,
        quantity: 1,
      })
    ).then((data) => {
      if (data.payload?.success) {
        dispatch(fetchCartItems(user?.id));
        toast({
          title: "Product is added to cart",
        });
      }
    });
  };

  useEffect(() => {
    if (productDetails !== null) setOpenDetailsDialog(true);
  }, [productDetails]);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="relative w-full h-[600px] overflow-hidden">
        {featureImageList && featureImageList.length > 0
          ? featureImageList.map((slide, index) => (
              <img
                src={slide?.image}
                key={index}
                className={`${
                  index === currentSlide ? "opacity-100" : "opacity-0"
                } absolute top-0 left-0 w-full h-[800px] object-cover transition-opacity duration-1000`}
              />
            ))
          : null}
        <Button
          onClick={() =>
            setCurrentSlide(
              (prevSlide) =>
                (prevSlide - 1 + featureImageList.length) %
                featureImageList.length
            )
          }
          size="icon"
          className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-white/60 cursor-pointer hover:bg-white/40"
        >
          <ChevronLeftIcon className="w-2 h-2" />
        </Button>
        <Button
          onClick={() =>
            setCurrentSlide(
              (prevSlide) => (prevSlide + 1) % featureImageList.length
            )
          }
          size="icon"
          className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-white/60 cursor-pointer hover:bg-white/40"
        >
          <ChevronRightIcon className="w-2 h-2" />
        </Button>
      </div>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Shop by main categories
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categoriesWithIcon.map((categoryItem) => (
              <Card
                key={categoryItem.id}
                onClick={() =>
                  handleNavigateToListingPage(categoryItem, "category")
                }
                className="cursor-pointer hover:shadow-lg transition-shadow bg-white border-gray-50"
              >
                <CardContent className="flex flex-col items-center justify-center p-6">
                  <categoryItem.icon className="w-12 h-12 mb-4 text-primary" />
                  <span className="font-bold">{categoryItem.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Shop by main brands
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {brandWithIcon.map((brandItem) => (
              <Card
                key={brandItem.id}
                onClick={() => handleNavigateToListingPage(brandItem, "brand")}
                className="cursor-pointer hover:shadow-lg transition-shadow bg-white border-gray-50"
              >
                <CardContent className="flex flex-col items-center justify-center p-6">
                  <brandItem.icon className="w-12 h-12 mb-4 text-primary" />
                  <span className="font-bold">{brandItem.label}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-8">
            Feature Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {ProductList.length > 0
              ? ProductList.map((productItem) => (
                  <ShoppingProductTile
                    key={productItem.id}
                    handleGetProductDetails={handleGetProductDetails}
                    product={productItem}
                    handleAddToCart={handleAddToCart}
                  />
                ))
              : null}
          </div>
        </div>
      </section>

      <ProductDetails
        open={openDetailsDialog}
        setOpen={setOpenDetailsDialog}
        productDetails={productDetails}
      />
    </div>
  );
};
