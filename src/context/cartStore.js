import { createContext } from "react";

export const CART_KEY="luminae-cart";
export const CartContext=createContext(null);

// Get Saved Cart
export function getSavedCart(){
    try{
        const items=JSON.parse(localStorage.getItem(CART_KEY));
        return Array.isArray(items)?items:[];
    }catch{
        return [];
    }
}

// Change Quantity (item is removed at 0)
function changeQuantity(items,id,amount){
    return items
        .map((item)=>item.id===id?{...item,quantity:item.quantity+amount}:item)
        .filter((item)=>item.quantity>0);
}

export function cartReducer(items,action){
    switch(action.type){
        case "add":{
            const {id,title,price,discountPercentage,thumbnail}=action.product;
            if(items.some((item)=>item.id===id)){
                return changeQuantity(items,id,action.quantity);
            }
            return [...items,{id,title,price,discountPercentage,thumbnail,quantity:action.quantity}];
        }
        case "increase":
            return changeQuantity(items,action.id,1);
        case "decrease":
            return changeQuantity(items,action.id,-1);
        case "delete":
            return items.filter((item)=>item.id!==action.id);
        case "clear":
            return [];
        default:
            return items;
    }
}
