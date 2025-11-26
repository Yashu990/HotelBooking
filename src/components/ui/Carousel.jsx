import React, { useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiX, FiMaximize } from 'react-icons/fi';
import Modal from './Modal';

const Carousel = ({ images = [], showThumbnails = true, lightbox = true, className = '' }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [showLightbox, setShowLightbox] = useState(false);

    const nextSlide = (e) => {
        e?.stopPropagation();
        setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = (e) => {
        e?.stopPropagation();
        setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    };

    const goToSlide = (index) => {
        setCurrentIndex(index);
    };

    if (!images.length) return null;

    return (
        <div className={`relative group ${className}`}>
            {/* Main Image */}
            <div
                className="relative overflow-hidden rounded-2xl aspect-video bg-gray-100 cursor-pointer"
                onClick={() => lightbox && setShowLightbox(true)}
            >
                <img
                    src={images[currentIndex]}
                    alt={`Slide ${currentIndex + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />

                {/* Navigation Arrows */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={prevSlide}
                            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label="Previous slide"
                        >
                            <FiChevronLeft size={20} />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity"
                            aria-label="Next slide"
                        >
                            <FiChevronRight size={20} />
                        </button>
                    </>
                )}

                {/* Expand Icon */}
                {lightbox && (
                    <button
                        className="absolute top-4 right-4 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-label="Open lightbox"
                    >
                        <FiMaximize size={16} />
                    </button>
                )}
            </div>

            {/* Thumbnails */}
            {showThumbnails && images.length > 1 && (
                <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
                    {images.map((img, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`
                relative flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all
                ${currentIndex === index ? 'border-brandCoral opacity-100' : 'border-transparent opacity-60 hover:opacity-100'}
              `}
                        >
                            <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
            )}

            {/* Lightbox Modal */}
            {lightbox && showLightbox && (
                <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center">
                    <button
                        onClick={() => setShowLightbox(false)}
                        className="absolute top-4 right-4 text-white/70 hover:text-white p-2"
                        aria-label="Close lightbox"
                    >
                        <FiX size={32} />
                    </button>

                    <button
                        onClick={prevSlide}
                        className="absolute left-4 text-white/70 hover:text-white p-4"
                    >
                        <FiChevronLeft size={40} />
                    </button>

                    <img
                        src={images[currentIndex]}
                        alt={`Full size ${currentIndex + 1}`}
                        className="max-w-[90vw] max-h-[90vh] object-contain"
                    />

                    <button
                        onClick={nextSlide}
                        className="absolute right-4 text-white/70 hover:text-white p-4"
                    >
                        <FiChevronRight size={40} />
                    </button>

                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm">
                        {currentIndex + 1} / {images.length}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Carousel;
