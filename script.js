const images = [
  {
    src: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800",
    title: "Nature is alive !",
    tag: "nature",
  },
  {
    src: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800",
    title: "Trees in autumn",
    tag: "nature",
  },
  {
    src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800",
    title: "Boats and stuff",
    tag: "travel",
  },
];

document.querySelector(".filter-container").innerHTML = `
    <article class="card">
    <img
            src="${images[1].src}"
            alt="some flowers in the garden"
        />
        <h3 class="card-title">${images[1].title}</h3>
        <span class="card-tag">nature</span>
    </article>


`;
