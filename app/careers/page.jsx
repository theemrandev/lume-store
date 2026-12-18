"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEPARTMENTS = ["All", "Design", "Engineering", "Operations", "Customer Care"];

const studioBenefits = [
  {
    title: "Flexible rhythm",
    body: "Hybrid studio days in Copenhagen and remote-friendly collaboration across European and international time zones.",
  },
  {
    title: "Focused ownership",
    body: "Small teams mean clear decisions, thoughtful craft, and direct visibility into how every detail ships.",
  },
  {
    title: "Product allowance",
    body: "Seasonal credit to test and live with the everyday pieces we design, improve, and support.",
  },
];

const openRoles = [
  {
    id: "senior-product-designer",
    title: "Senior Product Designer",
    department: "Design",
    location: "Copenhagen / Hybrid",
    type: "Full-time",
    summary:
      "Lead silhouette refinement, material sampling, and cohesive styling direction across bags and everyday accessories.",
  },
  {
    id: "frontend-engineer",
    title: "Frontend Engineer (Next.js)",
    department: "Engineering",
    location: "Remote",
    type: "Full-time",
    summary:
      "Build fast, accessible storefront experiences across catalog discovery, product detail flows, and checkout.",
  },
  {
    id: "supply-chain-coordinator",
    title: "Operations & Fulfillment Coordinator",
    department: "Operations",
    location: "Copenhagen",
    type: "Full-time",
    summary:
      "Coordinate studio dispatch schedules, carrier tracking updates, and packaging quality across standard and express orders.",
  },
  {
    id: "customer-care-specialist",
    title: "Customer Care Specialist",
    department: "Customer Care",
    location: "Remote",
    type: "Part-time",
    summary:
      "Help customers with sizing advice, 30-day returns, warranty requests, and warm email support across Mon–Sun hours.",
  },
];

