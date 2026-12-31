import React from "react"
import { Button } from "./ui/button"

export default function NextShopItems() {
  const shopProducts = [
    {
      id: 1,
      name: "Nook Oak Nightstand",
      category: "Bedroom",
      price: 420,
      image: "./images/nook-oak-nightstand.png",
    },
    {
      id: 2,
      name: "Cloud Bouclé Pouf",
      category: "Bedroom",
      price: 210,
      image: "./images/cloud-boucle-pouf.png",
    },
    {
      id: 3,
      name: "Lune Dome Pendant",
      category: "Lighting",
      price: 189,
      image: "./images/lune-dome-pendant.png",
    },
    {
      id: 4,
      name: "Orbit Glass Chandelier",
      category: "Lighting",
      price: 640,
      image: "./images/orbit-glass-chandelier.png",
    },
    {
      id: 5,
      name: "Cage Globe Pendant Trio",
      category: "Lighting",
      price: 299,
      image: "./images/cage-globe-pendant-trio.png",
    },
    {
      id: 6,
      name: "Rib Oak Sideboard",
      category: "Storage",
      price: 1290,
      image: "./images/rib-oak-sideboard.png",
    },
    {
      id: 7,
      name: "Arc Cane Cabinet",
      category: "Storage",
      price: 1180,
      image: "./images/arc-cane-cabinet.png",
    },
    {
      id: 8,
      name: "Lean Ladder Shelf",
      category: "Storage",
      price: 340,
      image: "./images/lean-ladder-shelf.png",
    },
    {
      id: 9,
      name: "Ribbed Ceramic Vase Set",
      category: "Decor",
      price: 129,
      image: "./images/ribbed-ceramic-vase-set.png",
    },
    {
      id: 10,
      name: "Birch Nesting Bowls",
      category: "Decor",
      price: 69,
      image: "./images/birch-nesting-bowls.png",
    },
    {
      id: 11,
      name: "Pastel Abstract Print",
      category: "Decor",
      price: 199,
      image: "./images/pastel-abstract-print.png",
    },
    {
      id: 12,
      name: "Brass Plant Stand",
      category: "Decor",
      price: 159,
      image: "./images/brass-plant-stand.png",
    },
  ]
  return (
    <div className="px-10 py-10">
      <div className="flex items-center justify-between">
        <h2 className="text-5xl font-bold text-black">NEXT Shop Fresh picks</h2>
        <Button>View all</Button>
      </div>
      <div className="grid grid-cols-4 gap-2 py-10">
        {shopProducts.map((shopProduct, index) => {
          return (
            <div key={index} className="">
              <img
                className="rounded-4xl"
                src={shopProduct.image}
                alt="Cabinet"
              />
              <div className="flex items-center justify-between">
                <h2 className="text-gray-500">{shopProduct.category}</h2>
                <p className="mr-3.5 font-extrabold">${shopProduct.price}</p>
              </div>
              <h2 className="font-extrabold">{shopProduct.name}</h2>
            </div>
          )
        })}
      </div>
    </div>
  )
}
