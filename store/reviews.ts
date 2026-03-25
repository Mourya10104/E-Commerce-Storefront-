import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Review {
  id: string;
  productId: number;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

interface ReviewsState {
  reviews: Review[];
  addReview: (review: Review) => void;
  getReviewsByProductId: (productId: number) => Review[];
}

export const useReviewsStore = create<ReviewsState>()(
  persist(
    (set, get) => ({
      reviews: [
        // Dummy reviews for initial state
        {
          id: "r1",
          productId: 1,
          userName: "Alice Smith",
          rating: 5,
          comment: "Absolutely love the quality. The fit is perfect and the material feels premium.",
          date: new Date(Date.now() - 86400000 * 2).toISOString(),
        },
        {
          id: "r2",
          productId: 1,
          userName: "Bob Johnson",
          rating: 4,
          comment: "Very nice design, though shipping took a day longer than expected.",
          date: new Date(Date.now() - 86400000 * 5).toISOString(),
        },
      ],
      addReview: (review) => {
        set((state) => ({ reviews: [review, ...state.reviews] }));
      },
      getReviewsByProductId: (productId) => {
        return get().reviews.filter((r) => r.productId === productId);
      },
    }),
    {
      name: "reviews-storage",
    }
  )
);
