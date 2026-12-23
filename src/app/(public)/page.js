import Hero from "@/components/home/Hero";
import CategoryCards from "@/components/home/CategoryCards";
import LatestVehicles from "@/components/home/LatestVehicles";
import HowItWorks from "@/components/home/HowItWorks";
import WhyRideNest from "@/components/home/WhyRideNest";
import OwnerCta from "@/components/home/OwnerCta";
import { getVehicles } from "@/lib/vehicles";

const LATEST_COUNT = "6";

// Home page API theke 6 ta notun gari ane. Fail hole shudhu oi section e message, pura page bhange na
export default async function HomePage() {
  let vehicles = [];
  let hasError = false;

  try {
    const result = await getVehicles({ limit: LATEST_COUNT });
    vehicles = result.data;
  } catch {
    hasError = true;
  }

  return (
    <>
      <Hero featuredVehicle={vehicles[0]} />
      <CategoryCards />
      <LatestVehicles vehicles={vehicles} hasError={hasError} />
      <HowItWorks />
      <WhyRideNest />
      <OwnerCta />
    </>
  );
}
