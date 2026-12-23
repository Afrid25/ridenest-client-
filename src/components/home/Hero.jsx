import Image from "next/image";
import Link from "next/link";
import HeroSearchForm from "@/components/home/HeroSearchForm";

// featuredVehicle: API theke ashe, na thakle photo chhara hero dekhai
export default function Hero({ featuredVehicle }) {
  return (
    <section aria-labelledby="hero-heading" className="mx-auto grid w-full max-w-6xl items-center gap-8 px-4 py-8 sm:py-12 lg:grid-cols-2 lg:gap-12">
      <div className="space-y-6">
        <div className="space-y-3">
          <h1 id="hero-heading" className="text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
            Your Journey, Your Ride
          </h1>
          <p className="max-w-md text-base text-muted-foreground sm:text-lg">
            Rent cars and bikes by the day, straight from their owners.
          </p>
        </div>
        <div className="max-w-md">
          <HeroSearchForm />
        </div>
      </div>

      {featuredVehicle && (
        <figure className="space-y-2">
          <div className="relative aspect-4/3 overflow-hidden rounded-xl border bg-muted">
            <Image
              src={featuredVehicle.images[0]}
              alt={featuredVehicle.title}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="text-sm text-muted-foreground">
            <Link href={`/vehicles/${featuredVehicle._id}`} className="underline">
              {featuredVehicle.title}
            </Link>{" "}
            in {featuredVehicle.location}
          </figcaption>
        </figure>
      )}
    </section>
  );
}
