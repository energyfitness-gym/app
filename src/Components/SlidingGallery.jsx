const images = [
  {
    url: "https://res.cloudinary.com/dxmu1ohyk/image/upload/f_auto,q_auto/v1/gym_web/llmme9wtyv6hkyomavbm",
    title: "Strength floor",
  },
  {
    url: "https://res.cloudinary.com/dxmu1ohyk/image/upload/f_auto,q_auto/v1/gym_web/kurkd6oz2nga9kqus3jw",
    title: "Free weights",
  },
  {
    url: "https://res.cloudinary.com/dxmu1ohyk/image/upload/f_auto,q_auto/v1/gym_web/ltpjbfz565hqiryo01ug",
    title: "Cardio zone",
  },
  {
    url: "https://res.cloudinary.com/dxmu1ohyk/image/upload/f_auto,q_auto/v1/gym_web/truvep7qwdqeoejdzays",
    title: "Personal training",
  },
  {
    url: "https://res.cloudinary.com/dxmu1ohyk/image/upload/f_auto,q_auto/v1/gym_web/fbxwigidbncysewfuav7",
    title: "Group fitness",
  },
];

function SlidingGallery() {
  return (
    <div className="photo-grid">
      {images.map((image, index) => (
        <figure key={`${image.title}-${index}`} className={`photo photo-${index + 1}`}>
          <img src={image.url} alt={image.title} loading="lazy" />
          <figcaption>
            <span>0{index + 1}</span>
            {image.title}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export default SlidingGallery;
