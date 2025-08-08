 
const mainBlock =document.querySelector("main.items");
 
 
 function showcart(){
    const shopBlock=document.querySelector(".shop-cart-block");
    shopBlock.classList.toggle("active");
    if(shopBlock.classList.contains("active"))
        mainBlock.style.width="60%"
    else
        mainBlock.style.width="90%"
 }

items.forEach((item) => {
    mainBlock.innerHTML += `<div class="item">
            <img src="img/${item.img}">
            <h4>${item.name} – ${item.price}$</h4>
            <p>${item.desc}</p>
            <div class="add-to-cart" onclick="addToCart(${item.id})"><i class="fas fa-cart-plus"></i></div>
        </div>`;
});



let shopCart=[];
if(localStorage.getItem("shopCart")!=undefined)
{shopCart=JSON.parse(localStorage.getItem("shopCart"))
showcart()
updateShopCart()

}


function delall(){
    shopCart=[]
    updateShopCart()
   
}
 
function delone(id){

     let itemInCart = shopCart.find((item) => item.id == id);
     itemInCart.count=0
     shopCart = shopCart.filter(item => item.count > 0);

    updateShopCart()} 




function setItemCount(id,input) {
    let value = parseInt(input.value);
    let item = shopCart.find((item) => item.id === id);
    if (value >= 1 && value <= item.leftItems) {
        item.count = value;

    } else {
      
        input.value = item.count;
        alert(`Можно выбрать от 1 до ${item.leftItems} штук`);
    }

    updateShopCart();
}






function addToCart(id) {
    let itemInCart = shopCart.find((item) => item.id == id);
    if (itemInCart) {
        changeCountItems('+', id);
    } else {
        let item = items.find((item) => item.id == id);
        shopCart.push({
            ...item,
            count: 1
        });
    }

    updateShopCart();
}



function updateShopCart() {
    const shopCartItems = document.querySelector("#shop-cart");

    shopCartItems.innerHTML = "";
    elementCount = 0,totalPrice=0;

    shopCart.forEach((el) => {
        shopCartItems.innerHTML += `
            <div class="shop-item">
                <div class="info">
                    <img src="img/${el.img}" alt="">
                    <span class="title">${el.name}</span>
                </div>
                <div class="price">${el.price}</div>
                <div class="count">
                    <button class="minus" onclick="changeCountItems('-', ${el.id})">-</button>
                    <input type="text" value="${el.count}" onchange="setItemCount(${el.id}, this)"> 
                    <button class="plus" onclick="changeCountItems('+', ${el.id})">+</button>
                    <button class="del" onclick="delone(${el.id})">&times;</button>
                </div>
            </div>
        `;
        elementCount += el.count;
        totalPrice+=el.price*el.count
    });


let format = new Intl.NumberFormat("en-US",{
    style:'currency',currency:'USD'
})

    document.querySelector("#count-items").textContent=elementCount;
 document.querySelector(".go-shop b").textContent= format.format(totalPrice)
 localStorage.setItem("shopCart",JSON.stringify(shopCart))
 
}

function changeCountItems(action,id){
   let item = shopCart.find((item) => item.id == id);

    if(action=='-' && item.count>1)
    {
 item.count--
    }
    else if (action=='+'&& item.count<item.leftItems)
    {
        item.count++
    }
    else if (action=='-' && item.count==1)
    {
    shopCart= shopCart.filter((item)=>item.id!=id)
    }
    updateShopCart()
}
