
import { Badge } from "../ui/badge";
import { Card, CardContent, CardFooter } from "../ui/card";

import {brandOptionsMap, categoryOptionsMap} from '../../config/index';
import {Button} from '../ui/button';

 function ShoppingProductTile({product, handleProductDetails, handleAddToCart}) {


  
  return (
    <>
    <div>
      
         <Card className="max-w-sm w-full mx-auto">

                <div onClick={()=>{ handleProductDetails(product?._id)}}>

                     <div className="relative">
                        <img src={product?.image} alt={product?.title} className="w-full h-[300px] rounded-t-lg object-cover"/>

                          

                            {product?.salePrice > 0 ? (

                            <Badge className="top-2 left-2 absolute bg-red-500 hover:bg-red-600"> Sale</Badge> ) : null}
                         
                            

                     </div>
                       <CardContent className="p-4">

                           <h2 className="text-xl font-bold mb-2">{product?.title}</h2>

                               <div className=" flex items-center justify-between mb-2">

                                 <span className="text-sm text-muted-foreground">{categoryOptionsMap[product?.category]}</span>
                                 <span className="text-lg font-bold">{brandOptionsMap[product?.brand]}</span>
                               </div>

                                <div className=" flex items-center justify-between mb-2">

                                 <span className={`${product?.price > 0 ? "line-through" : '' } text-lg font-semibold text-primary`}>${product?.price}</span>
                                 {

                                    product?.salePrice >  0 ? ( <span className="text-lg font-semibold text-primary">${product?.salePrice}</span>):
                                     null 

                                 }
                               </div>
                       </CardContent>

                   

                </div>
                 <CardFooter>


                       <Button className="w-full bg-black text-white p-4 mt-3" onClick={()=>handleAddToCart(product?._id)}>
                         Add to Cart

                       </Button>
                    </CardFooter>



         </Card>





    </div>

    </>
  )
}


export default ShoppingProductTile;