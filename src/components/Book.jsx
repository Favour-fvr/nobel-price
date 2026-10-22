import bookImage1 from '../assets/hero-images/1.jpeg'
import bookImage2 from '../assets/hero-images/2.jpeg'
import bookImage3 from '../assets/hero-images/3.jpeg'
import bookImage4 from '../assets/hero-images/4.jpeg'

const bookImages = {
    bookImage1,
    bookImage2,
    bookImage3,
    bookImage4,
}

function Books({ content }) {
    const books = content?.items ?? []

    if (!content || !books.length) {
        return null
    }

    return (
        <section className="chapter-section books-section" id="books">
            <div className="books-shell">
                <div className="books-heading">
                    <span>{content.kicker}</span>
                    <h2>{content.title}</h2>
                    <p>{content.intro}</p>
                </div>

                <div className="books-track" aria-label="Marie Curie books">
                    {books.map((book) => (
                        <article className="book-card" key={book.title}>
                            <div className="book-cover" aria-hidden="true">
                                <span className="book-spine">{book.number}</span>
                                <div>
                                    <strong>{book.title}</strong>
                                    <span>{book.author}</span>
                                </div>
                            </div>

                            <div className="book-copy">
                                <img src={bookImages[book.imageKey]} alt={`${book.title} book cover`} />
                                <div className="book-copy-overlay">
                                    <span className="book-years">{book.years}</span>
                                    <h3>{book.title}</h3>
                                    <p className="book-author">{book.author}</p>
                                    <p>{book.body}</p>
                                    <strong>{book.note}</strong>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Books
