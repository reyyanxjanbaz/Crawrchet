"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import type { Product, Review } from "@/data/site";

type Social = {
  label: string;
  value: string;
  href: string;
};

type OwnerStory = {
  name: string;
  image: string;
  intro: string;
  body: string;
  closing: string;
};

type Props = {
  products: Product[];
  sampleReviews: Review[];
  ownerStory: OwnerStory;
  socials: Social[];
  customerNotes: string[];
};

const STORAGE_KEY = "crawrchet-local-reviews";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index}>{index < Math.round(rating) ? "★" : "☆"}</span>
      ))}
    </span>
  );
}

function CrochetButton({
  children,
  href,
  onClick,
  variant = "primary",
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
}) {
  const className = `crochet-button ${variant}`;
  if (href) {
    return (
      <a className={className} href={href}>
        <span>{children}</span>
      </a>
    );
  }

  return (
    <button className={className} type="button" onClick={onClick}>
      <span>{children}</span>
    </button>
  );
}

function ProductImage({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <img
      src={product.image}
      alt=""
      className="product-crop"
      style={{ objectPosition: product.positions[index % product.positions.length] }}
    />
  );
}

function ProductCard({
  product,
  index,
  onSelect,
}: {
  product: Product;
  index: number;
  onSelect: (product: Product) => void;
}) {
  return (
    <button
      className={`product-card tile-${index + 1}`}
      type="button"
      onClick={() => onSelect(product)}
      style={{ ["--accent" as string]: product.accent }}
    >
      <span className="product-image-wrap">
        <ProductImage product={product} />
        <span className="hover-stack">
          <ProductImage product={product} index={1} />
          <ProductImage product={product} index={2} />
        </span>
      </span>
      <span className="product-copy">
        <span className="product-kicker">{product.category}</span>
        <strong>{product.name}</strong>
        <span>{product.summary}</span>
      </span>
      <span className="product-meta">
        <span>{product.price}</span>
        <span>
          <Stars rating={product.rating} /> {product.reviewCount}
        </span>
      </span>
    </button>
  );
}

