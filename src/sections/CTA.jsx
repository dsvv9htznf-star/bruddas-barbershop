import Button from "../ui/Button";
import Container from "../ui/Container";
import FadeIn from "../ui/FadeIn";
import { BOOKSY_URL } from "../config/site";

function CTA() {
  return (
    <section className="relative overflow-hidden bg-zinc-950 py-40">

      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/15 blur-[180px]" />

      <Container>

        <FadeIn>

          <div className="relative text-center">

            <span className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-500">
              READY?
            </span>

            <h2 className="mt-8 text-5xl font-black leading-tight md:text-7xl">
              Ready For Your
              <br />
              Next Cut?
            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-zinc-400">
              Experience premium grooming, precision fades and exceptional service
              at Bruddas Barbershop.
            </p>

            <div className="mt-14">

              <Button href={BOOKSY_URL}>
                Book Now
              </Button>

            </div>

          </div>

        </FadeIn>

      </Container>

    </section>
  );
}

export default CTA;