import { StarIcon } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Dialog, DialogContent } from "../ui/dialog";
import { Separator } from "../ui/separator";
import { Input } from "../ui/input";
import { useDispatch, useSelector } from "react-redux";
import { addToCart, fetchCartItems } from "@/store/shop/cart-slice";
import { setProductDetails } from "@/store/shop/products-slice";
import { Button } from "../ui/button";
import { useToast } from "../ui/use-toast";
import { Label } from "../ui/label";
import { StarRating } from "../common/star-rating";
import { useEffect, useState } from "react";
import { addReview, getReviews } from "@/store/shop/review-sclice";

export const ProductDetails = ({ open, setOpen, productDetails }) => {
  const { toast } = useToast();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { cartItems } = useSelector((state) => state.shopCart);
  const { reviews } = useSelector((state) => state.shopReview);
  const [reviewMsg, setReviewMsg] = useState("");
  const [rating, setRating] = useState(0);

  function handleRatingChange(getRating) {
    setRating(getRating);
  }

  function handleAddReview() {
    dispatch(
      addReview({
        productId: productDetails?.data._id,
        userId: user?.id,
        userName: user?.userName,
        reviewMesage: reviewMsg,
        reviewValue: rating,
      })
    ).then((data) => {
      if(data.payload.success){
        dispatch(getReviews(productDetails?.data?._id))
        toast({
          title : 'Review added successfully!'
        })
      }
    });
  }

  function handleAddToCart(getCurrentProductId, getTotalStock) {
    let getCartItems = cartItems.items || [];

    if (getCartItems.length) {
      const indexOfCurrentItem = getCartItems.findIndex(
        (item) => item.productId === getCurrentProductId
      );
      console.log(indexOfCurrentItem);

      if (indexOfCurrentItem > -1) {
        const getQuantity = getCartItems[indexOfCurrentItem].quantity;
        if (getQuantity + 1 > getTotalStock) {
          toast({
            title: `Only ${getQuantity} quantity can be added for this item`,
          });

          return;
        }
      }
    }
    dispatch(
      addToCart({
        userId: user?.id,
        productId: getCurrentProductId,
        quantity: 1,
      })
    ).then((data) => {
      if (data.payload?.success) {
        setRating(0);
        setReviewMsg('');
        dispatch(fetchCartItems(user?.id));
        toast({
          title: "Product is added to cart",
        });
      }
    });
  }

  function handleDialogClose() {
    setOpen(false);
    dispatch(setProductDetails());
    setRating(0);
    setReviewMsg("");
  }

  useEffect(()=> {
    if (productDetails?.data !== null) dispatch(getReviews(productDetails?.data?._id))
  },[productDetails?.data]);

  const averageReview = reviews && reviews.length > 0 ? 
      reviews.reduce((sum, reviewItem) => sum + reviewItem.reviewValue, 0) /
      reviews.length : 0;

  console.log(reviews, "reviews");
  

  return (
    <Dialog open={open} onOpenChange={handleDialogClose}>
      <DialogContent className="grid grid-cols-2 gap-8 sm:p-12 max-w-[90vw] sm:max-w-[80vw] lg:max-w-[7  0vw] bg-white">
        <div className="relative overflow-hidden rounded-lg">
          <img
            src={productDetails?.data?.image}
            alt={productDetails?.data?.title}
            width={600}
            height={600}
            className="aspect-square w-full object-contain"
          />
        </div>
        <div>
          <div>
            <h1 className="text-3xl font-extrabold">
              {productDetails?.data?.title}
            </h1>
            <p className="opacity-40 font-medium text-md mb-5 mt-4">
              {productDetails?.data?.description}
            </p>
          </div>
          <div className="flex items-center justify-between">
            <p
              className={`text-3xl font-bold text-primary ${
                productDetails?.data.salePrice > 0 ? "line-through" : ""
              }`}
            >
              ₹{productDetails?.data?.price}
            </p>
            {productDetails?.data.salePrice > 0 ? (
              <p className="text-2xl font-bold">
                ${productDetails?.data.salePrice}
              </p>
            ) : null}
          </div>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex item-center gap-0.5">
              <StarRating rating={averageReview}/>
            </div>
            <span className="opacity-40">({averageReview.toFixed(1)})</span>
          </div>
          <div className="mt-5 mb-5">
            {productDetails?.data.totalStock === 0 ? (
              <Button className="btn w-full flex justify-center opacity-60 cursor-not-allowed">
                Out Of Stock
              </Button>
            ) : (
              <Button
                onClick={() =>
                  handleAddToCart(
                    productDetails?.data._id,
                    productDetails?.data.totalStock
                  )
                }
                className="btn w-full flex justify-center"
              >
                Add to Cart
              </Button>
            )}
          </div>
          <Separator className="border border-gray-200" />
          <div className="max-h-[300px] overflow-auto">
            <h2 className="text-xl font-bold mb-4 mt-4">Reviews</h2>
            <div className="grid gap-6">
              {
                reviews && reviews.length > 0 ?
                reviews.map(reviewItem => <div className="flex gap-4">
                <Avatar className="w-10 h-10 border-0 bg-gray-600 text-white font-bold">
                  <AvatarFallback>{reviewItem?.userName[0].toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="grid gap-1 ">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold">{reviewItem?.userName}</h3>
                  </div>
                  <div className="flex item-center gap-0.5">
                    <StarRating rating={reviewItem?.reviewValue}/>
                  </div>
                  <p className="opacity-40">{reviewItem?.reviewMesage}</p>
                </div>
              </div>) : <h1>No Review</h1>
              }
            </div>
            <div className="mt-10 flex-col flex gap-2">
              <Label>Write a review</Label>
              <div className="flex gap-1">
                <StarRating
                  rating={rating}
                  handleRatingChange={handleRatingChange}
                />
              </div>
              <Input
                name="reviewMsg"
                value={reviewMsg}
                onChange={(event) => setReviewMsg(event.target.value)}
                placeholder="Write a review..."
              />
              <Button
                onClick={handleAddReview}
                disabled={reviewMsg.trim() === "" ? "opacity-40" : null}
                className="btn"
              >
                Submit
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
