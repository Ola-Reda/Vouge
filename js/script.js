// async function getData() {
//     let response = await fetch("https://api.escuelajs.co/api/v1/products")
//     console.log(response)
//     let data = await response.json()
//     console.log(data)
// }

// getData()
const userName = document.getElementById("inputName")
const email = document.getElementById("inputEmail")
const password = document.getElementById("inputPassword")
const termsCheck = document.getElementById("Terms")
const confirmPassword = document.getElementById("inputConfirmPassword")
const message = document.getElementById("message")

let users = JSON.parse(localStorage.getItem("userinfo")) || [];

//register function
function signUp(e) {
    e.preventDefault();
    userName.value = userName.value.trim();
    email.value = email.value.trim().toLowerCase();
    if(userName.value == "" || email.value == "" || password.value == "" ) {
        message.innerHTML = "All inputs are required"
        message.classList.add("block")
        message.classList.remove("d-none")
    } else {
        //check if email already exist
        for(let i =0; i < users.length; i++) {
            if (email.value == users[i].email) {
                message.innerHTML = "Email already exists"
                message.classList.add("block")
                message.classList.remove("d-none")
                return false
            }
        }
        if (!nameVailation()) {
            message.innerHTML = "Username must be 3 to 16 characters: letters, numbers, . _ - only, and it must start and end with a letter or number";
            message.classList.add("block");
            message.classList.remove("d-none");
            return;
        }
        if (!emailVailation()) {
            message.innerHTML = "Enter a valid email, like name@example.com";
            message.classList.add("block");
            message.classList.remove("d-none");
            return;
        }
        if (!passwordVailation()) {
            message.innerHTML = "Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number, and one of these symbols: @ $ ! % * ? &";
            message.classList.add("block");
            message.classList.remove("d-none");
            return;
        }
        if (!termsCheck.checked) {
            message.innerHTML = "You must agree to the terms";
            message.classList.add("block");
            message.classList.remove("d-none");
            return;
        }
        let userInfo = {
            name: userName.value,
            email: email.value,
            password: password.value,
        }
        message.classList.add("d-none")
        users.push(userInfo)
        localStorage.setItem("userinfo", JSON.stringify(users))
        console.log(users)
        location.href = "login.html"
    }
}


//login function
function login() {
    if(email.value == "" || password.value == ""){
        message.innerHTML = "All inputs is required"
        message.classList.add("block")
        message.classList.remove("d-none")
    }
    else{
        for(let i = 0; i < users.length; i++) {
            if(email.value != users[i].email && password.value != users[i].password) {
                message.innerHTML = "incorrect email or password"
                message.classList.add("block")
                message.classList.remove("d-none")
            }else {
                location.href = "index.html"
            }
        }
    }
}


//vaildation function
function nameVailation() {
    var regax = /^[a-zA-Z0-9](?:[a-zA-Z0-9._-]{1,14})[a-zA-Z0-9]$/
    const name = userName.value
    if(regax.test(name)){
        userName.classList.add("is-valid")
        userName.classList.remove("is-invalid")
        return true
    }else {
        userName.classList.remove("is-valid")
        userName.classList.add("is-invalid")
        return false
    }
}

function emailVailation() {
    var regax = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    const myEmail = email.value
    if(regax.test(myEmail)){
        email.classList.add("is-valid")
        email.classList.remove("is-invalid")
        return true
    }else {
        email.classList.remove("is-valid")
        email.classList.add("is-invalid")
        return false
    }
}


function passwordVailation() {
    var regax = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
    const myPassword = password.value
    if(regax.test(myPassword)){
        password.classList.add("is-valid")
        password.classList.remove("is-invalid")
        return true
    }else {
        password.classList.remove("is-valid")
        password.classList.add("is-invalid")
        return false
    }
}

//home page 
//hero swiper 
const heroSwiper = new Swiper('.hero-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
    },
});

//brand swiper 
const brandSwiper = new Swiper('.brand-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    breakpoints: {
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
        1280: {
            slidesPerView: 5,
        },
    },
});

//brand swiper 
const productsSwiper = new Swiper('.products-swiper', {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    breakpoints: {
        768: {
            slidesPerView: 2,
        },
        1024: {
            slidesPerView: 3,
        },
        1280: {
            slidesPerView: 4,
        },
    },
});



//NewArrivalProducts
let categories = [
    "womens-dresses",
    "mens-shirts",
    "tops",
    "womens-shoes"
];
async function getNewArrivalProducts() {
    let requests = categories.map(async category => {
        let response = await fetch(`https://dummyjson.com/products/category/${category}`)
        let data = await response.json()
        return data.products;
        
    })
    let results = await Promise.all(requests);
    let allProducts = results.flat() 
    console.log(allProducts);
    displayNewArrivalProducts(allProducts)
}
getNewArrivalProducts()
function displayNewArrivalProducts(products) {
    let box = ''
    products.map(product => {
        box += `
        <div class="swiper-slide">
            <div class="product shadow-sm rounded p-3">
                <img src="${product.thumbnail}" class="rounded img-fluid w-100" alt="product-image">
                <div class="mt-4 d-flex align-items-center justify-content-between">
                    <div>
                        <h6 class="product-name fw-semibold mb-1">${product.title}</h6>
                        <p class="product-category fw-medium m-0">${product.category}</p>
                    </div>
                    <span class="product-price fw-bold">${product.price}</span>
                </div>
            </div>
        </div>
        `
    })
    document.querySelector("#newArrivalProducts").innerHTML = box
}