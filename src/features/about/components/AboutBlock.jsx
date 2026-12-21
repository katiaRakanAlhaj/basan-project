/** Title + paragraphs. Used for Our Story, Our Mission and Our Vision. */
const AboutBlock = ({ data }) => {
  if (!data) return null;
  const { title, paragraphs = [] } = data;

  return (
    <div>
      <h2 className="font-serif lg:text-[2.2rem] text-[1.5rem] leading-[1.2] text-navy font-bold">{title}</h2>
      <div className="mt-4 space-y-4">
        {paragraphs.map((p, i) => (
          <p key={i} className="text-[1.15rem] leading-[1.7] text-navy">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
};

export default AboutBlock;
