import { Helmet } from 'react-helmet-async';

const products = [
  { id: 1, name: 'Product One', desc: 'Short description of the product.', price: '₹9,999', img: '/images/product1.jpg' },
  { id: 2, name: 'Product Two', desc: 'Short description of the product.', price: '₹14,999', img: '/images/product2.jpg' },
  { id: 3, name: 'Product Three', desc: 'Short description of the product.', price: '₹19,999', img: '/images/product3.jpg' },
];

export default function Products() {
  return (
    <>
      <Helmet>
        <title>Products | CATVORA Technology</title>
        <meta name="description" content="Explore technology products and solutions by CATVORA." />
      </Helmet>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h1 className="text-4xl">Our Products</h1>
        <p className="mb-10 mt-2 text-ink/70">Technology solutions built by CATVORA.</p>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <article
              key={p.id}
              className="rounded-lg bg-white p-4 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <img
                src={p.img}
                alt={p.name}
                loading="lazy"
                className="h-48 w-full rounded-md bg-paper object-cover"
              />
              <h3 className="mb-1 mt-4 text-lg">{p.name}</h3>
              <p className="text-sm text-ink/70">{p.desc}</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-semibold">{p.price}</span>
                <button
                  onClick={() => window.dispatchEvent(new Event('open-booking'))}
                  className="btn !px-5 !py-2 text-sm"
                >
                  Get a Quote
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}