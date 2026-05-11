import { Input } from "../ui/input.jsx";
import { Label } from "../ui/label.jsx";
import { Button } from "../ui/button.jsx";
import { useEffect, useRef } from "react";
import { FileIcon, UploadCloudIcon,XIcon} from "lucide-react";
import axios from "axios";
import { Skeleton } from "../ui/skeleton.jsx";


function ProductImageUpload({imageFile, setImageFile, uploadImageUrl, setuploadImageUrl, setImageLoadingState,ImageLoadingState, isEditedId}) {

  const inputRef = useRef(null);
  function handleImageFileChange (event) {

     console.log(event.target.files);

    const selectedFile = event.target.files?.[0]
    if(selectedFile){
     
      setImageFile(selectedFile);


    }

  }
 function handleRemoveImage(){

  setImageFile(null);
  if(inputRef.current){

    inputRef.current.value = ""; // it means no file is selected 
 

  }



 }
  function handleDragOver(event){

    event.preventDefault();



  }

  function handleDropOver(event){

   event.preventDefault();

   const droppedFile = event.dataTransfer.files?.[0];  // it means takes the first dropped file , if available  ?. means "avoid errors when something meight be null or undefined or dropped file is not exist"

   if(droppedFile){

     setImageFile(droppedFile);
   }
  }

  async function uploadImageToCloudinary(){
       setImageLoadingState(true);
       try {
         const data =  new FormData();
         data.append('my_file', imageFile);

         const response = await axios.post("http://localhost:5000/api/admin/products/upload-image", data);
         console.log(response , "response");
         if(response?.data?.success) setuploadImageUrl(response.data.result.url);
       } catch (error) {
         console.error("Image upload failed:", error);
       } finally {
         setImageLoadingState(false);
       }
  }
  useEffect(()=>{
    if(imageFile !== null){

      uploadImageToCloudinary();
    }


  }, [imageFile])

return (
<>
         <div className="w-full max-w-md mx-auto mt-4">
            
             <Label className="text-lg font-semibold mb-2 block">Upload Image</Label>

              <div  onDragOver={handleDragOver} onDrop={handleDropOver} className={`${isEditedId ? "opacity-60" : " "} border-2 border-dashed rounded-lg p-4`} >
              
              <Input id="image-upload" type="file" ref={inputRef} onChange={handleImageFileChange} disabled= {isEditedId}/>
              
              {
                  !imageFile ?  <Label htmlFor="image-upload" className="flex flex-col items-center justify-center cursor-pointer h-32"> 
                   <UploadCloudIcon className="h-10 w-10 text-muted-foreground mb-2" />

                   <span> Drag & drop or click to upload</span>
                   </Label> :  ( <div className="flex items-center justify-between pt-4"> 

                      <div className="flex items-center">  </div>
                         <FileIcon className="w-8 text-primary mr-2 h-8" />

                         <p className="text-sm font-medium"> {imageFile.name} </p>

                          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground" onClick={handleRemoveImage}>
                              <XIcon className="w-4 h-4" />
                             <span className="sr-only">Remove File</span>

                          </Button>
                     </div>)

                 
              }
            </div>

         </div>
           
           
           

</>
);

}

export default ProductImageUpload;
