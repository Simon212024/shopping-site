import React from "react"
import { Button } from "./ui/button"
import { Heart, Plus } from "lucide-react"

export default function FeaturedProducts() {
  const products = [
    {
      id: 1,
      name: "Arlo Three-Seat Sofa",
      category: "Living",
      price: 1890,
      originalPrice: 2290,
      badge: "Bestseller",
      image: "./images/arlo-three-seat-sofa.png",
    },
    {
      id: 2,
      name: "Mira Lounge Chair",
      category: "Living",
      price: 690,
      originalPrice: null,
      badge: "New",
      image: "./images/mira-lounge-chair.png",
    },
    {
      id: 3,
      name: "Tove Two-Tier Side Table",
      category: "Living",
      price: 249,
      originalPrice: 299,
      badge: "Sale",
      image: "./images/tove-two-tier-side-table.png",
    },
    {
      id: 4,
      name: "Bruna Sculpted Side Table",
      category: "Living",
      price: 540,
      originalPrice: null,
      badge: "Limited",
      image: "./images/bruna-sculpted-side-table.png",
    },
    {
      id: 5,
      name: "Selva Round Dining Table",
      category: "Dining",
      price: 1450,
      originalPrice: null,
      badge: "Bestseller",
      image: "./images/selva-round-dining-table.png",
    },
    {
      id: 6,
      name: "Orla Sculpted Stool",
      category: "Dining",
      price: 399,
      originalPrice: null,
      badge: "New",
      image: "./images/orla-sculpted-stool.png",
    },
    {
      id: 7,
      name: "Halo Upholstered Bed",
      category: "Bedroom",
      price: 1690,
      originalPrice: 1990,
      badge: "Bestseller",
      image: "./images/halo-upholstered-bed.png",
    },
    {
      id: 8,
      name: "Orbit Glass Chandelier",
      category: "Lighting",
      price: 640,
      originalPrice: null,
      badge: "New",
      image: "./images/orbit-glass-chandelier.png",
    },
  ]

  return (
    <div className="p-10">
      <div className="flex items-center justify-between">
        <h2 className="text-bold ml-1 text-4xl text-black">
          Comfort in every corner
        </h2>
        <Button>Shop now</Button>
      </div>
      <div className="mt-8 grid grid-cols-4 gap-3">
        {products.map((product, index) => {
          return (
            <div key={index} className="">
              <div className="relative rounded-2xl bg-[#f4f2ef] p-3">
                <img className="w-[300px]" src={product.image} alt="" />
                <p className="absolute top-1 left-2 rounded-full bg-white px-3 py-1 text-xs">
                  {product.badge}
                </p>
                <Button
                  size="icon"
                  className="absolute top-1 right-2 bg-white text-black"
                >
                  <Heart />
                </Button>
                <Button className="w-full">
                  <Plus /> Add to Bag
                </Button>
              </div>
              <div>
                <h2 className="font-bold">{product.name}</h2>
                <p>{product.category}</p>
                <div>
                  <span className="font-bold">${product.price}</span>
                  <s className="ml-2 text-gray-600">${product.originalPrice}</s>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
