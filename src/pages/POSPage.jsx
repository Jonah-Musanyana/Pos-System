import React, {useEffect, useRef, useState} from 'react'
import axios from "axios"
import { toast } from 'react-toastify';
import { ComponentToPrint } from '../components/ComponentToPrint';
import { useReactToPrint } from 'react-to-print';

function POSPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [cart, setCart] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedQty, setSelectedQty] = useState(1);

  const theme = {
    dark: '#1f2a33',      // nearly black blue
    blue: '#48677f',      // strong blue
    grey: '#9da7b0',      // mid grey
    sand: '#c7c5c0',      // light stone
    cream: '#e7e3dd'      // off-white
  };

  const toastOptions = { autoClose: 400, pauseOnHover: true }

  const fetchProducts = async() => {
    setIsLoading(true);
    const result = await axios.get('products');
    setProducts(await result.data);
    setIsLoading(false);
  }

  const displayedProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const openQuantityPrompt = (product) => {
    setSelectedProduct(product);
    setSelectedQty(1);
  }

  const closeQuantityPrompt = () => {
    setSelectedProduct(null);
    setSelectedQty(1);
  }

  const addProductToCart = (product, quantity = 1) => {
    if (!product || quantity <= 0) return;

    const existing = cart.find(i => i.id === product.id);
    if (existing) {
      const newCart = cart.map(item => {
        if (item.id === product.id) {
          const newQuantity = item.quantity + quantity;
          return {
            ...item,
            quantity: newQuantity,
            totalAmount: item.price * newQuantity
          };
        }
        return item;
      });
      setCart(newCart);
      toast(`Added ${quantity} ${product.name}(s) to cart`, toastOptions);
    } else {
      const firstEntry = {
        ...product,
        quantity,
        totalAmount: product.price * quantity
      };
      setCart([...cart, firstEntry]);
      toast(`Added ${product.name} to cart`, toastOptions);
    }
  }

  const confirmAdd = () => {
    const qty = parseInt(selectedQty, 10) || 1;
    addProductToCart(selectedProduct, qty);
    closeQuantityPrompt();
  }

  const removeProduct = async(product) =>{
    const newCart =cart.filter(cartItem => cartItem.id !== product.id);
    setCart(newCart);
  }

  const componentRef = useRef();

  const handleReactToPrint = useReactToPrint({
    content: () => componentRef.current,
  });

  const handlePrint = () => {
    handleReactToPrint();
  }

  useEffect(() => { fetchProducts() }, []);

  useEffect(() => {
    let newTotalAmount = 0;
    cart.forEach(icart => {
      newTotalAmount = newTotalAmount + parseInt(icart.totalAmount);
    })
    setTotalAmount(newTotalAmount);
  },[cart])


  const formatAmount = (value) => {
    const number = Number(value);
    if (Number.isNaN(number)) return value;
    return number.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
  };

  return (
    <>
      <div className='row pos-page-container'>
        <div className='col-lg-7'>
          <div className='mb-3'>
            <input
              type="text"
              className="form-control pos-search-input"
              placeholder="Search products..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>

          {isLoading ? (
            <div className='text-center py-5'>Loading...</div>
          ) : (
            <div style={{ maxHeight: '70vh', overflowY: 'auto', overflowX: 'hidden', scrollBehavior: 'smooth', scrollPadding: '10px' }}>
              <div className='row gy-3'>
                {displayedProducts.length > 0 ? displayedProducts.map((product) => (
                  <div key={product.id} className='col-sm-6 col-md-4 col-lg-4'>
                    <div
                      className='card h-100 border-0 shadow-sm product-card'
                      onClick={() => openQuantityPrompt(product)}

                    >
                      <div className='position-relative overflow-hidden' style={{ height: 160 }}>
                        <img
                          src={product.image}
                          alt={product.name}
                          className='card-img-top'
                          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .3s' }}
                        />
                        <span className='badge position-absolute top-0 end-0 m-2'
                          style={{ backgroundColor: theme.blue, color: '#fff' }}>
                          Ugx{formatAmount(product.price)}
                        </span>
                      </div>
                      <div className='card-body py-2 px-2 text-center'>
                        <h6 className='card-title mb-1 text-truncate' title={product.name} style={{ color: theme.dark }}>
                          {product.name}
                        </h6>
                        <p className='card-text small text-muted mb-0'>
                          {product.description ? product.description.slice(0, 45) + '...' : ''}
                        </p>
                      </div>
                    </div>
                  </div>
                )) : (
                  <div className='col-12 text-center text-muted py-5'>No products match your search.</div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className='col-lg-5'>
          <div style={{display: "none"}}>
            <ComponentToPrint cart={cart} totalAmount={totalAmount} ref={componentRef}/>
          </div>

          <div className="card shadow-sm mb-3 pos-cart-card">
            <div className="card-header pos-cart-header">
              <h5 className="mb-0">Cart</h5>
            </div>

            <div className="card-body p-0">
              <div className='table-responsive'>
                <table className='table table-sm table-hover mb-0'>
                  <thead style={{ backgroundColor: theme.dark, color: '#fff' }}>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Price</th>
                      <th>Qty</th>
                      <th>Total</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart && cart.length > 0 ? cart.map((cartProduct, key) => (
                      <tr key={cartProduct.id || key}>
                        <td>{key + 1}</td>
                        <td>{cartProduct.name}</td>
                        <td>Ugx{formatAmount(cartProduct.price)}</td>
                        <td>{cartProduct.quantity}</td>
                        <td>Ugx{formatAmount(cartProduct.totalAmount)}</td>
                        <td>
                          <button
                            className='btn btn-outline-danger btn-sm'
                            onClick={() => removeProduct(cartProduct)}
                            style={{ borderColor: theme.dark, color: theme.dark }}
                          >Remove</button>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="6" className="text-center py-3">
                          Your cart is empty
                        </td>
                      </tr>
                    )}
                  </tbody>
                  {cart && cart.length > 0 && (
                    <tfoot>
                      <tr style={{ backgroundColor: theme.sand }}>
                        <td colSpan="4" className="text-end fw-bold">Total</td>
                        <td className="fw-bold">Ugx{formatAmount(totalAmount)}</td>
                        <td></td>
                      </tr>
                    </tfoot>
                  )}
                </table>
              </div>
            </div>
          </div>

          <div className='d-grid gap-2'>
            <button
              className='btn btn-lg'
              style={{
                backgroundColor: totalAmount === 0 ? theme.grey : theme.blue,
                borderColor: totalAmount === 0 ? theme.grey : theme.blue,
                color: '#fff'
              }}
              disabled={totalAmount === 0}
              onClick={handlePrint}
            >
              {totalAmount === 0 ? 'Add products to checkout' : `Pay Now`}
            </button>
          </div>
        </div>
      </div>

      {selectedProduct && (
        <div className="modal show d-block" tabIndex="-1" role="dialog" style={{background: 'rgba(0,0,0,.5)'}}>
          <div className="modal-dialog" role="document">
            <div className="modal-content modal-theme">
              <div className="modal-header pos-cart-header">
                <h5 className="modal-title">Add "{selectedProduct.name}"</h5>
                <button type="button" className="close" aria-label="Close" onClick={closeQuantityPrompt}>
                  <span aria-hidden="true">&times;</span>
                </button>
              </div>
              <div className="modal-body text-center" style={{ backgroundColor: theme.sand }}>
                <img
                  src={selectedProduct.image}
                  className="img-fluid mb-2"
                  alt={selectedProduct.name}
                  style={{ width: '220px', height: '160px', objectFit: 'cover', border: `1px solid ${theme.grey}` }}
                />
                <p style={{ color: theme.dark }}>Price: Ugx{formatAmount(selectedProduct.price)}</p>
                <div className="form-group">
                  <label htmlFor="quantityInput">Quantity</label>
                  <input
                    id="quantityInput"
                    type="number"
                    min="1"
                    className="form-control"
                    value={selectedQty}
                    onChange={(e) => setSelectedQty(e.target.value)}
                  />
                </div>
              </div>
              <div className="modal-footer" style={{ borderTop: `1px solid ${theme.grey}` }}>
                <button type="button" className="btn btn-secondary" onClick={closeQuantityPrompt}>Cancel</button>
                <button
                  type="button"
                  className="btn"
                  style={{ backgroundColor: theme.blue, borderColor: theme.blue, color: '#fff' }}
                  onClick={confirmAdd}
                >Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default POSPage