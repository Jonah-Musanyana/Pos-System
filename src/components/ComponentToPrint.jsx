import React from "react";

const formatAmount = (value) => {
  const number = Number(value);
  if (Number.isNaN(number)) return value;
  return number.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
};

export const ComponentToPrint = React.forwardRef((props, ref) => {
  const { cart, totalAmount } = props;
  return (
    <div ref={ref} className="p-5">
      <table className="table">
        <thead>
          <tr>
            <td>#</td>
            <td>Name</td>
            <td>Price</td>
            <td>Qty</td>
            <td>Total</td>
          </tr>
        </thead>
        <tbody>
          {cart && cart.length > 0
            ? cart.map((cartProduct, key) => (
                <tr key={key}>
                  <td>{cartProduct.id}</td>
                  <td>{cartProduct.name}</td>
                  <td>Ugx{formatAmount(cartProduct.price)}</td>
                  <td>{cartProduct.quantity}</td>
                  <td>Ugx{formatAmount(cartProduct.totalAmount)}</td>
                </tr>
              ))
            : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No items
                  </td>
                </tr>
              )}
        </tbody>
      </table>
      <h2 className="px-2">Total Amount: Ugx{formatAmount(totalAmount)}</h2>
    </div>
  );
});