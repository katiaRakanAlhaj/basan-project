import Container from "../../../components/ui/Container";
import SectorRow from "./SectorRow";

const SectorsList = ({ sectors = [] }) => (
  <section className="pb-10 pt-4">
    <Container>
      <ul>
        {sectors.map((sector) => (
          <SectorRow key={sector.id} {...sector} />
        ))}
      </ul>
    </Container>
  </section>
);

export default SectorsList;
