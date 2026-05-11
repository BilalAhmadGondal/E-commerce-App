
import { Button } from "../ui/button";
import { SheetContent, SheetTitle, SheetHeader } from "../ui/sheet";
import CartItemsContent from "../shopping-view/cart-items-content";

 function UserCartWrapper({cartItems}) {



   const totalCartAmount = cartItems && cartItems.length > 0 ? 
   cartItems.reduce((sum, currentItem )=> sum +  (  // reduce call back method is used to combined all cart items in the array of cartitems into final grand total value 

      currentItem?.salePrice > 0 ? currentItem?.salePrice : currentItem?.price

   ) * currentItem?.quantity , 0 ) : 0



  
  
     return (
    
          <SheetContent side="right" className="sm:max-w-md overflow-auto bg-white text-black">
              <SheetHeader>
                 
                <SheetTitle>
                    Your Cart
                    
                </SheetTitle>   

              </SheetHeader>

              <div className="mt-8 space-y-4">
                {
                   cartItems && cartItems.length > 0 ? 
                   cartItems.map(item => <CartItemsContent cartItem={item}/> ) : null


                }

              </div>
              <div className="mt-8 space-y-4">

                <div className="flex justify-between">
                 <span className="font-bold">Total</span>
                <span className="font-bold">${totalCartAmount}</span>

                </div>


              </div>
              
              <Button className="w-full bg-black text-white mt-6 py-5">
                Checkout
              </Button>

          </SheetContent>





  );
}




export default UserCartWrapper;


