"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import { Sparkles, Play, Zap, Users, Lightbulb, Film } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';

export default function LandingPage() {
  const [services, setServices] = useState([
    { id: "01", title: "Production Vidéo", description: "Création d'images fortes et de récits visuels captivants pour vos projets", imageSrc: "http://img.b2bpic.net/free-photo/professional-camera-tripod_1268-20722.jpg?_wi=2", imageAlt: "Production vidéo" },
    { id: "02", title: "Photographie", description: "Capture de moments uniques transformés en œuvres visuelles mémorables", imageSrc: "http://img.b2bpic.net/free-photo/young-woman-looking-camera-red-background-high-quality-photo_114579-60919.jpg?_wi=2", imageAlt: "Photographie professionnelle" },
    { id: "03", title: "Animation & Motion Design", description: "Animation 2D/3D et motion design pour donner vie à vos idées", imageSrc: "http://img.b2bpic.net/free-photo/software-developer-home-office-coding-desktop-using-ai-powered-script_482257-121012.jpg?_wi=2", imageAlt: "Animation et motion design" },
    { id: "04", title: "Production Sonore", description: "Création de bande sonore, prise de son et design audio immersif", imageSrc: "http://img.b2bpic.net/free-photo/digital-mixer-recording-studio-with-computer-recording-music-background-sound-engineer-work-concept-creativity-show-business_169016-4693.jpg?_wi=1", imageAlt: "Production sonore" },
    { id: "05", title: "Montage & Post-Production", description: "Montage vidéo professionnel et post-production créative", imageSrc: "http://img.b2bpic.net/free-photo/professional-camera-tripod_1268-20722.jpg?_wi=3", imageAlt: "Montage vidéo" },
    { id: "06", title: "Storytelling & Narration", description: "Écriture scénaristique et narration visuelle pour raconter votre histoire", imageSrc: "http://img.b2bpic.net/free-photo/filmstrips-with-popcorn-camera_23-2147807388.jpg?_wi=2", imageAlt: "Storytelling créatif" },
    { id: "07", title: "Catering pour Tournages", description: "Service de catering professionnel adapté aux besoins de vos équipes de production", imageSrc: "http://img.b2bpic.net/free-photo/professional-camera-tripod_1268-20722.jpg?_wi=4", imageAlt: "Catering pour tournages" }
  ]);

  const [processSteps, setProcessSteps] = useState([
    { id: "01", title: "Comprendre votre projet", description: "Découverte approfondie de votre vision, vos objectifs et votre audience", imageSrc: "http://img.b2bpic.net/free-photo/filmstrips-with-popcorn-camera_23-2147807388.jpg?_wi=3", imageAlt: "Découverte du projet" },
    { id: "02", title: "Créer la direction artistique", description: "Élaboration d'une direction artistique cohérente et captivante", imageSrc: "http://img.b2bpic.net/free-photo/videographer-home-office-doing-video-montage-using-specialized-software_482257-118988.jpg?_wi=1", imageAlt: "Direction artistique" },
    { id: "03", title: "Produire les images et le son", description: "Production de contenu visuel et sonore de qualité professionnelle", imageSrc: "http://img.b2bpic.net/free-photo/videographer-home-office-doing-video-montage-using-specialized-software_482257-118988.jpg?_wi=2", imageAlt: "Production audiovisuelle" },
    { id: "04", title: "Livrer un contenu impactant", description: "Finalisation et livraison d'un contenu visuel mémorable et efficace", imageSrc: "http://img.b2bpic.net/free-photo/videographer-home-office-doing-video-montage-using-specialized-software_482257-118988.jpg?_wi=3", imageAlt: "Contenu final" }
  ]);

  const [portfolio, setPortfolio] = useState([
    { id: "project-1", name: "Campagne Vidéo Commerciale", price: "Production", variant: "Vidéo professionnelle", imageSrc: "http://img.b2bpic.net/free-photo/videographer-home-office-doing-video-montage-using-specialized-software_482257-118988.jpg?_wi=4", imageAlt: "Projet campagne vidéo", isFavorited: false },
    { id: "project-2", name: "Reportage Photographique", price: "Photography", variant: "Portfolio visuel", imageSrc: "http://img.b2bpic.net/free-photo/videographer-home-office-doing-video-montage-using-specialized-software_482257-118988.jpg?_wi=5", imageAlt: "Projet photographie", isFavorited: false },
    { id: "project-3", name: "Animation Motion Design", price: "Animation", variant: "Motion & 3D", imageSrc: "http://img.b2bpic.net/free-photo/videographer-home-office-doing-video-montage-using-specialized-software_482257-118988.jpg?_wi=6", imageAlt: "Projet animation", isFavorited: false },
    { id: "project-4", name: "Production Musicale", price: "Audio", variant: "Design sonore", imageSrc: "http://img.b2bpic.net/free-photo/digital-mixer-recording-studio-with-computer-recording-music-background-sound-engineer-work-concept-creativity-show-business_169016-4693.jpg?_wi=2", imageAlt: "Projet production sonore", isFavorited: false }
  ]);

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginForm, setLoginForm] = useState({ password: '' });

  const ADMIN_PASSWORD = 'ink-frames-admin';
  const MAX_ATTEMPTS = 3;
  const LOCK_DURATION = 300000; // 5 minutes

  const handleLoginAttempt = () => {
    if (loginForm.password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setLoginAttempts(0);
      setIsLocked(false);
      setShowLoginModal(false);
      setLoginForm({ password: '' });
    } else {
      const newAttempts = loginAttempts + 1;
      setLoginAttempts(newAttempts);
      if (newAttempts >= MAX_ATTEMPTS) {
        setIsLocked(true);
        setTimeout(() => {
          setIsLocked(false);
          setLoginAttempts(0);
          setLoginForm({ password: '' });
        }, LOCK_DURATION);
      }
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginAttempts(0);
    setIsLocked(false);
    setShowLoginModal(false);
  };

  const addService = () => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    const newService = {
      id: String(services.length + 1).padStart(2, '0'),
      title: "Nouveau Service",      description: "Cliquez pour modifier cette description",      imageSrc: "",      imageAlt: "Nouveau service"
    };
    setServices([...services, newService]);
  };

  const updateService = (index: number, field: string, value: string) => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    const updated = [...services];
    updated[index] = { ...updated[index], [field]: value };
    setServices(updated);
  };

  const deleteService = (index: number) => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    setServices(services.filter((_, i) => i !== index));
  };

  const addProcessStep = () => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    const newStep = {
      id: String(processSteps.length + 1).padStart(2, '0'),
      title: "Nouvelle Étape",      description: "Cliquez pour modifier cette description",      imageSrc: "",      imageAlt: "Nouvelle étape"
    };
    setProcessSteps([...processSteps, newStep]);
  };

  const updateProcessStep = (index: number, field: string, value: string) => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    const updated = [...processSteps];
    updated[index] = { ...updated[index], [field]: value };
    setProcessSteps(updated);
  };

  const deleteProcessStep = (index: number) => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    setProcessSteps(processSteps.filter((_, i) => i !== index));
  };

  const addPortfolioItem = () => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    const newItem = {
      id: `project-${portfolio.length + 1}`,
      name: "Nouveau Projet",      price: "Catégorie",      variant: "Type de projet",      imageSrc: "",      imageAlt: "Nouveau projet",      isFavorited: false
    };
    setPortfolio([...portfolio, newItem]);
  };

  const updatePortfolioItem = (index: number, field: string, value: string) => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    const updated = [...portfolio];
    updated[index] = { ...updated[index], [field]: value };
    setPortfolio(updated);
  };

  const deletePortfolioItem = (index: number) => {
    if (!isAuthenticated) {
      setShowLoginModal(true);
      return;
    }
    setPortfolio(portfolio.filter((_, i) => i !== index));
  };

  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="mediumLarge"
      sizing="largeSmallSizeLargeTitles"
      background="circleGradient"
      cardStyle="gradient-radial"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="glass"
      headingFontWeight="extrabold"
    >
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div className="bg-card rounded-lg p-8 w-full max-w-sm mx-4 shadow-2xl">
            <h2 className="text-2xl font-bold text-foreground mb-4">Accès Sécurisé</h2>
            <p className="text-foreground/70 mb-6">Veuillez entrer votre mot de passe administrateur.</p>
            {isLocked && (
              <div className="mb-4 p-3 bg-red-500/20 border border-red-500 rounded text-red-500 text-sm">
                Trop de tentatives. Veuillez réessayer dans 5 minutes.
              </div>
            )}
            {loginAttempts > 0 && loginAttempts < MAX_ATTEMPTS && !isLocked && (
              <div className="mb-4 p-3 bg-yellow-500/20 border border-yellow-500 rounded text-yellow-600 text-sm">
                Tentative {loginAttempts}/{MAX_ATTEMPTS}
              </div>
            )}
            <input
              type="password"
              placeholder="Mot de passe"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ password: e.target.value })}
              onKeyPress={(e) => e.key === 'Enter' && !isLocked && handleLoginAttempt()}
              disabled={isLocked}
              className="w-full px-4 py-2 mb-4 bg-background border border-foreground/20 rounded-lg text-foreground placeholder-foreground/50 disabled:opacity-50"
            />
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowLoginModal(false);
                  setLoginForm({ password: '' });
                }}
                className="flex-1 px-4 py-2 bg-secondary-cta text-secondary-cta-text rounded-lg font-semibold hover:opacity-80 transition disabled:opacity-50"
                disabled={isLocked}
              >
                Annuler
              </button>
              <button
                onClick={handleLoginAttempt}
                disabled={isLocked}
                className="flex-1 px-4 py-2 bg-primary-cta text-primary-cta-text rounded-lg font-semibold hover:opacity-80 transition disabled:opacity-50"
              >
                Connexion
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="fixed top-4 right-4 z-40">
        {isAuthenticated && (
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-primary-cta text-primary-cta-text rounded-lg font-semibold hover:opacity-80 transition text-sm"
          >
            Déconnexion
          </button>
        )}
        {!isAuthenticated && (
          <button
            onClick={() => setShowLoginModal(true)}
            className="px-4 py-2 bg-primary-cta text-primary-cta-text rounded-lg font-semibold hover:opacity-80 transition text-sm"
          >
            Admin
          </button>
        )}
      </div>

      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="Ink Frames Studio"
          navItems={[
            { name: "Services", id: "services" },
            { name: "À Propos", id: "about" },
            { name: "Portfolio", id: "portfolio" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardCarousel
          title="Ink Frames Studio"
          description="Chaque histoire mérite son image"
          tag="Production Audiovisuelle"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          background={{ variant: "sparkles-gradient" }}
          buttons={[
            { text: "Voir les projets", href: "portfolio" },
            { text: "Commencer un projet", href: "contact" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3AUMMLZxDgMkq8L9wreiohjEcgj/uploaded-1772718989120-u3bjsskr.png", imageAlt: "Ink Frames Studio Logo - Arbre bleu sur île flottante" },
            { imageSrc: "http://img.b2bpic.net/free-photo/filmstrips-with-popcorn-camera_23-2147807388.jpg?_wi=1", imageAlt: "Studio audiovisuel créatif" },
            { imageSrc: "http://img.b2bpic.net/free-photo/professional-camera-tripod_1268-20722.jpg?_wi=1", imageAlt: "Production vidéo professionnelle" },
            { imageSrc: "http://img.b2bpic.net/free-photo/young-woman-looking-camera-red-background-high-quality-photo_114579-60919.jpg?_wi=1", imageAlt: "Photographie créative" },
            { imageSrc: "http://img.b2bpic.net/free-photo/software-developer-home-office-coding-desktop-using-ai-powered-script_482257-121012.jpg?_wi=1", imageAlt: "Animation et motion design" }
          ]}
          ariaLabel="Section héros - Ink Frames Studio"
        />
      </div>

      <div id="showreel" data-section="showreel">
        <TextAbout
          tag="Showreel"
          tagIcon={Play}
          tagAnimation="slide-up"
          title="Découvrez Notre Univers Créatif"
          buttons={[
            { text: "Regarder le showreel complet", href: "https://www.youtube.com/watch?v=xahfNqd29mY" },
            { text: "Visiter notre chaîne YouTube", href: "https://www.youtube.com/@Ink.Frames.StudioLOCKED_SELECTION" }
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={false}
          ariaLabel="Section showreel"
        />
      </div>

      <div id="services" data-section="services">
        <div className="relative">
          <FeatureCardThree
            title="Nos Services"
            description="Nous accompagnons vos projets à travers une gamme complète de services audiovisuels créatifs"
            tag="Services Créatifs"
            tagIcon={Zap}
            tagAnimation="slide-up"
            features={services}
            textboxLayout="default"
            gridVariant="bento-grid"
            animationType="slide-up"
            useInvertedBackground={false}
            ariaLabel="Section services"
          />
          {isAuthenticated && (
            <div className="flex gap-2 justify-center mt-8">
              <button
                onClick={addService}
                className="px-6 py-3 bg-primary-cta text-primary-cta-text rounded-lg font-semibold hover:opacity-80 transition"
              >
                + Ajouter un service
              </button>
              <button
                onClick={() => setServices(services.map((s, i) => ({
                  ...s,
                  imageSrc: prompt(`Entrez l'URL de l'image pour "${s.title}"`, s.imageSrc) || s.imageSrc
                })))}
                className="px-6 py-3 bg-secondary-cta text-secondary-cta-text rounded-lg font-semibold hover:opacity-80 transition"
              >
                📸 Gérer les images
              </button>
            </div>
          )}
        </div>
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="À Propos"
          tagIcon={Users}
          tagAnimation="slide-up"
          title="Ink Frames Studio est un studio indépendant fondé par Anthony Riga, transformant les idées en images fortes et en histoires visuelles capables de marquer les esprits. Chaque projet possède une histoire unique qui mérite d'être racontée."
          buttons={[
            { text: "Découvrir notre processus", href: "process" }
          ]}
          buttonAnimation="slide-up"
          useInvertedBackground={true}
          ariaLabel="Section à propos"
        />
      </div>

      <div id="process" data-section="process">
        <div className="relative">
          <FeatureCardThree
            title="Notre Méthode"
            description="Un processus créatif structuré pour transformer vos idées en réalités visuelles impactantes"
            tag="Processus Créatif"
            tagIcon={Lightbulb}
            tagAnimation="slide-up"
            features={processSteps}
            textboxLayout="default"
            gridVariant="timeline"
            animationType="slide-up"
            useInvertedBackground={false}
            ariaLabel="Section processus"
          />
          {isAuthenticated && (
            <div className="flex gap-2 justify-center mt-8">
              <button
                onClick={addProcessStep}
                className="px-6 py-3 bg-primary-cta text-primary-cta-text rounded-lg font-semibold hover:opacity-80 transition"
              >
                + Ajouter une étape
              </button>
              <button
                onClick={() => setProcessSteps(processSteps.map((s, i) => ({
                  ...s,
                  imageSrc: prompt(`Entrez l'URL de l'image pour "${s.title}"`, s.imageSrc) || s.imageSrc
                })))}
                className="px-6 py-3 bg-secondary-cta text-secondary-cta-text rounded-lg font-semibold hover:opacity-80 transition"
              >
                📸 Gérer les images
              </button>
            </div>
          )}
        </div>
      </div>

      <div id="portfolio" data-section="portfolio">
        <div className="relative">
          <ProductCardFour
            title="Notre Portfolio"
            description="Découvrez nos projets audiovisuels et les histoires visuelles que nous avons créées"
            tag="Projets"
            tagIcon={Film}
            tagAnimation="slide-up"
            products={portfolio}
            textboxLayout="default"
            gridVariant="uniform-all-items-equal"
            animationType="slide-up"
            carouselMode="buttons"
            useInvertedBackground={false}
            ariaLabel="Section portfolio"
          />
          {isAuthenticated && (
            <div className="flex gap-2 justify-center mt-8">
              <button
                onClick={addPortfolioItem}
                className="px-6 py-3 bg-primary-cta text-primary-cta-text rounded-lg font-semibold hover:opacity-80 transition"
              >
                + Ajouter un projet
              </button>
              <button
                onClick={() => setPortfolio(portfolio.map((p, i) => ({
                  ...p,
                  imageSrc: prompt(`Entrez l'URL de l'image pour "${p.name}"`, p.imageSrc) || p.imageSrc
                })))}
                className="px-6 py-3 bg-secondary-cta text-secondary-cta-text rounded-lg font-semibold hover:opacity-80 transition"
              >
                📸 Gérer les images
              </button>
            </div>
          )}
        </div>
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Commençons votre projet"
          description="Parlons de votre vision créative. Remplissez le formulaire ci-dessous et nous vous répondrons rapidement pour discuter de votre projet audiovisuel."
          inputs={[
            { name: "name", type: "text", placeholder: "Votre nom", required: true },
            { name: "email", type: "email", placeholder: "Votre email", required: true },
            { name: "phone", type: "tel", placeholder: "Téléphone (optionnel)", required: false },
            { name: "projectType", type: "text", placeholder: "Type de projet", required: true }
          ]}
          textarea={{ name: "message", placeholder: "Parlez-nous de votre projet...", rows: 5, required: true }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/empty-online-radio-studio-broadcasting-room-with-professional-microphone-video-light-used-podcast-transmission-video-podcasting-setup-with-digital-mixer-console-laptop-computer_482257-33423.jpg"
          imageAlt="Studio créatif Ink Frames"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Envoyer le projet"
          ariaLabel="Formulaire de contact"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterSimple
          columns={[
            {
              title: "Studio",              items: [
                { label: "À Propos", href: "#about" },
                { label: "Services", href: "#services" },
                { label: "Portfolio", href: "#portfolio" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Suivez-nous",              items: [
                { label: "LinkedIn", href: "https://www.linkedin.com/in/anthony-riga-b197361a5/" },
                { label: "Instagram", href: "https://www.instagram.com/ink.frames.studio/" },
                { label: "TikTok", href: "https://www.tiktok.com/@inkframesstudio" },
                { label: "YouTube", href: "https://www.youtube.com/@Ink.Frames.StudioLOCKED_SELECTION" }
              ]
            },
            {
              title: "Légal",              items: [
                { label: "Confidentialité", href: "#" },
                { label: "Conditions", href: "#" },
                { label: "Mentions légales", href: "#" }
              ]
            }
          ]}
          bottomLeftText="© 2025 Ink Frames Studio. Tous droits réservés."
          bottomRightText="Chaque histoire mérite son image"
          ariaLabel="Pied de page du site"
        />
      </div>
    </ThemeProvider>
  );
}
