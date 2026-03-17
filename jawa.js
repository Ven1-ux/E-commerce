let cart = [];

const cartCountElement = document.getElementById('cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const toastContainer = document.getElementById('toast-container');

const formatRupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(number);
};

document.addEventListener("DOMContentLoaded", () => {
    const priceElements = document.querySelectorAll('.price');
    priceElements.forEach(el => {
        const rawValue = parseInt(el.innerText);
        if (!isNaN(rawValue)) {
            el.innerText = formatRupiah(rawValue);
        }
    });
});

function showToast(message) {
    const toast = document.createElement('div');
    toast.classList.add('toast');
    toast.innerText = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

addToCartButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const productCard = event.target.closest('.product-card');
        const productId = productCard.getAttribute('data-id');
        const productPrice = parseInt(productCard.getAttribute('data-price'));
        const productName = productCard.querySelector('h3').innerText;
        const product = {
            id: productId,
            name: productName,
            price: productPrice
        };
        cart.push(product);
        cartCountElement.innerText = cart.length;
        showToast(`Berhasil menambahkan ${productName} ke keranjang!`);
        const originalText = button.innerText;
        button.innerText = "Ditambahkan! ✓";
        button.style.backgroundColor = "#10b981"; 
        setTimeout(() => {
            button.innerText = originalText;
            button.style.backgroundColor = "";
        }, 1500);
    });
});