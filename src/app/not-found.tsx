import Link from "next/link";
import { PageContainer } from "@/components/PageContainer";

export default function NotFound() {
  return (
    <PageContainer title="Page not found" intro="Sorry, we couldn't find that page.">
      <Link href="/" className="underline">
        Back to the homepage
      </Link>
    </PageContainer>
  );
}
