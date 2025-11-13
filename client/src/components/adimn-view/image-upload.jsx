import { useEffect, useRef } from "react";
import { Input } from "../ui/input";
import { FileIcon, UploadCloudIcon, XIcon } from "lucide-react";
import axios from "axios";
import { PacmanLoader } from "react-spinners";
import { Button } from "../ui/button";

export const ProductImageupload = ({
  imageFile,
  setImageFile,
  uploadedImageUrl,
  setUploadedImageUrl,
  setImageLoadingState,
  imageLoadingState,
  isEditMode,
  isCustomStyling = false
}) => {
  const inputRef = useRef(null);

  const handleImageFileChange = (e) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) setImageFile(selectedFile);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) setImageFile(droppedFile);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setUploadedImageUrl(""); // Clear preview
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const uploadedImageToCloudinary = async () => {
    setImageLoadingState(true);
    const data = new FormData();
    data.append("my_file", imageFile);
    const response = await axios.post(
      "http://localhost:5000/api/admin/products/upload-image",
      data
    );
    if (response.data.success) setUploadedImageUrl(response.data.result.url);
    setImageLoadingState(false);
  };

  useEffect(() => {
    if (imageFile !== null) uploadedImageToCloudinary();
    // eslint-disable-next-line
  }, [imageFile]);

  return (
    <div className={`w-full mt-4 p-6 ${isCustomStyling ? '' : 'max-w-md mx-auto'} `}>
      <label className="text-lg font-semibold mb-2 block">Upload Image</label>
      <div
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        className="border-2 border-dashed rounded-lg p-4"
      >
        <Input
          id="image-upload"
          type="file"
          className="hidden"
          ref={inputRef}
          onChange={handleImageFileChange}
        />
        {!imageFile && uploadedImageUrl ? (
          <div className="flex flex-col items-center justify-center h-32">
            <img src={uploadedImageUrl} alt="Preview" className="w-32 h-32 object-cover mb-2 rounded" />
            <Button
              type="button"
              className="text-muted-foreground hover:text-foreground mt-2"
              onClick={handleRemoveImage}
            >
              <XIcon className="w-4 h-4" />
              <span className="sr-only">Remove File</span>
            </Button>
          </div>
        ) : !imageFile ? (
          <label
            htmlFor="image-upload"
            className="flex flex-col items-center justify-center h-32 cursor-pointer"
          >
            <UploadCloudIcon className="w-10 h-10 text-muted-foreground mb-2" />
            <span>Drag & drop or click to upload image</span>
          </label>
        ) : imageLoadingState ? (
          <PacmanLoader className="flex items-center text-2xl" />
        ) : (
          <div className="flex items-center justify-between">
            <FileIcon className="w-8 h-8 text-primary mr-2" />
            <p className="text-sm font-medium">{imageFile.name}</p>
            <Button
              type="button"
              className="text-muted-foreground hover:text-foreground"
              onClick={handleRemoveImage}
            >
              <XIcon className="w-4 h-4" />
              <span className="sr-only">Remove File</span>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};