function buyNow(){

    alert("Thank you for choosing AZmoora Handmade 💜");
}

function searchProducts(){

    const input =
    document.getElementById("searchInput").value.toLowerCase();

    const products =
    document.querySelectorAll(".product-card");

    products.forEach((product)=>{

        const title =
        product.querySelector("h3").innerText.toLowerCase();

        if(title.includes(input)){

            product.style.display = "block";

        }else{

            product.style.display = "none";

        }

    });

}