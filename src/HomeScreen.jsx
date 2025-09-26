import React from "react";

export default function HomeScreen() {
  return (
    <main>
      <section className="container-1" aria-labelledby="main-heading">
        <div className="carousel-container" id="image-container-1">
          <div className="carousel-slides">
            <div className="carousel-slide active">
              <img
                src="images/first-image.png"
                alt="Floral fragrance collection"
              />
              <div className="carousel-text">
                <h1 id="main-heading" className="large-text">
                  We care about Fragrances
                </h1>
                <p>
                  Discover our exquisite collection of luxury fragrances crafted
                  with the finest ingredients to elevate your senses.
                </p>
                <button
                  onClick={() => window.location.href='/shop'}
                  className="button-style"
                >
                  See more
                </button>
              </div>
            </div>
            <div className="carousel-slide">
              <img src="images/2.jpg" alt="Woody fragrance collection" />
              <div className="carousel-text">
                <h1 className="large-text">Breathe in the Blossoms</h1>
                <p>
                  Embrace the elegance of nature with our floral fragrances,
                  inspired by blooming gardens and timeless romance.
                </p>
                <button
                  onClick={() => window.location.href='/shop'}
                  className="button-style"
                >
                  See more
                </button>
              </div>
            </div>
            <div className="carousel-slide">
              <img src="images/3.jpg" alt="Fruity fragrance collection" />
              <div className="carousel-text">
                <h1 className="large-text">Grounded in Luxury</h1>
                <p>
                  Discover deep, earthy scents with our woody collection – where
                  sophistication meets the warmth of nature.
                </p>
                <button
                  onClick={() => window.location.href='/shop'}
                  className="button-style"
                >
                  See more
                </button>
              </div>
            </div>
            <div className="carousel-slide">
              <img src="images/4.jpg" alt="Fresh fragrance collection" />
              <div className="carousel-text">
                <h1 className="large-text">Sweetness That Lingers</h1>
                <p>
                  Dive into our fruity scents—vibrant, playful, and full of
                  energy for every moment that matters.
                </p>
                <button
                  onClick={() => window.location.href='/shop'}
                  className="button-style"
                >
                  See more
                </button>
              </div>
            </div>
            <div className="carousel-slide">
              <img
                src="images/perfume-image5.jpg"
                alt="Luxury perfume bottle"
              />
              <div className="carousel-text">
                <h1 className="large-text">A Breath of Fresh Elegance</h1>
                <p>
                  Refresh your senses with crisp, clean fragrances perfect for
                  daily wear and effortless charm.
                </p>
                <button
                  onClick={() => window.location.href='/shop'}
                  className="button-style"
                >
                  See more
                </button>
              </div>
            </div>
            <div className="carousel-slide">
              <img src="images/perfume-image6.jpg" alt="Perfume gift set" />
              <div className="carousel-text">
                <h1 className="large-text">The Essence of Sophistication</h1>
                <p>
                  Indulge in high-end craftsmanship and opulent scents designed
                  to captivate and inspire.
                </p>
                <button
                  onClick={() => window.location.href='/shop'}
                  className="button-style"
                >
                  See more
                </button>
              </div>
            </div>
          </div>
          <button className="carousel-button prev" aria-label="Previous slide">
            ❮
          </button>
          <button className="carousel-button next" aria-label="Next slide">
            ❯
          </button>
        </div>
      </section>
      <section className="container-2">
        <div className="slogan">
          <h1 id="about-heading" className="large-text">
            About Fragrance
            <br />
            Aroma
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
      <section className="container-3" aria-labelledby="services-heading">
        <h1 id="services-heading" className="large-text">
          Our Services
        </h1>
        <div className="container-3-services">
          <article>
            <img src="./src/assets/logos/recommendation.png" alt="Recommendation icon" />
            <h2>Recommendations</h2>
            <p>
              Our fragrance experts will guide you to find your perfect scent
              based on your preferences and personality.
            </p>
          </article>
          <article>
            <img src="./src/assets/logos/giftbox.png" alt="Gift box icon" />
            <h2>Gifting</h2>
            <p>
              Beautifully packaged gift sets perfect for any occasion, with
              personalized messages.
            </p>
          </article>
          <article>
            <img src="./src/assets/logos/perfume-spray.png" alt="Perfume spray icon" />
            <h2>Refills</h2>
            <p>
              Eco-friendly refill service to keep your favorite fragrance with
              you while reducing waste.
            </p>
          </article>
          <article>
            <img src="./src/assets/logos/refund.png" alt="Refund icon" />
            <h2>Returns</h2>
            <p>
              Hassle-free returns if you're not completely satisfied with your
              purchase.
            </p>
          </article>
        </div>
      </section>
      <section className="container-4" aria-labelledby="products-heading">
        <h1 id="products-heading" className="big-text">
          Discover Your Signature Scent
        </h1>
        <p>Every fragrance tells a story. What's yours?</p>
        <div className="container-4-collection">
          <div className="product-item">
            <img
              src="images/perfume-image1.jpg"
              alt="Floral fragrance collection"
            />
            <h3>Garden of Dreams</h3>
            <p>For the romantic soul who finds beauty in every petal. Let jasmine and rose petals dance on your skin, whispering tales of love and wonder.</p>
          </div>
          <div className="product-item">
            <img
              src="images/perfume-image2.jpg"
              alt="Woody fragrance collection"
            />
            <h3>Forest Mystique</h3>
            <p>For the adventurous spirit who seeks depth. Embrace the ancient wisdom of cedar and the grounding power of earth beneath your feet.</p>
          </div>
          <div className="product-item">
            <img
              src="images/perfume-image3.jpg"
              alt="Fruity fragrance collection"
            />
            <h3>Sunrise Energy</h3>
            <p>For the vibrant heart that radiates joy. Burst with the zest of morning oranges and the sweetness of life's most delicious moments.</p>
          </div>
          <div className="product-item">
            <img
              src="images/perfume-image4.jpg"
              alt="Fresh fragrance collection"
            />
            <h3>Ocean Serenity</h3>
            <p>For the peaceful mind seeking clarity. Breathe in the infinite horizon and let sea salt cleanse your thoughts like morning meditation.</p>
          </div>
          <div className="product-item">
            <img src="images/perfume-image5.jpg" alt="Luxury perfume bottle" />
            <h3>Midnight Elegance</h3>
            <p>For the sophisticated soul who commands attention. Wrap yourself in mystery with rare oud and amber - your presence becomes unforgettable.</p>
          </div>
          <div className="product-item">
            <img src="images/perfume-image6.jpg" alt="Perfume gift set" />
            <h3>Memory Makers</h3>
            <p>For those who celebrate connections. Create lasting impressions and treasured moments with curated collections that speak to the heart.</p>
          </div>
          <div className="product-item">
            <img src="images/3.jpg" alt="Oriental spice fragrance" />
            <h3>Spice Bazaar</h3>
            <p>For the bold explorer who craves adventure. Journey through exotic markets with warm cinnamon, cardamom, and vanilla - your spirit untamed and free.</p>
          </div>
          <div className="product-item">
            <img src="images/4.jpg" alt="Minimalist clean fragrance" />
            <h3>Pure Essence</h3>
            <p>For the mindful soul who values simplicity. Discover the power of understated elegance with clean white musk and soft cotton - less is truly more.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
