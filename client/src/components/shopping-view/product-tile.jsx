import { useSelector } from "react-redux";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardFooter } from "../ui/card";
import { Button } from "../ui/button";

export const ShoppingProductTile = ({ product, handleGetProductDetails, handleAddToCart }) => {
  const { data: category } = useSelector((state) => state.category);
  const { data: brand } = useSelector((state) => state.brand);

  const getCategoryName = (categoryId) => {
    return (
      category?.find((cat) => cat._id === categoryId)?.name ||
      null
    );
  };

  const getBrandName = (brandId) => {
    return brand?.find((b) => b._id === brandId)?.name || null;
  };

  
  return (
    <Card className="w-full max-w-sm mx-auto">
      <div onClick={() => handleGetProductDetails(product?._id)}>
        <div className="relative">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-[250px] object-contain"
          />
          {product?.totalStock === 0 ? (
            <Badge className="absolute top-2 left-6 bg-red-400 hover:bg-red-500 rounded-2xl text-white">
              Out Of Stock
            </Badge>
          ) : product?.totalStock < 10 ? (
            <Badge className="absolute top-2 left-6 bg-red-400 hover:bg-red-500 rounded-2xl text-white">
              {`Only ${product?.totalStock} items left`}
            </Badge>
          ) : (
            product?.salePrice > 0 && (
              <Badge className="absolute top-2 left-6 bg-red-400 hover:bg-red-500 rounded-2xl text-white">
                Sale
              </Badge>
            )
          )}
        </div>
        <CardContent className="p-2">
          <h2 className="text-xl font-bold">{product?.title}</h2>
          <div className="flex justify-between items-center">
            <span className="text-md text-muted-foregroud opacity-30 font-bold">
              {getCategoryName(product?.category)}
            </span>
            <span className="text-md text-muted-foregroud opacity-30 font-bold">
              {getBrandName(product?.brand)}
            </span>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span
              className={`${
                product.salePrice > 0 ? "line-through" : ""
              } text-lg font-semibold text-primary`}
            >
              ₹{product.price}
            </span>
            {product?.salePrice > 0 && (
              <span className="text-lg font-semibold text-primary">
                ₹{product.salePrice}
              </span>
            )}
          </div>
        </CardContent>
      </div>
      <CardFooter>
        {product?.totalStock === 0 ? (
          <Button className="btn w-full flex justify-center opacity-60 cursor-not-allowed">
            Out Of Stock
          </Button>
        ) : (
          <Button
            onClick={() => handleAddToCart(product?._id, product?.totalStock)}
            className="btn w-full flex justify-center"
          >
            Add to cart
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};
