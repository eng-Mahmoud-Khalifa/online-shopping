
let cartProductDiv = document.querySelector(".products");
let badge=document.querySelector  (".badge");
let tprice=document.querySelector(".tprice");
let favProducts=document.querySelector(".favProducts");
let addItem = localStorage.getItem("productInCart")?JSON.parse(localStorage.getItem("productInCart")) :[];
let favorites=localStorage.getItem("favorites")? JSON.parse(localStorage.getItem("favorites")): [];
if(favorites){
    drawItems (favorites);
}
if(addItem)
{
     drawCartProducts(addItem);
}
function saveToLocalStorage(addItem) { 
    localStorage.setItem("productInCart", JSON.stringify(addItem));
 }
function countUniqueElements(arr) {
     return arr.reduce((acc, product) => { let found = acc.find(p => p.element.id === product.id); 
    if (found) { 
        found.count++; } 
else { acc.push({ element: product, count: 1 }); } 
return acc; }, []);
 }
function  drawCartProducts(addItem) {
  cartProductDiv.innerHTML = ""; 
  let uniqueProducts = countUniqueElements(addItem);
  let total = 0; 
  uniqueProducts.forEach(item => {
    total += item.element.price * item.count;
    let productDiv = document.createElement("div");
    productDiv.classList.add("itemInCart","d-flex", "col-lg-5","p-3");
    productDiv.innerHTML =`<div class="col-4">
                <img class="img-fluid rounded-3 " src="${item.element.images[0]}" alt="">
            </div>
             <div class="product_item_desc pt-2 w-50 m-auto">
            <h2>${item.element.title}</h2>
            <p> Category :${item.element.category}</p>
            <p> Price : $${item.element.price}</p>
             <button type="button" class="btn btn-outline-secondary minus">-</button>
             <span class="quantity">${item.count}</span>
             <button type="button" class="btn btn-outline-secondary plus">+</button>
             <button class="add_to_cart btn btn-danger ms-2 " onClick="removeFromCart(${item.element.id})">Remove From Cart</button>`;
    productDiv.querySelector(".minus").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      let index = addItem.findIndex(p => p.id === item.element.id);
      if (index !== -1) {
        addItem.splice(index, 1); 
        saveToLocalStorage(addItem);
        if (addItem.length>0) {
     badge.innerHTML=addItem.length;
    }
    else{
        badge.innerHTML=0;
    }
        drawCartProducts(addItem);
      }
    });
    productDiv.querySelector(".plus").addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      addItem.push(item.element); 
      saveToLocalStorage(addItem);
      drawCartProducts(addItem);
    });
     badge.innerHTML=addItem.length;
    cartProductDiv.appendChild(productDiv);
  });
  localStorage.setItem("total",JSON.stringify(total));
  tprice.innerHTML=total;
}
function removeFromCart(id) {
    addItem = addItem.filter(item => item.id !== id);
    localStorage.setItem('productInCart',JSON.stringify(addItem));
    
    drawCartProducts(addItem)
}
/////////////////////
function drawItems (favor){
    let y = favor.map(item =>  `<div class="col-lg-4 col-md-6 mt-5 py-5">
        <div class="card product-card shadow-sm h-100">
          <img class="card-img-top product-img" src="${item.images[0]}" alt="${item.title}">
          
          <div class="card-body text-center">
            <h5 class="card-title fw-bold">${item.title}</h5>
            <p class="text-primary fw-semibold">Price: $${item.price}</p>
            <p class="text-muted"><small>Category: ${item.category}</small></p>

            <p class="card-text" id="desc-${item.id}">
              ${item.description }
            </p>
            
          </div>

            <div class=" mb-2 text-center">
            <i class="fas fa-heart  text-danger" id="favIcon" onClick="removeFavorite(${item.id},this)">
            </i></div>
        </div>       
          </div>
    </div>`
    ).join("");    
    favProducts.innerHTML = y;
}

function removeFavorite(id){    
     favorites = favorites.filter(item => item.id !== id);
     localStorage.setItem("favorites", JSON.stringify(favorites));
     drawItems(favorites);
     console.log(favorites);
}