import React, { useRef } from 'react';

export default function Carousel({ slides = [] }) {
  const scrollRef = useRef(null);

  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = 320; // Distance to scroll per click
    if (direction === 'left') {
      scrollRef.current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    } else {
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (!slides || slides.length === 0) {
    return <div>No images to display.</div>;
  }

  return (
    <div className="carousel-row-wrapper">
      <button 
        className="carousel-btn prev-btn" 
        onClick={() => handleScroll('left')}
        aria-label="Previous images"
      >
        &#10094;
      </button>

      <div className="carousel-row-container" ref={scrollRef}>
        {slides.map((slide, index) => (
          <div key={index} className="carousel-row-item">
            {typeof slide === 'string' ? (
              <img src={slide} alt={`Gallery item ${index + 1}`} />
            ) : (
              slide
            )}
          </div>
        ))}
      </div>

      <button 
        className="carousel-btn next-btn" 
        onClick={() => handleScroll('right')}
        aria-label="Next images"
      >
        &#10095;
      </button>
    </div>
  );
}