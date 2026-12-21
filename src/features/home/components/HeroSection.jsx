import { useTranslation } from "react-i18next";
import Container from "../../../components/ui/Container";
import Button from "../../../components/ui/Button";

// Decorative skyline shown while there is no hero image: [left %, width %, height %]
const SKYLINE = [
  [5, 3, 18], [10.5, 4.5, 38], [17, 3.5, 18], [23, 5, 51], [30.5, 3.5, 25],
  [36.5, 6, 59], [45, 3, 13], [50.5, 4.5, 32], [57, 5.5, 47], [65, 3.5, 6],
  [72, 4.5, 34], [79, 3.5, 20], [87, 4, 12],
];

const HeroImage = ({ image, imageAlt, imageCaption = [] }) => (
  <div className="relative aspect-[1.2/1] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a365d] via-[#0d5470] to-[#0f8080]">
    {image ? (
      <img src={image} alt={imageAlt} className="absolute inset-0 size-full object-cover" />
    ) : (
      <>
        <p className="absolute start-5 top-5 text-[0.8rem] font-medium text-white/90">
          Image placeholder: {imageAlt}
        </p>
        {/* skyline */}
        <div className="absolute inset-x-0 bottom-[17%] h-[36%]">
          {SKYLINE.map(([left, width, height]) => (
            <span
              key={left}
              className="absolute bottom-0 bg-white/30"
              style={{ insetInlineStart: `${left}%`, width: `${width}%`, height: `${height}%` }}
            />
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[17%] bg-white/30" />
      </>
    )}

    {imageCaption.length > 0 && (
      <p className="absolute inset-x-0 bottom-[5%] text-center text-[0.75rem] font-semibold uppercase tracking-[0.25em] text-white">
        {imageCaption.join(" · ")}
      </p>
    )}
  </div>
);

// Buttons are fixed in the frontend (not from the backend). Labels: locale/*.json
const BUTTONS = [
  { id: 1, labelKey: "buttons.startSaudiJourney", to: "market-entry", variant: "primary" },
  { id: 2, labelKey: "buttons.exploreOurCompanies", to: "our-companies", variant: "outline" },
];

const HeroSection = ({ data }) => {
  const { t } = useTranslation();
  if (!data) return null;
  const { eyebrow = [], title, description } = data;

  return (
    <section className="py-16 lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-12">
        <div>
          <p className="mb-4 text-[0.8rem] font-bold uppercase tracking-[0.25em] text-teal">
            {eyebrow.join(" · ")}
          </p>
          <h1 className="font-serif text-[2rem] leading-[1.1] text-navy lg:text-[3.5rem] font-bold">
            {title}
          </h1>
          <p className="mt-7 max-w-[36rem] text-[1.15rem] leading-[1.7] text-ink">{description}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            {BUTTONS.map((btn) => (
              <Button key={btn.id} to={btn.to} variant={btn.variant}>
                {t(btn.labelKey)}
              </Button>
            ))}
          </div>
        </div>

        <HeroImage {...data} />
      </Container>
    </section>
  );
};

export default HeroSection;