export default function CareersPage() {
  const [activeDepartment, setActiveDepartment] = useState("All");
  const [selectedRole, setSelectedRole] = useState(null);
  const [applicantName, setApplicantName] = useState("");
  const [applicantEmail, setApplicantEmail] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [note, setNote] = useState("");
  const [formError, setFormError] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const visibleRoles =
    activeDepartment === "All"
      ? openRoles
      : openRoles.filter((role) => role.department === activeDepartment);

  useEffect(() => {
    if (!selectedRole) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedRole(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedRole]);

  const openModal = (role) => {
    setSelectedRole(role);
    setApplicantName("");
    setApplicantEmail("");
    setPortfolioUrl("");
    setNote("");
    setFormError("");
    setSubmitted(null);
  };

  const closeModal = () => {
    setSelectedRole(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = applicantName.trim();
    const cleanEmail = applicantEmail.trim();
    const cleanNote = note.trim();

    if (!cleanName) {
      setFormError("Please enter your full name.");
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    if (cleanNote.length < 10) {
      setFormError("Please share a short note about your experience (min 10 characters).");
      return;
    }

    setFormError("");
    const suffix = String(Date.now()).slice(-4);
    setSubmitted({
      referenceId: `APP-${suffix}`,
      roleTitle: selectedRole.title,
      name: cleanName,
      email: cleanEmail,
      portfolioUrl: portfolioUrl.trim(),
    });
  };

  return (
    <section className="w-full pt-8 pb-20 sm:pt-10">
      <div className="max-w-340 mx-auto px-4 sm:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-[13px] text-[#767676] mb-4"
        >
          <Link href="/" className="hover:text-[#111111] transition">
            Home
          </Link>
          <span>/</span>
          <Link href="/about" className="hover:text-[#111111] transition">
            About lumé
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-medium">Careers</span>
        </nav>

        {/* Page Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-2">
              Join the studio
            </span>
            <h1 className="font-serif font-normal text-[44px] sm:text-[56px] leading-[1.02] tracking-tight text-[#111111] mb-2">
              Build with <span className="italic font-normal">lumé</span>
            </h1>
            <p className="text-xs sm:text-sm text-[#767676] max-w-125">
              We&apos;re a small Copenhagen-rooted team focused on calm design,
              reliable software, and thoughtful customer care.
            </p>
          </div>

          <span className="inline-flex items-center self-start sm:self-auto bg-[#F4F1EB] text-[#111111] text-[10px] font-semibold uppercase tracking-[0.12em] px-3.5 py-2 rounded-full">
            Demo preview
          </span>
        </div>

        {/* Culture / Benefits Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {studioBenefits.map((benefit, idx) => (
            <div
              key={benefit.title}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-black/5"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#C8F542] text-[#111111] text-xs font-semibold mb-4">
                0{idx + 1}
              </span>
              <h2 className="text-base font-semibold text-[#111111] mb-2">
                {benefit.title}
              </h2>
              <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed">
                {benefit.body}
              </p>
            </div>
          ))}
        </div>

        {/* Department Filter + Roles */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h2 className="font-serif font-normal text-[36px] sm:text-[42px] leading-none tracking-tight text-[#111111]">
            Open <span className="italic font-normal">roles</span>
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            {DEPARTMENTS.map((dept) => {
              const isActive = activeDepartment === dept;
              return (
                <button
                  key={dept}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveDepartment(dept)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                    isActive
                      ? "bg-[#111111] text-white"
                      : "bg-white text-[#111111] border border-black/10 hover:bg-[#F4F2ED]"
                  }`}
                >
                  {dept}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4 mb-12">
          {visibleRoles.map((role) => (
            <div
              key={role.id}
              className="bg-white rounded-3xl border border-black/5 p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
            >
              <div className="space-y-2 max-w-175">
                <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#767676]">
                  <span className="bg-[#F4F1EB] text-[#111111] font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded-full text-[10px]">
                    {role.department}
                  </span>
                  <span>{role.location}</span>
                  <span>&middot;</span>
                  <span>{role.type}</span>
                </div>
                <h3 className="font-serif font-normal text-2xl sm:text-[28px] leading-tight text-[#111111]">
                  {role.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed">
                  {role.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => openModal(role)}
                className="inline-flex items-center justify-center self-start lg:self-auto bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition cursor-pointer shrink-0"
              >
                Apply now
              </button>
            </div>
          ))}
        </div>

        {/* Open Application CTA */}
        <div className="bg-[#111111] text-white rounded-[28px] p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-130">
            <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C8F542] mb-2">
              Spontaneous applications
            </span>
            <h2 className="font-serif font-normal text-3xl sm:text-4xl leading-tight mb-2">
              Don&apos;t see your{" "}
              <span className="italic font-normal">role</span>?
            </h2>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
              Send your portfolio or a short introduction to hello@lume.store—we
              always like hearing from thoughtful builders and designers.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:hello@lume.store?subject=Open%20Application%20%E2%80%94%20lum%C3%A9"
              className="inline-flex items-center justify-center bg-[#C8F542] hover:bg-[#bceb34] text-[#111111] text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition"
            >
              Email hello@lume.store
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition"
            >
              Contact form
            </Link>
          </div>
        </div>
      </div>

      {/* Application Modal */}
      {selectedRole && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-modal-title"
          onClick={closeModal}
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FAF9F6] rounded-[28px] w-full max-w-140 max-h-[90vh] overflow-y-auto p-6 sm:p-8 border border-black/10 shadow-xl"
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <span className="block text-[10px] font-semibold uppercase tracking-[0.14em] text-[#767676] mb-1.5">
                  {selectedRole.department} &middot; {selectedRole.location}
                </span>
                <h2
                  id="career-modal-title"
                  className="font-serif font-normal text-3xl leading-tight text-[#111111]"
                >
                  {selectedRole.title}
                </h2>
              </div>

              <button
                type="button"
                aria-label="Close application modal"
                onClick={closeModal}
                className="w-9 h-9 rounded-full bg-white border border-black/10 text-[#111111] flex items-center justify-center hover:bg-[#F4F2ED] transition cursor-pointer shrink-0"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {submitted ? (
              <div className="bg-white rounded-[22px] border border-black/5 p-6 space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-[#C8F542] text-[#111111] text-sm font-bold flex items-center justify-center shrink-0">
                    &#10003;
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#111111]">
                      Application drafted ({submitted.referenceId})
                    </p>
                    <p className="text-xs text-[#767676]">
                      Demo mode — no application email has been sent yet.
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[#555555] leading-relaxed">
                  Summary ready for <strong>{submitted.roleTitle}</strong> under{" "}
                  <strong>{submitted.name}</strong> ({submitted.email}).
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-6 py-2.5 rounded-full transition cursor-pointer"
                >
                  Back to open roles
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <p className="text-xs text-[#767676] leading-relaxed">
                  Backend submissions aren&apos;t connected yet. Fill in the
                  form below to preview your application draft.
                </p>

                <div>
                  <label
                    htmlFor="career-name"
                    className="block text-xs font-semibold text-[#111111] mb-1.5"
                  >
                    Full name <span className="text-[#E25555]">*</span>
                  </label>
                  <input
                    id="career-name"
                    type="text"
                    value={applicantName}
                    onChange={(e) => {
                      setApplicantName(e.target.value);
                      if (formError) setFormError("");
                    }}
                    placeholder="Your name"
                    className="w-full bg-white border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="career-email"
                    className="block text-xs font-semibold text-[#111111] mb-1.5"
                  >
                    Email address <span className="text-[#E25555]">*</span>
                  </label>
                  <input
                    id="career-email"
                    type="email"
                    value={applicantEmail}
                    onChange={(e) => {
                      setApplicantEmail(e.target.value);
                      if (formError) setFormError("");
                    }}
                    placeholder="you@example.com"
                    className="w-full bg-white border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="career-portfolio"
                    className="block text-xs font-semibold text-[#111111] mb-1.5"
                  >
                    Portfolio or LinkedIn URL (optional)
                  </label>
                  <input
                    id="career-portfolio"
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://"
                    className="w-full bg-white border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="career-note"
                    className="block text-xs font-semibold text-[#111111] mb-1.5"
                  >
                    Short introduction <span className="text-[#E25555]">*</span>
                  </label>
                  <textarea
                    id="career-note"
                    rows={4}
                    value={note}
                    onChange={(e) => {
                      setNote(e.target.value);
                      if (formError) setFormError("");
                    }}
                    placeholder="Tell us a bit about your work and why this role stood out..."
                    className="w-full bg-white border border-black/10 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#111111] outline-none focus:border-[#111111] transition"
                  />
                </div>

                {formError && (
                  <p className="text-xs font-medium text-[#E25555]">
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="bg-[#111111] hover:bg-black/85 text-white text-xs sm:text-sm font-medium px-6 py-3 rounded-full transition cursor-pointer"
                  >
                    Preview application
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="text-xs sm:text-sm font-medium text-[#555555] hover:text-[#111111] transition cursor-pointer px-2"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}