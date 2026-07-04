import PageShell from "../PageShell";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";

export default function SiteLayout({
  pageId,
  title,
  description,
  topbarLeft,
  topbarRight,
  hideTopbar,
  children,
}) {
  return (
    <PageShell pageId={pageId} title={title} description={description}>
      <div>
        <SiteHeader topbarLeft={topbarLeft} topbarRight={topbarRight} hideTopbar={hideTopbar} />
        <main>{children}</main>
        <SiteFooter />
      </div>
    </PageShell>
  );
}
