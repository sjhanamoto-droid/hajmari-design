import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 border-b border-gray-700 pb-10 mb-10">
          <div>
            <h2 className="text-3xl font-serif font-bold tracking-widest mb-2 flex items-center gap-3"><img src="/brand/HAJMARI-symbol-160.png" alt="" width="44" height="44" className="w-11 h-11 p-1 rounded-lg bg-white" />HAJMARI</h2>
            <p className="text-gray-400 text-sm">はじめる会社の、パートナーになる。</p>
          </div>
          <div className="flex gap-6">
            <a href="https://www.instagram.com/masaskate" className="hover:text-brand-accent transition-colors"><Instagram size={24} /></a>
            <a href="mailto:info@sjdesign.jp" className="hover:text-brand-accent transition-colors"><Mail size={24} /></a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm text-gray-400">
          <div className="space-y-4">
            <div className="flex flex-col gap-2">
              <Link to="/service" className="hover:text-white transition-colors">HAJMARI (AI System Development)</Link>
              <Link to="/photo" className="hover:text-white transition-colors">Photographer (Architecture/Airbnb)</Link>
              <Link to="/portfolio" className="hover:text-white transition-colors">Portfolio</Link>
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
            </div>
          </div>
          <div className="md:text-right">
            <p>© {new Date().getFullYear()} HAJMARI. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;