import { Fragment } from "react";
import { FilterOptions } from "../../config/index"
import { Label } from "../ui/label";
import {Checkbox} from "../ui/checkbox";
import {Separator} from "../ui/separator";

function ProductFilter({filters, handleFilter}) {
  return (
    <div className="bg-background rounded-lg shadow-sm">
      
        <div className="border-b p-4">
            <h2 className="text-lg font-extrabold"> Filters</h2>


        </div>

        <div className="p-4 space-y-4">
 
              { Object.keys(FilterOptions).map((keyItem)=> (
     
                   <Fragment key={keyItem}>

                        <h3 className="text-base font-bold">{keyItem}</h3>
                        <div className="grid gap-4 mt-2">
                            {
                               FilterOptions[keyItem].map((option)=> (   

                                       <Label key={option.id} className="flex font-medium items-center gap-2">
                                          
                                      <Checkbox
                                        checked={filters?.[keyItem]?.includes(option.id)}
                                        onCheckedChange={() => { handleFilter(keyItem, option.id)}}
                                      />
                                      {option.label}

                                       </Label>

                               ))


                            }


                        </div>
                    <Separator className=" bg-gray-200"/>

                   </Fragment>


               ))}


        </div>

    </div>
  )
}

export default ProductFilter;
