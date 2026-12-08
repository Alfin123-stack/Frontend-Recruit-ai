import PageHero from "@/components/ui/PageHero";
export const metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy" } };
export default function Page() {
  return (
    <div className="bg-surface pt-[72px] text-ink">
      <PageHero title="Privacy" accent="Policy" sub="A summary of the data RecruitAI processes." />
      <article className="mx-auto max-w-[720px] space-y-6 px-6 pb-24 text-[16px] leading-[1.6] text-secondary-ink">
        <p className="rounded-[12px] bg-soft p-4 text-[14px]">Draft. This text should be reviewed by legal counsel before release.</p>
        <h2 className="text-[24px] font-medium text-ink">Data we process</h2>
        <p>Name, email, role (candidate or HR), PDF CV file, CV analysis results, application data, interview schedules, and company data for HR accounts.</p>
        <h2 className="text-[24px] font-medium text-ink">How your CV is processed (AI)</h2>
        <p>When you apply, your CV is uploaded to private storage and its text is read on our server. Before the text is sent to an AI model provider (Google Gemini, or Groq as a fallback), we remove emails, phone numbers, ID numbers and links. Names are not removed automatically; the model is told to ignore them.</p>
        <p>The AI produces a <strong>suggestion</strong> (CV quality and match scores with the reasons behind them). Scores are never the final decision: recruiters review applications and decide. We test the system for score differences caused by names or universities and for hidden instructions in CVs.</p>
        <h2 className="text-[24px] font-medium text-ink">Your rights</h2>
        <p>You can download a copy of your data and delete your account from <em>Profile → Security</em>. If an application was rejected, you can ask for a human review from the application page. Rejected applicants&apos; CV files are deleted automatically after a retention period (12 months by default).</p>
        <h2 className="text-[24px] font-medium text-ink">Who sees your CV</h2>
        <p>Only you and the HR team of the company you applied to. CV files are private and opened through short-lived links.</p>
        <h2 className="text-[24px] font-medium text-ink">Email</h2>
        <p>The system sends transactional emails such as offer letters, rejections, and onboarding.</p>
        <h2 className="text-[24px] font-medium text-ink">Contact</h2>
        <p>For data access, correction or deletion requests that you cannot do yourself, contact the RecruitAI team.</p>
      </article>
    </div>
  );
}
