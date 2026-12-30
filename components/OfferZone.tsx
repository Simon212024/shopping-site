import React from "react"
import { Button } from "./ui/button"
import { ArrowLeft, ArrowRight } from "lucide-react"

export default function OfferZone() {
  return (
    <div>
      <div className="">
        <h2>Offer Zone</h2>
        <div className="">
          <Button>
            <ArrowLeft />
          </Button>
          <Button>
            <ArrowRight />
          </Button>
        </div>
      </div>
      <div className="">
        <div className=""></div>
      </div>
    </div>
  )
}
