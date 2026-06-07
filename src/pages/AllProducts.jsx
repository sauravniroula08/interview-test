import { useState, useEffect } from 'react'

function AllProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => { setProducts(data); setLoading(false) })
      .catch(err => { console.log(err); setLoading(false) })
  }, [])

  const filtered = products.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <h2>Products</h2>
      <div className="form-group" style={{ maxWidth: 400, margin: '15px 0 20px' }}>
        <input type="text" className="form-input" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {loading ? (
        <div className="loading-text">Loading Products...</div>
      ) : (
        <div className="products-grid">
          {filtered.map(product => (
            <div key={product.id} className="card">
              <img src={product.image} alt={product.title} className="product-image" />
              <h4 style={{ fontSize: 14, height: 40, overflow: 'hidden', margin: '10px 0 5px' }}>{product.title}</h4>
              <p className="product-price">${product.price}</p>
              <p style={{ fontSize: 12, color: '#777', textTransform: 'capitalize' }}>{product.category}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AllProducts
