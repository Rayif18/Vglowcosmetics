export type Review = {
  id: string;
  productId: string; // an id from lib/products.ts
  name: string;
  city: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
};

// ADD REAL REVIEWS HERE. One line per review, for example:
// { id: "r1", productId: "face-wash", name: "Priya", city: "Bengaluru", rating: 5, text: "Your customer's own words." },
export const REVIEWS: Review[] = [];

export const reviewsFor = (productId: string) => REVIEWS.filter((r) => r.productId === productId);

export function ratingFor(productId: string) {
  const list = reviewsFor(productId);
  const count = list.length;
  const avg = count ? list.reduce((n, r) => n + r.rating, 0) / count : 0;
  return { avg, count };
}