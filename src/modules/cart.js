const cart = () => {
  const cartButton = document.getElementById("cart");
  const cartModal = document.querySelector(".cart");
  const cartCloseButton = cartModal.querySelector(".cart-close");

  const openCart = () => (cartModal.style.display = "flex");
  const closeCart = () => (cartModal.style.display = "");

  cartButton.addEventListener("click", openCart);
  cartCloseButton.addEventListener("click", closeCart);
};

export default cart;
