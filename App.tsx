import React, { useState } from 'react';
import {
  Search,
  ShoppingBag,
  User,
  Heart,
  Instagram,
  Facebook,
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Gem,
  Menu,
  X
} from 'lucide-react';
import { BESTSELLERS, COLLECTIONS, NAV_LINKS, RECENTLY_VIEWED, TESTIMONIALS } from './constants';
import ProductCard from './components/ProductCard';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-brand-light font-sans text-gray-800 selection:bg-brand-gold selection:text-white">

      {/* Top Banner */}
      <div className="bg-brand-dark text-white text-xs py-2 px-4 flex justify-between items-center z-50 relative">
        <span className="hidden sm:block tracking-wide">Step into Sparkle – Pure Gold & Silver Await</span>
        <span className="sm:hidden block tracking-wide">Pure Gold & Silver Await</span>
        <div className="flex space-x-4">
          <Instagram size={14} className="cursor-pointer hover:text-brand-gold transition-colors duration-300" />
          <Facebook size={14} className="cursor-pointer hover:text-brand-gold transition-colors duration-300" />
        </div>
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-brand-dark">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Search - Desktop */}
            <div className="hidden md:flex items-center bg-gray-50 rounded-full px-4 py-2 w-64 border border-gray-200 focus-within:border-brand-dark focus-within:ring-1 focus-within:ring-brand-dark/20 transition-all duration-300">
              <Search size={16} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search for Earrings.."
                className="bg-transparent border-none outline-none text-sm ml-2 w-full placeholder-gray-400 text-gray-600"
              />
            </div>

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center justify-center transform hover:scale-105 transition-transform duration-500 cursor-pointer " style={{backgroundColor: '#683b93'}}>
              <div className="text-center">
                <h1 className="font-serif text-3xl tracking-[0.2em] text-brand-dark font-bold">KILANGI</h1>
              </div>
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-6 text-brand-dark">
              <button className="hover:text-brand-gold hover:-translate-y-1 transition-all duration-300"><Heart size={20} /></button>
              <button className="hover:text-brand-gold hover:-translate-y-1 transition-all duration-300"><User size={20} /></button>
              <button className="hover:text-brand-gold hover:-translate-y-1 transition-all duration-300 relative group">
                <ShoppingBag size={20} />
                <span className="absolute -top-1 -right-1 bg-brand-dark text-white text-[10px] w-3 h-3 flex items-center justify-center rounded-full group-hover:bg-brand-gold transition-colors">0</span>
              </button>
            </div>
          </div>

          {/* Nav Links - Desktop */}
          <div className="hidden md:flex justify-center space-x-8 py-4 text-sm font-medium text-gray-600 uppercase tracking-widest style={{backgroundColor:'#efdbcf}} ">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative py-1 hover:text-brand-dark transition-colors duration-300
                after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-brand-gold after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="px-4 pt-2 pb-6 space-y-2 bg-white border-t border-gray-100">
            {NAV_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block py-2 text-base font-medium text-gray-600 hover:text-brand-gold hover:bg-gray-50 px-2 rounded transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full h-[600px] flex flex-col md:flex-row overflow-hidden">
        {/* Left Content */}
        <div className="w-full md:w-1/2 bg-[#2D4A45] flex items-center justify-center p-12 text-white relative overflow-hidden group">
          {/* Abstract circle animation */}
          <div className="absolute top-0 left-0 w-64 h-64 border border-white/10 rounded-full -translate-x-1/2 -translate-y-1/2 animate-[spin_60s_linear_infinite]"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 border border-white/5 rounded-full translate-x-1/3 translate-y-1/3 animate-[spin_80s_linear_infinite_reverse]"></div>

          <div className="max-w-md z-10 space-y-8 animate-[fadeInUp_1s_ease-out]">
            <h2 className="text-4xl md:text-5xl font-serif leading-tight">
              Because You Deserve to <br />
              Feel <span className="italic font-light text-brand-gold">Timeless</span>.
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed tracking-wide">
              Each piece is thoughtfully designed to celebrate your individuality — blending modern elegance with lasting craftsmanship.
            </p>
            <button className="bg-white text-brand-dark px-10 py-4 text-sm font-semibold uppercase tracking-wider hover:bg-brand-gold hover:text-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              Explore the Elegance
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div className="w-full md:w-1/2 h-full overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=1200"
            alt="Model wearing gold necklace"
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
          />
        </div>
      </section>

      {/* Features Banner */}
      <div className="bg-white border-b border-gray-100 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-between items-center text-xs sm:text-sm font-medium text-gray-600 uppercase tracking-wider">
          {[
            { icon: Sparkles, text: "Anti - Fade Polish" },
            { icon: Gem, text: "Timeless Design" },
            { icon: User, text: "Lightweight Comfort" },
            { icon: Sparkles, text: "Modern Minimal" }
          ].map((feature, idx) => (
            <div key={idx} className="flex items-center space-x-3 my-2 group cursor-default">
              <feature.icon size={18} className="text-brand-gold group-hover:rotate-12 transition-transform duration-300" />
              <span className="group-hover:text-brand-dark transition-colors">{feature.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bestsellers */}
      <section className="py-20 bg-brand-light">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-serif text-brand-dark mb-6">
              Explore Our <span className="italic font-light text-brand-gold">Timeless Bestseller</span>
            </h2>
            <div className="flex justify-center flex-wrap gap-4 mt-8 text-sm">
              {['Rings', 'Earrings', 'Pendants', 'Bracelets', 'Bangles'].map((cat, idx) => (
                <button
                  key={cat}
                  className={`px-6 py-2 border rounded-full transition-all duration-300 hover:scale-105 ${idx === 0 ? 'bg-brand-dark text-white border-brand-dark shadow-md' : 'bg-transparent text-gray-600 border-gray-300 hover:border-brand-dark hover:text-brand-dark'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 sm:px-0">
            {BESTSELLERS.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-16">
            <button className="group bg-brand-dark text-white px-10 py-3 text-sm font-semibold uppercase tracking-wider inline-flex items-center hover:bg-gray-800 transition-all duration-300 hover:-translate-y-1 shadow-lg">
              Shop Bestsellers <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Recently Viewed */}
      <section className="py-20 bg-[#F5EFE9]">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-serif text-brand-dark mb-10 pl-2 border-l-4 border-brand-gold">Recently Viewed</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {RECENTLY_VIEWED.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Make it Extra Special */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-serif text-center text-brand-dark mb-16">
            Make It <span className="italic font-light text-brand-gold">Extra Special</span> with Personalised <br />
            Gift Notes
          </h2>

          <div className="flex flex-col md:flex-row gap-6 h-auto md:h-[600px]">
            {/* Left Large Image */}
            <div className="w-full md:w-1/2 relative group overflow-hidden shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800"
                alt="Jewelry Gift"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500"></div>
            </div>

            {/* Right Grid */}
            <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
              {[
                { img: "https://images.unsplash.com/photo-1617038224558-28ad3fb558a7?auto=format&fit=crop&q=80&w=400", label: "Shop Under ₹10000" },
                { img: "https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?auto=format&fit=crop&q=80&w=400", label: "Shop Under ₹20000" },
                { img: "https://images.unsplash.com/photo-1589128771723-500b55342a34?auto=format&fit=crop&q=80&w=400", label: "Shop Under ₹30000" },
                { img: "https://images.unsplash.com/photo-1629224316810-9d8805b95076?auto=format&fit=crop&q=80&w=400", label: "E-Gift Cards" }
              ].map((item, i) => (
                <div key={i} className="relative group overflow-hidden h-full shadow-sm cursor-pointer">
                  <img src={item.img} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-all duration-300"></div>
                  <div className="absolute inset-0 flex items-end justify-center pb-8">
                    <button className="bg-white/90 backdrop-blur px-5 py-2.5 text-xs font-bold uppercase tracking-wide hover:bg-brand-dark hover:text-white transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 opacity-90 group-hover:opacity-100 shadow-lg">
                      {item.label}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Banners: Winter Love & Lab Grown */}
      <section className="bg-brand-light">
        <div className="flex flex-col md:flex-row w-full">
          {/* Winter Love */}
          <div className="relative w-full md:w-1/2 h-[500px] overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1630019852942-f89202989a51?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-16 transition-opacity duration-300">
              <h3 className="text-white text-4xl font-serif mb-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Winter <span className="italic font-light text-brand-gold">Love</span> Has <br /> Arrived..</h3>
              <button className="bg-transparent border border-white text-white w-max px-8 py-3 uppercase text-sm font-semibold hover:bg-white hover:text-brand-dark transition-all duration-300 flex items-center group/btn">
                Explore New Arrivals <ArrowRight size={14} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
          {/* Lab Grown */}
          <div className="relative w-full md:w-1/2 h-[500px] overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1596942514939-251f4722881b?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-16">
              <h3 className="text-white text-4xl font-serif mb-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Introducing <span className="italic font-light text-brand-gold">Lab Grown</span> <br /> Silver and Gold</h3>
              <button className="bg-white text-brand-dark w-max px-8 py-3 uppercase text-sm font-semibold hover:bg-brand-gold hover:text-white transition-all duration-300 flex items-center group/btn border border-white">
                Shop Gold and Silver <ArrowRight size={14} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Collections - Updated to Rectangular Boxes One Row */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-serif text-brand-dark mb-12 text-center">Explore Our <span className="italic font-light text-brand-gold">Collection</span></h2>

          <div className="grid grid-cols-7 gap-6 pb-8 px-4 md:px-0">
            {COLLECTIONS.map((col) => (
              <div key={col.id} className="h-[150px] md:h-[250px] relative group cursor-pointer overflow-hidden bg-gray-100 shadow-md hover:shadow-xl transition-all duration-500">
                <img
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 transition-opacity duration-300"></div>

                <div className="absolute bottom-0 left-0 right-0 p-8 flex flex-col items-center justify-end h-full">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 flex flex-col items-center">
                    <h3 className="text-white text-2xl font-serif tracking-widest uppercase mb-2 text-center">{col.name}</h3>
                    <div className="h-[1px] w-12 bg-brand-gold mb-4 group-hover:w-24 transition-all duration-500"></div>
                    <span className="text-brand-gold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      View Collection
                    </span>
                  </div>
                </div>

                <div className="absolute inset-4 border border-white/20 scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Occasions/Gifting */}
      <section className="py-20 bg-[#FDF8F5]">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl font-serif text-brand-dark mb-4">Gifts That <span className="italic font-light text-brand-gold">Celebrate</span> Every Moment</h2>
            <p className="text-gray-500 text-sm tracking-wide">Timeless pieces designed to make every occasion unforgettable.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Birthday", img: "https://images.unsplash.com/photo-1598560976505-d41c1074a3f5?auto=format&fit=crop&q=80&w=400", desc: "Celebrate their special day with a timeless piece that shines as bright as they do." },
              { title: "Anniversary", img: "https://images.unsplash.com/photo-1626784215021-2e39ccf971cd?auto=format&fit=crop&q=80&w=400", desc: "Mark your love story with jewellery that symbolizes everlasting connection and devotion." },
              { title: "Engagement", img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=400", desc: "Begin forever with a piece that captures the promise of your beautiful journey ahead." }
            ].map((occasion, idx) => (
              <div key={idx} className="bg-white p-6 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
                <div className="overflow-hidden mb-6 h-64">
                  <img src={occasion.img} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />
                </div>
                <h3 className="font-bold text-lg text-brand-dark uppercase mb-2 tracking-wide group-hover:text-brand-gold transition-colors">{occasion.title}</h3>
                <p className="text-gray-500 text-xs mb-8 h-8 leading-relaxed">{occasion.desc}</p>
                <button className="bg-brand-dark text-white px-6 py-3 text-xs uppercase tracking-wider flex items-center hover:bg-gray-800 transition-colors w-full justify-center group/btn">
                  Shop {occasion.title} Gifts <ArrowRight size={14} className="ml-2 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <button className="bg-transparent border border-brand-dark text-brand-dark px-10 py-3 text-xs font-bold uppercase tracking-widest flex items-center mx-auto hover:bg-brand-dark hover:text-white transition-all duration-300 group">
              Explore More Collection <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Ethos Section */}
      <section className="relative h-auto md:h-[500px] w-full flex flex-col md:flex-row">
        <div className="w-full md:w-1/2 h-[400px] md:h-full overflow-hidden">
          <img src="https://images.unsplash.com/photo-1596942514210-6c929df27361?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover hover:scale-105 transition-transform duration-[2s]" />
        </div>
        <div className="w-full md:w-1/2 bg-[#F9F5F1] flex flex-col justify-center p-12 md:p-24 group">
          <span className="text-xs font-bold tracking-[0.2em] text-gray-400 uppercase mb-6 flex items-center">
            <span className="w-8 h-[1px] bg-brand-gold mr-3"></span> Our Ethos
          </span>
          <h2 className="text-4xl font-serif text-brand-dark mb-8 leading-tight">Every <span className="italic text-brand-gold">Shape.</span> <br /> Every <span className="italic text-brand-gold">Sparkle.</span></h2>
          <p className="text-gray-600 mb-6 leading-relaxed text-sm">
            Every piece we create is a blend of artistry and awareness handcrafted with precision, guided by purpose.
          </p>
          <p className="text-gray-600 mb-10 leading-relaxed text-sm">
            From ethically sourced materials to sustainable processes, we believe true beauty shines brightest when it's made responsibly.
          </p>
          <button className="bg-brand-dark text-white px-8 py-3 w-max text-xs font-bold uppercase tracking-wider flex items-center hover:bg-brand-gold hover:-translate-y-1 transition-all duration-300 shadow-lg">
            Know More <ArrowRight size={14} className="ml-2" />
          </button>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-serif text-brand-dark mb-4">Not Just A Trend. It's <br /> The <span className="italic font-light text-brand-gold">Future.</span></h2>
          <p className="text-gray-500 text-sm mb-16 max-w-2xl mx-auto">Our lab-grown gold and silver jewellery is crafted with the same brilliance and purity as mined metals without the compromise.</p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 justify-items-center">
            {[
              { icon: Gem, text: "925 Sterling Silver" },
              { icon: Sparkles, text: "Certified Diamonds" },
              { icon: ShieldCheck, text: "Ethical Sourcing" },
              { icon: RotateCcw, text: "Free 15 Days Return" },
              { icon: User, text: "Customisable Designs" },
              { icon: Sparkles, text: "BIS Hallmark" }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center gap-4 group cursor-default">
                <div className="p-5 bg-gray-50 rounded-full text-brand-dark group-hover:bg-brand-dark group-hover:text-brand-gold transition-colors duration-300 shadow-sm group-hover:shadow-md transform group-hover:-translate-y-1">
                  <item.icon size={28} strokeWidth={1.5} />
                </div>
                <span className="text-xs uppercase font-bold tracking-wider text-gray-700 group-hover:text-brand-dark transition-colors">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-light relative overflow-hidden">
        {/* Decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif text-brand-dark mb-4">Voices of Our <span className="italic font-light text-brand-gold">Happy Customer</span></h2>
            <p className="text-gray-500 text-sm">Every piece we create carries a story but nothing shines brighter than the words of those who wear them.</p>
          </div>

          <div className="flex overflow-x-auto gap-6 pb-8 no-scrollbar md:grid md:grid-cols-4 snap-x">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="min-w-[280px] bg-white p-8 shadow-sm border border-gray-100 flex flex-col hover:shadow-xl hover:-translate-y-2 transition-all duration-300 snap-center group">
                <div className="flex mb-4 text-brand-gold">
                  {[1, 2, 3, 4, 5].map(star => <span key={star} className="text-xs">★</span>)}
                </div>
                <h4 className="font-serif italic text-lg mb-3 text-brand-dark">"So pretty!"</h4>
                <p className="text-gray-500 text-xs mb-8 flex-grow leading-relaxed">
                  {t.text}
                </p>
                <div className="flex items-center mt-auto border-t border-gray-100 pt-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-dark group-hover:text-brand-gold transition-colors">~ {t.author}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-brand-dark text-white px-10 py-3 text-xs uppercase font-bold tracking-wider hover:bg-gray-800 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              Read More Reviews
            </button>
          </div>

          {/* Circular Feature Icons at bottom */}
          <div className="flex justify-center gap-8 md:gap-24 mt-24 border-t border-gray-200 pt-16">
            {[
              { icon: Truck, title: "Free Shipping", sub: "On all orders" },
              { icon: ShieldCheck, title: "Secure Payment", sub: "100% Protected" },
              { icon: Gem, title: "Lifetime Warranty", sub: "Quality assured" }
            ].map((feat, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group cursor-default">
                <div className="w-16 h-16 rounded-full border border-gray-300 flex items-center justify-center mb-4 group-hover:border-brand-gold group-hover:text-brand-gold transition-all duration-300 bg-white">
                  <feat.icon size={24} className="text-gray-600 group-hover:text-brand-gold transition-colors" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-gray-800 mb-1">{feat.title}</span>
                <span className="text-[10px] text-gray-500 uppercase tracking-wide">{feat.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brand-dark text-white pt-20 pb-10 text-sm border-t-4 border-brand-gold">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Brand Info */}
          <div className="space-y-8">
            <h2 className="font-serif text-3xl tracking-[0.2em] font-bold">KILANGI</h2>
            <p className="text-gray-400 leading-relaxed text-xs max-w-xs">
              Kilangi Jewellery is a premium brand specializing in exquisite silver and gold pieces, featuring timeless designs and fine craftsmanship for the modern soul.
            </p>
            <div className="flex space-x-6">
              <Instagram size={20} className="cursor-pointer hover:text-brand-gold hover:scale-110 transition-all duration-300" />
              <Facebook size={20} className="cursor-pointer hover:text-brand-gold hover:scale-110 transition-all duration-300" />
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-serif text-lg mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-10 after:h-[1px] after:bg-brand-gold">Shop</h3>
            <ul className="space-y-4 text-xs text-gray-400">
              {['All Jewellery', 'Gold Collection', 'Silver Collection', 'New Arrivals', 'Bestsellers'].map(item => (
                <li key={item}><a href="#" className="hover:text-brand-gold hover:pl-2 transition-all duration-300 block">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-serif text-lg mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-10 after:h-[1px] after:bg-brand-gold">Support</h3>
            <ul className="space-y-4 text-xs text-gray-400">
              {['Contact Us', 'Shipping Policy', 'Returns & Exchanges', 'FAQs', 'Privacy Policy'].map(item => (
                <li key={item}><a href="#" className="hover:text-brand-gold hover:pl-2 transition-all duration-300 block">{item}</a></li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-lg mb-8 relative after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-10 after:h-[1px] after:bg-brand-gold">Stay Connected</h3>
            <p className="text-gray-400 text-xs mb-6 leading-relaxed">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <div className="flex flex-col space-y-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-brand-dark border border-gray-600 px-4 py-3 text-xs text-white focus:border-brand-gold focus:ring-1 focus:ring-brand-gold outline-none transition-all placeholder-gray-500"
              />
              <button className="bg-white text-brand-dark px-4 py-3 text-xs font-bold uppercase hover:bg-brand-gold hover:text-white transition-all duration-300 shadow-md tracking-wider">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2024 Kilangi Jewellery. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="cursor-pointer hover:text-brand-gold transition-colors">Terms of Service</span>
            <span className="cursor-pointer hover:text-brand-gold transition-colors">Privacy Policy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;