import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const theme = {
    review: "review-card rounded border border-yellow-500 p-4 bg-white",
    author: "font-bold",
    starContainer: "flex text-yellow-500",
    star: " ",
};

function ReviewCard({ review }) {
 
    
    const getRating = (rating) => {
        return (
            <div className={theme.starContainer} aria-label={`${rating} out of 5 stars`}>
                {Array.from({ length: 5 }, (_, index) => {
                    const starValue = index + 1;

                    if (rating >= starValue) {
                        return <FaStar key={starValue} className={theme.star} />;
                    }

                    if (rating >= starValue - 0.5) {
                        return <FaStarHalfAlt key={starValue} className={theme.star} />;
                    }

                    return <FaRegStar key={starValue} className={theme.star} />;
                })}
            </div>
        );
    };

    return (
        <article className={theme.review}>
            {getRating(review.rating)}  
            <p>{review.text}</p>
            {review.author && <p class={theme.author}>{review.author}</p>}
        </article>
    );
}

export default ReviewCard;