import { Link } from "react-router";
import hero from "../../assets/hero.png";

function Hero() {
  // L4 => View
  return (
    <section className="max-w-page mx-auto w-full px-4">
      <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8 rounded-lg bg-gray-800 px-6 py-10 md:px-14">
        <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-left">
          <p className="text-sm font-bold uppercase tracking-widest text-red-off">New season</p>
          <h1 className="text-3xl md:text-5xl font-black text-white">
            Style that fits your every day
          </h1>
          <p className="max-w-md text-sm text-gray-300">
            Fashion, beauty, electronics and home picks with new deals every single day.
          </p>
          <Link
            to="/#products"
            className="rounded-md bg-red-off px-6 py-3 text-sm font-bold text-white hover:brightness-90"
          >
            Shop Now
          </Link>
        </div>
        <img className="w-44 md:w-72" src={hero} alt="Luminae collection" />
      </div>
    </section>
  );
}

export default Hero;
