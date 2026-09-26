import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";

const theme = {
    container: "flex gap-4 ",
    review: "rounded border border-gray-200 p-4 basis-1/3",
    author: "font-bold",
    starContainer: "flex text-yellow-500",
    star: " ",
};

function Reviews() {
    const reviews = [
        { id: 1, text: "pretty good innit", author: "steve jobs", rating: 1},
        { id: 2, text: "pretty good innit", author: "steve jobs", rating: 2.5 },
        { id: 3, text: "pretty good innit", author: "steve jobs", rating: 5 },
    ];

    if (reviews.length === 0) return null;
    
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
        <section aria-label="Reviews" class={theme.container}>
            {reviews.map((review) => (
                <article key={review.id} class={theme.review}>
                    
                         {getRating(review.rating)}  
                    
                    <p>{review.text}</p>
                    {review.author && <p class={theme.author}>{review.author}</p>}
                </article>
            ))}
        </section>
    );
}

export default Reviews;