const searchInput= document.querySelector("#searchInput");


const productContainer= document.querySelector("#productContainer");


const products = [
    {
        name: "iPhone 15",
        category: "Mobile"
    },
    {
        name: "Samsung S24",
        category: "Mobile"
    },
    {
        name: "Nike Shoes",
        category: "Footwear"
    },
    {
        name: "Adidas Shoes",
        category: "Footwear"
    },
    {
        name: "HP Laptop",
        category: "Laptop"
    }
];

function renderProducts(productList) {
    productContainer.innerHTML="";

    productList.forEach((product)=>{
        const card= document.createElement('div');
        card.className= "card";
        card.textContent= product.name;
        productContainer.appendChild(card);
        

    })
}

renderProducts(products);


searchInput.addEventListener("input",()=>{
    const searchValue= searchInput.value.toLowerCase();

    const filteredProducts= products.filter((product)=>{
        return product.name.toLowerCase().includes(searchValue) || product.category.toLowerCase().includes(searchValue);
    })

    renderProducts(filteredProducts);
})