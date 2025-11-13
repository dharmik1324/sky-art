import { StarIcon } from "lucide-react"
import { Button } from "../ui/button"


export const StarRating = ({ rating, handleRatingChange }) => {
  return [1, 2, 3, 4, 5].map((star) => (
    <button
      className={`p-1 rounded-full transition-colors border-0 cursor-pointer ${
        star <= rating
          ? "text-yellow-500 hover:bg-black"
          : "text-black hover:bg-black hover:text-gray-200 "
      }`}
      variant="outline"
      size="icon"
      onClick={handleRatingChange ? () => handleRatingChange(star) : null}
    >
      <StarIcon className={`w-6 h-6 ${star <= rating ? 'fill-yellow-500' : 'fill-black'}`}/>
    </button>
  ));
};