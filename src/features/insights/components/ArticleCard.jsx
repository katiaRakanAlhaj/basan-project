import { useParams } from "react-router-dom";

/** "2026-12-01" → "1 December 2026" (en) / "١ ديسمبر ٢٠٢٦" (ar) */
const formatDate = (date, lang) =>
  new Intl.DateTimeFormat(lang === "ar" ? "ar-SA" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    calendar: "gregory",
  }).format(new Date(date));

/** One article: optional image, category + date, title, short summary. */
const ArticleCard = ({ title, excerpt, date, image, categoryName }) => {
  const { lang } = useParams();

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-line bg-white">
      {image && <img src={image} alt="" className="aspect-[16/9] w-full object-cover" />}
      <div className="flex flex-1 flex-col p-6">
        <p className="flex flex-wrap items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-teal">
          {categoryName}
          {date && (
            <>
              <span className="text-line">•</span>
              <time dateTime={date} className="text-ink">
                {formatDate(date, lang)}
              </time>
            </>
          )}
        </p>
        <h3 className="mt-3 font-serif text-[1.5rem] leading-[1.3] text-navy">{title}</h3>
        {excerpt && <p className="mt-3 text-[0.95rem] leading-[1.7] text-ink">{excerpt}</p>}
      </div>
    </article>
  );
};

export default ArticleCard;
