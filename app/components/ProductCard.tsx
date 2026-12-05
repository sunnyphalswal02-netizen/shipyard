import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
  preload?: boolean;
};

export function ProductCard({ product, preload = false }: ProductCardProps) {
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
        <Image
          className="product-card__image"
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${product.image}`}
          alt={product.name}
          fill
          sizes="(max-width: 700px) 44vw, (max-width: 1100px) 30vw, 22vw"
          preload={preload}
        />
        {product.badge && (
          <span className="product-card__badge">{product.badge}</span>
        )}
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
