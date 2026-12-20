import ToConfirm from "./ToConfirm";

/**
 * List of points: [{ id, text, toConfirm? }]
 * `toConfirm: true` adds a "[To Confirm]" badge after the text.
 */
const BulletList = ({ points = [], className = "" }) => (
  <ul className={`list-disc space-y-2 ps-5 marker:text-navy ${className}`}>
    {points.map((point) => (
      <li key={point.id} className="text-[0.95rem] leading-[1.6] text-navy">
        {point.text}
        {point.toConfirm && <ToConfirm className="ms-1.5" />}
      </li>
    ))}
  </ul>
);

export default BulletList;
