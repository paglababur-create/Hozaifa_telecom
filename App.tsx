
import React, { useState } from 'react';
import Layout from './components/Layout.tsx';
import AIChat from './components/AIChat.tsx';
import RegistrationModal from './components/RegistrationModal.tsx';
import { PRODUCTS, SERVICES } from './constants.tsx';

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isRegModalOpen, setIsRegModalOpen] = useState(false);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-700 to-indigo-900 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 L100 0 L100 100 Z" fill="currentColor" />
          </svg>
        </div>
        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            আপনার পছন্দের স্মার্ট গ্যাজেট এবং <br />
            <span className="text-cyan-300">দ্রুত টেলিকম সেবা</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mb-10">
            মোবাইল রিচার্জ, ব্যাংকিং এবং অরিজিনাল এক্সেসরিজ পান একই ঠিকানায়। দ্রুত ও নিরাপদ সেবার নিশ্চয়তা দিচ্ছি আমরা।
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#products" className="bg-white text-blue-700 px-8 py-3 rounded-full font-bold shadow-lg hover:bg-blue-50 transition">
              শপিং শুরু করুন
            </a>
            <a href="#services" className="bg-blue-500 text-white px-8 py-3 rounded-full font-bold shadow-lg hover:bg-blue-600 border border-blue-400 transition">
              আমাদের সেবাসমূহ
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">আমাদের বিশেষ সেবা সমূহ</h2>
            <p className="text-gray-600 max-w-xl mx-auto">আমরা গ্রাহকদের সর্বোচ্চ মানের সেবা নিশ্চিত করতে বদ্ধপরিকর। নিচের সেবাগুলো আমাদের দোকানে নিয়মিত পাওয়া যায়।</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:border-blue-500 hover:shadow-xl transition-all group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">জনপ্রিয় গ্যাজেট ও এক্সেসরিজ</h2>
              <p className="text-gray-600">সেরা ব্র্যান্ডের আসল পণ্য কালেকশন।</p>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setActiveCategory('All')}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition ${activeCategory === 'All' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
              >
                সবগুলো
              </button>
              <button 
                onClick={() => setActiveCategory('Accessory')}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition ${activeCategory === 'Accessory' ? 'bg-blue-600 text-white shadow-md' : 'bg-white text-gray-600 hover:bg-gray-100'}`}
              >
                এক্সেসরিজ
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.filter(p => activeCategory === 'All' || p.category === activeCategory).map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
                <div className="h-48 overflow-hidden relative group">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                    নতুন
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-2 text-gray-800">{product.name}</h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xl font-bold text-blue-600">৳{product.price}</span>
                    <button className="bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white px-4 py-2 rounded-lg text-sm font-bold transition">
                      কিনুন
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offer / CTA */}
      <section className="py-16 container mx-auto px-4">
        <div className="bg-blue-600 rounded-3xl p-12 text-white flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden">
          <div className="relative z-10 mb-8 md:mb-0">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">আমাদের দোকানের সদস্য হোন!</h2>
            <p className="text-blue-100 max-w-md">সদস্য হিসেবে প্রতিটি রিচার্জ এবং কেনাকাটায় পান আকর্ষণীয় ক্যাশব্যাক ও ডিসকাউন্ট অফার।</p>
          </div>
          <div className="relative z-10 flex gap-4">
            <button 
              onClick={() => setIsRegModalOpen(true)}
              className="bg-white text-blue-700 px-8 py-3 rounded-xl font-bold hover:bg-blue-50 transition shadow-lg active:scale-95 transform"
            >
              নিবন্ধন করুন
            </button>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-blue-500 rounded-full opacity-50"></div>
          <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-blue-700 rounded-full opacity-50"></div>
        </div>
      </section>

      {/* Components */}
      <RegistrationModal isOpen={isRegModalOpen} onClose={() => setIsRegModalOpen(false)} />
      <AIChat />
    </Layout>
  );
};

export default App;
