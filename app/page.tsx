import FeaturedProducts from "@/components/FeaturedProducts"
import HeroSection from "@/components/HeroSection"
import NavBar from "@/components/NavBar"

export default function HomePage() {
  return (
    <div className="">
      {/* navigation component*/}
      <NavBar />

      {/* hero section*/}
      <HeroSection />

      {/* featured products*/}
      <FeaturedProducts />
    </div>
  )
}
