import AboutUs from "@/components/AboutUs"
import FeaturedProducts from "@/components/FeaturedProducts"
import HeroSection from "@/components/HeroSection"
import LivingRoom from "@/components/LivingRoom"
import NavBar from "@/components/NavBar"
import NextShopItems from "@/components/NextShopItems"
import OfferZone from "@/components/OfferZone"
import ShowCase from "@/components/ShowCase"

export default function HomePage() {
  return (
    <div className="">
      {/* navigation component*/}
      <NavBar />

      {/* hero section*/}
      <HeroSection />

      {/* featured products*/}
      <FeaturedProducts />

      {/* About us */}
      <AboutUs />

      {/*Offer zone */}
      <OfferZone />

      {/* Show case page */}
      <ShowCase />
      {/* Next shoppicks*/}
      <NextShopItems />
      {/*Living room*/}
      <LivingRoom />
    </div>
  )
}
