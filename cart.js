const cartSidebar = document.getElementById('cartSidebar');
const cartItems = document.getElementById('cartItems');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartToggle = document.getElementById('cartToggle'); // navbar cart icon
const closeCartBtn = document.getElementById('closeCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');

let cart = JSON.parse(sessionStorage.getItem('cart')) || [];

// ===== Click handler for Add to Cart =====
document.addEventListener('click', function(e){
  const btn = e.target.closest('.add-to-cart');
  if(!btn) return;

  // Product page: inside .product-card
  const card = btn.closest('.product-card');
  if(card){
    const name = card.querySelector('.card-title').innerText;
    const price = parseFloat(card.querySelector('.price').innerText.replace('$',''));
    const existing = cart.find(i=>i.name===name);
    if(existing){ existing.qty += 1; } 
    else { cart.push({name, price, qty:1}); }

    renderCart();
    cartSidebar.style.transform = 'translateX(0%)';
    return;
  }

  // Compare page / buttons with data-id
  const id = btn.getAttribute('data-id');
  if(id){
    const product = PRODUCTS.find(p => p.id === id);
    if(!product) return;
    const existing = cart.find(i => i.name === product.name);
    if(existing){ existing.qty += 1; } 
    else { cart.push({name: product.name, price: product.price, qty: 1}); }

    renderCart();
    cartSidebar.style.transform = 'translateX(0%)';
  }
});

// ===== Render cart =====
function renderCart(){
  cartItems.innerHTML = '';
  let subtotal = 0;
  cart.forEach((item,index)=>{
    subtotal += item.price * item.qty;
    const div = document.createElement('div');
    div.classList.add('cart-item','mb-2');
    div.innerHTML = `
      <span class="item-name">${item.name}</span> - $${item.price} x ${item.qty}
      <button onclick="removeItem(${index})" class="btn btn-sm btn-danger ms-2">-</button>
      <button onclick="addItem(${index})" class="btn btn-sm btn-success ms-1">+</button>
    `;
    cartItems.appendChild(div);
  });
  cartSubtotal.innerText = subtotal.toFixed(2);

  sessionStorage.setItem('cart', JSON.stringify(cart));
}

// ===== Cart quantity functions =====
function removeItem(index){
  if(cart[index].qty>1){ cart[index].qty--; } else { cart.splice(index,1); }
  renderCart();
}

function addItem(index){ cart[index].qty++; renderCart(); }

// ===== Navbar cart icon toggle =====
if(cartToggle){
  cartToggle.addEventListener('click', function(e){
    e.preventDefault();
    if(cartSidebar.style.transform === 'translateX(0%)'){
      cartSidebar.style.transform = 'translateX(100%)'; // close if open
    } else {
      renderCart(); // always render
      cartSidebar.style.transform = 'translateX(0%)'; // open
    }
  });
}

// ===== Close sidebar button =====
if(closeCartBtn){
  closeCartBtn.addEventListener('click', function() {
    cartSidebar.style.transform = 'translateX(100%)';
  });
}

// ===== Checkout button =====
if(checkoutBtn){
  checkoutBtn.addEventListener('click', function(){
    window.location.href = 'checkout.html'; // open checkout page
  });
}

// ===== Initial render =====
renderCart();
