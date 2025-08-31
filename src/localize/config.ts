import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import enResource from './translation/enResource.json';
import trResource from './translation/trResource.json';

i18next.use(initReactI18next).init({
    lng: 'tr',
    debug: false,
    resources: {
        en: { translation: enResource },
        tr: { translation: trResource },
    },
});

export default i18next;
