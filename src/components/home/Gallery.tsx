import Image from "next/image";

const images = [
  {
    src: "https://images.unsplash.com/photo-1561593367-66c79c2294e6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Elegant wedding dining table setting",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://plus.unsplash.com/premium_photo-1673897930746-864161dcb897?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Wedding aisle decoration",
    span: "col-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?q=80&w=2070&auto=format&fit=crop",
    alt: "Wedding cake table decoration",
    span: "col-span-1",
  },
  {
    src: "https://plus.unsplash.com/premium_photo-1674235766400-b2642b8ffa43?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    alt: "Wedding marquee interior decoration",
    span: "md:col-span-2",
  },
];

export function Gallery() {
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-[1180px] px-4 md:px-10">
        <div className="mb-12 text-center">
          <div className="mb-3 text-sm font-semibold uppercase tracking-[1.5px] text-maroon">
            Portfolio
          </div>
          <h2 className="font-serif text-[40px] font-semibold text-ink">
            Creating magical moments
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-text-secondary">
            Explore our curated gallery of breathtaking spaces, where every floral arrangement and lighting detail is meticulously designed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
          {images.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-2xl group ${img.span} min-h-[250px]`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-ink/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
