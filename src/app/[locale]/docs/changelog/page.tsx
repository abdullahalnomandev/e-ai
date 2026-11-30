import { Lede } from "@/features/docs/components/DocBlocks";
import { ChangelogDocs } from "@/features/docs/components/UpdatesDocs";

export default function ChangelogPage() {
  return (
    <>
      <Lede>A running record of what changed in Eury, newest first.</Lede>
      <ChangelogDocs />
    </>
  );
}
