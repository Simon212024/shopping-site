import { Award, ShieldCheck, Tag } from "lucide-react"
import React from "react"
import { Button } from "./ui/button"
import Link from "next/link"

export default function ShowCase() {
  return (
    <div className="mt-8 ml-5 size-300 h-auto p-6">
      <div className="grid grid-cols-3 gap-0">
        <div className="ml-6">
          <img
            className="rounded-l-full"
            src="./images/sitting.png"
            alt="Sitting room"
          />
        </div>
        <div className="relative bg-[#ece6de]">
          <h2 className="text-bold absolute top-12 left-10 text-4xl text-black">
            BEETLE PRO Atelier
          </h2>
          <div className="absolute top-40 left-25 flex items-center justify-between text-5xl">
            <div className="w-20 flex-col items-center">
              <Button>
                <ShieldCheck />
              </Button>
              <p className="text-sm">5-year warranty</p>
            </div>
            <div className="w-20 flex-col items-center">
              <Button>
                <Tag />
              </Button>
              <p className="text-sm">Honest Pricing</p>
            </div>
            <div className="w-18 flex-col items-center">
              <Button>
                <Award />
              </Button>
              <p className="text-sm">Built to last</p>
            </div>
          </div>
          <div className="absolute bottom-20 left-25">
            <Link href="/collections">
              <Button>Explore the collection</Button>
            </Link>
          </div>
        </div>
        <div className="mr-6">
          <img className="rounded-r-full" src="./images/bed.png" alt="Bed" />
        </div>
      </div>
    </div>
  )
}

{
  /* <div>
        <div className="mb-30 px-6 py-4">
          <img src="./images/arc-cane-cabinet.png" alt="" />
          <div className=""></div>
        </div>
      </div> */
}
