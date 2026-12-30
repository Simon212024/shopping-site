import Link from "next/link"
import React from "react"
import { Button } from "./ui/button"
import { Heart, Search, ShoppingBag, User2 } from "lucide-react"

export default function NavBar() {
  const navLinks = [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "Shop",
      href: "/Shop",
    },
    {
      title: "Collections",
      href: "/Collections",
    },
    {
      title: "Journal",
      href: "/Journal",
    },
    {
      title: "About",
      href: "/About",
    },
    {
      title: "Contact",
      href: "/Contact",
    },
  ]

  return (
    <header className="sticky top-0 right-0 left-0 z-50 mx-auto flex w-full max-w-7xl items-center justify-between bg-white shadow-md">
      <div className="flex w-full items-center justify-between px-4 py-6">
        <Link className="logo text-2xl font-bold uppercase" href="#">
          Next Shop
        </Link>
        <div className="ml-7 flex items-center gap-3 text-sm font-bold text-black hover:text-gray-400">
          {navLinks.map((navLink, index) => {
            return (
              <Link key={index} href={navLink.href}>
                {navLink.title}
              </Link>
            )
          })}
        </div>
        <div className="ml-25 flex items-center rounded-3xl border">
          <Button variant="ghost" size="icon">
            <Search />
          </Button>
          <input className="" placeholder="Search Items" type="text" />
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon">
            <Heart />
          </Button>
          <Button variant="ghost" size="icon">
            <ShoppingBag />
          </Button>
          <Link href="">
            <User2 />
          </Link>
        </div>
      </div>
    </header>
  )
}
