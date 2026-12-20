import { useState } from "react";
import Container from "../../../components/ui/Container";
import SectorFilter from "./SectorFilter";
import CompanyCard from "./CompanyCard";

/** Sector filter + grid of company cards. Clicking a sector shows only its companies. */
const CompaniesDirectory = ({ sectors = [], companies = [] }) => {
  const [activeSector, setActiveSector] = useState(null); // null = All

  const visible = activeSector === null ? companies : companies.filter((c) => c.sectorId === activeSector);

  return (
    <section className="pb-16 lg:pb-20">
      <Container>
        <SectorFilter sectors={sectors} active={activeSector} onChange={setActiveSector} />

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {visible.map((company) => (
            <CompanyCard key={company.id} {...company} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default CompaniesDirectory;
