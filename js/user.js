let userInfo = document.querySelector ("#user_info")
let userD = document.querySelector ("#user")
let links = document.querySelector ("#links")
let logOutBtn =document.querySelector("#logout");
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
