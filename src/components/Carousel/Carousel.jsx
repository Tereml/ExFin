"use client"

import { useState, useEffect } from "react"
import "./Carousel.css"

export default function Carousel() {
  const [index, setIndex] = useState(0)

  const items = [
    { name: "Tropical", desc: "Mango y piña", price: "$5.50", img: "/fresh-orange-juice.png" },
    { name: "Green Detox", desc: "Manzana y espinaca", price: "$6.00", img: "/fresh-orange-juice.png" },
    { name: "Berry Mix", desc: "Frutas rojas", price: "$6.50", img: "/fresh-orange-juice.png" },
  ]

  useEffect(() => {
    const i = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length)
    }, 4000)
    return () => clearInterval(i)
  }, [])

  return (
    <section className="carousel">
      <h2>Nuestros Jugos</h2>

      <div className="carousel-box">
        <button onClick={() => setIndex((index - 1 + items.length) % items.length)}>‹</button>

        <div className="carousel-card">
          <img src={items[index].img} alt={items[index].name} />
          <h3>{items[index].name}</h3>
          <p>{items[index].desc}</p>
          <span>{items[index].price}</span>
        </div>

        <button onClick={() => setIndex((index + 1) % items.length)}>›</button>
      </div>

      <div className="dots">
        {items.map((_, i) => (
          <span
            key={i}
            className={i === index ? "active" : ""}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </section>
  )
}
