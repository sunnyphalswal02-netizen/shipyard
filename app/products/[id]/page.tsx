import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import LazyReviews from "../../components/LazyReviews";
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
    description: product
      ? `${product.description} Shop ${product.name} from Shipyard Supply.`
      : "Explore thoughtful outdoor essentials from Shipyard Supply.",
  };
}

function ProductLoading() {
  return (
    <div
      className="product-detail product-detail--loading"
      role="status"
      aria-label="Loading product details"
    >
      <div className="product-detail__loading-art" />
      <div className="product-detail__loading-content">
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}

async function ProductDetails({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <div className="product-detail">
        <div
          className="product-detail__art"
          style={{ backgroundColor: product.color }}
        >
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${product.image}`}
            alt={product.name}
            width={900}
            height={945}
            sizes="(max-width: 700px) 88vw, 48vw"
            className="product-detail__image"
            preload
          />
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
      <LazyReviews />
    </>
  );
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <main className="detail-page">
      <Link className="back-link" href="/#shop">
        <span aria-hidden="true">←</span> Back to the collection
      </Link>
      <Suspense fallback={<ProductLoading />}>
        <ProductDetails params={params} />
      </Suspense>
    </main>
  );
}
