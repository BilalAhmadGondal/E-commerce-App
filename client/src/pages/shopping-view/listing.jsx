import ProductFilter from "../../components/shopping-view/filter";

import {ArrowUpDown } from "lucide-react";
import { DropdownMenu ,DropdownMenuTrigger, DropdownMenuContent ,DropdownMenuItem,DropdownMenuRadioGroup,DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuRadioItem} from "@/components/ui/dropdown-menu.jsx";
import {Button} from "../../components/ui/button";
import { SortOptions } from "../../config/index"
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchAllFilteredProducts, fetchProductDetails } from "../../store/shop/product-slice";
import ShoppingProductTile from "../../components/shopping-view/product-tile";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductDetails from "../../components/shopping-view/product-details";
import { addToCart, fetchCartItems } from "../../store/shop/cart-slice";

function ShoppingListing(){

       const dispatch = useDispatch();
      const {productList , productDetails} = useSelector((state)=> state.shopProduct);
      const {user} = useSelector((state)=> state.auth);

      const [filters , setFilters ] = useState({});
      const [sort , setSort] = useState(null);
     const [searchParams, setSearchParams] = useSearchParams();
     const [openDetailsDialog, setopenDetailsDialog] = useState(false);

  function handleSort(value){

    
    setSort(value);



  }


  function createSearchParamsHelper(filterParams){

   const queryParam = [];


    for(const [key, value] of Object.entries(filterParams)){

          if (Array.isArray(value) && value.length > 0  ) {

            const paramValue = value.join(',');

            queryParam.push(`${key} = ${encodeURIComponent(paramValue)}`);



          }
    }

          return queryParam.join('&');


  }
function handleFilter(getcurrentfiltercategory, getcurrentfilterid){
  const cpyFilters = { ...filters };
  const currentCategoryValues = cpyFilters[getcurrentfiltercategory] || [];
  const isAlreadySelected = currentCategoryValues.includes(getcurrentfilterid);

  if (isAlreadySelected) {
    cpyFilters[getcurrentfiltercategory] = currentCategoryValues.filter(
      (id) => id !== getcurrentfilterid
    );
  } else {
    cpyFilters[getcurrentfiltercategory] = [
      ...currentCategoryValues,
      getcurrentfilterid,
    ];
  }

  if (cpyFilters[getcurrentfiltercategory].length === 0) {
    delete cpyFilters[getcurrentfiltercategory];
  }

  setFilters(cpyFilters);
}

 function handleProductDetails(getProductId){

  dispatch(fetchProductDetails({ id: getProductId }));



 }



  function handleAddToCart(getCurrentProductId){


      dispatch(addToCart({userId: user?.id , productId: getCurrentProductId, quantity: 1})).then((data)=> 
      {
        if(data.payload.success){

        dispatch(fetchCartItems(user?.id));


        }
        
      }
  )};
  
// fetch list of filteredproducts by shopping controllers 

  useEffect(() => {
    dispatch(fetchAllFilteredProducts({ filters, sort }));
  }, [dispatch, filters, sort]);


useEffect(()=>{


  if(productDetails !== null){

    setopenDetailsDialog(true);
  }
},[productDetails]);

   useEffect(()=>{

    if(filters && Object.keys(filters).length > 0 ){

     const createQueryString = createSearchParamsHelper(filters);
     setSearchParams(new URLSearchParams(createQueryString));



    }




   } , [filters]);



return(

    <div className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6 p-4 md:p-6">

         
          <ProductFilter filters={filters} handleFilter={handleFilter}/>



       <div className="shadow-sm w-full rounded-lg bg-background">

              <div className="border-b p-4 flex items-center justify-between">

                     <h2 className="text-lg font-extrabold">All Products</h2>
                      <div className="flex items-center gap-3">


                           <span className="text-muted-foreground"> {productList?.length} </span>
                            <DropdownMenu>

                      <DropdownMenuTrigger asChild>

                       <Button className="flex items-center gap-1" size="sm" variant="outline">

                            <ArrowUpDown className="h-4 w-4" />
                            <span >Sort by</span>
                       </Button >

                      </DropdownMenuTrigger>

                      <DropdownMenuContent className="w-[200px] bg-white text-black " align="end"> 
                        
                       <DropdownMenuRadioGroup value={sort} onValueChange={handleSort}>
                            {
                            SortOptions.map(sortItem => (

                                   <DropdownMenuRadioItem key={sortItem.id} value={sortItem.id}>

                                          {sortItem.label}
                                   </DropdownMenuRadioItem>
                                   

                            ))
                          }
                       </DropdownMenuRadioGroup>



                      </DropdownMenuContent>
                    </DropdownMenu>
                      </div>

              </div>
             <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
                     
                  {  
                     productList && productList.length > 0 ? 
                      
                      productList.map((productItem) => (
                        <ShoppingProductTile handleProductDetails={handleProductDetails} key={productItem?._id} product={productItem} handleAddToCart={handleAddToCart} />
                      )) : null
                     
                         
                       

                  }

             </div>
                         
       </div>
            
            <ProductDetails productDetails={productDetails} open={openDetailsDialog} setOpen={setopenDetailsDialog}/>

    </div>

)


}

export default ShoppingListing;
