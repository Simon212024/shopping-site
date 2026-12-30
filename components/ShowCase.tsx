import { Award, ShieldCheck, Tag } from "lucide-react"
import React from "react"
import { Button } from "./ui/button"
import Link from "next/link"

export default function ShowCase() {
  return (
    <div className="p-6">
      <div className="grid h-[400px] grid-cols-3 gap-0">
        <div className="ml-6">
          <img
            className="rounded-l-full"
            src="./images/sitting.png"
            alt="Sitting room"
          />
        </div>
        <div className="relative bg-[#ece6de]">
          <h2 className="text-bold absolute top-12 left-20 text-3xl text-black">
            BEETLE PRO Atelier
          </h2>
          <div className="absolute top-40 left-15 flex items-center justify-between">
            <div className="">
              <Button>
                <ShieldCheck />
              </Button>
              <p className="text-sm">5-year warranty</p>
            </div>
            <div className="">
              <Button>
                <Tag />
              </Button>
              <p className="text-sm">Honest Pricing</p>
            </div>
            <div className="">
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
