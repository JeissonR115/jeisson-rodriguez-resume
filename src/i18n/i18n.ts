import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en';
import es from '../locales/es';

import type { LocaleResources } from '../locales/types';
const resources: LocaleResources = {
    es,
    en,
};

i18n.use(initReactI18next).init({
    lng: 'es',
    fallbackLng: 'en',
    resources,
    interpolation: { escapeValue: false },
});

const setMetaContent = (selector: string, content: string) => {
    const meta = document.querySelector<HTMLMetaElement>(selector);
    if (!meta) {
        throw new Error(`Missing metadata element: ${selector}`);
    }

    meta.content = content;
};

const syncDocumentMetadata = (language: string) => {
    if (language !== 'es' && language !== 'en') return;

    const t = i18n.getFixedT(language, 'metadata');
    document.documentElement.lang = language;
    document.title = t('title');
    setMetaContent('meta[name="description"]', t('description'));
    setMetaContent('meta[property="og:title"]', t('title'));
    setMetaContent('meta[property="og:description"]', t('description'));
    setMetaContent('meta[name="twitter:title"]', t('title'));
    setMetaContent('meta[name="twitter:description"]', t('description'));
};

i18n.on('languageChanged', syncDocumentMetadata);
syncDocumentMetadata(i18n.language);

export default i18n;
