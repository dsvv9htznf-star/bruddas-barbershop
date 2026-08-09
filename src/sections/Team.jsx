import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import FadeIn from "../ui/FadeIn";

import juan from "../assets/team/juan.jpg";
import jesus from "../assets/team/jesus.jpg";
import nick from "../assets/team/nick.jpg";
import sergio from "../assets/team/sergio.jpg";

const team = [
  {
    name: "Juan",
    role: "Barber",
    image: juan,
  },
  {
    name: "Jesús",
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
      className="bg-black py-36"
    >
      <Container>

        <FadeIn>
          <SectionTitle
            badge="OUR TEAM"
            title="Meet The Barbers"
            description="Meet the professionals behind every premium cut at Bruddas."
          />
        </FadeIn>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {team.map((barber, index) => (
            <FadeIn
              key={barber.name}
              delay={index * 0.1}
            >

              <div className="group overflow-hidden rounded-[28px] border border-white/10 bg-zinc-900 transition-all duration-500 hover:-translate-y-3 hover:border-blue-500/40">

                {/* IMAGE */}

                <div className="relative h-[420px] overflow-hidden">

                  <img
                    src={barber.image}
                    alt={barber.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                </div>

                {/* INFO */}

                <div className="p-7">

                  <h3 className="text-2xl font-bold">
                    {barber.name}
                  </h3>

                  <p className="mt-2 text-zinc-400">
                    {barber.role}
                  </p>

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