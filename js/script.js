// login   sign up + save data in local storage 
// products // add products to cart // add some products fav and delete
// add 1 or more products 
// user without login can see only the products 
//////////////////////////////////////////////////////////////////////////////////
let userInfo = document.querySelector ("#user_info")
let userD = document.querySelector ("#user")
let links = document.querySelector ("#links")
let searchType=document.querySelector("#searchType");
let searchbtn=document.querySelector("#searchbtn");
let logOutBtn =document.querySelector("#logout");
let searchinpt=document.querySelector("#searchinpt");
let shoppingCartIcon = document.querySelector(".shopping_cart");
let cartsProducts = document.querySelector(".carts_products");
let allProducts = document.querySelector(".products");
let badge=document.querySelector  (".badge");
let cartProductDiv = document.querySelector(".carts_products div");
let addItem = localStorage.getItem("productInCart")?JSON.parse(localStorage.getItem("productInCart")) :[];
let favorites = localStorage.getItem("favorites")? JSON.parse(localStorage.getItem("favorites")): [];


if (localStorage.getItem("firstName")){
    links.remove()
    userInfo.style.display ="flex"
    userD.innerHTML = ` Hello,${localStorage.getItem("firstName")}`
}
logOutBtn.addEventListener("click",function () {
    localStorage.clear();
    setTimeout(()=>{
        window.location="login.html"
    },1500)
    
})
////////////////////////////////////////////////////////////////////////////////
async function getDataFromAPI(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;

  } catch (error) {
    console.error("Error fetching data:", error);
    return []; 
  }
}
let products;
getDataFromAPI("https://dummyjson.com/products")
  .then(data => {
    if (data) {
    //   console.log("API Data:", data);
    products=[...data.products];
     drawItems (products);
    }
  });
function drawItems(products) {
  let y = products.map(item => {
    let shortDesc = item.description.length > 70 
      ? item.description.substring(0, 70) + "..." 
      : item.description;

    return `
      <div class="col-lg-4 col-md-6 mb-4 py-5">
        <div class="card product-card shadow-sm h-100">
          <img class="card-img-top product-img" src="${item.images[0]}" alt="${item.title}">
          
          <div class="card-body text-center">
            <h5 class="card-title fw-bold">${item.title}</h5>
            <p class="text-primary fw-semibold">Price: $${item.price}</p>
            <p class="text-muted"><small><span class="text-primary">Category:</span> ${item.category}</small></p>

            <p class="card-text" id="desc-${item.id}"><span class="text-primary">Description:</span>
              ${shortDesc}
            </p>
            ${
              item.description.length > 70
              ? `<button class="btn btn-sm btn-outline-primary" onclick="toggleDescription(${item.id}, '${item.description.replace(/'/g, "\\'")}')">Show More</button>`
              : ""
            }
          </div>

          <div class="card-footer d-flex justify-content-around align-items-center">
            <i class="fas fa-heart fav  fa-xl" onclick="toggleFavorite(${item.id}, this)" style="cursor:pointer;"></i>
            <button class="btn btn-sm btn-primary" onclick="addToCart(${item.id},this)">Add To Cart</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  allProducts.innerHTML = y;
}
function toggleDescription(id, fullText) {
  let descElement = document.getElementById(`desc-${id}`);
  let button = descElement.nextElementSibling; // 

  if (button.innerText === "Show More") {
    descElement.innerText = fullText;
    button.innerText = "Show Less";
  } else {
    descElement.innerText = fullText.substring(0, 70) + "...";
    button.innerText = "Show More";
  }
}
if(favorites){

}
if(addItem){
    renderCart(addItem);
}
function saveToLocalStorage() { 
    localStorage.setItem("productInCart", JSON.stringify(addItem));
 }
function countUniqueElements(arr) {
     return arr.reduce((acc, product) => { let found = acc.find(p => p.element.id === product.id); 
    if (found) { 
        found.count++; } 
else { acc.push({ element: product, count: 1 }); } 
return acc; }, []);
 }
 //////////////////////////
 function renderCart(addItem) {
     cartProductDiv.innerHTML = ""; 
     let uniqueProducts = countUniqueElements(addItem);
     let total = 0; 
     uniqueProducts.forEach(item => {
         total += item.element.price * item.count;
         let productDiv = document.createElement("div");
         productDiv.classList.add("bg-light", "rounded-3", "my-1", "ps-2");
    productDiv.innerHTML = `
      <div class="d-flex">
        <h5 class="w-50">${item.element.title}</h5>
        <div class="w-50">
          <p> Price : </p>
          <span class="price">$ ${item.element.price * item.count}</span>
        </div>
      </div>
      <button type="button" class="btn btn-outline-secondary minus">-</button>
      <span class="quantity">${item.count}</span>
      <button type="button" class="btn btn-outline-secondary plus">+</button>`;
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
        cartsProducts.style.display="none";
    }
    renderCart(addItem);
}
});
productDiv.querySelector(".plus").addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem.push(item.element); 
    saveToLocalStorage(addItem);
    renderCart(addItem);
});
badge.innerHTML=addItem.length;

cartProductDiv.appendChild(productDiv);
});
}
function addToCart(productId, btn) {
  if (localStorage.getItem("firstName")) {
    let index = addItem.findIndex(item => item.id === productId);

    if (index === -1) {
      let choosenItem = products.find((item) => item.id === productId);
      addItem = [...addItem, choosenItem];
      btn.innerText = "Remove From Cart";
      btn.classList.remove("btn-primary");
      btn.classList.add("btn-danger");
    } else {
      addItem = addItem.filter(item => item.id !== productId);
      btn.innerText = "Add To Cart";
      btn.classList.remove("btn-danger");
      btn.classList.add("btn-primary");
    }

    saveToLocalStorage(addItem);
    renderCart(addItem);

  } else {
    window.location = "login.html";
  }
}

//////////////////////////////////////////////////////////////////////////
shoppingCartIcon.addEventListener("click", opencart)

function opencart(){
     if(cartProductDiv.innerHTML !=""){
         if(cartsProducts.style.display=="block"){
            cartsProducts.style.display="none"
         }else {
            cartsProducts.style.display="block"
         }
     } 
}
//////////////////////////////////////////////////////////////////////////////
searchinpt.setAttribute('oninput','search(this.value);')
searchbtn.addEventListener("click",()=> {
    search(searchinpt.value);
})
function search(searchTerm){
    var searchList=[];
    if(searchType.value==="Search by Category"){
        for(var i=0;i<products.length;i++){
            if(products[i].category.trim().toLowerCase().includes(searchTerm.trim().toLowerCase())==true){
                searchList.push(products[i]);    
            }
        }
    }
else{
    for(var i=0;i<products.length;i++){
        if(products[i].title.trim().toLowerCase().includes(searchTerm.trim().toLowerCase())==true){
            searchList.push(products[i]);    
        }
    }
}
drawItems(searchList);
}

/////////////////////////////////


function isInFavorites(id) {
  return favorites.some(item => item.id === id);
}
function toggleFavorite(id, heartElement) {
    if(localStorage.getItem("firstName")){
  let choosenItem = products.find((item) => item.id === id);
  if (isInFavorites(id)) {
    favorites = favorites.filter(item => item.id !== id);
    heartElement.style.color = "black"; 
  } else {
    favorites.push(choosenItem);
    heartElement.style.color = "red"; 
  }
   localStorage.setItem("favorites", JSON.stringify(favorites));
    }
    else {
        window.location ="login.html"
    }
//    console.log(favorites);
}


 /////////////////////////