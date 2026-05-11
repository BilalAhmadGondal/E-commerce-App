import { Dialog, DialogContent } from "../ui/dialog";
import { Button } from "../ui/button";
import {Separator} from "../ui/separator";
import {Avatar, AvatarFallback} from "../ui/avatar";
import { StarIcon } from "lucide-react";
import { Input } from "../ui/input";
import { useDispatch, useSelector } from "react-redux";
import { useToast } from "../ui/sonner";
import { addToCart, fetchCartItems } from "../../store/shop/cart-slice";



function ProductDetails({ open, setOpen, productDetails }) {

const dispatch = useDispatch();
const {user} = useSelector((state)=> state.auth);
const {toast} = useToast();

    function handleAddToCart(getCurrentProductId){
  
  
        dispatch(addToCart({userId: user?.id , productId: getCurrentProductId, quantity: 1})).then((data)=> 
        {
          if(data.payload.success){
  
          dispatch(fetchCartItems(user?.id));
  
              toast({

                title: 'Cart item added successfully'
              });
          }
          
        }
    )};


  return (


     <Dialog open={open} onOpenChange={setOpen}>

              <DialogContent className="grid grid-cols-2 sm:p-12 max-w-[90vw] sm:max-w-[80vw] lg:max-w-[70vw] bg-white">
                  <div className="relative overflow-hidden rounded-lg">
                     
                     <img src={productDetails?.image} alt={productDetails?.title} width={600} height={600} className="aspect-square object-cover w-full" />


                  </div>  
                  <div className="">

                         <div>
                               <h1 className="text-3xl font-extrabold">{productDetails?.title}</h1>
                               <p className="text-muted-foreground mt-4 mb-5">{productDetails?.description}</p>

                         </div>
                         <div className="flex items-center justify-between">

                            {/* <p className={` text-2xl font-bold text-primary ${productDetails.salePrice > 0 ? "line-through" : "" } `}>${productDetails?.price}</p> */}

                            <p
                                 className={`text-2xl font-bold text-primary ${
                               (productDetails?.salePrice ?? 0) > 0 ? "line-through" : ""
                                      }`}
                                      >
                                      ${productDetails?.price}
                              </p>


                          {

                            productDetails?.salePrice > 0 ? 

                                <p className="text-muted-foreground text-xl font-bold text-gray-600"> ${productDetails?.salePrice}</p>: null
                            
                         }
                         </div>
                        <div className="flex items-center gap-2 mt-2">
                            <div className="flex items-center gap-0.5">
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>

                                        </div>
                                        <span className="text-muted-foreground">(4.5)</span>
                                

                        </div>
                        <div className="mt-7"> 

                        <Button className="bg-black text-white w-full p-5" onClick={()=> handleAddToCart(productDetails?._id)} >
                            Add to Cart
                        </Button>
                       </div> 
                       <Separator className="bg-gray-300 mt-4"/>
                       <div className="overflow-auto max-h-[300px] ">
                           
                           <h2 className="text-xl font-bold ">Reviews</h2>
                           <div className="grid gap-6 mt-5">
                                    
                                    <div className="flex gap-4">
                                       <Avatar className="w-10 h-10 bg-gray-200">
                                         <AvatarFallback>

                                          SM
                                         </AvatarFallback>

                                       </Avatar>
                                     <div className="grid gap-1 ">

                                        <div className=" flex items-center gap-2">

                                             <h3 className="font-bold">Jhon Doe</h3>
                                        </div>
                                        <div className="flex items-center gap-0.5">
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>

                                        </div>
                                        <p className="text-muted-foreground">
                                          This is an awsome product!
                                        </p>



                                     </div>
                                    </div>

                                    
                                    <div className="flex gap-4">
                                       <Avatar className="w-10 h-10 bg-gray-200">
                                         <AvatarFallback>

                                          SM
                                         </AvatarFallback>

                                       </Avatar>
                                     <div className="grid gap-1 ">

                                        <div className=" flex items-center gap-2">

                                             <h3 className="font-bold">Jhon Doe</h3>
                                        </div>
                                        <div className="flex items-center gap-0.5">
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>

                                        </div>
                                        <p className="text-muted-foreground">
                                          This is an awsome product!
                                        </p>



                                     </div>
                                    </div>
                                    
                                    <div className="flex gap-4">
                                       <Avatar className="w-10 h-10 bg-gray-200">
                                         <AvatarFallback>

                                          SM
                                         </AvatarFallback>

                                       </Avatar>
                                     <div className="grid gap-1 ">

                                        <div className=" flex items-center gap-2">

                                             <h3 className="font-bold">Jhon Doe</h3>
                                        </div>
                                        <div className="flex items-center gap-0.5">
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>
                                          <StarIcon className="w-5 h-5 fill-primary"/>

                                        </div>
                                        <p className="text-muted-foreground">
                                          This is an awsome product!
                                        </p>



                                     </div>
                                    </div>
                                    



                                  







                           </div>

                           <div className="mt-6 flex gap-2">
                                
                                <Input placeholder="Write a review... "/>
                                <Button className="bg-black text-white">

                                   Submit
                                </Button>
 
                           </div>

                       </div>
                  </div>
              </DialogContent>

     </Dialog>
       



  );
}

export default ProductDetails;
