const heroSlider = new Splide('.hero-slider', {

  type: 'loop',
  perPage: 1,
  perMove: 1,
  autoplay: true,
  interval: 1500,
  arrows: false,
  pagination: false,
  drag: true,
  //   gap: '20px',
  speed: 800,

}).mount();


const allProducts = [
  {
    proName: 'Fried Chicken',
    proCat: 'Chicken',
    proPrice: 20.00,
    proAmount: 1,
    isSuper: true,
    proImg: './assists/images/chicken-1.png'
  },
  {
    proName: 'Grilled Chicken',
    proCat: 'Chicken',
    proPrice: 25.00,
    proAmount: 1,
    isSuper: false,
    proImg: './assists/images/chicken-2.png'
  },
  {
    proName: 'Sweet & Sour',
    proCat: 'Chicken',
    proPrice: 19.00,
    proAmount: 1,
    isSuper: false,
    proImg: './assists/images/chicken-3.jpg'
  },
  {
    proName: 'Asian chicken',
    proCat: 'Chicken',
    proPrice: 30.00,
    proAmount: 1,
    isSuper: false,
    proImg: './assists/images/chicken-4.jpg'
  },
  {
    proName: 'Roasted chicken',
    proCat: 'Chicken',
    proPrice: 36.00,
    proAmount: 1,
    isSuper: false,
    proImg: './assists/images/chicken-5.jpeg'
  },
  {
    proName: 'Special Burger',
    proCat: 'Burger',
    proPrice: 10.00,
    proAmount: 1,
    isSuper: true,
    proImg: './assists/images/burger-1.png'
  },
  {
    proName: 'Prime Burger',
    proCat: 'Burger',
    proPrice: 12.00,
    proAmount: 1,
    isSuper: false,
    proImg: './assists/images/burger-2.png'
  },
  {
    proName: 'Double Burger',
    proCat: 'Burger',
    proPrice: 10.00,
    proAmount: 1,
    isSuper: false,
    proImg: './assists/images/burger-3.png'
  },
  {
    proName: 'Cheese Burger',
    proCat: 'Burger',
    proPrice: 14.00,
    proAmount: 1,
    isSuper: true,
    proImg: './assists/images/res-5.jpg'
  },
  {
    proName: 'Beef Burger',
    proCat: 'Burger',
    proPrice: 18.00,
    proAmount: 1,
    isSuper: false,
    proImg: './assists/images/burger-4.png'
  },
  {
    proName: 'Mashroom Pizza',
    proCat: 'Pizza',
    proPrice: 30.00,
    proAmount: 1,
    isSuper: false,
    proImg: './assists/images/pizza-1.jpeg'
  },
  {
    proName: 'Susage Pizza',
    proCat: 'Pizza',
    proPrice: 28.00,
    proAmount: 1,
    isSuper: true,
    proImg: './assists/images/pizza-2.jpg'
  },
  {
    proName: 'Margrita Pizza',
    proCat: 'Pizza',
    proPrice: 19.00,
    proAmount: 1,
    isSuper: true,
    proImg: './assists/images/res-3.jpg'
  },
  {
    proName: 'Veges Pizza',
    proCat: 'Pizza',
    proPrice: 18.50,
    proAmount: 1,
    isSuper: false,
    proImg: './assists/images/pizza-4.png'
  },
  {
    proName: 'Peproni Pizza',
    proCat: 'Pizza',
    proPrice: 23.00,
    proAmount: 1,
    isSuper: false,
    proImg: './assists/images/pizza-5.png'
  }
]

const superList = document.querySelector('.super-list')

allProducts.forEach((value, index) => {
  if (value.isSuper) {
    superList.innerHTML += `
    <div class="splide__slide">
      <div class="card">
    
          <div class="card-img">
            <img src="${value.proImg}" alt="">
          </div>

          <div class="card-body">
            <span>${value.proName}</span>
            <p>Product Price : $${value.proPrice.toFixed(2)}</p>
            <button class="btn" onclick="addToCart(${index})">
              Add to card
              <i class="fa-solid fa-cart-shopping"></i>
            </button>
          </div>

        </div>
      </div>
    `
  }

})

const slider = new Splide('.slider', {

  type: 'loop',
  perPage: 5,
  perMove: 1,
  // autoplay: true,
  // interval: 1500,
  arrows: false,
  pagination: false,
  drag: true,
  // gap: '20px',
  // speed: 800,
  breakpoints: {
    1400: {
      perPage: 4
    },
    1200: {
      perPage: 3
    },
    860: {
      perPage: 2
    },
    560: {
      perPage: 1
    }
  }

}).mount();



