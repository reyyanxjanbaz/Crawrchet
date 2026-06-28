"use client";

import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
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
  pullQuote: string;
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
        <span key={index} aria-hidden="true">
          {index < Math.round(rating) ? "\u2605" : "\u2606"}
        </span>
      ))}
    </span>
  );
}

function ThreadButton({
  children,
  href,
  onClick,
  tone = "dark",
}: {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  tone?: "dark" | "light";
}) {
  const className = `thread-button ${tone}`;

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

function ProductImage({
  product,
  index = 0,
  alt = "",
}: {
  product: Product;
  index?: number;
  alt?: string;
}) {
  return (
    <img
      src={product.image}
      alt={alt}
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
      className={`product-card span-${(index % 4) + 1}`}
      type="button"
      onClick={() => onSelect(product)}
      style={{ ["--accent" as string]: product.accent }}
    >
      <span className="product-media">
        <ProductImage product={product} alt={product.name} />
        <span className="product-swatches" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="peek-strip" aria-hidden="true">
          <ProductImage product={product} index={1} />
          <ProductImage product={product} index={2} />
        </span>
      </span>
      <span className="product-info">
        <span className="kicker">{product.category}</span>
        <strong>{product.name}</strong>
        <span>{product.summary}</span>
      </span>
      <span className="product-footer">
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
  closing,
}: {
  product: Product;
  reviews: Review[];
  onClose: () => void;
  onSubmitReview: (review: Review) => void;
  closing: boolean;
}) {
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus the close button on mount
  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedComment = comment.trim();
    if (!trimmedComment) return;

    onSubmitReview({
      productId: product.id,
      name: name.trim() || "Crawrchet customer",
      rating,
      comment: trimmedComment,
    });

    setName("");
    setRating(5);
    setComment("");
  }

  return (
    <div
      className={`detail-shell${closing ? " closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${product.name} details`}
    >
      <div className="detail-backdrop" role="presentation" onClick={onClose} />
      <section className="detail-panel" style={{ ["--accent" as string]: product.accent }}>
        <button
          ref={closeButtonRef}
          className="close-button"
          type="button"
          onClick={onClose}
          aria-label="Close product details"
        >
          &times;
        </button>

        <div className="detail-stage">
          <div className="detail-main-image">
            <ProductImage product={product} alt={product.name} />
          </div>
          <div className="detail-bento" role="group" aria-label="More product images">
            {[1, 2, 3].map((imageIndex) => (
              <span key={imageIndex}>
                <ProductImage product={product} index={imageIndex} />
              </span>
            ))}
          </div>
        </div>

        <div className="detail-content">
          <span className="kicker">{product.category}</span>
          <h2>{product.name}</h2>
          <div className="detail-topline">
            <strong>{product.price}</strong>
            <span>
              <Stars rating={product.rating} /> {product.rating.toFixed(1)}
            </span>
          </div>
          <p>{product.description}</p>

          <div className="spec-grid">
            <span>
              <small>Palette</small>
              {product.palette}
            </span>
            <span>
              <small>Lead time</small>
              {product.makingTime}
            </span>
            <span>
              <small>Care</small>
              {product.care}
            </span>
          </div>

          <ul className="material-list" aria-label="Materials">
            {product.materials.map((material) => (
              <li key={material}>{material}</li>
            ))}
          </ul>

          <div className="review-panel">
            <div className="review-heading">
              <div>
                <span className="kicker">Reviews</span>
                <h3>Notes from customers</h3>
              </div>
              <span>{reviews.length} comments</span>
            </div>

            <form className="review-form" onSubmit={submitReview}>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Name"
                aria-label="Your name"
              />
              <select value={rating} onChange={(event) => setRating(Number(event.target.value))} aria-label="Rating">
                {[5, 4, 3, 2, 1].map((value) => (
                  <option key={value} value={value}>
                    {value} stars
                  </option>
                ))}
              </select>
              <textarea
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Write a short review"
                aria-label="Review comment"
                required
              />
              <button type="submit">Post review</button>
            </form>

            <div className="review-list">
              {reviews.map((review, index) => (
                <article className="review-card" key={`${review.productId}-${review.name}-${index}`}>
                  <div>
                    <strong>{review.name}</strong>
                    <Stars rating={review.rating} />
                  </div>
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
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const savedReviews = window.localStorage.getItem(STORAGE_KEY);
    if (!savedReviews) return;

    try {
      setLocalReviews(JSON.parse(savedReviews) as Review[]);
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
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
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextReviews));
    } catch {
      /* storage full or unavailable — reviews still in state */
    }
  }

  const handleClose = useCallback(() => {
    if (closing) return;
    setClosing(true);
    setTimeout(() => {
      setSelectedProduct(null);
      setClosing(false);
    }, 300);
  }, [closing]);

  return (
    <main>
      <nav className="site-nav" aria-label="Main navigation">
        <a className="brand-mark" href="#home">
          Crawrchet
        </a>
        <div>
          <a href="#products">Products</a>
          <a href="#story">Story</a>
          <a href="#socials">Contact</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <img className="hero-image" src="/images/crochet-hero.png" alt="" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <span className="eyebrow">Made slowly, carried daily</span>
          <h1>Crochet pieces with a pulse.</h1>
          <p>
            Crawrchet turns yarn into tactile bags, plushies, bouquets, wearables, and home pieces
            that feel considered from first loop to final wrap.
          </p>
          <div className="hero-actions">
            <ThreadButton href="#products">View the collection</ThreadButton>
            <ThreadButton href="#story" tone="light">
              Read the story
            </ThreadButton>
          </div>
        </div>
        <div className="hero-proof" role="group" aria-label="Studio highlights">
          <span>
            <strong>6</strong>
            handmade categories
          </span>
          <span>
            <strong>4.9</strong>
            average rating
          </span>
          <span>
            <strong>1:1</strong>
            custom color notes
          </span>
        </div>

        <span className="yarn-loop loop-one" aria-hidden="true" />
        <span className="yarn-loop loop-two" aria-hidden="true" />
        <span className="yarn-loop loop-three" aria-hidden="true" />

        <div className="scroll-cue" aria-hidden="true">
          <span />
        </div>
      </section>

      <section className="craft-strip" aria-label="Crawrchet process">
        {["color consult", "stitch sample", "handmade finish", "gift-ready packing"].map((step) => (
          <span key={step}>{step}</span>
        ))}
      </section>

      <section className="section products-section" id="products">
        <div className="section-heading">
          <span className="eyebrow">Collection</span>
          <h2>A soft catalog built like a studio worktable.</h2>
          <p>
            Each piece opens into a focused product view with alternate crops, material notes,
            care details, and customer reviews.
          </p>
        </div>

        <div className="product-bento">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} onSelect={setSelectedProduct} />
          ))}
        </div>
      </section>

      <section className="section story-section" id="story">
        <div className="story-media">
          <img src={ownerStory.image} alt="Owner of Crawrchet working in a crochet studio" />
          <div className="story-caption">
            <span>Studio standard</span>
            <strong>Every order is tension checked, shaped, photographed, and wrapped by hand.</strong>
          </div>
        </div>
        <div className="story-copy">
          <span className="eyebrow">Owner</span>
          <h2>{ownerStory.name}</h2>
          <p className="lead">{ownerStory.intro}</p>
          <p>{ownerStory.body}</p>
          <blockquote>{ownerStory.pullQuote}</blockquote>
          <p>{ownerStory.closing}</p>
          <ThreadButton href="#products">Return to products</ThreadButton>
        </div>
      </section>

      <section className="section socials-section" id="socials">
        <div className="customer-gallery">
          <img src="/images/customer-gallery.png" alt="Customers and styled scenes with crochet purchases" />
          <div className="gallery-notes">
            {customerNotes.map((note) => (
              <span key={note}>{note}</span>
            ))}
          </div>
        </div>
        <div className="social-panel">
          <span className="eyebrow">Reach out</span>
          <h2>Custom orders, color changes, gifting deadlines, and customer photos.</h2>
          <p>
            Use any channel below to ask about availability, start a made-to-order piece, or send a
            photo for the happy-customer wall.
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
        <strong>Crawrchet</strong>
        <span>Handmade crochet studio showcase.</span>
        <a href="#home">Back to top</a>
      </footer>

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          reviews={selectedReviews}
          onClose={handleClose}
          onSubmitReview={addReview}
          closing={closing}
        />
      )}
    </main>
  );
}
