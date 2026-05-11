
   import {LayoutDashboard, ShoppingBasket, ShoppingCart} from "lucide-react";


export const RegisterFormControl =[

{
    name: "username",

    label: "Username",
    componentType: "input",
    placeholder: "Enter your username",
    type: "text"

},
   
{
    name: "email",

    label: "Email",
    placeholder : "Enter your email",
    componentType: "input",
    type: "email"

},

{
    name: "password",
     placeholder: "Enter your password",
    label: "Password",
    componentType: "input",
    type: "password"

},




]


export const LoginFormControl =[


   
{
    name: "email",

    label: "Email",
    placeholder : "Enter your email",
    componentType: "input",
    type: "email"

},

{
    name: "password",
     placeholder: "Enter your password",
    label: "Password",
    componentType: "input",
    type: "password"

},




]

export const addProductFormElements = [


{

    name: "title",
    label: "Title",
    componentType: "input",
    placeholder: "Enter product title",
    type: "text"
},{

    
    name: "description",
    label: "Description",
    componentType: "textarea",
    placeholder: "Enter product description"



},{

    
    name: "category",
    label: "Category",
    componentType: "select",
  
    options: [

        { id: "men" , label: "Men"},
        {id: "women" , label: "Women"},
        {id: "kids", label:"Kids"},
        {id: "accessories", label: "Accessories"},
        {id: "footwear", label: "Footwear"},
        
    ]
    
},{

label: "Brand",
name: "brand",

componentType: "select",

options :[

    {id: "nike", label: "Nike"},
    {id: "adidas", label: "Adidas"},
    {id: "puma", label: "Puma"},
    {id: "levis", label: "Levis"},
    {id: "zara", label: "Zara"},
   

]

},{

  name: "price",
  label: "Price",
  componentType: "input",
  placeholder: "Enter product price",
  type: "number"


},{
    name: "salePrice",
    label: "Sale Price",
    componentType: "input",
    placeholder: "Enter sale price",
    type: "number"

},{

    name: "totalStock",
    label: "Total Stock",
    componentType: "input",
    type: "number",
    placeholder: "Enter total stock"
}


]
    
export const shoppingViewHeaderMenuItems = [

  {
     id: 'home',
     label: 'Home',
     path: '/shopping/home'

  }, {

    id: 'men',
    label:'Men',
    path: '/shopping/listing'
  },{

id : 'women',
label: 'Women',
path : '/shopping/listing',

  },{
    id: 'kids',
    label: 'Kids',
    path: '/shopping/listing'

  },{
    id: 'footwear',
    label: 'Footwear',
    path: '/shopping/listing'
  }
,{
    id: 'accessories',
    label: 'Accessories',
    path: '/shopping/listing'
}


]

export const FilterOptions = {

    
category: [
    
        { id: "men" , label: "Men"},
        {id: "women" , label: "Women"},
        {id: "kids", label:"Kids"},
        {id: "accessories", label: "Accessories"},
        {id: "footwear", label: "Footwear"}
],
brand: [
    

    {id: "nike", label: "Nike"},
    {id: "adidas", label: "Adidas"},
    {id: "puma", label: "Puma"},
    {id: "levis", label: "Levis"},
    {id: "zara", label: "Zara"},
    {id: "h&m", label: "H&M"}


]

}

export const SortOptions = [

  {id: "price-lowtohigh" , label: "Price: Low to High"},
  {id: "price-hightolow", label: "Price: High to Low"},
  {id: "title-atoz", label: "Title: A to Z"},
  {id: "title-ztoa", label: "Title: Z to A"}



]

export const categoryOptionsMap = {

  'men' : 'Men',
  'women': 'Women',
  'kids': 'Kids',
  'accessories': 'Accessories',
  'footwear': 'Footwear'




}

export const brandOptionsMap = {

    'nike': 'Nike',
    'adidas' : 'Adidas',
    'puma': 'Puma',
    'levis': 'Levis',
     'zara': 'Zara',
     'h&m': 'H&M'

}