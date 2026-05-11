

import React from 'react'

import {Card, CardContent, CardFooter} from "../../components/ui/card";
import {Button} from '../../components/ui/button';

function AdminProductTile({product, setFormData, setOpenCreateProduct, setcurrentEditedId, handleDeleteProduct}) {



  return(
        <>
        <Card className="w-full mx-auto max-w-sm mt-3" >

        <div >

          <div className='relative'>
             <img src={product?.image} alt={product.title} className="w-full h-[300] object-cover rounded-t-lg"/>


           </div>

            <CardContent>

             <h2 className='text-xl font-bold mb-2 mt-2'> {product.title} </h2>
             <div className='mb-2 flex justify-between items-center'>

                <span className={`${product.price > 0 ? 'line-through' : ''} font-semibold text-lg text-primary`}>${product.price}</span>
                
                {product?.salePrice > 0 ? (
                <span className="font-bold text-lg">${product.salePrice}</span>) :
                     null
                    
               }
                
             </div>
            </CardContent>

            <CardFooter className="flex justify-between items-center">
              <Button className="bg-black text-white py-3" onClick={()=>{

                 setOpenCreateProduct(true);
                 setcurrentEditedId(product?._id);
                 setFormData(product)
              }}>Edit</Button>

              <Button onClick={() => handleDeleteProduct(product?._id)} className="bg-black text-white py-3">Delete</Button>
            </CardFooter>
        </div>
           
             
        
     </Card>

        
        
        </>
      
    
  );
}

export default AdminProductTile;
