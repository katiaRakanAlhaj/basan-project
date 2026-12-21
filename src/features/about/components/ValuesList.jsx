/** "Values" title + list of { title, text } shown as "Integrity: We build on..." */
const ValuesList = ({ data }) => {
  if (!data) return null;
  const { title, items = [] } = data;

  return (
    <div>
      <h2 className="font-serif font-bold lg:text-[2.2rem] text-[1.5rem] leading-[1.2] text-navy">{title}</h2>
      <ul className="mt-4 space-y-4">
        {items.map((value) => (
          <li key={value.id} className="text-[1.15rem] leading-[1.6] text-navy">
            <strong className="font-semibold">{value.title}:</strong> {value.text}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ValuesList;
