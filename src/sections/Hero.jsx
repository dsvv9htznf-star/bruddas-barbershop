import Button from "../ui/Button";
import Container from "../ui/Container";
import heroImg from "../assets/hero/hero.jpg";
import {
  BOOKSY_URL,
  GOOGLE_RATING,
  GOOGLE_REVIEWS,
} from "../config/site";

function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-black"
    >
      {/* Background Glow - desktop only */}
      <div className="pointer-events-none absolute right-[-300px] top-1/2 hidden h-[900px] w-[900px] -translate-y-1/2 rounded-full bg-blue-600/20 blur-[220px] lg:block" />

      <Container>
        <div
          className="
            relative z-10
            grid
            items-center
            gap-12
            py-24
            sm:py-28
            lg:min-h-screen
            lg:grid-cols-[0.9fr_1.1fr]
            lg:gap-16
            lg:py-36
          "
        >

          {/* =========================
              LEFT — TEXT
          ========================== */}

          <div className="relative z-20">

            {/* Badge */}
            <span className="inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-blue-400 sm:px-5 sm:text-xs sm:tracking-[0.35em]">
              Premium Barbershop • Ocoee, FL
            </span>

            {/* Main Title */}
            <h1 className="mt-8 text-5xl font-black leading-[0.9] tracking-tight sm:text-6xl lg:mt-10 lg:text-8xl">
              LOOK
              <br />
              SHARP.
            </h1>

            {/* Subtitle */}
            <h2 className="mt-4 text-4xl font-light leading-[0.95] text-zinc-300 sm:text-5xl lg:mt-6 lg:text-7xl">
              STAY
              <br />
              CONFIDENT.
            </h2>

            {/* Description */}
            <p className="mt-8 max-w-xl text-base leading-7 text-zinc-400 lg:mt-10 lg:text-lg lg:leading-8">
              Premium haircuts, fades and beard grooming designed for men who
              appreciate quality, precision and consistency.
            </p>

            {/* Features */}
            <div className="mt-8 space-y-3 lg:mt-10 lg:space-y-4">

              <div className="flex items-center gap-3">
                <div className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-500" />
                <span className="text-zinc-300">
                  Walk-ins Welcome
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-500" />
                <span className="text-zinc-300">
                  Open 7 Days
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="h-2.5 w-2.5 shrink-0 rounded-full bg-blue-500" />
                <span className="text-zinc-300">
                  Premium Grooming Experience
                </span>
              </div>

            </div>

            {/* Buttons */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">

              <Button href={BOOKSY_URL}>
                Book Now
              </Button>

              <Button
                href="#services"
                variant="secondary"
              >
                Our Services
              </Button>

            </div>

            {/* Google Rating */}
            <a
              href="#reviews"
              className="
                mt-8
                flex
                w-full
                max-w-md
                items-center
                gap-4
                rounded-2xl
                border
                border-white/10
                bg-white/5
                p-4
                transition
                hover:border-blue-500/40
                hover:bg-white/10
              "
            >
              <div className="shrink-0 text-xl tracking-wider text-yellow-400">
                ★★★★★
              </div>

              <div>
                <p className="font-semibold text-white">
                  {GOOGLE_RATING} Google Rating
                </p>

                <p className="text-sm text-zinc-400">
                  Based on {GOOGLE_REVIEWS} Verified Reviews
                </p>
              </div>
            </a>

          </div>

          {/* =========================
              RIGHT — HERO IMAGE
          ========================== */}

          <div className="relative z-10">

            <div
              className="
                relative
                h-[420px]
                w-full
                overflow-hidden
                rounded-[28px]
                bg-zinc-900
                sm:h-[520px]
                lg:h-[760px]
                lg:rounded-[40px]
              "
            >

              {/* Hero Image */}
              <img
                src={heroImg}
                alt="Bruddas Barbershop"
                width="1200"
                height="1600"
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-cover
                "
              />

              {/* Image Overlay */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-transparent via-black/10 to-black" />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

              {/* Floating Rating Card */}
              <div
                className="
                  absolute
                  bottom-4
                  left-4
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/75
                  px-5
                  py-4
                  backdrop-blur-xl
                  sm:bottom-6
                  sm:left-6
                  lg:bottom-8
                  lg:left-8
                  lg:rounded-3xl
                  lg:px-8
                  lg:py-6
                "
              >

                <div className="flex gap-8 lg:gap-10">

                  <div>
                    <h3 className="text-2xl font-black lg:text-3xl">
                      {GOOGLE_RATING}★
                    </h3>

                    <p className="text-xs text-zinc-400 lg:text-sm">
                      Google Rating
                    </p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-black lg:text-3xl">
                      {GOOGLE_REVIEWS}
                    </h3>

                    <p className="text-xs text-zinc-400 lg:text-sm">
                      Reviews
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </Container>

      {/* Bottom transition */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-zinc-950 to-transparent lg:h-40" />

    </section>
  );
}

export default Hero;