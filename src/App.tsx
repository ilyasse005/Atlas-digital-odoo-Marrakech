/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { 
  MessageCircle, 
  CheckCircle2, 
  Server, 
  Users, 
  Briefcase, 
  FileText, 
  Building2, 
  PieChart,
  Zap,
  ShieldCheck,
  Clock,
  MapPin,
  Phone,
  Mail,
  ChevronRight
} from 'lucide-react';

const WHATSAPP_NUMBER = "+212611426133";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER.replace('+', '')}`;

const slides = [
  {
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    title: "Boostez votre entreprise avec Odoo au Maroc",
    subtitle: "Installation rapide, hébergement sécurisé et solution complète pour gérer votre business"
  },
  {
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2369&auto=format&fit=crop",
    title: "Automatisez vos processus métiers",
    subtitle: "Une plateforme unique pour le CRM, la facturation, le stock et bien plus."
  },
  {
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2668&auto=format&fit=crop",
    title: "Hébergement Cloud Sécurisé",
    subtitle: "Vos données protégées et accessibles 24/7 sur des serveurs haute performance."
  }
];

const services = [
  { icon: <PieChart className="w-8 h-8" />, title: "CRM", desc: "Gérez vos prospects et clients" },
  { icon: <Briefcase className="w-8 h-8" />, title: "Gestion commerciale", desc: "Suivez vos ventes de A à Z" },
  { icon: <Server className="w-8 h-8" />, title: "Stock & inventaire", desc: "Optimisez votre logistique" },
  { icon: <FileText className="w-8 h-8" />, title: "Facturation & devis", desc: "Créez des documents pro en 1 clic" },
  { icon: <Building2 className="w-8 h-8" />, title: "Multi-sociétés", desc: "Gérez plusieurs entités facilement" },
  { icon: <Users className="w-8 h-8" />, title: "Multi-utilisateurs", desc: "Collaborez en temps réel" },
];

const features = [
  { icon: <Clock className="w-6 h-6" />, title: "Installation rapide", desc: "Moins de 24h" },
  { icon: <Zap className="w-6 h-6" />, title: "Prix abordables", desc: "Solutions adaptées à votre budget" },
  { icon: <MapPin className="w-6 h-6" />, title: "Support local Maroc", desc: "Une équipe proche de vous" },
  { icon: <CheckCircle2 className="w-6 h-6" />, title: "Simple et efficace", desc: "Prise en main immédiate" },
  { icon: <ShieldCheck className="w-6 h-6" />, title: "Hébergement sécurisé", desc: "Vos données sont protégées" },
];

export default function App() {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans text-slate-800 bg-slate-50">
      {/* Navbar */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center" aria-label="Navigation principale">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              A
            </div>
            <span className={`font-bold text-2xl tracking-tight ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
              Atlas Digital
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className={`font-medium hover:text-primary-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}>Services</a>
            <a href="#tarifs" className={`font-medium hover:text-primary-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}>Tarifs</a>
            <a href="#pourquoi-nous" className={`font-medium hover:text-primary-500 transition-colors ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}>Pourquoi nous</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" aria-label="Contacter Atlas Digital sur WhatsApp" className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg shadow-primary-600/30 hover:shadow-primary-600/50 flex items-center gap-2">
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Slider */}
      <div className="relative h-screen overflow-hidden bg-slate-900" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide, index) => (
            <div key={index} className="flex-[0_0_100%] min-w-0 relative h-full">
              <div className="absolute inset-0 bg-slate-900/60 z-10" />
              <img src={slide.image} alt={`Atlas Digital - ${slide.title}`} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 z-20 flex items-center justify-center text-center px-4">
                <div className="max-w-4xl mx-auto">
                  <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight"
                  >
                    {slide.title}
                  </motion.h1>
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto font-light"
                  >
                    {slide.subtitle}
                  </motion.p>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                  >
                    <a href="#tarifs" className="w-full sm:w-auto bg-white text-slate-900 hover:bg-slate-100 px-8 py-4 rounded-full font-semibold text-lg transition-all flex items-center justify-center gap-2">
                      Voir les offres
                      <ChevronRight className="w-5 h-5" />
                    </a>
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg shadow-[#25D366]/30 flex items-center justify-center gap-2">
                      <MessageCircle className="w-6 h-6" />
                      Contacter sur WhatsApp
                    </a>
                  </motion.div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Services */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">Nos Services</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Tout ce dont vous avez besoin pour gérer votre entreprise</h3>
            <p className="text-lg text-slate-600">Des modules puissants et intégrés pour centraliser toute votre activité sur une seule plateforme.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 rounded-2xl p-8 hover:bg-primary-50 hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-300 group border border-slate-100"
              >
                <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed">{service.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="tarifs" className="py-24 bg-slate-900 relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary-400/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-primary-400 font-semibold tracking-wide uppercase text-sm mb-3">Tarifs Simples</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Des offres adaptées à votre croissance</h3>
            <p className="text-lg text-slate-400">Pas de frais cachés. Choisissez le pack qui correspond à vos besoins.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Basic */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-800 rounded-3xl p-8 border border-slate-700 hover:border-primary-500/50 transition-colors"
            >
              <h4 className="text-xl font-bold text-white mb-2">PACK BASIC</h4>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-extrabold text-white">149 DH</span>
                <span className="text-slate-400">/ mois &middot; 1 788 DH/an</span>
              </div>
              <ul className="space-y-4 mb-8">
                {[
                  { title: 'Hébergement Cloud Dédié', desc: "Serveur VPS performant et sécurisé, prêt à l'emploi pour votre entreprise." },
                  { title: 'Gestion Commerciale Essentielle', desc: 'Centralisez vos devis, factures et suivi client sur une interface unique.' },
                  { title: "Jusqu'à 3 Utilisateurs", desc: "Idéal pour les petites équipes. Gestion multi-sociétés incluse (jusqu'à 3)." },
                  { title: 'Sécurité & Accessibilité', desc: "Accès web sécurisé (HTTPS) et sauvegarde hebdomadaire de vos données." },
                  { title: 'Assistance Technique', desc: 'Support par email avec un temps de réponse garanti sous 48h.' }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" />
                    <div className="flex flex-col">
                      <span className="font-bold text-white">{item.title}</span>
                      <span className="text-sm opacity-80">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="block w-full py-3 px-6 text-center rounded-xl font-medium bg-slate-700 text-white hover:bg-slate-600 transition-colors">
                Choisir ce pack &rarr;
              </a>
            </motion.div>

            {/* Pro */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-gradient-to-b from-primary-600 to-primary-800 rounded-3xl p-8 border border-primary-500 relative transform lg:-translate-y-4 shadow-2xl shadow-primary-900/50"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-orange-400 to-red-500 text-white px-4 py-1 rounded-full text-sm font-bold flex items-center gap-1 shadow-lg">
                <span>⭐</span> Le plus choisi
              </div>
              <h4 className="text-xl font-bold text-white mb-2">PACK PRO</h4>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-5xl font-extrabold text-white">299 DH</span>
                <span className="text-primary-200">/ mois &middot; 3 588 DH/an</span>
              </div>
              <ul className="space-y-4 mb-8">
                {[
                  { title: 'Infrastructure Cloud Premium', desc: 'Serveur haute performance, nom de domaine offert et certificat SSL inclus.' },
                  { title: 'Suite Odoo Complète', desc: 'CRM, Ventes, Achats et Stock configurés pour optimiser toute votre chaîne de valeur.' },
                  { title: "Jusqu'à 10 Utilisateurs", desc: "Parfait pour les PME en croissance. Gérez jusqu'à 10 sociétés distinctes." },
                  { title: 'Sauvegardes Quotidiennes', desc: 'Vos données sont sauvegardées chaque jour avec restauration rapide sur demande.' },
                  { title: 'Support WhatsApp Dédié', desc: 'Assistance prioritaire et directe via WhatsApp, réponse garantie sous 24h.' }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-white/90">
                    <CheckCircle2 className="w-5 h-5 text-white shrink-0 mt-0.5" />
                    <div className="flex flex-col">
                      <span className="font-bold text-white">{item.title}</span>
                      <span className="text-sm opacity-90">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="block w-full py-4 px-6 text-center rounded-xl font-bold bg-white text-primary-700 hover:bg-slate-50 transition-colors shadow-lg">
                Choisir ce pack &rarr;
              </a>
            </motion.div>

            {/* Max */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-slate-800 rounded-3xl p-8 border border-slate-700 hover:border-primary-500/50 transition-colors relative"
            >
               <div className="absolute top-0 right-8 -translate-y-1/2 bg-slate-700 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 border border-slate-600">
                <span>🚀</span> Entreprises avancées
              </div>
              <h4 className="text-xl font-bold text-white mb-2">PACK MAX</h4>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-4xl font-extrabold text-white">799 DH</span>
                <span className="text-slate-400">/ mois &middot; 9 588 DH/an</span>
              </div>
              <ul className="space-y-4 mb-8">
                {[
                  { title: 'Développement Sur-Mesure', desc: 'Intégration de modules spécifiques et adaptations métier selon vos besoins.' },
                  { title: 'E-commerce & Synchronisation', desc: 'Connectez Odoo à votre boutique en ligne (WooCommerce, Shopify) en temps réel.' },
                  { title: 'Automatisation & IA', desc: "Intégration d'agents intelligents pour automatiser vos processus sur WhatsApp." },
                  { title: "Jusqu'à 45 Utilisateurs", desc: 'Solution taillée pour les grandes structures et la gestion multi-sites.' },
                  { title: 'Support VIP 7j/7', desc: 'Un expert Odoo dédié à votre disposition tous les jours, réponse sous 4h.' }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" />
                    <div className="flex flex-col">
                      <span className="font-bold text-white">{item.title}</span>
                      <span className="text-sm opacity-80">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="block w-full py-3 px-6 text-center rounded-xl font-medium bg-slate-700 text-white hover:bg-slate-600 transition-colors">
                Choisir ce pack &rarr;
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="pourquoi-nous" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-primary-600 font-semibold tracking-wide uppercase text-sm mb-3">Pourquoi Atlas Digital ?</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Votre partenaire de confiance pour la transformation digitale</h3>
              <p className="text-lg text-slate-600 mb-8">Nous comprenons les défis des entreprises marocaines. Notre mission est de vous fournir une solution robuste, rapide à déployer et facile à utiliser.</p>
              
              <div className="space-y-6">
                {features.map((feature, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center text-primary-600 shrink-0">
                      {feature.icon}
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900">{feature.title}</h4>
                      <p className="text-slate-600">{feature.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-600 to-primary-400 rounded-3xl transform rotate-3 scale-105 opacity-20 blur-xl"></div>
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2340&auto=format&fit=crop" 
                alt="Équipe d'experts Odoo Atlas Digital au Maroc" 
                className="relative rounded-3xl shadow-2xl object-cover h-[600px] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 bg-primary-600 text-white">
                <h3 className="text-3xl font-bold mb-4">Prêt à démarrer ?</h3>
                <p className="text-primary-100 mb-8 text-lg">Contactez-nous dès aujourd'hui pour discuter de votre projet et obtenir une démonstration gratuite.</p>
                
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-primary-200 text-sm">Téléphone / WhatsApp</p>
                      <p className="font-bold text-xl">{WHATSAPP_NUMBER}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-primary-200 text-sm">Localisation</p>
                      <p className="font-bold text-xl">Marrakech, Maroc</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-primary-200 text-sm">Email</p>
                      <p className="font-bold text-xl">contact@atlasdigital.ma</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-12">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Envoyez-nous un message</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all" placeholder="Votre nom" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Téléphone</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all" placeholder="Votre numéro" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all" placeholder="Comment pouvons-nous vous aider ?"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl transition-colors mt-4">
                    Envoyer la demande
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white font-bold">
                  A
                </div>
                <span className="font-bold text-xl text-white">
                  Atlas Digital
                </span>
              </div>
              <p className="text-sm">Votre partenaire Odoo au Maroc. Installation, hébergement et accompagnement sur mesure.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Liens rapides</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#services" className="hover:text-primary-400 transition-colors">Services</a></li>
                <li><a href="#tarifs" className="hover:text-primary-400 transition-colors">Tarifs</a></li>
                <li><a href="#pourquoi-nous" className="hover:text-primary-400 transition-colors">Pourquoi nous choisir</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li>Marrakech, Maroc</li>
                <li>{WHATSAPP_NUMBER}</li>
                <li>contact@atlasdigital.ma</li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-sm text-center flex flex-col md:flex-row justify-between items-center">
            <p>Atlas Digital © {new Date().getFullYear()}. Tous droits réservés.</p>
            <p className="mt-2 md:mt-0">Fait avec passion au Maroc 🇲🇦</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href={WHATSAPP_LINK} 
        target="_blank" 
        rel="noopener noreferrer"
        aria-label="Discuter avec Atlas Digital sur WhatsApp"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:bg-[#20bd5a] transition-all duration-300 group flex items-center gap-0 hover:gap-3 overflow-hidden"
      >
        <MessageCircle className="w-8 h-8" aria-hidden="true" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 font-bold">
          Discutons sur WhatsApp
        </span>
      </a>
    </div>
  );
}
