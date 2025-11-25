import { cardMovie, iconClose } from "./template.js";

document.addEventListener('DOMContentLoaded', function () {

  document.getElementById('searchButton').addEventListener('click', searchMovies);
  // => for write the name of movie and searching
  const API_URL = 'https://api-buscador-de-peliculas.onrender.com';

  let resultContainer = document.getElementById('results');
  // Results of search

  function searchMovies() {

    resultContainer.innerHTML = 'Cargando...'; // Show message loading, while is generating results

    let searchInput = document.getElementById('searchInput').value; // Received name of movie in input  

    if (searchInput.trim() === "") {
      resultContainer.innerHTML = 'Ingrese nombre de película';

    } else {
      fetch(`${API_URL}/movies?query=${searchInput}`, {
        method: 'GET',
        headers: {
          "Content-type": 'application/json;charset=UTF-8'
        }
      })
        .then(response => response.json())
        .then(data => displayMovies(data))

    }
    // Query of the data, adding the api and name of movie for make query's server

  }
  function displayMovies(movies) {

    resultContainer.innerHTML = '';
    
    if (movies.length === 0) {
      resultContainer.innerHTML = '<p>No hay resultados de tu búsqueda</p>';
      return;
      // but write the name of movie and enter search, show notification that no there is results
    }

    movies.forEach(movie => {
      let movieDiv = document.createElement('div'); // Div foreach result, showing  inf of the movie
      movieDiv.innerHTML = cardMovie({ poster_path: movie.poster_path, title: movie.title, release_date: movie.release_date, overview: movie.overview });
      resultContainer.appendChild(movieDiv);
      // Adding the list with the info of each movie

    });


  }
  const btnOpen = document.querySelector('.menu');
  const sideCard = document.querySelector('.sideCard');
  const { innerHTML } = btnOpen;
  function toggleSideMenu() {
    sideCard.classList.toggle('showSide');
    if (sideCard.classList.contains('showSide')) {
      btnOpen.innerHTML = iconClose;
    } else {
      btnOpen.innerHTML = innerHTML;

    }
  }


  btnOpen.addEventListener('click', toggleSideMenu);

});