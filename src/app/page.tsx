import { ContactFooter } from "@/components/ContactFooter";
import { CredentialsRow } from "@/components/CredentialsRow";
import { EditorialHero } from "@/components/EditorialHero";
import { JourneyAndTools } from "@/components/JourneyAndTools";
import { SelectedProjects } from "@/components/SelectedProjects";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070707] px-0 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-[1140px] border-x border-[#1F1F1F] bg-[#070707]">
        <EditorialHero />
        <SelectedProjects />
        <JourneyAndTools />
        <CredentialsRow />
        <ContactFooter />
      </div>
    </main>
  );
}
