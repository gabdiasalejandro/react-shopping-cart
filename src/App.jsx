import './App.css'
import { useState, useMemo} from 'react'
import { Products } from './components/products/products'
import { useProducts } from './hooks/useProducts'
import { Header } from './components/header/header'

function App() {
  const {products, loading} = useProducts()
  const [filters, setFilters] = useState({
    category:'all',
    maxPrice: 5000,
  })

  const filteredProducts = useMemo(() => {
  return products.filter(product => 
    product.price <= filters.maxPrice &&
    (filters.category === 'all' || product.category === filters.category)
  )
  }, [products, filters])

  if(loading) return <p>cargando. . .</p>

  return (
    <>
      <Header setFilters={setFilters}></Header>
      <Products products={filteredProducts}></Products>
    </>
  )
}

export default App
