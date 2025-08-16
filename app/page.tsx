"use client"

import { useEffect } from "react"
import Navbar from "@/components/navbar"
import { CircularProgress } from "@/components/circular-progress"
import TypingEffect from "@/components/typing-effect"
import { Camera, Video, Play, MapPin, Phone, Mail, Globe, Twitter, Facebook, Instagram } from "lucide-react"

export default function Home() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate")
        }
      })
    }, observerOptions)

    const animatedElements = document.querySelectorAll(".fade-in-up, .fade-in-left, .fade-in-right")
    animatedElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="bg-black text-white font-poppins">
      <Navbar />

      {/* Hero Section */}
    <section
  id="home"
  className="relative min-h-screen flex items-center justify-center overflow-hidden"
>
  {/* Background Video */}
  <video
    className="absolute inset-0 w-full h-full object-cover"
    src="/images/mainvid.mp4"
    autoPlay
    muted
    loop
    playsInline
  ></video>

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/60" />

  {/* Content */}
  <div className="relative z-10 text-center px-4">
    <div className="fade-in-up">
      <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-6 sm:mb-8 tracking-wider leading-tight">
        MSR GRAPHY
      </h1>
    </div>

    <div className="fade-in-up">
      <button className="inline-flex items-center px-6 sm:px-8 py-2 sm:py-3 border-2 border-white text-white hover:bg-white hover:text-black transition-all duration-300 font-medium hover:scale-105 text-sm sm:text-base">
        Album
        <span className="ml-2">→</span>
      </button>
    </div>
  </div>
</section>

{/* About Section */}
<section id="about" className="py-12 sm:py-16 lg:py-20">
  <div className="container mx-auto px-4">
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
    <div className="relative fade-in-left max-w-[500px] mx-auto shadow-lg rounded-lg overflow-hidden">
      <img
        src="/images/aboutmain.jpg"
        alt="MSR Cinematographer at work"
        className="w-full aspect-[16:9] object-cover hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-black/20" />
      <button className="absolute inset-0 flex items-center justify-center group">
        <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
          <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white ml-1" />
        </div>
      </button>
    </div>
      <div className="space-y-4 sm:space-y-6 fade-in-right">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                MSR IS A CREATIVE DIRECTION,
                <br />
                CINEMATOGRAPHER
              </h2>

              <p className="text-gray-300 leading-relaxed font-light text-sm sm:text-base">
                With a passion for storytelling through the lens, I specialize in creating visually compelling
                narratives that evoke emotion and leave a lasting impact. Over the past decade, I've worked on
                commercials, music videos, documentaries, and feature films, blending technical precision with artistic
                vision. Every frame I capture is designed to transport the audience—whether it's the intimacy of a
                close-up, the grandeur of a sweeping landscape, or the raw energy of a live performance. My work is not
                just about filming; it's about capturing the soul of the story.
              </p>

              <div className="py-4">
                <div className="text-xl sm:text-2xl font-bold">1</div>
                <div className="text-gray-400 uppercase tracking-wider font-light text-xs sm:text-sm">
                  PROJECT COMPLETE
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <img
                  src="/images/bts1.jpg"
                  alt="Behind the scenes"
                  className="w-full h-24 sm:h-32 object-cover hover:scale-105 transition-transform duration-300"
                />
                <img
                  src="/images/bts2.jpg"
                  alt="Equipment setup"
                  className="w-full h-24 sm:h-32 object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              <blockquote className="border-l-4 border-white pl-4 sm:pl-6 italic text-gray-300 font-light text-sm sm:text-base">
                <p className="mb-2">
                  "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia.."
                </p>
                <cite className="text-white font-medium">— Lucy Lee</cite>
              </blockquote>
            </div>
    </div>
  </div>
