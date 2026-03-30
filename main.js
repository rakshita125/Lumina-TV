// Data set for Lumina TV
const showData = [
  {
    id: 1,
    name: "The Last Nebula",
    genre: "Sci-Fi",
    rating: "9.2",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=800",
    isTrending: true
  },
  {
    id: 2,
    name: "Emerald Kingdom",
    genre: "Fantasy",
    rating: "8.9",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800",
    isTrending: true
  },
  {
    id: 3,
    name: "Silicon Shadows",
    genre: "Thriller",
    rating: "9.5",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
    isTrending: true
  },
  {
    id: 4,
    name: "Urban Echo",
    genre: "Drama",
    rating: "8.4",
    image: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=800",
    isTrending: true
  },
  {
    id: 5,
    name: "Quantum Rift",
    genre: "Sci-Fi",
    rating: "9.0",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800",
    isTrending: false
  },
  {
    id: 6,
    name: "Vantage Point",
    genre: "Thriller",
    rating: "8.7",
    image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=800",
    isTrending: false
  },
  {
      id: 7,
      name: "Starbound",
      genre: "Sci-Fi",
      rating: "8.2",
      image: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=800",
      isTrending: false
  }
];

// Logic to render shows
function renderShows() {
  const trendingGrid = document.getElementById('trending-grid');
  const scifiGrid = document.getElementById('scifi-grid');

  if (!trendingGrid || !scifiGrid) return;

  showData.forEach(show => {
    const card = document.createElement('div');
    card.className = 'show-card';
    card.innerHTML = `
      <img src="${show.image}" alt="${show.name}" class="show-poster" loading="lazy">
      <div class="show-info">
        <h3 class="show-name">${show.name}</h3>
        <div class="show-meta">
          <span class="rating">
            <svg width="12" height="12" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"/></svg>
            ${show.rating}
          </span>
          <span>${show.genre}</span>
        </div>
      </div>
    `;

    // Direct click handler (simulated play)
    card.onclick = () => {
        console.log(`Streaming ${show.name}...`);
        alert(`Starting playback for ${show.name}. Enjoy the show!`);
    };

    if (show.isTrending) {
      trendingGrid.appendChild(card.cloneNode(true));
    }
    
    if (show.genre === "Sci-Fi") {
      scifiGrid.appendChild(card);
    }
  });
}

// Navbar Scroll Effect
function handleNavbar() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  renderShows();
  handleNavbar();
});
