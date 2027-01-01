/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageCircle,
  Mail,
  Globe,
  UserPlus,
  Instagram,
  Linkedin,
  Facebook,
  ChevronDown,
  ExternalLink,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

const WHATSAPP_NUMBER = '5521980914107';
const WHATSAPP_MESSAGE =
  'Olá, Zé Roberto! Vim pelo seu cartão virtual e quero saber como você pode ajudar minha empresa a vender mais.';
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
const WEBSITE_HREF = 'https://portfolio-jrbrandt.vercel.app/';
const EMAIL_HREF = 'mailto:jrmacbrandt@yahoo.com';
const PLACAS_HREF = 'https://placasinteligentes.vercel.app/';

const SOLUTIONS = [
  {
    title: 'Sites que vendem',
    description:
      'Site próprio, rápido e feito para transformar visita em pedido no WhatsApp.',
  },
  {
    title: 'Sistemas sob medida',
    description:
      'Agendamento, pedidos e gestão do seu negócio, sem taxa abusiva de plataforma.',
  },
  {
    title: 'Google Meu Negócio',
    description:
      'Perfil otimizado para sua empresa aparecer nas buscas e no mapa da sua cidade.',
  },
  {
    title: 'Placas Inteligentes',
    description:
      'Placa NFC e QR Code da Atelier das Placas para o cliente avaliar sua empresa no Google encostando o celular.',
    ctaLabel: 'Conhecer as placas',
    ctaHref: PLACAS_HREF,
  },
];

const TRUST_ITEMS = [
  'Criador da Atelier das Placas, plataforma própria de placas NFC e QR Code para avaliações no Google.',
  'Atendimento direto comigo, sem intermediário: você fala com quem cria o site, o sistema e o perfil no Google.',
  'Estrutura própria para sua empresa, sem depender só de rede social ou plataforma de terceiros.',
];

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/jrbrandt.webdesigner',
    icon: <Instagram className="w-5 h-5" />,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jos%C3%A9-roberto-machado-brandt-1a424460',
    icon: <Linkedin className="w-5 h-5" />,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/joseroberto.machadobrandt.7',
    icon: <Facebook className="w-5 h-5" />,
  },
];

