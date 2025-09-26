import React from 'react';
import PhotoSlide from "../components/slideshow/PhotoSlide.jsx";
import PreviousWork from "../components/previous-work/PreviousWork.jsx";
import FloatingWhatsAppButton from "../components/whatsapp/FloatingWhatsAppButton.jsx";
import googleLogo from "../assets/google-logo.jpg";

const Home = () => {
  const rating = 4.9;
  const totalStars = 5;

  const reviews = [
    { name: "mood sureshpal", rating: 5, text: "Neat and clean work 😎" },
    { name: "Venkata Ramana Bangaru", rating: 5, text: "Humble painter good worker. I enjoyed with his paints in my house. I strongly recommend for any kind of painting." },
    { name: "Nandhu Nandhu", rating: 5, text: "Super painting chala machyega vesaru painting experience 20 years vudee work matharam super..." }
  ];

  return (
    <main className="bg-gray-50 px-4 sm:px-4 md:px-3 lg:px-2 pt-3 sm:pt-5 md:pt-1">


      {/* Previous Works Section */}
      <section id="previous-works" className="pt-10 px-5">
        <h1 className="text-4xl font-bold text-gray-800 mb-4 mt-20 text-left underline">
          Previous Works
        </h1>

        {/* Desktop: side by side */}
        <div className="hidden md:grid md:grid-cols-2 gap-6">
          <PreviousWork />
          <PhotoSlide />
        </div>

        {/* Mobile & Tablet: only show PreviousWork here */}
        <div className="md:hidden">
          <PreviousWork />
        </div>
      </section>

      {/* Mobile/Tablet: PhotoSlide between Previous Works and Client Reviews */}
      <div className="md:hidden px-5 py-6">
        <PhotoSlide />
      </div>

      {/* Floating WhatsApp Button */}
      <FloatingWhatsAppButton
        phone="918096480155"
        message="Hi! I'm interested in your painting services."
      />

      {/* Ratings + Map + Reviews Section */}
      <section className="max-w-6xl mx-auto mb-10 px-4">
        <div className='flex items-center justify-center mb-5 py-4 md:py-6 lg:py-8'>
          <img src={googleLogo} alt="Google Logo" className="h-24 w-auto" />
        </div>


        {/* Rating */}
        <div className="flex items-center mb-6 justify-center gap-3 -mt-4">
          {Array.from({ length: totalStars }, (_, i) => (
            <span key={i} className="text-yellow-500 text-xl">
              {i < Math.round(rating) ? "⭐" : "☆"}
            </span>
          ))}
          <span className="text-gray-700 font-semibold text-lg">{rating} / 5</span>
        </div>

        <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Find Us on Google
        </h2>

        {/* Grid: Reviews + Map */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Customer Reviews - Left */}
          <div className="space-y-4">
            {reviews.map((review, index) => (
              <div key={index} className="p-2 bg-white shadow rounded-lg border">
                <p className="font-semibold">{review.name}</p>
                <p className="text-yellow-500 mb-2">{"⭐".repeat(review.rating)}</p>
                <p className="text-gray-700">{review.text}</p>
              </div>
            ))}

            {/* Google Reviews Link */}
            <div className="mt-4 text-center md:text-left">
              <a
                href="https://www.google.com/search?sca_esv=ef5c9cfd86438e8a&hl=en-IN&sxsrf=AE3TifMs8weSQMNQgcltMN8mFag_uITyZg:1758695117249&si=AMgyJEtREmoPL4P1I5IDCfuA8gybfVI2d5Uj7QMwYCZHKDZ-ExwJMZLIT5RCCLViQ7Q1HPsOGXEaZzTEvB4mUSlvexm5YPo78zt_3bzmEWWY3gHsQ3sZ5C5BEVuZGsiISi0RvglPr16EVcqXhCX2Ln-3hqaUYtciRw%3D%3D&q=Painting+service+near+miyapur+Reviews&sa=X&ved=2ahUKEwjLie3t4fCPAxW1XmwGHTnhEW4Q0bkNegQIJRAE&biw=1291&bih=600&dpr=1.49"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 underline font-medium"
              >
                See all reviews on Google
              </a>
            </div>
          </div>

          {/* Google Map - Right */}
          <div className="w-full h-80 md:h-auto">
            <div style={{ position: "relative", paddingBottom: "56.25%", height: 0 }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.320316784226!2d78.35193130946196!3d17.492216283343726!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93aa66b6d4fd%3A0x4bcbf2bc312e8669!2sPainting%20service%20near%20miyapur!5e0!3m2!1sen!2sin!4v1758634385651!5m2!1sen!2sin"
                title="Our Location"
                style={{ border: 0, position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
