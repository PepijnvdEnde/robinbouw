import ReviewCard from "./reviewcard";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { useState } from "react";
import { useRef } from "react";

const theme = {
    titleContainer: "mb-2",
    eyebrow: "mb-4 text-sm font-bold uppercase text-yellow-500",
    title: "text-4xl font-black leading-tight",
    container: "grid ",
    reviewContainer: "flex items-center gap-4",
    reviews: "review-scroll flex min-w-0 flex-1 gap-4 overflow-x-auto",
    reviewButton: "bg-white self-center mx-3 border-2 border-yellow-500 rounded-full p-4 disabled:opacity-50"

};

function ReviewDisplay () {
    //{ id: 1, text: "pretty good innit", author: "steve jobs", rating: 1},
    const reviews = [
       { id: 1, text: "Geweldige service", author: "Pat", rating: 3},
       { id: 2, text: "Goed geinstalleerd", author: "Mat", rating: 4.5},
       { id: 3, text: "Mooie design", author: "David", rating: 5},
       { id: 4, text: "Snel ontwikkeld", author: "Buurman", rating: 3}
    ];

    const visibleReviewCount = 3;
    const lastReviewIndex = Math.max(reviews.length - visibleReviewCount, 0);
    const [reviewIndex, setReviewIndex] = useState(0);
    const reviewContainer = useRef(null);

    const scrollReviews = (nextIndex) => {
        const firstReview = reviewContainer.current.firstElementChild;
        const reviewGap = parseFloat(getComputedStyle(reviewContainer.current).columnGap) || 0;
        const scrollAmount = firstReview.getBoundingClientRect().width + reviewGap;

        reviewContainer.current.scrollBy({
            left: nextIndex * scrollAmount - reviewContainer.current.scrollLeft,
            behavior: "smooth",
        });
    };

    const showPreviousReview = () => {
        const nextIndex = Math.max(reviewIndex - 1, 0);
        scrollReviews(nextIndex);
        setReviewIndex(nextIndex);
    };

    const showNextReview = () => {
        const nextIndex = Math.min(reviewIndex + 1, lastReviewIndex);
        scrollReviews(nextIndex);
        setReviewIndex(nextIndex);
    };

    if (reviews.length === 0) return null;

    return (
        <section aria-label="Reviews" class={theme.container}>
            <div class={theme.titleContainer}>
                <p class={theme.eyebrow}>Reviews</p>
                <h1 class={theme.title}>Titel</h1>
            </div>
            <div class={theme.reviewContainer}>
                {reviews.length > visibleReviewCount && <button type="button" onClick={showPreviousReview} disabled={reviewIndex === 0} aria-label="Vorige reviews" class={theme.reviewButton}><FaArrowLeft /></button>}
                    <div ref={reviewContainer} className={theme.reviews}>
                        {reviews.map((review) => (
                            <ReviewCard key={review.id} review={review} />
                        ))}
                    </div>
                {reviews.length > visibleReviewCount && <button type="button" onClick={showNextReview} disabled={reviewIndex === lastReviewIndex} aria-label="Volgende reviews" class={theme.reviewButton}><FaArrowRight /></button>}
            </div>
        </section>
    );
}

export default ReviewDisplay;