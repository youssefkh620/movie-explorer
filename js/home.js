const moviesContainer = document.getElementById("moviesContainer");

async function getMovie() {
  try {
    const response = await fetch("data/movies.json");
    const movies = await response.json();

    const popularMovies = movies.slice(0, 8);

    displayMovies(popularMovies);
  } catch (error) {
    console.error("خطأ في جلب البيانات:", error);
  }
}

function displayMovies(movies) {
  moviesContainer.innerHTML = movies
    .map((movie) => {
      return `
      <!-- Movie Card -->
      <div class="w-full bg-[#1e232a] rounded-2xl overflow-hidden shadow-xl border border-white/5 transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl group cursor-pointer">
        
        <!-- Poster Image Container -->
        <div class="relative w-full h-[380px] overflow-hidden">
          <!-- Image -->
          <img 
            src="${movie.img || movie.poster || movie.image}" 
            alt="${movie.title}"   
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          />

          <!-- Rating Badge (Top Left) -->
          <div class="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1.5 border border-white/10 shadow-md">
            <!-- Star Icon -->
            <svg class="w-3.5 h-3.5 text-yellow-400 fill-current" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
            </svg>
            <span>${movie.rating || movie.imdb || "N/A"}</span>
          </div>
        </div>

        <!-- Movie Details Section -->
        <div class="p-4 flex flex-col gap-1">
          <!-- Title -->
          <h3 class="text-white font-bold text-lg tracking-wide group-hover:text-red-500 transition-colors line-clamp-1">
            ${movie.title}
          </h3>

          <!-- Meta Info (Year & Genre) -->
          <div class="flex items-center gap-2 text-zinc-400 text-sm font-medium">
            <span>${movie.year}</span>
            <span class="w-1 h-1 bg-zinc-500 rounded-full inline-block"></span>
            <span>${movie.genre || (Array.isArray(movie.genres) ? movie.genres[0] : "")}</span>
          </div>
        </div>

      </div>
      `;
    })
    .join("");
}

getMovie();
