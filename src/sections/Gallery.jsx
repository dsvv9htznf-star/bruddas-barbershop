import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import FadeIn from "../ui/FadeIn";

import gallery1 from "../assets/Gallery/gallery-1.jpg";
import gallery2 from "../assets/Gallery/gallery-2.jpg";
import gallery3 from "../assets/Gallery/gallery-3.jpg";
import gallery4 from "../assets/Gallery/gallery-4.jpg";
import gallery5 from "../assets/Gallery/gallery-5.jpg";
import gallery6 from "../assets/Gallery/gallery-6.jpg";
import gallery7 from "../assets/Gallery/gallery-7.jpg";
import gallery8 from "../assets/Gallery/gallery-8.jpg";

const images = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
  gallery6,
  gallery7,
  gallery8,
];

function Gallery() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-zinc-950 py-28 lg:py-36"
    >
      {/* Glow */}

      <div className="pointer-events-none absolute right-0 top-1/2 h-[700px] w-[700px] -translate-y-1/2 rounded-full bg-blue-600/10 blur-[200px]" />

      <Container>

        <FadeIn>
          <SectionTitle
            badge="OUR WORK"
            title="Gallery"
            description="Every haircut reflects our commitment to precision, style and consistency."
          />
        </FadeIn>

        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-3 lg:mt-20 lg:grid-cols-4 lg:gap-6">

          {images.map((image, index) => (

            <FadeIn
              key={index}
              delay={index * 0.05}
            >

              <div className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-black transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-[0_25px_60px_rgba(37,99,235,.18)]">

                <img
                  src={image}
                  alt={`Bruddas Barbershop haircut ${index + 1}`}
                  width="800"
                  height="1000"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Overlay */}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

              </div>

            </FadeIn>

          ))}

        </div>

      </Container>
    </section>
  );
}

export default Gallery;