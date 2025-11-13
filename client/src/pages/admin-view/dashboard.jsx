import { ProductImageupload } from "@/components/adimn-view/image-upload";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";
import { addFeatureImages, getFeatureImages } from "@/store/common-slice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export const AdminDashBoard = () => {
    const [imageFile, setImageFile] = useState(null);
    const [uploadedImageUrl, setUploadedImageUrl] = useState("");
    const [imageLoadingState, setImageLoadingState] = useState(false);
    const dispatch = useDispatch();
    const {featureImageList} = useSelector(state => state.commonFeature)
    const {toast} = useToast();
    const { productList } = useSelector(state => state.adminProducts)

    function handleUploadFeatureImage() {
        dispatch(addFeatureImages(uploadedImageUrl)).then(data => {
            if(data?.payload?.success){
                dispatch(getFeatureImages());
                toast({
                    title : 'Image added successfully!'
                })
            }
        })
    }

    useEffect(()=> {
        dispatch(getFeatureImages());
        setImageFile(null);
        setUploadedImageUrl("");
    },[dispatch])    
    
    return (
        <div>
          <div className="pl-4">
            <Label className="text-2xl font-bold">Total products is {productList?.length}</Label>
          </div>
            <ProductImageupload
              imageFile={imageFile}
              setImageFile={setImageFile}
              uploadedImageUrl={uploadedImageUrl}
              setUploadedImageUrl={setUploadedImageUrl}
              imageLoadingState={imageLoadingState}
              setImageLoadingState={setImageLoadingState}
              isCustomStyling={true}
            />
        <Button onClick={handleUploadFeatureImage} className="btn w-full mt-5">
          Upload
        </Button>
        <div>
          {featureImageList && featureImageList.length > 0
            ? featureImageList.map((featureImageItem) => (
                <div className="mt-5 felx flex-col gap-4">
                  <div className="relative">
                    <img
                      src={featureImageItem?.image}
                      alt="feature image"
                      className="w-full h-[300px] object-cover rounded-t-lg"
                    />
                  </div>
                </div>
              ))
            : null}
        </div>
      </div>
    );
}