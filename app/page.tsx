import type { Metadata } from "next";
import { ProductCard } from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = {
  title: "Shipyard Supply | Good gear for outside",
  description:
    "Thoughtful outdoor essentials for the trails, the shoreline, and everywhere in between.",
};

export default function Home() {
  return (
    <main>
      <section className="hero">
        <p className="eyebrow">Good gear. Better days outside.</p>
        <h1>Make room<br />for the <span>outdoors.</span></h1>
        <p className="hero__copy">
          Thoughtful essentials for the trails, the shoreline, and everywhere
          in between.
        </p>
        <a className="button button--dark" href="#shop">
          Shop the collection <span aria-hidden="true">↓</span>
        </a>
        <div className="hero__note">
          <span className="hero__note-mark" aria-hidden="true">✳</span>
          <span>Made for the long way around</span>
        </div>
      </section>

      <section className="catalog" id="shop" aria-labelledby="catalog-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The field collection</p>
            <h2 id="catalog-title">Ready when you are.</h2>
          </div>
          <p className="section-heading__count">
            {products.length.toString().padStart(2, "0")} essentials
          </p>
        </div>
        <div className="product-grid">
          {products.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              preload={index === 0}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
