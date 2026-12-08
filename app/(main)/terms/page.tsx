import PageHero from "@/components/ui/PageHero";
export const metadata = { title: "Terms and Conditions", alternates: { canonical: "/terms" } };
export default function Page() {
  return (
    <div className="bg-surface pt-[72px] text-ink">
      <PageHero title="Terms and" accent="Conditions" sub="The basic rules for using RecruitAI." />
      <article className="mx-auto max-w-[720px] space-y-6 px-6 pb-24 text-[16px] leading-[1.6] text-secondary-ink">
        <p className="rounded-[12px] bg-soft p-4 text-[14px]">Draft. This text should be reviewed by legal counsel before release.</p>
        <h2 className="text-[24px] font-medium text-ink">Use of the service</h2>
        <p>You are responsible for the accuracy of the data and CV you upload. AI analysis results are suggestions, not a guarantee of selection outcomes.</p>
        <h2 className="text-[24px] font-medium text-ink">Account</h2>
        <p>Candidate and HR accounts have different access rights. Keep your account credentials confidential.</p>
        <h2 className="text-[24px] font-medium text-ink">Hiring decisions</h2>
        <p>Final decisions always rest with the company’s HR team, not the system.</p>
      </article>
    </div>
  );
}
