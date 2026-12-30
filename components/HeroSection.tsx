import Link from "next/link"
import React from "react"
import { buttonVariants } from "./ui/button"
import { ArrowRight } from "lucide-react"

export default function HeroSection() {
  return (
    <div className="rounded-4x1 grid min-h-full grid-cols-2 gap-3 bg-[#f4f2ef] px-32 py-24">
      <div className="">
        <h2 className="text-bold text-7xl text-black">
          Crafted calm – for every room
        </h2>
        <p>
          Solid wood, natural fabrics and honest prices — furniture made to be
          lived with, and kept for years.
        </p>
        <Link
          className={`${buttonVariants()} mt-6 px-4 py-6`}
          href="/Collection"
        >
          Shop the collection
          <ArrowRight />
        </Link>
        <div className="mt-15 flex items-center gap-5">
          <Link
            href="#"
            className="mb-10 flex items-center justify-between gap-5 rounded-3xl bg-white p-4"
          >
            <div className="flex items-center justify-center gap-1 rounded-3xl bg-[#f4f2ef] p-2">
              <img
                className="h-auto w-[100px] object-cover p-3 transition-transform duration-300 ease-in-out hover:scale-110"
                src="/images/mira-lounge-chair.png"
                alt="Chair"
              />
            </div>
            <div className="">
              <h3 className="text-sm font-bold">Mira Lounge Chair</h3>
              <p>
                From <span className="font-bold">$690</span>
              </p>
            </div>
          </Link>
          <Link
            href="#"
            className="mb-10 flex items-center justify-between gap-5 rounded-3xl bg-white p-4"
          >
            <div className="flex items-center justify-center gap-1 rounded-3xl bg-[#f4f2ef] p-2">
              <img
                className="h-auto w-[100px] object-cover p-3 transition-transform duration-300 ease-in-out hover:scale-110"
                src="/images/stool.png"
                alt="Stool"
              />
            </div>
            <div className="">
              <h3 className="text-sm font-bold">Tove Two Tier side table</h3>
              <p>
                From <span className="font-bold">$240</span>
              </p>
            </div>
          </Link>
        </div>
      </div>
      <div className="">
        <img
          className="object-cover p-3 transition-transform duration-300 ease-in-out hover:scale-110"
          src="/images/chair.png"
          alt="Chair"
        />
      </div>
    </div>
  )
}
