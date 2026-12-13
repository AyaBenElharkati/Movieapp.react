import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  useParams
} from "react-router-dom";

import "./App.css";

const baseUrl = "https://image.tmdb.org/t/p/w500";

const movieData = {
  "Popular Movies": [
    ["Avatar", "2009", "A human explores the world of Pandora.", "kyeqWdyUXW608qlYkRqosgbbJyK.jpg"],
    ["Titanic", "1997", "A love story aboard the famous ship.", "9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg"],
    ["Inception", "2010", "A thief enters people's dreams.", "oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"],
    ["Interstellar", "2014", "A journey through space to save humanity.", "gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"],
    ["The Dark Knight", "2008", "Batman fights crime in Gotham City.", "qJ2tW6WMUDux911r6m7haRef0WH.jpg"],
    ["Joker", "2019", "The story of a man who becomes the Joker.", "udDclJoHjfjb8Ekgsd4FDteOkCU.jpg"],
    ["Avengers: Endgame", "2019", "Heroes unite to save the universe.", "or06FN3Dka5tukK1e9sl16pB3iy.jpg"],
    ["Dune", "2021", "A young man discovers his destiny on Arrakis.", "d5NXSklXo0qyIYkgV94XAgMIckC.jpg"],
    ["The Matrix", "1999", "A hacker discovers the truth about reality.", "f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg"],
    ["Gladiator", "2000", "A Roman general seeks revenge.", "ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg"],
    ["Spider-Man", "2002", "A young hero discovers his powers.", "gh4cZbhZxyTbgxQPxD0dOudNPTn.jpg"],
    ["Black Panther", "2018", "A king protects the kingdom of Wakanda.", "uxzzxijgPIY7slzFvMotPv8wjKA.jpg"],
    ["Oppenheimer", "2023", "The story of the scientist behind the atomic bomb.", "ptpr0kGAckfQkJeJIt8st5dglvd.jpg"],
    ["The Batman", "2022", "Batman investigates crimes in Gotham.", "74xTEgt7R36Fpooo50r9T25onhq.jpg"],
    ["Top Gun: Maverick", "2022", "A pilot returns for a dangerous mission.", "62HCnUTziyWcpDaBO2i1DX17ljH.jpg"],
    ["Jurassic World", "2015", "Dinosaurs return to a theme park.", "rhr4y79GpxQF9IsfJItRXVaoGs4.jpg"]
  ],

  "Romance": [
    ["Culpa Mia", "2023", "A forbidden love between stepsiblings.", "w46Vw536HwNnEzOa7J24YH9DPRS.jpg"],
    ["Titanic", "1997", "Two people fall in love aboard a ship.", "9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg"],
    ["Corpse Bride", "2005", "A shy groom accidentally marries a dead bride.", "3RAoVTxUk1OzZClscAsynuu670p.jpg"],
    ["The Love Hypothesis", "2026", "A fake-dating romance between a PhD student and a professor.", "vfZxVHextAGC70zrNhS8lsROqP1.jpg"],
    ["Anyone but You", "2023", "Fake dating at a destination wedding.", "5qHoazZiaLe7oFBok7XlUhg96f2.jpg"],
    ["Voicemails for Isabelle", "2026", "Accidental voicemails spark a long-distance romance.", "2WU6Y6aonzD6uAaCmNnEFlesxxJ.jpg"],
    ["The Fault in Our Stars", "2014", "Two teenagers find love and hope.", "ep7dF4QR4Mm39LI958V0XbwE0hK.jpg"],
    ["Five Feet Apart", "2019", "Two young people fall in love despite distance.", "kreTuJBkUjVWePRfhHZuYfhNE1T.jpg"],
    ["Purple Hearts", "2022", "A fake military marriage turns into real love.", "4JyNWkryifWbWXJyxcWh3pVya6N.jpg"],
    ["It Ends with Us", "2024", "Torn between a troubled romance and a first love.", "AjV6jFJ2YFIluYo4GQf13AA1tqu.jpg"],
    ["Clashing Through the Snow", "2026", "Rival coworkers fall in love on a chaotic Christmas road trip.", "95K1Y96ELBDL3M8kyTVb5wocCtX.jpg"],
    ["The Gorge", "2025", "Two snipers fall in love while guarding a monster-filled gorge.", "7iMBZzVZtG0oBug4TfqDb9ZxAOa.jpg"],
    ["Beauty and the Beast", "2017", "A cursed beast and his captive fall in love.", "wZHsMbWIAcKZ3NBUGSqc1MCCja4.jpg"],
    ["Our Fault", "2025", "Estranged stepsiblings reunite and confront their lingering love.", "7QirCB1o80NEFpQGlQRZerZbQEp.jpg"],
    ["Reminders of Him", "2026", "A mother seeks forgiveness and love after prison.", "7L6rceYgzQ0NeHD7PRDNrRoQ291.jpg"],
    ["People We Meet on Vacation", "2026", "Estranged best friends reconnect on one last summer trip.", "kOrJqRyt1pklNgDwJMjzN1GuNXS.jpg"]
  ],

  "Comedy": [
    ["Home Alone", "1990", "A boy protects his house from burglars.", "9wSbe4CwObACCQvaUVhWQyLR5Vz.jpg"],
    ["The Mask", "1994", "A magical mask changes a man's life.", "jPC2eYub74zwf2tPGVtzSlBW6Oy.jpg"],
    ["Home Alone 2: Lost in New York", "1992", "A boy protects his house from burglars.", "uuitWHpJwxD1wruFl2nZHIb4UGN.jpg"],
    ["Mr. Bean's Holiday", "2007", "Mr. Bean has a funny holiday in France.", "bSSx9Sq6irWwN9NTQmoT9KE8kXn.jpg"],
    ["Grown Ups", "2010", "Old friends meet again for a vacation.", "cQGM5k1NtU85n4TUlrOrwijSCcm.jpg"],
    ["The Hangover", "2009", "Friends try to remember a crazy night.", "uluhlXubGu1VxU63X9VHCLWDAYP.jpg"],
    ["Yes Man", "2008", "A man decides to say yes to everything.", "8Vk2nQF1kY34x53YnWd5zDaTht.jpg"],
    ["The Intern", "2015", "A retired man starts a new job.", "rdWkIocdGPEPn9no4wKwQ9LmlY.jpg"],
    ["Johnny English", "2003", "A clumsy spy tries to save the country.", "mmzW88tnkB2MnOV3Un2F9IUxSnZ.jpg"],
    ["Free Guy", "2021", "A video game character discovers his world.", "dxraF0qPr1OEgJk17ltQTO84kQF.jpg"],
    ["Central Intelligence", "2016", "Two old classmates become secret agents.", "hXQVMbRNpf7c93e8clMY4W5DRm6.jpg"],
    ["Rush Hour", "1998", "Two detectives work together on a case.", "we7wOLVFgxhzLzUt0qNe50xdIQZ.jpg"],
    ["Ted", "2012", "A man's teddy bear comes to life.", "1QVZXQQHCEIj8lyUhdBYd2qOYtq.jpg"],
    ["Night at the Museum", "2006", "Museum exhibits come alive at night.", "pDsAAYf6Zn0yiAGJ6lYGs6hoZ4E.jpg"],
    ["21 Jump Street", "2012", "Two young officers go undercover at school.", "8v3Sqv9UcIUC4ebmpKWROqPBINZ.jpg"],
    ["Dumb and Dumber", "1994", "Two friends go on a crazy adventure.", "g8a47U2bcx1sPjixci3ArASsu0e.jpg"]
  ]
};


