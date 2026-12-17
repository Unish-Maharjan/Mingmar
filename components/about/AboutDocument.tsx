import { FileText } from "lucide-react";
import Button from "@/components/ui/Button";

export default function AboutDocument() {
  return (
    <section
      aria-labelledby="about-pdf-heading"
      className="bg-[#FFF8E6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1460px] px-5 sm:px-8 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-4 text-center sm:grid-cols-3">
          <div className="hidden sm:block" />
          <div>
            <h2
              className="text-3xl font-bold uppercase text-[#1C1C1C] sm:text-4xl"
              id="about-pdf-heading"
            >
              Company Profile
            </h2>
            <p className="mt-2 text-sm text-[#666666] sm:text-base">
              View our full company overview and credentials.
            </p>
          </div>
          <div className="flex justify-center sm:justify-end">
            <Button
              className="px-5 py-2.5 text-sm"
              href="/pdf/about.pdf"
              rel="noreferrer"
              target="_blank"
            >
              <FileText aria-hidden="true" size={16} />
              Open PDF
            </Button>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-[#E5E5E5] bg-white shadow-sm">
          <iframe
            className="block h-[75vh] min-h-[540px] w-full"
            src="/pdf/about.pdf"
            title="Deutsch Mingmar Company Profile PDF"
          />
        </div>
      </div>
    </section>
  );
}
