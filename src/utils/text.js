// "womens-dresses" => "Womens dresses"
export function getCategoryName(slug){
    const name=slug.replaceAll("-"," ");
    return name.charAt(0).toUpperCase()+name.slice(1);
}
