import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import SEO from "../../../seo/SEO";
import { CAREER_JOB_SEO_BY_SLUG } from "../../../seo/careerJobSeo";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import JobPostingSchema from "../../../seo/schemas/JobPostingSchema";
import { CAREER_JOBS } from "../data/jobs";
import RelatedRoles from "./RelatedRoles";
import ClosedJobNotice from "./ClosedJobNotice";
import CareerApplyModal from "./CareerApplyModal";
import CareerApplySuccess from "./CareerApplySuccess";
import { finishCareerApplication } from "../utils/afterCareerApplySuccess";
import FAQSchema from "../../../seo/schemas/FAQSchema";
import { submitCareerApplication } from "../../../services/career";
import {
  applicationErrorMessage,
  validateOptionalResumeUrl,
} from "../utils/applyValidation";
import CareerApplyFormError from "./CareerApplyFormError";
import CareerMarketingOptIn from "./CareerMarketingOptIn";
import CareerJobAlertsStrip from "./CareerJobAlertsStrip";

type Props = { slug: string };

export default function CareerFreelancerJobPage({ slug }: Props) {
  const JOB = CAREER_JOBS[slug];
  const detail = JOB?.pageDetail;
  const seo = CAREER_JOB_SEO_BY_SLUG[slug];
  const navigate = useNavigate();

  if (!JOB || !detail || !seo) {
    return null;
  }

  const faqs = JOB.faqItems ?? [];
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [resume, setResume] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const closeApplyModal = () => {
    setSubmitted(false);
    setSubmitError("");
    setShowModal(false);
  };

  const handleApplyNow = () => {
    setSubmitted(false);
    setSubmitError("");
    if (JOB.status === "open") setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const sampleUrl = resume.trim();
    const note = message.trim();
    const sampleErr = validateOptionalResumeUrl(resume);
    if (sampleErr) {
      setSubmitError(sampleErr);
      return;
    }
    if (detail.requireRatesInMessage && !note) {
      setSubmitError("Please add your rates, scope, or availability in the message box.");
      return;
    }

    setSubmitError("");
    setIsSubmitting(true);

    try {
      const result = await submitCareerApplication({
        name,
        email,
        phone,
        resume: sampleUrl,
        message: note,
        jobSlug: slug,
        jobTitle: JOB.applicationJobTitle,
        marketingOptIn,
      });

      if (!result.success) {
        setSubmitError(applicationErrorMessage(result));
        return;
      }

      setName("");
      setPhone("");
      setEmail("");
      setResume("");
      setMessage("");
      setMarketingOptIn(false);
      finishCareerApplication(navigate, result, slug, JOB.applicationJobTitle);
    } catch (error) {
      console.error(error);
      setSubmitError("Network error. Check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <SEO {...seo} />
      <JobPostingSchema job={JOB} />
      <ClosedJobNotice job={JOB} />
      <FAQSchema faqs={faqs} />
      <Navigation />

      <section className="bg-gradient-to-br from-slate-950 via-violet-950 to-slate-900 pt-36 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="text-slate-300 text-sm mb-8">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link to="/careers" className="hover:text-white">
              Careers
            </Link>
            <span className="mx-2">/</span>
            <span>{detail.breadcrumbLabel}</span>
          </nav>

          <span className="inline-block px-4 py-2 rounded-full bg-green-500/20 text-green-300 text-sm font-medium mb-6">
            {detail.badge}
          </span>

          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
            {JOB.title.replace(detail.heroAccent, "").trim()}
            <span className="text-cyan-400">&nbsp;{detail.heroAccent}</span>
          </h1>

          <p className="text-xl text-slate-300 max-w-3xl">{detail.heroTagline}</p>
        </div>
      </section>

      <section className="-mt-12 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="text-slate-500 text-sm">Location</p>
                <h3 className="font-bold text-xl">{JOB.infoBar.location}</h3>
              </div>
              <div>
                <p className="text-slate-500 text-sm">Engagement</p>
                <h3 className="font-bold text-xl">{JOB.infoBar.jobType}</h3>
              </div>
              <div>
                <p className="text-slate-500 text-sm">Experience</p>
                <h3 className="font-bold text-xl">{JOB.infoBar.experience}</h3>
              </div>
              <div>
                <p className="text-slate-500 text-sm">Pay</p>
                <h3 className="font-bold text-xl">{JOB.infoBar.salary}</h3>
              </div>
              <button
                type="button"
                onClick={handleApplyNow}
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:scale-105 transition-all duration-300"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </section>

      <CareerJobAlertsStrip slug={slug} />

      <main className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <h2 className="text-3xl font-bold mb-4">Job Overview</h2>
                <div
                  className="text-slate-600 leading-8 prose prose-slate max-w-none"
                  dangerouslySetInnerHTML={{ __html: JOB.description }}
                />
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <h2 className="text-3xl font-bold mb-6">Responsibilities</h2>
                <ul className="space-y-4 text-slate-700">
                  {detail.responsibilities.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <h2 className="text-3xl font-bold mb-6">Requirements</h2>
                <ul className="space-y-4 text-slate-700">
                  {detail.requirements.map((item) => (
                    <li key={item}>✓ {item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-white rounded-3xl p-8 shadow-sm">
                <h2 className="text-3xl font-bold mb-6">How to apply</h2>
                <ol className="list-decimal pl-6 space-y-3 text-slate-700 leading-8">
                  {detail.howToApply.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              {faqs.length > 0 ? (
                <div className="bg-white rounded-3xl p-8 shadow-sm">
                  <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-4">
                    {faqs.map((faq, index) => {
                      const open = openFaq === index;
                      return (
                        <div key={faq.question} className="border rounded-2xl overflow-hidden">
                          <button
                            type="button"
                            className="w-full flex items-center justify-between p-5 text-left font-semibold hover:bg-slate-50 transition"
                            onClick={() => setOpenFaq(open ? null : index)}
                          >
                            <span>{faq.question}</span>
                            <span>{open ? "−" : "+"}</span>
                          </button>
                          {open && (
                            <div className="px-5 pb-5 text-slate-600">{faq.answer}</div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>

            <div>
              <div className="bg-white rounded-3xl p-8 shadow-sm sticky top-28">
                <h3 className="text-2xl font-bold mb-6">Why apply</h3>
                <ul className="space-y-4 text-slate-700">
                  {detail.whyApply.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={handleApplyNow}
                  className="mt-6 inline-flex items-center px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold hover:scale-105 transition"
                >
                  Apply Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <CareerApplyModal
        open={showModal}
        onClose={closeApplyModal}
        title={detail.applyModalTitle}
        description={detail.applyModalDescription}
        showYoutubeCard={!submitted}
      >
        {submitted ? (
          <CareerApplySuccess />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Phone (optional)</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                {detail.sampleFieldLabel ?? "Portfolio / sample link"}{" "}
                <span className="font-normal text-slate-500">(optional)</span>
              </label>
              <input
                type="text"
                value={resume}
                onChange={(e) => setResume(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3"
                placeholder="https://"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">
                {detail.requireRatesInMessage ? "Your charges & scope" : "Message"}{" "}
                {detail.requireRatesInMessage ? (
                  <span className="text-red-600">*</span>
                ) : (
                  <span className="font-normal text-slate-500">(optional)</span>
                )}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 resize-none"
                required={detail.requireRatesInMessage}
              />
            </div>
            <CareerMarketingOptIn
              checked={marketingOptIn}
              onChange={setMarketingOptIn}
              id={`${slug}-marketing-opt-in`}
            />
            <CareerApplyFormError message={submitError} />
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center rounded-2xl bg-blue-600 px-5 py-3.5 text-base font-semibold text-white transition hover:bg-blue-700 disabled:opacity-70"
            >
              Submit Application
            </button>
          </form>
        )}
      </CareerApplyModal>

      <section className="bg-slate-50 pb-20">
        <div className="max-w-6xl mx-auto px-6">
          <RelatedRoles slug={slug} />
        </div>
      </section>

      <Footer />
    </>
  );
}