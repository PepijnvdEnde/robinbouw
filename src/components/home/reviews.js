const theme = {
    container: "flex gap-4",
    review: "rounded border border-gray-200 p-4 basis-1/3",
    author: "font-bold",
};

function Reviews() {
    const reviews = [
        { id: 1, text: "pretty good innit", author: "steve jobs" },
        { id: 1, text: "pretty good innit", author: "steve jobs" },
        { id: 1, text: "pretty good innit", author: "steve jobs" },
    ];

    if (reviews.length === 0) return null;


    return (
        <section aria-label="Reviews" className={theme.container}>
            {reviews.map((review, index) => (
                <article key={review.id ?? index} className={theme.review}>
                    
                    <p>{review.text}</p>
                    {review.author && <p className={theme.author}>{review.author}</p>}
                </article>
            ))}
        </section>
    );
}

export default Reviews;