function BookCard({ book }) {
  const title = book.title;
  const author = book.author_name
    ? book.author_name.join(', ')
    : 'Unknown Author';
  const year = book.first_publish_year
    ? book.first_publish_year
    : 'Year Unknown';

  const cover = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : 'https://via.placeholder.com/150x220?text=No+Cover';

  return (
    <div className="book-card">
      <img src={cover} alt={title} />
      <h3>{title}</h3>
      <p>{author}</p>
      <small>📅 {year}</small>
    </div>
  );
}

export default BookCard;
