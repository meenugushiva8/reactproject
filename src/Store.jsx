// import React, { createContext, useContext, useReducer } from "react";

// const CartContext = createContext();

// const initialState = {
//   cart: [],
//   discount: 0,
//   type: "percent", 
// };

// function reducer(state, action) {
//   switch (action.type) {
//     case "ADD": {
//       const exists = state.cart.find((i) => i.id === action.item.id);
//       let updated;
//       if (exists) {
//         updated = state.cart.map((i) =>
//           i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i
//         );
//       } else {
//         updated = [...state.cart, { ...action.item, qty: 1 }];
//       }
//       return { ...state, cart: updated };
//     }
//     case "INC":
//       return {
//         ...state,
//         cart: state.cart.map((i) =>
//           i.id === action.id ? { ...i, qty: i.qty + 1 } : i
//         ),
//       };
//     case "DEC":
//       return {
//         ...state,
//         cart: state.cart.map((i) =>
//           i.id === action.id && i.qty > 1 ? { ...i, qty: i.qty - 1 } : i
//         ),
//       };
//     case "REMOVE":
//       return { ...state, cart: state.cart.filter((i) => i.id !== action.id) };
//     case "DISCOUNT":
//       return { ...state, discount: action.value, type: action.discountType };
//     default:
//       return state;
//   }
// }

// export function CartProvider({ children }) {
//   const [state, dispatch] = useReducer(reducer, initialState);

//   const addItem = (item) => dispatch({ type: "ADD", item });
//   const increaseQty = (id) => dispatch({ type: "INC", id });
//   const decreaseQty = (id) => dispatch({ type: "DEC", id });
//   const removeItem = (id) => dispatch({ type: "REMOVE", id });

//   const applyDiscount = (value, discountType = "percent") =>
//     dispatch({ type: "DISCOUNT", value, discountType });

//   const getTotals = () => {
//     const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

//     if (subtotal === 0) {
//       return { subtotal: 0, discount: 0, tax: 0, total: 0 };
//     }

//     let discount = 0;
//     if (state.type === "flat") {
//       discount = state.discount;
//     } else {
//       discount = (subtotal * state.discount) / 100;
//     }

//     const tax = Math.round((subtotal - discount) * 0.18);
//     const total = subtotal - discount + tax;

//     return { subtotal, discount, tax, total };
//   };

//   return (
//     <CartContext.Provider
//       value={{
//         cart: state.cart,
//         addItem,
//         increaseQty,
//         decreaseQty,
//         removeItem,
//         applyDiscount,
//         getTotals,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// }

// export const useCart = () => useContext(CartContext);

