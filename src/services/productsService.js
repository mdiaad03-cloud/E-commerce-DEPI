import api from "./api";

// Get All Products
export async function getAllProducts(limit,signal,params){
    const res=await api.get("/products",{params:{limit,...params},signal});
    return res.data.products;
}

// Get Product By Id
export async function getProductById(id,signal){
    const res=await api.get(`/products/${encodeURIComponent(id)}`,{signal});
    return res.data;
}

// Get All Categories
export async function getAllCategories(signal){
    const res=await api.get("/products/categories",{signal});
    return res.data;
}

// Get Products By Category
export async function getProductsByCategory(slug,signal){
    const res=await api.get(`/products/category/${encodeURIComponent(slug)}`,{signal});
    return res.data.products;
}

// Search Products
export async function searchProducts(q,signal){
    const res=await api.get("/products/search",{params:{q,limit:0},signal});
    return res.data.products;
}
