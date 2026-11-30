import { Lede } from "@/features/docs/components/DocBlocks";
import { ReleaseNotesDocs } from "@/features/docs/components/UpdatesDocs";

export default function ReleaseNotesPage() {
  return (
    <>
      <Lede>What is in each release of the Eury desktop app.</Lede>
      <ReleaseNotesDocs />
    </>
  );
}
