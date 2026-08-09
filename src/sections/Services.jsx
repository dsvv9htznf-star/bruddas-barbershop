import {
  Scissors,
  Sparkles,
  Baby,
  Crown,
} from "lucide-react";

import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import FadeIn from "../ui/FadeIn";

const services = [
  {
    icon: Scissors,
    title: "Haircuts",
    description:
      "Modern fades and precision cuts tailored to your style.",
  },
  {
    icon: Sparkles,
    title: "Beard Grooming",
    description:
      "Sharp beard trims with premium finishing touches.",
  },
  {
    icon: Baby,
    title: "Kids Haircuts",
    description:
      "Comfortable and stylish cuts for younger clients.",
  },
  {
    icon: Crown,
    title: "Premium Experience",
    description:
      "Haircut, beard grooming and styling in one complete service.",
  },
];

function Services() {
  return (
    <section
      id="services"
      className="bg-zinc-950 py-36"
    >
      <Container>

        <FadeIn>
          <SectionTitle
            badge="OUR SERVICES"
            title="Crafted With Precision"
            description="Every service is designed to deliver confidence, precision and a premium grooming experience."
          />
        </FadeIn>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <FadeIn
                key={service.title}
                delay={index * 0.1}
              >
                <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-3 hover:border-blue-500/40 hover:bg-white/[0.05]">

                  <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 transition duration-300 group-hover:scale-110 group-hover:rotate-6">

                    <Icon size={30} />

                  </div>

                  <h3 className="mb-4 text-2xl font-bold">
                    {service.title}
                  </h3>

                  <p className="leading-8 text-zinc-400">
                    {service.description}
                  </p>

                </div>
              </FadeIn>
            );
          })}

        </div>

      </Container>
    </section>
  );
}

export default Services;