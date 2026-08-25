import { HeroBanner } from "@/components/homepage/hero-banner";
import { BrandStatement } from "@/components/homepage/brand-statement";
import { FeaturedRooms } from "@/components/homepage/featured-rooms";
import { ExploreCategories } from "@/components/homepage/explore-categories";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { LegacyEdit } from "@/components/homepage/legacy-edit";
import { BestSellers } from "@/components/homepage/best-sellers";
import { LimitedSelection } from "@/components/homepage/limited-selection";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { WhyDgLegacy } from "@/components/homepage/why-dg-legacy";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <BrandStatement />
      <FeaturedRooms />
      <ExploreCategories />
      <NewArrivals />
      <LegacyEdit />
      <BestSellers />
      <LimitedSelection />
      <CustomerReviews />
      <WhyDgLegacy />
      <Newsletter />
    </>
  );
}
