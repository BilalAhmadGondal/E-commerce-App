import { Fragment, useEffect, useState } from "react";
import { Sheet, SheetHeader, SheetContent, SheetTitle } from "../../components/ui/sheet.jsx";
import { Button } from "../../components/ui/button.jsx";
import CommonForm from "../../components/common/form.jsx";
import { addProductFormElements } from "../../config/index.jsx";
import ProductImageUpload from "../../components/admin-view/image-upload.jsx";
import { useToast } from "../../components/ui/sonner.jsx";
import { useDispatch, useSelector } from "react-redux";
import { addNewProduct, deleteaProduct, editaProduct, fetchAllProducts } from "../../store/admin/product-slice/index.js";
import AdminProductTile from "../../components/admin-view/product-tile.jsx";

const API_BASE_URL = "http://localhost:5000/api/admin";

const initialFormData = {
  image: "",
  title: "",
  description: "",
  category: "",
  brand: "",
  price: "",
  salePrice: "",
  totalStock: "",
};

function UserProducts() {
  const [openCreateProduct, setOpenCreateProduct] = useState(false);
  const [formData, setFormData] = useState(initialFormData);
  const [imageFile, setImageFile] = useState(null);
  const [uploadImageUrl, setuploadImageUrl] = useState("");
  const [currentEditedId, setcurrentEditedId] = useState(null);
  const [ImageLoadingState, setImageLoadingState] = useState(false);
  const { productList} = useSelector((state)=>state.adminProduct);
  const { toast } = useToast();
const dispatch = useDispatch();

function handleDeleteProduct(getCurrentProductId){
  dispatch(deleteaProduct({ id: getCurrentProductId })).then((data) => {
    if (data?.payload?.success) {
      dispatch(fetchAllProducts());
      toast({
        title: "Product deleted successfully",
      });
    } else {
      toast({
        title: data?.payload?.message || "Failed to delete product",
        variant: "destructive",
      });
    }
  });
}

  function onSubmit(event) {
    
    event.preventDefault();
    currentEditedId !== null ? 
    dispatch(editaProduct({id:currentEditedId , formData})):
     dispatch(addNewProduct({
      ...formData ,
      image:  uploadImageUrl

     })).then((data)=>{

      console.log(data);
      if(data?.payload?.success){

        dispatch(fetchAllProducts());
      setImageFile(null);
      setOpenCreateProduct(false);
      setFormData(initialFormData);
      toast({
        title: "Product added successfully"
      })


      }
      
     })
  
  }
  useEffect(()=>{
 
   dispatch(fetchAllProducts())


  },[dispatch])

  console.log(productList, uploadImageUrl,  "producturl");
  function isFromValid(){

   return Object.keys(formData).map(key=> formData[key] !== '' ).every((item)=> item);




  }
  return (
    <Fragment>
      <div className="mb-5 flex justify-end">
        <Button className="bg-black text-white py-3" onClick={() => setOpenCreateProduct(true)}>Add New Product</Button>
      </div>

          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
              {
               productList && productList.length > 0 ? 
               productList.map(productItem=> <AdminProductTile setFormData={setFormData}product={productItem} setOpenCreateProduct={setOpenCreateProduct} setcurrentEditedId={setcurrentEditedId} handleDeleteProduct={handleDeleteProduct} /> ) :  null


              }

           </div>

      <Sheet open={openCreateProduct} onOpenChange= {()=> { 
        
        setOpenCreateProduct(false); setcurrentEditedId(null); setFormData(initialFormData);  }} >
        <SheetContent side="right" className="overflow-auto bg-white text-black">
          <SheetHeader>
            <SheetTitle> 
              {
                 currentEditedId !== null ? "Edit Product" :
              "Add New Product"
 
            }
            </SheetTitle>
          </SheetHeader>

          <ProductImageUpload imageFile={imageFile} setImageFile={setImageFile} uploadImageUrl={uploadImageUrl} setuploadImageUrl={setuploadImageUrl} setImageLoadingState = {setImageLoadingState} ImageLoadingState={ImageLoadingState} isEditedId={currentEditedId !== null}/>

          <div className="py-6">
            <CommonForm
              formData={formData}

              buttonText= {

              
              currentEditedId !== null ? "Edit" : "Add"}
              setOpenCreateProduct = {setOpenCreateProduct}
              setFormData={setFormData}
              formControl={addProductFormElements}
              onSubmit={onSubmit}
              isBtnDisabled={!isFromValid()}
            />
          </div>
        </SheetContent>
      </Sheet>
    </Fragment>
  );
}

export default UserProducts;
