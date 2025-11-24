export const changeName = () => ({
  type: "CHANGE_NAME",
});
export const addToCart = (product) => ({
  type: "ADD_TO_CART",
  payload: product,
});
// Экшен для удаления товара полностью
export const removeFromCart = (productId) => ({
  type: "REMOVE_FROM_CART",
  payload: productId,
});

// Экшен для очистки корзины
export const clearCart = () => ({
  type: "CLEAR_CART",
});
// Экшен для уменьшения количества товара на 1
export const decreaseQuantity = (productId) => ({
  type: "DECREASE_QUANTITY",
  payload: productId,
});
// Экшен для увеличения количества товара
export const increaseQuantity = (productId) => ({
  type: "INCREASE_QUANTITY",
  payload: productId,
});
