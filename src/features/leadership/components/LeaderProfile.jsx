import { useTranslation } from "react-i18next";

/** Photo, or a soft placeholder box while there is no photo (photo = null). */
const LeaderPhoto = ({ photo, name }) => {
  const { t } = useTranslation();

  if (photo) {
    return <img src={photo} alt={name} className="aspect-[4/5] w-full rounded-xl object-cover" />;
  }

  return (
    <div className="flex aspect-[4/5] w-full items-end rounded-xl border border-line bg-gradient-to-b from-[#d6e4e2] to-surface p-6">
      <span className="text-[0.85rem] font-semibold text-navy">{t("common.photoPlaceholder")}</span>
    </div>
  );
};

/** One leader: photo on one side, name + role + bio on the other. */
const LeaderProfile = ({ name, role, photo, bio = [] }) => (
  <article className="grid gap-10 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-12">
    <LeaderPhoto photo={photo} name={name} />

    <div>
      <h2 className="font-serif font-bold text-[2.4rem] leading-[1.2] text-navy">{name}</h2>
      {role && <p className="mt-2 text-[1.15rem] text-ink">{role}</p>}

      <div className="mt-8 space-y-6">
        {bio.map((p, i) => (
          <p key={i} className="text-[1.15rem] leading-[1.9] text-navy">
            {p}
          </p>
        ))}
      </div>
    </div>
  </article>
);

export default LeaderProfile;