function ProductDetail({
  product,
  reviews,
  onClose,
  onSubmitReview,
}: {
  product: Product;
  reviews: Review[];
  onClose: () => void;
  onSubmitReview: (review: Review) => void;
}) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim() || "A Crawrchet customer";
    const trimmedComment = comment.trim();
    if (!trimmedComment) return;
    onSubmitReview({
      productId: product.id,
      name: trimmedName,
      rating,
      comment: trimmedComment,
    });
    setName("");
    setRating(5);
    setComment("");
  }

  return (
    <div className="detail-shell" role="dialog" aria-modal="true" aria-label={`${product.name} details`}>
      <button className="detail-backdrop" type="button" onClick={onClose} aria-label="Close product details" />
      <section className="detail-panel" style={{ ["--accent" as string]: product.accent }}>
        <button className="close-button" type="button" onClick={onClose} aria-label="Close product details">
          ×
        </button>
        <div className="detail-gallery">
          <div className="main-product-photo">
            <ProductImage product={product} />
          </div>
          <div className="mini-bento">
            {product.positions.slice(1).map((_, index) => (
              <span className="mini-photo" key={index}>
                <ProductImage product={product} index={index + 1} />
              </span>
            ))}
          </div>
        </div>

        <div className="detail-copy">
          <span className="product-kicker">{product.category}</span>
          <h2>{product.name}</h2>
          <p className="detail-price">{product.price}</p>
          <p>{product.description}</p>

          <div className="detail-facts">
            <span>
              <strong>Palette</strong>
              {product.palette}
            </span>
            <span>
              <strong>Making time</strong>
              {product.makingTime}
            </span>
            <span>
              <strong>Care</strong>
              {product.care}
            </span>
          </div>

          <div className="material-row" aria-label="Materials">
            {product.materials.map((material) => (
              <span key={material}>{material}</span>
            ))}
          </div>

          <div className="review-panel">
            <div className="review-heading">
              <div>
                <span className="product-kicker">Customer stitches</span>
                <h3>Comments and ratings</h3>
              </div>
              <span className="review-score">
                <Stars rating={product.rating} /> {product.rating.toFixed(1)}
              </span>
            </div>

            <form className="review-form" onSubmit={submitReview}>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                aria-label="Your name"
              />
              <select
                value={rating}
                onChange={(event) => setRating(Number(event.target.value))}
                aria-label="Rating"
              >
                {[5, 4, 3, 2, 1].map((value) => (
                  <option key={value} value={value}>
                    {value} stars
                  </option>
                ))}
              </select>
              <textarea
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Leave a note about this piece"
                aria-label="Review comment"
              />
              <button type="submit">Add review</button>
            </form>

            <div className="review-list">
              {reviews.map((review, index) => (
                <article className="review-card" key={`${review.name}-${index}`}>
                  <strong>{review.name}</strong>
                  <Stars rating={review.rating} />
                  <p>{review.comment}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function CrawrchetExperience({
  products,
  sampleReviews,
  ownerStory,
  socials,
  customerNotes,
}: Props) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [localReviews, setLocalReviews] = useState<Review[]>([]);

  useEffect(() => {
    const savedReviews = window.localStorage.getItem(STORAGE_KEY);
    if (savedReviews) {
      try {
        setLocalReviews(JSON.parse(savedReviews) as Review[]);
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle("modal-open", Boolean(selectedProduct));
    return () => document.body.classList.remove("modal-open");
  }, [selectedProduct]);

  const allReviews = useMemo(() => [...localReviews, ...sampleReviews], [localReviews, sampleReviews]);
  const selectedReviews = selectedProduct
    ? allReviews.filter((review) => review.productId === selectedProduct.id)
    : [];

  function addReview(review: Review) {
    const nextReviews = [review, ...localReviews];
    setLocalReviews(nextReviews);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextReviews));
  }

  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-media" aria-hidden="true">
          <img src="/images/crochet-hero.png" alt="" />
          <span className="yarn-loop loop-one" />
          <span className="yarn-loop loop-two" />
          <span className="yarn-loop loop-three" />
        </div>
        <nav className="top-nav" aria-label="Main navigation">
          <a href="#home">Crawrchet</a>
          <a href="#products">Products</a>
          <a href="#story">Story</a>
          <a href="#socials">Socials</a>
        </nav>
        <div className="hero-copy">
          <span className="eyebrow">Handmade loops, useful little treasures</span>
          <h1>Crawrchet</h1>
          <p>
            A crochet studio where bags, plushies, bouquets, and cozy keepsakes are made to feel
            personal down to the last stitch.
          </p>
          <div className="hero-actions">
            <CrochetButton href="#products">Explore products</CrochetButton>
            <CrochetButton href="#story" variant="secondary">
              Meet the owner
            </CrochetButton>
          </div>
        </div>
        <a className="scroll-cue" href="#products" aria-label="Scroll to products">
          <span />
        </a>
      </section>

      <section className="section intro-band" aria-label="Studio highlights">
        {["made to order", "soft sculpture", "gift ready", "slow craft"].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </section>

      <section className="section products-section" id="products">
        <div className="section-heading">
          <span className="eyebrow">The product basket</span>
          <h2>Click a piece and the whole page folds around it.</h2>
          <p>
            Every tile is shaped like a stitched sample card, with alternate crops, material tags,
            ratings, and a detailed view built for browsing slowly.
          </p>
        </div>
        <div className="product-bento">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} onSelect={setSelectedProduct} />
          ))}
        </div>
      </section>

      <section className="section story-section" id="story">
        <div className="story-collage">
          <img src={ownerStory.image} alt="Owner of Crawrchet in a crochet studio" />
          <div className="story-note">
            <strong>Studio note</strong>
            <span>Every order gets a color check, tension check, and care card before packing.</span>
          </div>
        </div>
        <div className="story-copy">
          <span className="eyebrow">Owner story</span>
          <h2>{ownerStory.name}</h2>
          <p className="lead">{ownerStory.intro}</p>
          <p>{ownerStory.body}</p>
          <p>{ownerStory.closing}</p>
          <div className="story-actions">
            <CrochetButton href="#products">Back to products</CrochetButton>
          </div>
        </div>
      </section>

      <section className="section socials-section" id="socials">
        <div className="customer-wall">
          <img src="/images/customer-gallery.png" alt="Happy customers with crochet purchases" />
          {customerNotes.map((note, index) => (
            <span className={`customer-note note-${index + 1}`} key={note}>
              {note}
            </span>
          ))}
        </div>
        <div className="social-copy">
          <span className="eyebrow">Reach the studio</span>
          <h2>Custom colors, gifting deadlines, and tiny idea sparks all start here.</h2>
          <p>
            Message for made-to-order work, product availability, local pickup windows, gifting
            notes, or to send a photo of your finished Crawrchet piece in the wild.
          </p>
          <div className="social-grid">
            {socials.map((social) => (
              <a href={social.href} key={social.label} target="_blank" rel="noreferrer">
                <span>{social.label}</span>
                <strong>{social.value}</strong>
              </a>
            ))}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span>Crawrchet</span>
        <span>Handmade crochet pieces, demo showcase.</span>
        <a href="#home">Back to top</a>
      </footer>

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          reviews={selectedReviews}
          onClose={() => setSelectedProduct(null)}
          onSubmitReview={addReview}
        />
      )}
    </main>
  );
}
