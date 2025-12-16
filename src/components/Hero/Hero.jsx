"use client"

import "./Hero.css"

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-text">
          <span className="hero-tag">Natural & Fresco</span>
          <h1>
            Jugos que
            <br />
            <span>saben a fruta</span>
          </h1>
          <p>
            Disfruta jugos y smoothies preparados al momento con frutas frescas,
            sin azúcar añadida y llenos de sabor natural.
          </p>
          <div className="hero-buttons">
            <button className="btn-main">Ver menú</button>
            <button className="btn-outline">Contactar</button>
          </div>
        </div>

        <div className="hero-image">
          <img src="/fresh-orange-juice.png" alt="Jugo natural" />
        </div>
      </div>
    </section>
  )
}
