import React from "react"
import { Button } from "./ui/button"
import { ArrowLeft, ArrowRight } from "lucide-react"

export default function OfferZone() {
  return (
    <div className="ml-6 p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-black">Offer Zone</h2>
        <div className="flex items-center gap-2">
          <Button className="bg-gray-300 text-black">
            <ArrowLeft />
          </Button>
          <Button className="bg-black text-white">
            <ArrowRight />
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="relative mt-5">
          <img src="./images/sofa.png" alt="Sofa" />
          <div className="">
            <h3 className="absolute top-15 left-7 text-4xl font-bold text-white">
              Upto 40% off sofas
            </h3>
            <p className="absolute top-30 left-8 text-gray-300">
              Deep seats in boucle, linen and weave
            </p>
            <Button className="absolute bottom-10 left-6">Shop here</Button>
          </div>
        </div>
        <div className="relative mt-5">
          <img src="./images/dinning.png" alt="Dinning" />
          <div className="">
            <h3 className="absolute top-15 left-7 text-4xl font-bold text-white">
              25% off dinning seats
            </h3>
            <p className="absolute top-30 left-8 text-gray-300">
              Round tables and sculpted chairs for slow dinners
            </p>
            <Button className="absolute bottom-10 left-6">Shop here</Button>
          </div>
        </div>
      </div>
    </div>
  )
}
