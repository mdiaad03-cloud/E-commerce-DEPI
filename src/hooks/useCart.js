import { useContext } from "react";
import { CartContext } from "../context/cartStore";

function useCart(){
    return useContext(CartContext);
}

export default useCart;
