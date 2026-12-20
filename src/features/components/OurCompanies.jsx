import Container from "../../components/ui/Container";
import LangLink from "../../components/ui/LangLink";

const CompanyCard = ({ name, sector, to }) => (
  <LangLink
    to={to}
    className="rounded-xl border border-line bg-white p-5 transition-shadow hover:shadow-md"
  >
    <h3 className="font-serif text-[1.45rem] leading-[1.3] text-navy">{name}</h3>
    <p className="mt-2 text-[0.72rem] font-semibold uppercase leading-[1.6] tracking-[0.18em] text-teal">
      {sector}
    </p>
  </LangLink>
);

const ViewAllCard = ({ title, label, to }) => (
  <LangLink to={to} className="rounded-xl bg-teal p-5 text-white transition-colors hover:bg-teal-dark">
    <h3 className="font-serif text-[1.65rem] leading-[1.25]">{title}</h3>
    <p className="mt-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em]">{label}</p>
  </LangLink>
);

const OurCompanies = ({ data }) => {
  if (!data) return null;
  const { title, subtitle, items = [], viewAll, sectorsTitle, sectors = [] } = data;

  return (
    <section className="bg-surface py-16 lg:py-24">
      <Container>
        <h2 className="font-serif text-[2.2rem] leading-[1.15] text-navy lg:text-[2.75rem]">{title}</h2>
        <p className="mt-3 text-[1.1rem] text-ink">{subtitle}</p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((company) => (
            <CompanyCard key={company.id} {...company} />
          ))}
          {viewAll && <ViewAllCard {...viewAll} />}
        </div>

        {sectors.length > 0 && (
          <>
            <h3 className="mt-14 font-serif text-[1.65rem] text-navy">{sectorsTitle}</h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {sectors.map((sector) => (
                <li
                  key={sector.id}
                  className="rounded-full border border-line bg-white px-4 py-2 text-[0.92rem] text-navy"
                >
                  {sector.name}
                </li>
              ))}
            </ul>
          </>
        )}
      </Container>
    </section>
  );
};

export default OurCompanies;
