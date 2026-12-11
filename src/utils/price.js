// Get New Price
export function getNewPrice(price,discountPercentage=0){
    return Number((price*(1-discountPercentage/100)).toFixed(2));
}

export function formatPrice(price){
    return `${price.toFixed(2)}$`;
}

// Free shipping over 100$
export function getShippingCost(subtotal){
    return subtotal>100?0:10;
}
