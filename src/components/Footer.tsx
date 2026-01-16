'use client';

import { useTranslation } from '@/lib/i18n';

interface FooterProps {
  onPrivacyClick?: () => void;
  onTermsClick?: () => void;
  onDataManagementClick?: () => void;
  onConsentSettingsClick?: () => void;
}

export const Footer = ({
  onPrivacyClick,
  onTermsClick,
  onDataManagementClick,
  onConsentSettingsClick,
}: FooterProps) => {
  const { t } = useTranslation(['common', 'gdpr']);

  return (
    <footer className="fixed bottom-0 left-0 right-0 p-4 md:p-6 text-center pointer-events-none">
      <div className="pointer-events-auto inline-flex flex-wrap justify-center gap-x-4 gap-y-1 mb-2">
        <button
          onClick={onPrivacyClick}
          className="text-[10px] text-gray-400 hover:text-gray-600 transition-colors"
        >
          {t('gdpr:footer.privacyPolicy')}
        </button>
        <span className="text-[10px] text-gray-300">|</span>
        <button
          onClick={onTermsClick}
          className="text-[10px] text-gray-400 hover:text-gray-600 transition-colors"
        >
          {t('gdpr:footer.termsOfService')}
        </button>
        <span className="text-[10px] text-gray-300">|</span>
        <button
          onClick={onDataManagementClick}
          className="text-[10px] text-gray-400 hover:text-gray-600 transition-colors"
        >
          {t('gdpr:footer.manageData')}
        </button>
        <span className="text-[10px] text-gray-300">|</span>
        <button
          onClick={onConsentSettingsClick}
          className="text-[10px] text-gray-400 hover:text-gray-600 transition-colors"
        >
          {t('gdpr:footer.cookieSettings')}
        </button>
        <span className="text-[10px] text-gray-300">|</span>
        <a
          href="mailto:fullstack.crew@gmail.com"
          className="text-[10px] text-gray-400 hover:text-gray-600 transition-colors"
        >
          {t('gdpr:footer.contact')}
        </a>
      </div>
      <p className="text-[10px] font-black text-gray-300 uppercase tracking-[0.5em]">
        {t('common:poweredBy')}
      </p>
    </footer>
  );
};
