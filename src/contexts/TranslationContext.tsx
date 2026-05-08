import React, { createContext, useContext, useState } from 'react';

type Language = 'pt' | 'en' | 'es';

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  pt: {
    'login.title': 'Login | QCRM',
    'login.subtitle': 'O hub da sua inteligência de vendas',
    'login.button': 'Entrar com Google',
    'plan.title': 'Escolha seu Plano',
    'plan.free': 'Gratuito',
    'plan.pro': 'Pro',
    'plan.max': 'Max',
    'plan.select': 'Selecionar',
    'menu.home': 'Início',
    'menu.archive': 'Arquivo',
    'menu.profile': 'Perfil',
    'menu.settings': 'Configurações',
    'dashboard.title': 'QCRM Hub',
    'dashboard.subtitle': 'Matriz de inteligência para a elite da arquitetura.',
    'dashboard.new_deployment': 'Nova Implantação',
    'dashboard.pipeline': 'Pipeline Total',
    'dashboard.active': 'Inteligência Ativa',
    'dashboard.flow': 'Taxa de Fluxo',
    'dashboard.partners': 'Parceiros'
  },
  en: {
    'login.title': 'Login | QCRM',
    'login.subtitle': 'Your sales intelligence hub',
    'login.button': 'Sign in with Google',
    'plan.title': 'Choose your Plan',
    'plan.free': 'Free',
    'plan.pro': 'Pro',
    'plan.max': 'Max',
    'plan.select': 'Select',
    'menu.home': 'Home',
    'menu.archive': 'Archive',
    'menu.profile': 'Profile',
    'menu.settings': 'Settings',
    'dashboard.title': 'QCRM Hub',
    'dashboard.subtitle': 'Intelligence matrix for architectural elite.',
    'dashboard.new_deployment': 'New Deployment',
    'dashboard.pipeline': 'Total Pipeline',
    'dashboard.active': 'Active Intelligence',
    'dashboard.flow': 'Flow Rate',
    'dashboard.partners': 'Partners'
  },
  es: {
    'login.title': 'Iniciar Sesión | QCRM',
    'login.subtitle': 'El centro de tu inteligencia de ventas',
    'login.button': 'Entrar con Google',
    'plan.title': 'Elige tu Plan',
    'plan.free': 'Gratis',
    'plan.pro': 'Pro',
    'plan.max': 'Max',
    'plan.select': 'Seleccionar',
    'menu.home': 'Inicio',
    'menu.archive': 'Archivo',
    'menu.profile': 'Perfil',
    'menu.settings': 'Ajustes',
    'dashboard.title': 'QCRM Hub',
    'dashboard.subtitle': 'Matriz de inteligencia para la élite de la arquitectura.',
    'dashboard.new_deployment': 'Nuevo Despliegue',
    'dashboard.pipeline': 'Pipeline Total',
    'dashboard.active': 'Inteligencia Activa',
    'dashboard.flow': 'Tasa de Flujo',
    'dashboard.partners': 'Socios'
  }
};

const TranslationContext = createContext<TranslationContextType>({
  language: 'pt',
  setLanguage: () => {},
  t: (key) => key
});

export const useTranslation = () => useContext(TranslationContext);

export const TranslationProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt');

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
};
