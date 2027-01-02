import React from "react"
import { Button } from "./ui/button"

export default function LivingRoom() {
  return (
    <div className="p-10">
      <p className="text-sm text-gray-500">Shop the look</p>
      <div className="mt-3 flex items-center justify-between">
        <h2 className="text-3xl font-bold">The Quiet living room</h2>
        <Button>Shop All Funiture</Button>
      </div>
      <img className="mt-8 rounded-3xl" src="./images/living-room.png" alt="" />
    </div>
  )
}
