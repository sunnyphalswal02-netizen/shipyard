import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);

  return {
    title: product ? `${product.name} | Shipyard Supply` : "Product not found",
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="detail-page">
      <Link className="back-link" href="/#shop">
        <span aria-hidden="true">←</span> Back to the collection
      </Link>
      <div className="product-detail">
        <div
          className="product-detail__art"
          style={{ backgroundColor: product.color }}
        >
          <span aria-hidden="true">{product.symbol}</span>
        </div>
        <div className="product-detail__content">
          <p className="eyebrow">{product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-detail__price">${product.price}</p>
          <p className="product-detail__description">{product.description}</p>
          <button className="button button--dark" type="button">
            Add to bag <span aria-hidden="true">+</span>
          </button>
          <p className="product-detail__note">
            Free shipping on orders over $75. Made to go wherever you do.
          </p>
        </div>
      </div>
    </main>
  );
}
