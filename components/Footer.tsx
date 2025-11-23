import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-sd-900 border-t border-gray-800 py-8">
      <div className="max-w-screen-xl mx-auto px-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-6 h-6 bg-sd-accent rounded flex items-center justify-center font-bold text-white text-xs">SD</div>
            <span className="text-xl font-bold text-white">SD Tech</span>
        </div>
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} SD Tech Soluções Digitais. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;