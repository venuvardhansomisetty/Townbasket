import { useParams, Link } from "react-router-dom";
import { categories } from "../data/products";
import ProductCard from "../components/ProductCard";

export default function CategoryPage() {
  const { slug } = useParams();
  const category = categories[slug];

  if (!category) {
    return <h3>Category not found.</h3>;
  }

  return (
    <>
      <img src={category.banner} className="hero-banner" alt={category.title} />
      <div className="marquee-bar">
        <marquee direction="left" scrollAmount="8">
          <b>100% fresh and quality items with Best Offers</b>
        </marquee>
      </div>
      <h1 className="page-title mt-3 mb-3">
        {category.title}
      </h1>
      <div className="row g-3">
        {category.items.map((product) => (
          <ProductCard key={product.name} product={product} />
        ))}
      </div>
      <Link to="/" className="btn btn-primary w-100 mt-3 mb-2">Back</Link>
    </>
  );
}