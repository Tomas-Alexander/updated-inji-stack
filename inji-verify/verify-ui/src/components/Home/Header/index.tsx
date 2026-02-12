import { useTranslation } from "react-i18next";

function Header() {
  const { t } = useTranslation("Header");
  return (
    <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
      <h2 className="text-3xl md:text-5xl font-extrabold text-primary mb-4 md:mb-6 text-balance">
        {t("heading")} <span className="text-[#0087FF]">{(t('headingHighlight'))}</span>
      </h2>
      <p className="text-base md:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed font-normal">
        {t("description")}
      </p>
    </div>
  );
}

export default Header;
