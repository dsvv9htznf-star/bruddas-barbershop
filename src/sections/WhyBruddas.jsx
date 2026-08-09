import { Check } from "lucide-react";
import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import FadeIn from "../ui/FadeIn";

const features = [
  "Premium Haircuts",
  "Experienced Barbers",
  "Modern Atmosphere",
  "Consistent Quality",
];

function WhyBruddas() {
  return (
    <section
      id="why"
      className="bg-black py-36"
    >
      <Container>

        <FadeIn>

          <SectionTitle
            badge="WHY BRUDDAS"
            title="More Than A Haircut."
            description="Every visit is designed to deliver confidence, precision and a premium grooming experience."
          />

        </FadeIn>

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {features.map((feature, index) => (

            <FadeIn
              key={feature}
              delay={index * 0.12}
            >

              <div className="group flex items-center gap-6 rounded-3xl border border-white/10 bg-zinc-900/40 p-8 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500/40">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 transition duration-300 group-hover:scale-110">

                  <Check size={28} />

                </div>

                <div>

                  <h3 className="text-2xl font-bold">
                    {feature}
                  </h3>

                  <p className="mt-2 text-zinc-400">
                    Crafted with attention to every detail.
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

export default WhyBruddas;