document.querySelector('.slider-control .next').addEventListener('click', () => {
  slider.go('>')
})
document.querySelector('.slider-control .prev').addEventListener('click', () => {
  slider.go('<')
})

const navBar = document.querySelector('nav')
const mobileListBtn = document.querySelector('.mobile-list-btn')
const mobileLinks = document.querySelector('.mobile-links')

mobileListBtn.onclick = function () {
  mobileLinks.classList.toggle('active')
  this.classList.toggle('active')
}

document.addEventListener('scroll', () => {
  if (scrollY > 600) {
    navBar.classList.add('active')
  } else {
    navBar.classList.remove('active')
  }

})

const cartBtn = document.querySelector('.cart-btn')
const cart = document.querySelector('.cart')
const closeBtn = document.querySelector('.close-btn')


cartBtn.onclick = (e) => {
  cart.classList.add('active')

  e.target.classList.add('active')
}

closeBtn.onclick = () => {
  cart.classList.remove('active')

  cartBtn.classList.remove('active')
}
//-------------------------------
const cartMessage = document.querySelector('.cart #cartMessage')
const aside = document.querySelector('.cart aside')
const total = document.getElementById('total')
const toaster = document.querySelector('.toaster')
const toasterProName = document.querySelector('.toaster .message span')
const toasterMessage = document.querySelector('.toaster .message b')
const toasterIcon = document.querySelector('.toaster .icon')
const delWarning = document.querySelector('.del-warning')
const delProName = document.querySelector('.del-warning .message span')
const cancelDelete = document.querySelector('.del-warning .actions button:nth-of-type(2)')
const confirmDelete = document.querySelector('.del-warning .actions button:nth-of-type(1)')


let deleteIndex

let cartItems = JSON.parse(localStorage.getItem('cartItems')) || []

displayCartItems()


function addToCart(index) {

  let find = cartItems.find((e) => e.proName == allProducts[index].proName)

  if (!find) {



    cartItems.push(allProducts[index])

    toasterMessage.innerHTML = `is added successfully to your cart`
    toasterIcon.innerHTML = `<i class="fa-solid fa-circle-check"></i>`
    toasterIcon.style.color = `var(--success-color)`
  } else {
    toasterMessage.innerHTML = `is already exist in your cart`
    toasterIcon.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i>`
    toasterIcon.style.color = `var(--danger-color)`
  }



  toaster.classList.add('active')
  toasterProName.innerHTML = `(${allProducts[index].proName})`


  setTimeout(() => {
    toaster.classList.remove('active')
  }, 1300)

  displayCartItems()
}

function displayCartItems() {

  if (cartItems.length == 0) {
    cartMessage.style.display = 'block'
  } else {
    cartMessage.style.display = 'none'
  }

  let item = ''
  let totalPrice = 0

  cartItems.forEach((value, index) => {

    totalPrice += value.proPrice * value.proAmount

    item += `
            <div class="cart-item">
                <div class="item-img">
                    <img src="${value.proImg}" alt="">
                </div>

                <div class="item-title">
                    <span>${value.proName}</span>
                    <span>$${value.proPrice.toFixed(2)}</span>
                </div>

                <div class="item-action">
                    <button class="plus-btn" onclick="handelAmount(${index} , 'plus')"><i class="fa-solid fa-plus"></i></button>
                    <span class="counter">(${value.proAmount})</span>
                    <button class="minus-btn" onclick="handelAmount(${index} , 'minus')"><i class="fa-solid fa-minus"></i></button>
                </div>

                <div class="item-del">
                    <button class="trash-btn" onclick="handelDeleteProduct(${index})">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </div>  
        `
  })

  aside.innerHTML = item
  total.innerHTML = `$${totalPrice.toFixed(2)}`

  localStorage.setItem('cartItems', JSON.stringify(cartItems))
}

function deleteProduct(index) {
  cartItems.splice(index, 1)
  displayCartItems()
}

function handelDeleteProduct(index) {
  delWarning.classList.add('active')
  delProName.innerHTML = `(${cartItems[index].proName})`
  deleteIndex = index
}

cancelDelete.addEventListener('click', () => {
  delWarning.classList.remove('active')
})

confirmDelete.addEventListener('click', () => {
  deleteProduct(deleteIndex)
  delWarning.classList.remove('active')
})

function handelAmount(index, action) {

  if (action == 'plus') {
    ++cartItems[index].proAmount
  } else {
    if (cartItems[index].proAmount == 1) {
      cartItems[index].proAmount = 1
    } else {
      --cartItems[index].proAmount
    }
  }

  displayCartItems()
}

