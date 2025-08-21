import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

function Home() {
  return (
    <main className="container">
      <h2 className="section-title">Deals you might like</h2>
      <section className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </section>
    </main>
  )
}

export default Home

