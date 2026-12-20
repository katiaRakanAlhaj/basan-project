import { useState } from "react";
import { useTranslation } from "react-i18next";
import FilterChips from "../../../components/ui/FilterChips";
import ArticleCard from "./ArticleCard";

/**
 * Category filter + list of articles.
 * If there are no articles (for the selected category), shows `emptyMessage`.
 */
const InsightsFeed = ({ categories = [], articles = [], emptyMessage }) => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState(null); // null = All

  const visible =
    activeCategory === null ? articles : articles.filter((a) => a.categoryId === activeCategory);

  const categoryName = (id) => categories.find((c) => c.id === id)?.name;

  return (
    <div>
      <FilterChips
        options={categories}
        active={activeCategory}
        onChange={setActiveCategory}
        label={t("common.filterByCategory")}
      />

      {visible.length > 0 ? (
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((article) => (
            <ArticleCard key={article.id} {...article} categoryName={categoryName(article.categoryId)} />
          ))}
        </div>
      ) : (
        <p className="mt-8 max-w-[44rem] text-[1.15rem] leading-[1.7] text-navy">{emptyMessage}</p>
      )}
    </div>
  );
};

export default InsightsFeed;
