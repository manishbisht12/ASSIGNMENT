// app/products/[id]/page.jsx
import { fetchProductById } from '@/data/products';
import ProductDetailsWrapper from './ProductDetailsWrapper';

export default async function ProductPage({ params }) {
  const product = await fetchProductById(params.id);

  if (!product) {
    return <h1>Product not found</h1>;
  }

  return <ProductDetailsWrapper product={product} />;
}
