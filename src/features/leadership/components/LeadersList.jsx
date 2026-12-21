import Container from "../../../components/ui/Container";
import LeaderProfile from "./LeaderProfile";

/** All leaders, one under the other. */
const LeadersList = ({ people = [] }) => (
  <section className="py-14 lg:py-20">
    <Container>
      <div className="space-y-20">
        {people.map((person) => (
          <LeaderProfile key={person.id} {...person} />
        ))}
      </div>
    </Container>
  </section>
);

export default LeadersList;
