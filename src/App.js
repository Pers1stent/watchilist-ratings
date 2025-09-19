import { useEffect, useState } from "react";

const initialMovies = [
  {
    id: 101,
    title: "Inception",
    image: "https://picsum.photos/seed/inception/48",
    watched: true,
    rating: 9,
  },
  {
    id: 102,
    title: "Arrival",
    image: "https://picsum.photos/seed/arrival/48",
    watched: false,
    rating: 0,
  },
  {
    id: 103,
    title: "Interstellar",
    image: "https://picsum.photos/seed/interstellar/48",
    watched: true,
    rating: 8,
  },
];

function Button({ children, onClick, type = "button" }) {
  return (
    <button className="button" type={type} onClick={onClick}>
      {children}
    </button>
  );
}

export default function App() {
  const [showAddMovie, setShowAddMovie] = useState(false);
  const [movies, setMovies] = useState(initialMovies);
  const [selectedMovie, setSelectedMovie] = useState(null);

  function handleToggleForm() {
    setShowAddMovie((show) => !show);
  }

  function handleAddMovies(movie) {
    setMovies((ms) => [...ms, movie]);
    setShowAddMovie(false);
  }

  function handleOnSelect(movie) {
    setSelectedMovie((cur) => (cur?.id === movie.id ? null : movie));
  }

  function handleUpdateMovie(id, updates) {
    setMovies((ms) => ms.map((m) => (m.id === id ? { ...m, ...updates } : m)));
    setSelectedMovie(null);
  }

  function handleRemoveMovie(id) {
    setMovies((ms) => ms.filter((m) => m.id !== id));
    setSelectedMovie((cur) => (cur?.id === id ? null : cur));
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h1 className="app-title">🎬 Watchilist</h1>
        <MovieList
          movies={movies}
          onSelectedMovie={handleOnSelect}
          selectedMovie={selectedMovie}
          onRemove={handleRemoveMovie}
        />
        {showAddMovie && <FormAddMovie onAddMovie={handleAddMovies} />}
        <Button onClick={handleToggleForm}>
          {showAddMovie ? "Close" : "Add Movie"}
        </Button>
      </aside>
      <main className="main">
        {selectedMovie ? (
          <FormRateMovie
            onUpdate={handleUpdateMovie}
            movie={selectedMovie}
            onCancel={() => setSelectedMovie(null)}
          />
        ) : (
          <EmptyState />
        )}
      </main>
    </div>
  );
}

function MovieList({ movies, onSelectedMovie, selectedMovie, onRemove }) {
  return (
    <ul className="list">
      {movies.map((item) => (
        <MovieItem
          item={item}
          key={item.id}
          onSelectedMovie={onSelectedMovie}
          selectedMovie={selectedMovie}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}

function MovieItem({ item, onSelectedMovie, selectedMovie, onRemove }) {
  const isSelected = selectedMovie?.id === item.id;

  return (
    <li className={`item ${isSelected ? "selected" : ""} `}>
      <img src={item.image} alt="Preview" />
      <div className="item-info">
        <h3>{item.title}</h3>
        {item.watched ? (
          <p className="green">Watched • {item.rating}/10</p>
        ) : (
          <p className="orange">Want to watch</p>
        )}
      </div>
      <div className="item-actions">
        <Button onClick={() => onSelectedMovie(item)}>
          {isSelected ? "Close" : "Rate"}
        </Button>
        <button className="icon-btn" onClick={() => onRemove(item.id)}>
          ✖
        </button>
      </div>
    </li>
  );
}

function FormAddMovie({ onAddMovie }) {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("https://picsum.photos/seed/arrival/48");

  function handleSubmit(e) {
    e.preventDefault(e);

    const id = crypto.randomUUID();

    const movie = {
      id,
      title: title,
      image: `${image}?u=${id}`,
      watched: false,
      rating: 0,
    };

    setImage("https://picsum.photos/seed/arrival/48");
    setTitle("");
    onAddMovie(movie);
  }

  return (
    <div className="panel">
      <h2>Add Movie</h2>
      <form className="form" onSubmit={handleSubmit}>
        <label>🎬 Title</label>
        <input
          type="text"
          placeholder="e.g Matrix"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <label>🖼️ Poster URL</label>
        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <Button type="submit">Add</Button>
      </form>
    </div>
  );
}

function FormRateMovie({ onUpdate, movie, onCancel }) {
  const [watched, setWatched] = useState(movie.rating || 0);
  const [rating, setRating] = useState(!movie.watched);

  useEffect(() => {
    setRating(movie.rating || 0);
    setWatched(!!movie.watched);
  }, [movie]);

  function handleSubmit(e) {
    e.preventDefault();
    if (watched && (isNaN(rating) || rating < 0 || rating > 10)) return;

    onUpdate(movie.id, {
      watched,
      rating: watched ? Number(rating) : 0,
    });
  }

  return (
    <form className="panel form" onSubmit={handleSubmit}>
      <h2>Rate:</h2>
      <label>✅ Watched</label>
      <input
        type="checkbox"
        value={watched}
        onChange={(e) => setWatched(e.target.value)}
      />
      <label>⭐️ Rating(0-10)</label>
      <input
        type="number"
        min="0"
        max="10"
        value={rating}
        disabled={!watched}
        onChange={(e) => setRating(e.target.value)}
      />
      <div className="row">
        <Button type="submit">Save</Button>
        <button className="button button--ghost" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

function EmptyState() {
  return (
    <div className="panel empty">
      <p>Select a movie to rate, or add a new one.</p>
    </div>
  );
}
