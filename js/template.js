export const cardMovie = ({ poster_path, title, release_date, overview }) => {
    return (
        `
        <div class="demo pure-u-1 pure-u-sm-1-2 pure-u-md-1-3 pure-u-lg-1-4 movie">
        <figure class="imghvr-flip-diag-2">
        <img src="${poster_path}" alt="example-image">
        <figcaption>
        <h2>${title}</h2>
        <p>Fecha de lanzamiento: ${release_date}</p>
        <p>Sipnosis: ${overview}</p>
        </figcaption>
        </figure>
        
        `
    );
}

export const iconClose = `<svg height="24px" width="24px">
      <use xlink:href="./svg/sprite.svg#closeMenu"></use>
      </svg>`;
