// Import necessary things from React
import { useState } from 'react';
// Import the BookCard component
import BookCard from './components/BookCard.jsx';
// Import CSS file for styling
import './App.css';

function App() {
  // State variables for storing user input, books, loading, and error messages
  const [bookName, setBookName] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Function to search books using Open Library API
  const searchBook = async () => {
    // Check if input is empty
    if (bookName.trim() === '') {
      setError('Please enter a book name.');
      return;
    }

    // Set loading true and clear any previous error
    setLoading(true);
    setError('');

    try {
      // Fetch data from Open Library API using the book name entered by the user
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${bookName}`
      );
      const data = await response.json();

      // If no books found
      if (data.docs.length === 0) {
        setError('No books found. Try another title.');
        setBooks([]);
      } else {
        // Limit to first 15 books to avoid showing too many results
        setBooks(data.docs.slice(0, 15));
      }
    } catch (err) {
      // If something goes wrong with fetch
      setError('Something went wrong. Please try again.');
    } finally {
      // Turn off loading once everything is done
      setLoading(false);
    }
  };

  return (
    <div className="container">
      {/* App heading */}
      <h1>Book Finder</h1>
      <p>Type any book name below and click search</p>

      {/* Search input box and button */}
      <div className="search-box">
        <input
          type="text"
          placeholder="Enter book title..."
          value={bookName}
          onChange={(e) => setBookName(e.target.value)} // Update book name
        />
        <button onClick={searchBook}>Search</button>
      </div>

      {/* Show messages for loading or error */}
      {loading && <p>Loading books...</p>}
      {error && <p className="error">{error}</p>}

      {/* Display list of books */}
      <div className="book-list">
        {books.map((book, index) => (
          <BookCard key={index} book={book} />
        ))}
      </div>
    </div>
  );
}

// Export the App component so it can be used by main.jsx
export default App;
