import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      className="product-card"
      href={`/products/${product.id}`}
      aria-label={`View ${product.name}`}
    >
      <div
        className="product-card__art"
        style={{ backgroundColor: product.color }}
      >
        {product.badge && (
          <span className="product-card__badge">{product.badge}</span>
        )}
        <span className="product-card__symbol" aria-hidden="true">
          {product.symbol}
        </span>
        <span className="product-card__arrow" aria-hidden="true">↗</span>
      </div>
      <div className="product-card__details">
        <div>
          <p className="product-card__category">{product.category}</p>
          <h3>{product.name}</h3>
        </div>
        <p className="product-card__price">${product.price}</p>
      </div>
    </Link>
  );
}
