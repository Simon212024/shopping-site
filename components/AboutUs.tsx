import React from "react"
import { Button } from "./ui/button"

export default function AboutUs() {
  return (
    <div>
      <div className="">
        <div className="">
          <img src="./images/room-bed.png" alt="" />
        </div>
        <div className="">
          <h4>About Us</h4>
          <h2>Furniture with heart, made for living</h2>
          <p>
            BEETLE PRO started in a small workshop with a simple idea: furniture
            should be honest, comfortable and built to last. Every piece is made
            from solid wood and natural fabrics, designed to soften with use and
            stay with you for years.
          </p>
          <Button>Our Story</Button>
        </div>
      </div>
      <div className=""></div>
    </div>
  )
}
