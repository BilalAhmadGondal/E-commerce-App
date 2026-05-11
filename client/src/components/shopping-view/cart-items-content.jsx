import { Minus, Plus, Trash } from "lucide-react";
import { Button } from "../ui/button";
import { useDispatch, useSelector } from "react-redux";
import { deleteCartItem, updateCartItem } from "../../store/shop/cart-slice";
import { useToast } from "../ui/sonner";



 function CartItemsContent({cartItem}) {

  const dispatch = useDispatch();
  const {user} = useSelector((state)=> state.auth);
  const {toast} = useToast();

  function handleUpdateQuantity(getCartItem, typeOfAction){

       dispatch(updateCartItem( {   userId: user?.id, productId: getCartItem?.productId, quantity: typeOfAction === 'plus' ?
        getCartItem?.quantity + 1 : getCartItem?.quantity - 1

      })).then(data=> {
        
        
        if(data?.payload?.success){

            toast({
              title: 'Cart item is updated successfully'
            })
        }

        }).catch(() => {
          toast({
            title: "Failed to update cart item"
          });
        });
      
  
      

  }

  
   function handleCartItemDelete(getCartItem){

      dispatch(
        deleteCartItem({
          userId: user?.id,
          productId: getCartItem?.productId
        })
      ) .then((data) => {
          if (data?.payload?.success) {
            toast({
              title: "Cart item deleted successfully"
            });
          }
        })
        .catch(() => {
          toast({
            title: "Failed to delete cart item"
          });
        });
      



   }
  return (
    <>
    <div className="flex items-center space-x-3">

       <img src={cartItem?.image} alt={cartItem?.title} className="w-20 h-15 object-cover rounded " />
    </div>
    <div className="flex-1">

         <h3 className="font-extrabold">{cartItem?.title}</h3>
         <div className="flex items-center gap-2 mt-1">
          <Button variant="outline" size="icon" className="w-8 h-8 rounded-full" onClick={()=>handleUpdateQuantity(cartItem, 'minus')} disabled={cartItem?.quantity === 1}>

            <Minus className="w-4 h-4"/>
            <span className="sr-only">Decrease</span>
          </Button>
          <span className="font-semibold">{cartItem?.quantity}</span>
          <Button variant="outline" size="icon" className="w-8 h-8 rounded-full" onClick={()=>handleUpdateQuantity(cartItem, 'plus')}>

            <Plus className="w-4 h-4"/>
            <span className="sr-only">Increase</span>
          </Button>

         
<div className="flex flex-col items-end mx-60">
          <p className="font-semibold">
               
               ${((cartItem?.salePrice > 0 ? cartItem?.salePrice : cartItem?.price ) * cartItem?.quantity).toFixed(2)}
 
          </p>
              <Trash className="size={20} cursor-pointer " onClick={()=> handleCartItemDelete(cartItem)}/> 

    </div>
          
         </div>

         

    </div>

    
    </>
  )
}



export default CartItemsContent;
