import { Link } from "react-router-dom";

const tiles = [
  { slug: "vegetables", title: "Vegetables", image: "/images/veg1.jpg" },
  { slug: "milk", title: "Milk Products", image: "/images/milk.jpeg" },
  { slug: "kirana", title: "Kirana Items", image: "/images/kirana.jpeg" },
  { slug: "fancy", title: "Fancy Items", image: "/images/fancy items.jpeg" },
  { slug: "cooldrinks", title: "Cool Drinks", image: "/images/cooldrinks.jpeg" },
  { slug: "pickles", title: "Pickle Items", image: "/images/pickles.jpeg" },
];

export default function Shopping() {
  return (
    <>
      <img src="/images/home1.jpeg" className="hero-banner" alt="TownBasket" />
      <div className="marquee-bar">
        <marquee direction="left" scrollAmount="8">
          <b>100% fresh and quality items with best offers</b>
        </marquee>
      </div>
      <div className="row g-3 mt-2">
        {tiles.map((tile) => (
          <div className="col-12 col-sm-6 col-lg-4" key={tile.slug}>
            <div className="card h-100">
              <img src={tile.image} className="card-img-top category-card-img" alt={tile.title} />
              <div className="card-body d-flex flex-column text-center">
                <h4 className="card-title">{tile.title}</h4>
                <Link
                  to={`/category/${tile.slug}`}
                  className="btn w-100 mt-auto"
                  style={{ backgroundColor: "green", color: "white" }}
                >
                  Check
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}