function Movies() {
  return (
    <div className="page">
      <h1>My Movies</h1>
      <p>Choose your favorite category</p>

      <div className="category-list">
        <Link to="/recommendations/Popular%20Movies">
          <h2>Popular Movies</h2>
          <p>Popular and famous movies</p>
        </Link>

        <Link to="/recommendations/Romance">
          <h2>Romance</h2>
          <p>Love stories and romance</p>
        </Link>

        <Link to="/recommendations/Comedy">
          <h2>Comedy</h2>
          <p>Funny movies</p>
        </Link>
      </div>
    </div>
  );
}


function Recommendations() {
  const { category } = useParams();

  const movies = movieData[category] || [];

  const [page, setPage] = useState(0);

  const pageMovies = movies.slice(page * 8, page * 8 + 8);
  const totalPages = Math.ceil(movies.length / 8);

  return (
    <div className="page">
      <h1>{category}</h1>

      <div className="movie-grid">
        {pageMovies.map(([title, year, description, image]) => (
          <div className="movie-card" key={title}>
            <img
              src={`${baseUrl}/${image}`}
              alt={title}
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/500x750?text=Movie";
              }}
            />

            <div className="movie-info">
              <h3>{title}</h3>
              <span>{year}</span>
              <p>{description}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        <button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
        >
          Previous
        </button>

        <span>Page {page + 1} / {totalPages}</span>

        <button
          disabled={page === totalPages - 1}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>

      <Link to="/" className="back-link">
        ← Back to categories
      </Link>
    </div>
  );
}


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Movies />} />
        <Route path="/recommendations/:category" element={<Recommendations />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;