import Container from "./Container";
import ToConfirm from "./ToConfirm";

/**
 * Title block at the top of every inner page (Market Entry, About, ...).
 * Optional: `logoLabel` (+ `logo`) shows a small logo above the title
 * (logo = null → label + "[To Confirm]" badge), e.g. on Legal Partner.
 */
const PageHeader = ({ data }) => {
  if (!data) return null;
  const { title, subtitle, logo, logoLabel } = data;

  return (
    <section className="border-b border-line py-16 lg:py-20">
      <Container>
        {logo ? (
          <img src={logo} alt={logoLabel} className="mb-4 h-10 w-auto" />
        ) : (
          logoLabel && (
            <div className="mb-3 flex items-center gap-2">
              <span className="text-[0.75rem] font-bold uppercase tracking-[0.2em] text-teal">{logoLabel}</span>
              <ToConfirm className="uppercase tracking-[0.15em] !text-[0.65rem]" />
            </div>
          )
        )}
        <h1 className="font-serif text-[2rem] leading-[1.1] text-navy lg:text-[3.5rem] font-bold">{title}</h1>
        {subtitle && <p className="mt-5 max-w-[43rem] text-[1.15rem] leading-[1.7] text-ink">{subtitle}</p>}
      </Container>
    </section>
  );
};

export default PageHeader;
