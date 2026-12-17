const images = [
  {
    src: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800",
    title: "White Bugatti",
    tag: "supercar",
  },
  {
    src: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800",
    title: "Ford Mustang",
    tag: "muscle",
  },
  {
    src: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800",
    title: "Chevrolet Camaro",
    tag: "muscle",
  },
];

const imageContainer = document.querySelector(".all_images");

images.forEach(function (image) {
  imageContainer.innerHTML += `
    <article class="card">
      <img src="${image.src}" alt="${image.alt}">
      <h3 class="card-title">${image.title}</h3>
      <span class="card-tag">${image.tag}</span>
    </article>
  `;
});

const firstArt = document.querySelector("article");

document.querySelectorAll("article").forEach((article) => {
  article.addEventListener("click", (event) => {
    console.log(event.target);
  });
});
