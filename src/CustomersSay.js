function CustomersSay() {
    return (
    <section className="testimonials-section">
        <div className="testimonials-inner">
            <h2>Testimonials</h2>
            <div className="testimonials-grid">
                <article className="testimonial-card">
                    <p className="rating">★★★★★</p>
                    <h4>Sarah M.</h4>
                    <p>"Best Mediterranean food in Chicago! The Greek Salad is especially fresh."</p>
                </article>

                <article className="testimonial-card">
                    <p className="rating">★★★★☆</p>
                    <h4>David K.</h4>
                    <p>"Easy table booking and wonderful hospitality."</p>
                </article>

                <article className="testimonial-card">
                    <p className="rating">★★★★★</p>
                    <h4>Elena R.</h4>
                    <p>"You must try the Lemon Dessert. Truly authentic!"</p>
                </article>

                <article className="testimonial-card">
                    <p className="rating">★★★★☆</p>
                    <h4>Marcus D.</h4>
                    <p>"Great atmosphere and super fast service every single time."</p>
                </article>
            </div>
        </div>
    </section>
    );
}

export default CustomersSay;