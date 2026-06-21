import { CrawrchetExperience } from "@/components/CrawrchetExperience";
import { customerNotes, ownerStory, products, sampleReviews, socials } from "@/data/site";

export default function Home() {
  return (
    <CrawrchetExperience
      products={products}
      sampleReviews={sampleReviews}
      ownerStory={ownerStory}
      socials={socials}
      customerNotes={customerNotes}
    />
  );
}
