import { Header, Footer } from "@/components/Chrome";
import { Stepper } from "@/components/Stepper";
import { WizardProvider } from "@/lib/wizard-store";

export default function CitaLayout({ children }: { children: React.ReactNode }) {
  return (
    <WizardProvider>
      <div className="flex min-h-screen flex-col">
        <Header />
        <Stepper />
        <main className="mx-auto w-full max-w-[1180px] flex-1 px-4 py-6 md:px-7 md:py-8">
          <div className="flex items-start">
            {/* Sidebar stepper is part of <Stepper /> on desktop */}
            <section className="min-w-0 max-w-[820px] flex-1 md:ml-60">
              {children}
            </section>
          </div>
        </main>
        <Footer />
      </div>
    </WizardProvider>
  );
}
