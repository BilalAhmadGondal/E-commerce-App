import { Select } from "../ui/select";
import {Label} from "../ui/label"; 
import {Input} from "../ui/input";
import { Button } from "../ui/button";
import { SelectTrigger, SelectValue, SelectContent, SelectItem } from "../ui/select";
import {Textarea} from "../ui/textarea";



function CommonForm({formControl, formData, onSubmit, setFormData, buttonText, isBtnDisabled, setOpenCreateProduct}){

   function renderInputsByComponentType(getControlItem){

   let element = null;

   const value = formData[getControlItem.name] || '' ;
    


   switch(getControlItem.componentType){


   case 'input':
      element = (<Input
         name= {getControlItem.name}
         placeholder= {getControlItem.placeholder}
         id={getControlItem.name}
         type= {getControlItem.type}
         value={value}
         onChange= { 
                 event => setFormData({

                      ...formData, 
                      [getControlItem.name] : event.target.value

                 })

         }
      />
      );

      break;

      
   case 'select':
      element = (
         <Select value={value} onValueChange={(value)=> setFormData({

              ...formData, 
              [getControlItem.name] : value


         })}>

            <SelectTrigger className="w-full">

                 <SelectValue placeholder={getControlItem.label}></SelectValue>

            </SelectTrigger>

            <SelectContent>
             {

               getControlItem.options && getControlItem.options.length > 0 ? getControlItem.options.map(optionsItem => <SelectItem key={optionsItem.id}  value={optionsItem.id}>

                  {optionsItem.label}

               </SelectItem>): null


               
             }


            </SelectContent>

         </Select>
      );
         break;
         case 'textarea':
            element =(
                 <Textarea 
                 
                 name = {getControlItem.name}
                 placeholder = {getControlItem.placeholder}
                   value={value}
                    id={getControlItem.id}
                    
                   onChange= { 
                 event => setFormData({

                      ...formData, 
                      [getControlItem.name] : event.target.value

                 })

         }
                 
                 />


            )
            break;
default:
     
      element = (<Input
         name= {getControlItem.name}
         placeholder= {getControlItem.placeholder}
         id={getControlItem.name}
         type= {getControlItem.type}
         value={value}
         onChange= { 
                 event => setFormData({

                      ...formData, 
                      [getControlItem.name] : event.target.value

                 })

         }
      />
      );
      

break;



 
   }
   return element;
   }
 return(  

        
    <form onSubmit={onSubmit}>
         
      <div className="flex flex-col gap-3">
     

     {

      formControl.map(controlitem=> <div className="grid gap-1.5 w-full"  key={controlitem.name}> 
      
          <Label className="mb-1"> {controlitem.label}</Label>

          

            {renderInputsByComponentType(controlitem)}
          
          
           
       </div>) 

     }
                

      </div>
    
    <Button
      type="submit"
      className="mt-2 w-full bg-black text-white py-3"
      disabled={isBtnDisabled}
      onClick={() => setOpenCreateProduct?.(false)}
    >
      {buttonText || 'Submit'}
    </Button>
    </form>



 )
 

}

export { CommonForm };
export default CommonForm;
