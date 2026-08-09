import Container from "../ui/Container";
import SectionTitle from "../ui/SectionTitle";
import FadeIn from "../ui/FadeIn";
import GoogleReviews from "../components/GoogleReviews";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEWS,
} from "../config/site";

function Reviews() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-zinc-950 py-28 lg:py-36"
    >
      {/* Background Glow */}

      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[220px]" />

      <Container>

        <FadeIn>

          <SectionTitle
            badge="GOOGLE REVIEWS"
            title="Trusted By Hundreds Of Happy Clients"
            description="Real reviews from customers who trust Bruddas Barbershop every day."
          />

        </FadeIn>

        {/* Rating */}

        <FadeIn delay={0.1}>

          <div className="mt-12 mb-16 flex flex-col items-center">

            <div className="text-4xl tracking-[0.3em] text-yellow-400">
              ★★★★★
            </div>

            <h2 className="mt-5 text-6xl font-black md:text-7xl">
              {GOOGLE_RATING}
            </h2>

            <p className="mt-4 text-center text-zinc-400">
              Based on <span className="font-semibold text-white">{GOOGLE_REVIEWS}</span> verified Google reviews.
            </p>

          </div>

        </FadeIn>

        {/* Widget */}

        <FadeIn delay={0.2}>

          <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-b from-white/10 to-white/5 p-4 shadow-[0_30px_80px_rgba(0,0,0,.45)] backdrop-blur-2xl sm:p-6 lg:p-8">

            <GoogleReviews />

          </div>

        </FadeIn>

      </Container>
    </section>
  );
}

export default Reviews;