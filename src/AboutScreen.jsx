import React from "react";

export default function AboutScreen() {
  return (
    <main>
      <section className="container-2" aria-labelledby="about-heading">
        <div className="slogan">
          <h1 id="about-heading" className="large-text">
            About FragranceAroma
          </h1>
          <p>Luxury Defined. One Drop at a Time.</p>
        </div>
        <div>
          <img
            src="images/second-image.jpg"
            alt="FragranceAroma luxury perfume bottle"
          />
        </div>
        <div className="container-text">
          <h2 className="big-text">Why shop with FragranceAroma</h2>
          <p>
            Our commitment to quality and craftsmanship ensures each fragrance
            is a masterpiece. We source only the finest ingredients from around
            the world.
          </p>
        </div>
      </section>
    </main>
  );
}