</section>


      {/* Services Section */}
      <section id="services" className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
            <div className="lg:col-span-3 fade-in-left">
              <div className="mb-8 sm:mb-12">
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">PHOTOGRAPHY SERVICES</h2>
                <p className="text-gray-300 leading-relaxed max-w-2xl font-light text-sm sm:text-base">
                  I provide high-end visual storytelling solutions for brands, musicians, filmmakers, and individuals
                  who want to bring their vision to life. From pre-production planning to the final edit, I handle each
                  project with cinematic precision and creative passion.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
                <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 flex items-center justify-center">
                    <Video className="w-6 h-6 sm:w-8 sm:h-8 text-white group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mb-3">MOVIES & ADVERTISING VIDEOS</h3>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-light">
                    Full-scale cinematic production for commercials, brand films, and advertisements — combining
                    captivating visuals with a strong emotional message to make your story unforgettable.
                  </p>
                </div>

                <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 flex items-center justify-center">
                    <Play className="w-6 h-6 sm:w-8 sm:h-8 text-white group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mb-3">CLIP & MUSIC VIDEOS</h3>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-light">
                    Creative direction and cinematography for artists, bands, and performers — turning sound into
                    stunning visual experiences that resonate with audiences.
                  </p>
                </div>

                <div className="text-center group hover:transform hover:scale-105 transition-all duration-300">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 flex items-center justify-center">
                    <Camera className="w-6 h-6 sm:w-8 sm:h-8 text-white group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold mb-3">SHORT FILM PRODUCTIONS</h3>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-light">
                    Independent film production, storytelling, and visual concepts designed for festivals, online
                    platforms, and special artistic showcases.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1 fade-in-right">
              <img
                src="/images/camera.jpg"
                alt="Cinematographer at work"
                className="w-full h-full object-cover min-h-[300px] sm:min-h-[400px] hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-12 sm:mt-16 lg:mt-20">
  <div className="order-1 lg:order-1 fade-in-left">
    <img
      src="/images/about.jpg"
      alt="Professional cinematography"
      className="w-full h-full object-cover min-h-[300px] sm:min-h-[400px] hover:scale-105 transition-transform duration-500"
    />
  </div>
  <div className="order-2 lg:order-2 fade-in-right">
    <div className="grid grid-cols-3 gap-4 sm:gap-8 mb-6 sm:mb-8">
      <CircularProgress value={90} label="CAPTURING" />
      <CircularProgress value={80} label="EDITING" />
      <CircularProgress value={75} label="PRODUCTION" />
    </div>

    <p className="text-gray-300 leading-relaxed font-light text-sm sm:text-base">
      From the spark of an idea to the final frame on screen, every stage of my work is driven by precision,
      creativity, and passion. Whether capturing a single fleeting moment or crafting a full-scale production,
      my goal is to translate vision into powerful, lasting images that connect with audiences worldwide.
    </p>
  </div>
</div>

        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 sm:mb-16 fade-in-up">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">CONTACT ME</h2>
            <p className="text-gray-300 max-w-2xl mx-auto leading-relaxed font-light text-sm sm:text-base">
              Have a project in mind? Whether you're planning a commercial, music video, documentary, or creative
              collaboration, I'd love to hear from you. Let's connect and bring your vision to life through cinematic
              storytelling.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
  <div className="text-center p-6 sm:p-8 bg-black-900/50 rounded-[20px] shadow-lg hover:shadow-2xl transition-all duration-500 ease-out hover:scale-105 fade-in-up">
    <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 flex items-center justify-center">
      <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
    </div>
    <h3 className="text-lg sm:text-xl font-bold mb-4">Address</h3>
    <p className="text-black-300 font-light text-sm sm:text-base">Pune</p>
  </div>

  <div className="text-center p-6 sm:p-8 bg-black-900/50 rounded-[20px] shadow-lg hover:shadow-2xl transition-all duration-500 ease-out hover:scale-105 fade-in-up">
    <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 flex items-center justify-center">
      <Phone className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
    </div>
    <h3 className="text-lg sm:text-xl font-bold mb-4">Contact Number</h3>
    <p className="text-black-300 font-light text-sm sm:text-base">+91 7888274941</p>
  </div>

  <div className="text-center p-6 sm:p-8 bg-black-900/50 rounded-[20px] shadow-lg hover:shadow-2xl transition-all duration-500 ease-out hover:scale-105 fade-in-up">
    <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 flex items-center justify-center">
      <Mail className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
    </div>
    <h3 className="text-lg sm:text-xl font-bold mb-4">Email Address</h3>
    <p className="text-black-300 font-light text-sm sm:text-base">iam.mansoor48@gmail.com</p>
  </div>

  <div className="text-center p-6 sm:p-8 bg-black-900/50 rounded-[20px] shadow-lg hover:shadow-2xl transition-all duration-500 ease-out hover:scale-105 fade-in-up">
    <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 flex items-center justify-center">
      <Globe className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
    </div>
    <h3 className="text-lg sm:text-xl font-bold mb-4">Website</h3>
    <p className="text-black-300 font-light text-sm sm:text-base">Msrgraphy.in</p>
  </div>
</div>

        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 border-t border-gray-800">
        <div className="container mx-auto px-4 text-center fade-in-up">
          <p className="text-gray-400 mb-4 sm:mb-6 font-light text-sm sm:text-base">
            Copyright ©2025 All rights reserved | by Whozaifa.co
          </p>

          <div className="flex justify-center space-x-4 sm:space-x-6">
            <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-all duration-300 hover:scale-110">
              <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-all duration-300 hover:scale-110">
              <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-gray-700 transition-all duration-300 hover:scale-110">
              <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </footer>
    </div>
  )
}