export default function App() {
  const ua =
    typeof navigator !== 'undefined'
      ? navigator.userAgent || navigator.vendor || ''
      : '';
  const isInAppBrowser = /Instagram|FBAN|FBAV/i.test(ua);
  const [bannerDismissed, setBannerDismissed] = React.useState(false);
  const showBanner = isInAppBrowser && !bannerDismissed;

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 14 },
    visible: { opacity: 1, y: 0 },
  };

  const handleSaveContact = async () => {
    const fileName = 'JRoberto_Brandt.vcf';

    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isMobileDevice =
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || isIOS;

    if (isMobileDevice && navigator.share) {
      try {
        const vCardData = [
          'BEGIN:VCARD',
          'VERSION:2.1',
          'FN:J. Roberto Brandt',
          'N:Brandt;J. Roberto',
          'ORG:',
          'TITLE:Webdesigner & Developer - J. Roberto Brandt',
          'TEL;CELL;PREF:+5521980914107',
          'EMAIL;INTERNET;WORK:jrmacbrandt@yahoo.com',
          'URL:https://portfolio-jrbrandt.vercel.app/',
          'X-SOCIALPROFILE;TYPE=instagram:https://www.instagram.com/jrbrandt.webdesigner/',
          'X-SOCIALPROFILE;TYPE=linkedin:https://www.linkedin.com/in/jos%C3%A9-roberto-machado-brandt-1a424460',
          'NOTE:Crio sites e sistemas que ajudam empresas a atrair e reter mais clientes através da sua estrutura própria.',
          'END:VCARD',
        ].join('\r\n');

        const blob = new Blob([vCardData], { type: 'text/x-vcard' });
        const file = new File([blob], fileName, { type: 'text/x-vcard' });

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: 'J. Roberto Brandt',
            text: 'Salvar contato de J. Roberto Brandt',
          });
          return;
        }
      } catch (error) {
        console.error('Erro ao compartilhar:', error);
      }
    }

    window.location.href = '/JRoberto_Brandt.vcf';
  };

  const handleScrollToSolutions = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('solucoes');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden font-sans">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 bg-[#000]" />

      {/* Decorative Gradient Background (Subtle Red Glow) */}
      <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-accent/5 blur-[150px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-accent/5 blur-[150px] pointer-events-none" />

      {/* Main Content Container */}
      <div className="relative z-10 w-full min-h-screen py-3 sm:py-8 px-3 sm:px-4 flex flex-col items-center justify-start sm:justify-center">
        {/* Banner: Abrir no Navegador (aparece apenas dentro do Instagram/Facebook) */}
        <AnimatePresence>
          {showBanner && (
            <motion.div
              initial={{ opacity: 0, y: -80 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -80 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-accent/40 shadow-2xl"
            >
              <div className="flex items-start gap-3 p-4">
                <div className="flex-1">
                  <p className="text-white font-black text-xs uppercase tracking-widest mb-1">
                    Para melhor experiência
                  </p>
                  <p className="text-white/70 text-[11px] leading-snug">
                    Toque nos <span className="text-white font-bold">3 pontos</span> no canto
                    superior direito &rarr;{' '}
                    <span className="text-accent font-bold">"Abrir no Chrome"</span>
                  </p>
                </div>
                <button
                  onClick={() => setBannerDismissed(true)}
                  className="text-white/40 hover:text-white mt-0.5 min-w-[48px] min-h-[48px] flex items-center justify-center flex-shrink-0"
                  aria-label="Fechar aviso"
                >
                  <span className="text-lg leading-none">&times;</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.main
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full max-w-[420px] flex flex-col gap-5 sm:gap-6 bg-white/[0.08] backdrop-blur-2xl border border-white/20 p-4 sm:p-7 rounded-[32px] sm:rounded-[40px] shadow-2xl my-2 sm:my-4"
          id="main-card"
        >
          {/* 1. Header & Identity Section */}
          <motion.section
            variants={itemVariants}
            className="flex flex-col items-center text-center gap-3 sm:gap-4"
          >
            <div className="relative">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border border-white/15 p-1 bg-black shadow-[0_0_40px_rgba(255,0,0,0.12)]">
                <img
                  src="/jrbrandt-foto.png"
                  alt="J. Roberto Brandt"
                  className="w-full h-full rounded-full object-cover grayscale brightness-95 contrast-125"
                />
              </div>
            </div>

            <div className="space-y-1">
              <p className="text-lg sm:text-xl font-extrabold tracking-tight text-white">
                J. Roberto Brandt
              </p>
              <p className="text-xs sm:text-sm font-semibold text-accent">
                Webdesigner, sistemas e Google Meu Negócio
              </p>
              <p className="text-[11px] sm:text-xs text-white/75">
                Rio de Janeiro/RJ e online para todo o Brasil
              </p>
            </div>

            <div className="space-y-2.5 pt-1 px-1">
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug text-white">
                Ajudo sua empresa a <span className="text-accent">vender mais</span>
              </h1>
              <p className="text-white/85 text-xs sm:text-sm leading-relaxed font-normal">
                Crio sites e sistemas sob medida e otimizo seu perfil no Google Meu Negócio, para
                sua empresa ser encontrada, receber avaliações e vender sem depender só de rede
                social ou plataforma de terceiros.
              </p>
            </div>
          </motion.section>

          {/* 2. Single Primary CTA */}
          <motion.a
            variants={itemVariants}
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02, backgroundColor: '#d10000' }}
            whileTap={{ scale: 0.98 }}
            className="w-full min-h-[52px] bg-accent text-white font-black py-3.5 px-4 rounded-xl flex items-center justify-center gap-2.5 shadow-2xl transition-all duration-300 tracking-[0.06em] text-xs sm:text-sm uppercase text-center"
            id="main-cta-btn"
          >
            <MessageCircle className="w-5 h-5 flex-shrink-0" />
            <span>QUERO VENDER MAIS — FALAR NO WHATSAPP</span>
          </motion.a>

          {/* 3. Secondary Actions: Website, Email, Salvar Contato */}
          <motion.section variants={itemVariants} className="grid grid-cols-3 gap-2">
            <ActionButton
              icon={<Globe className="w-4 h-4" />}
              label="Website"
              href={WEBSITE_HREF}
            />
            <ActionButton
              icon={<Mail className="w-4 h-4" />}
              label="Email"
              href={EMAIL_HREF}
              external={false}
            />
            <ActionButton
              icon={<UserPlus className="w-4 h-4" />}
              label="Salvar contato"
              href="/JRoberto_Brandt.vcf"
              download="JRoberto_Brandt.vcf"
              type="text/x-vcard"
              external={false}
              onClick={(e) => {
                const isIOS =
                  /iPad|iPhone|iPod/.test(navigator.userAgent) ||
                  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
                const isMobileDevice =
                  /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || isIOS;

                if (isMobileDevice && typeof navigator.share === 'function') {
                  e.preventDefault();
                  handleSaveContact();
                }
              }}
            />
          </motion.section>

          {/* 4. Ver Soluções (Smooth Scroll) */}
          <motion.a
            variants={itemVariants}
            href="#solucoes"
            onClick={handleScrollToSolutions}
            whileHover={{ scale: 1.01, backgroundColor: 'rgba(255,255,255,0.06)' }}
            whileTap={{ scale: 0.98 }}
            className="w-full min-h-[48px] border border-white/25 text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all duration-300 tracking-[0.12em] text-xs uppercase"
            id="solutions-btn"
          >
            <span>VER SOLUÇÕES</span>
            <ChevronDown className="w-4 h-4 text-accent" />
          </motion.a>

          {/* 5. Solutions Section */}
          <motion.section
            variants={itemVariants}
            id="solucoes"
            className="scroll-mt-4 pt-4 border-t border-white/15 space-y-4"
          >
            <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
              Como eu ajudo sua empresa
            </h2>

            <div className="space-y-3">
              {SOLUTIONS.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-[#0d0d0d]/90 border border-white/10 space-y-2"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0 mt-1" />
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-bold text-white">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {item.ctaHref && item.ctaLabel && (
                    <div className="pt-1 pl-6">
                      <a
                        href={item.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-xl border border-white/25 hover:border-accent text-white hover:text-accent text-xs font-bold uppercase tracking-wider transition-colors"
                      >
                        <span>{item.ctaLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.section>

          {/* 6. Trust Strip (Verifiable Facts) */}
          <motion.section
            variants={itemVariants}
            aria-label="Diferenciais de atendimento"
            className="p-4 rounded-2xl bg-white/[0.04] border border-white/15 space-y-3"
          >
            <div className="flex items-center gap-2 text-accent">
              <ShieldCheck className="w-4 h-4 flex-shrink-0" />
              <span className="text-xs font-bold uppercase tracking-wider text-white">
                Por que trabalhar comigo
              </span>
            </div>
            <ul className="space-y-2.5">
              {TRUST_ITEMS.map((fact) => (
                <li
                  key={fact}
                  className="text-xs sm:text-sm text-white/85 leading-relaxed pl-3 border-l-2 border-accent/70"
                >
                  {fact}
                </li>
              ))}
            </ul>
          </motion.section>

          {/* 7. Social Section (HTTPS only) */}
          <motion.section variants={itemVariants} className="flex flex-col items-center pt-1">
            <div className="flex items-center justify-center gap-5">
              {SOCIAL_LINKS.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{
                    scale: 1.08,
                    color: 'var(--color-accent)',
                    borderColor: 'var(--color-accent)',
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 min-w-[48px] min-h-[48px] flex items-center justify-center text-white border border-white/20 rounded-full transition-all"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.section>

          {/* 8. Footer */}
          <motion.footer
            variants={itemVariants}
            className="pt-4 border-t border-white/10 text-center space-y-1"
          >
            <p className="text-xs text-white/80 font-medium">
              J. Roberto Brandt — Webdesigner, sistemas e Google Meu Negócio
            </p>
            <p className="text-[11px] text-white/60">Rio de Janeiro/RJ</p>
          </motion.footer>
        </motion.main>
      </div>
    </div>
  );
}

function ActionButton({
  icon,
  label,
  href,
  external = true,
  download,
  type,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  href: string;
  external?: boolean;
  download?: string;
  type?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <motion.a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      download={download}
      type={type}
      onClick={onClick}
      whileHover={{
        scale: 1.03,
        borderColor: 'rgba(255,0,0,0.45)',
        backgroundColor: 'rgba(255,0,0,0.04)',
      }}
      whileTap={{ scale: 0.97 }}
      className="min-h-[56px] flex flex-col items-center justify-center gap-1.5 px-2 py-3 rounded-xl border border-white/10 bg-[#0d0d0d] transition-all text-center"
    >
      <div className="text-accent">{icon}</div>
      <span className="text-[10px] font-bold text-white/80 uppercase tracking-[0.08em] leading-tight">
        {label}
      </span>
    </motion.a>
  );
}

