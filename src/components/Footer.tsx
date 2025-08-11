import React from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';

const Footer = () => {
  const menuLinks = [
    { title: 'Início', href: '#inicio' },
    { title: 'Você', href: '#voce' },
    { title: 'Empresas', href: '#empresas' },
    { title: 'Profissionais', href: '#profissionais' },
    { title: 'Parcerias', href: '#parcerias' }
  ];

  const healthLinks = [
    { title: 'Saúde da mulher', href: '#saude-mulher' },
    { title: 'Saúde do Homem', href: '#saude-homem' },
    { title: 'Saúde Mental', href: '#saude-mental' },
    { title: 'Saúde Bucal', href: '#saude-bucal' }
  ];

  const infoLinks = [
    { title: 'Como funciona', href: '#como-funciona' },
    { title: 'Dúvidas', href: '#duvidas' },
    { title: 'Contato', href: '#contato' }
  ];

  return (
    <footer className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Navigation */}
          <div>
            <h3 className="font-semibold text-[#004a7c] mb-4">Navegação</h3>
            <ul className="space-y-2">
              {menuLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-[#004a7c] hover:text-[#003557] transition-colors">
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Health Areas */}
          <div>
            <h3 className="font-semibold text-[#004a7c] mb-4">Áreas da Saúde</h3>
            <ul className="space-y-2">
              {healthLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-[#004a7c] hover:text-[#003557] transition-colors">
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="font-semibold text-[#004a7c] mb-4">Informações</h3>
            <ul className="space-y-2">
              {infoLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-[#004a7c] hover:text-[#003557] transition-colors">
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="font-semibold text-[#004a7c] mb-4">Redes Sociais</h3>
            <div className="flex space-x-4">
              <div className="w-12 h-12 bg-[#a7e0eb] rounded-full flex items-center justify-center hover:bg-[#87cedb] transition-colors cursor-pointer">
                <Instagram className="w-6 h-6 text-[#004a7c]" />
              </div>
              <div className="w-12 h-12 bg-[#a7e0eb] rounded-full flex items-center justify-center hover:bg-[#87cedb] transition-colors cursor-pointer">
                <Facebook className="w-6 h-6 text-[#004a7c]" />
              </div>
              <div className="w-12 h-12 bg-[#a7e0eb] rounded-full flex items-center justify-center hover:bg-[#87cedb] transition-colors cursor-pointer">
                <Youtube className="w-6 h-6 text-[#004a7c]" />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Logo */}
            <div className="mb-4 md:mb-0">
              <img 
                src="https://i.ibb.co/5XF0QTQv/converter-nova-logo.png" 
                alt="Prosaude Logo" 
                className="h-8 w-auto"
              />
            </div>

            {/* Copyright and Links */}
            <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
              <span className="text-[#004a7c] text-sm">© Todos os direitos reservados</span>
              <div className="flex space-x-4 text-sm">
                <a href="#sobre" className="text-[#004a7c] hover:text-[#003557] transition-colors">Sobre</a>
                <a href="#termos" className="text-[#004a7c] hover:text-[#003557] transition-colors">Termos</a>
                <a href="#privacidade" className="text-[#004a7c] hover:text-[#003557] transition-colors">Política de Privacidade</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;