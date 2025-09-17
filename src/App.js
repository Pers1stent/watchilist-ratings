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
  return (
    <div className="app">
      <sidebar className="sidebar">
        <h1 className="app-title">🎬 Watchilist</h1>
        <MovieList />
        <FormAddMovie />
        <Button>Add Movie</Button>
      </sidebar>
      <main className="main">
        {/* <div className="panel empty">
          <p>Select a movie to rate, or add a new one.</p>
        </div> */}
        <FormRateMovie />
      </main>
    </div>
  );
}

function MovieList() {
  return (
    <ul className="list">
      {initialMovies.map((item) => (
        <MovieItem item={item} key={item.id} />
      ))}
    </ul>
  );
}

function MovieItem({ item }) {
  return (
    <div className="item">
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
        <Button>Rate</Button>
        <button className="icon-btn">✖</button>
      </div>
    </div>
  );
}

function FormAddMovie() {
  return (
    <div className="panel">
      <h2>Add Movie</h2>
      <form className="form">
        <label>🎬 Title</label>
        <input type="text" placeholder="e.g Matrix" />
        <label>🖼️ Poster URL</label>
        <input type="text" value="https://picsum.photos/seed/arrival/48" />
        <Button>Add</Button>
      </form>
    </div>
  );
}

function FormRateMovie() {
  return (
    <form className="panel form">
      <h2>Rate:</h2>
      <label>✅ Watched</label>
      <input type="checkbox" />
      <label>⭐️ Rating(0-10)</label>
      <input type="number" />
      <div>
        <Button>Save</Button>
        <button className="button button--ghost">Cancel</button>
      </div>
    </form>
  );
}
