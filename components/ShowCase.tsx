import { Award, ShieldCheck, Tag } from "lucide-react"
import React from "react"
import { Button } from "./ui/button"
import Link from "next/link"

export default function ShowCase() {
  return (
    <div className="p-6">
      <div className="grid grid-cols-3 gap-0">
        <div className="ml-6 rounded-2xl">
          <img src="./images/sitting.png" alt="Sitting room" />
        </div>
        <div className="relative bg-[#ece6de]">
          <h2 className="text-bold absolute top-6 left-6 text-3xl text-black">
            BEETLE PRO Atelier
          </h2>
          <div className="flex items-center justify-between">
            <div className="">
              <Button>
                <ShieldCheck />
              </Button>
              <p>5-year warranty</p>
            </div>
            <div className="">
              <Button>
                <Tag />
              </Button>
              <p>5-year warranty</p>
            </div>
            <div className="">
              <Button>
                <Award />
              </Button>
              <p>5-year warranty</p>
            </div>
          </div>
          <div className="absolute bottom-10">
            <Link href="/collections">
              <Button>Explore the collection</Button>
            </Link>
          </div>
        </div>
        <div className="mr-6">
          <img src="./images/bed.png" alt="Bed" />
        </div>
      </div>
    </div>
  )
}
