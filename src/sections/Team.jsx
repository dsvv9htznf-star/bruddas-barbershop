import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import FadeIn from "../ui/FadeIn";

import juan from "../assets/Team/juan.jpg";
import jesus from "../assets/Team/jesus.jpg";
import nick from "../assets/Team/nick.jpg";
import sergio from "../assets/Team/sergio.jpg";

const barbers = [
  {
    name: "Juan",
    role: "Barber",
    image: juan,
  },
  {
    name: "Jesus",
    role: "Barber",
    image: jesus,
  },
  {
    name: "Nick",
    role: "Barber",
    image: nick,
  },
  {
    name: "Sergio",
    role: "Barber",
    image: sergio,
  },
];

function Team() {
  return (
    <section
      id="team"
      className="relative overflow-hidden bg-black py-36"
    >
      {/* Background Glow */}

      <div className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[180px] lg:block" />

      <Container>
        <FadeIn>
          <SectionTitle
            badge="OUR TEAM"
            title="Meet The Barbers"
            description="Experienced barbers dedicated to precision, consistency and an exceptional grooming experience."
          />
        </FadeIn>

        <div className="relative z-10 mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {barbers.map((barber, index) => (
            <FadeIn
              key={barber.name}
              delay={index * 0.08}
            >
              <div className="group overflow-hidden rounded-[30px] border border-white/10 bg-zinc-950 transition-all duration-500 hover:-translate-y-2 hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10">

                <div className="relative aspect-[4/5] overflow-hidden bg-zinc-900">

                  <img
                    src={barber.image}
                    alt={`${barber.name} - Bruddas Barbershop`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />

                  <div className="absolute bottom-0 left-0 right-0 p-6">

                    <div className="mb-2 h-1 w-10 rounded-full bg-blue-500" />

                    <h3 className="text-2xl font-black text-white">
                      {barber.name}
                    </h3>

                    <p className="mt-1 text-sm font-medium uppercase tracking-[0.2em] text-blue-400">
                      {barber.role}
                    </p>

                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Team;