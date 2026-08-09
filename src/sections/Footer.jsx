import Container from "../ui/Container";
import Button from "../ui/Button";
import {
  BOOKSY_URL,
  INSTAGRAM,
} from "../config/site";

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black py-20">

      {/* Blue Glow */}

      <div className="absolute left-1/2 top-0 h-[450px] w-[450px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px]" />

      <Container>

        <div className="relative grid gap-14 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}

          <div>

            <h2 className="text-3xl font-black tracking-[0.3em]">
              BRUDDAS
            </h2>

            <p className="mt-5 leading-7 text-zinc-400">
              Premium grooming, precision fades and exceptional service for
              modern gentlemen.
            </p>

          </div>

          {/* Contact */}

          <div>

            <h3 className="mb-5 text-lg font-bold">
              Contact
            </h3>

            <div className="space-y-4">

              <a
                href="https://maps.google.com/?q=10175+W+Colonial+Dr+Ocoee+FL+34761"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-zinc-400 transition hover:text-blue-400"
              >
                📍 10175 W Colonial Dr
                <br />
                Ocoee, FL 34761
              </a>

              <a
                href="tel:+14078248081"
                className="block text-zinc-400 transition hover:text-blue-400"
              >
                📞 +1 (407) 824-8081
              </a>

              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-zinc-400 transition hover:text-blue-400"
              >
                📸 @bruddas_barbershop
              </a>

            </div>

          </div>

          {/* Hours */}

          <div>

            <h3 className="mb-5 text-lg font-bold">
              Opening Hours
            </h3>

            <div className="space-y-4 text-zinc-400">

              <p>
                <span className="font-semibold text-white">
                  Monday – Saturday
                </span>
                <br />
                9:00 AM – 7:00 PM
              </p>

              <p>
                <span className="font-semibold text-white">
                  Sunday
                </span>
                <br />
                9:00 AM – 4:00 PM
              </p>

            </div>

          </div>

          {/* CTA */}

          <div>

            <h3 className="mb-5 text-lg font-bold">
              Ready For Your Next Cut?
            </h3>

            <p className="mb-6 text-zinc-400">
              Book your appointment online in seconds through Booksy.
            </p>

            <Button href={BOOKSY_URL}>
              Book Now
            </Button>

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-16 border-t border-white/10 pt-8">

          <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-zinc-500 lg:flex-row">

            <p>
              © {new Date().getFullYear()} Bruddas Barbershop. All Rights Reserved.
            </p>

            <p>
              Designed & Developed by{" "}
              <a
                href="#"
                className="transition hover:text-blue-400"
              >
                Juan Aranguren
              </a>
            </p>

          </div>

        </div>

      </Container>

    </footer>
  );
}

export default Footer;