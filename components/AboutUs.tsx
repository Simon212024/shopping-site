import React from "react"
import { Button } from "./ui/button"
import { Leaf } from "lucide-react"

export default function AboutUs() {
  const services = [{}]
  return (
    <div>
      <div className="flex w-full items-center justify-between gap-4 p-6">
        <div className="">
          <img
            className="ml-6 w-7xl rounded-3xl"
            src="./images/room-bed.png"
            alt=""
          />
        </div>
        <div className="ml-10 px-5">
          <h4 className="mb-20 text-gray-500">About Us</h4>
          <div className="mb-10 flex-col gap-10">
            <h2 className="text-6xl font-bold text-black">
              Furniture with heart, made for living
            </h2>
            <p className="mt-3.5 text-sm">
              BEETLE PRO started in a small workshop with a simple idea:
              furniture should be honest, comfortable and built to last. Every
              piece is made from solid wood and natural fabrics, designed to
              soften with use and stay with you for years.
            </p>
            <Button className="mt-5">Our Story</Button>
          </div>
        </div>
      </div>
      <div className="ml-10 grid grid-cols-5">
        <div className="flex w-2 items-center rounded-2xl bg-white">
          <Button className="rounded-2xl bg-gray-300 text-black">
            <Leaf />
          </Button>
          <p className="ml-4 text-sm text-gray-700">Sustainable materials</p>
        </div>
      </div>
    </div>
  )
}
