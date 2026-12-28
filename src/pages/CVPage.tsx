const CV_DOC_URL =
  "https://docs.google.com/document/d/1IU-9803P_xUI0bHIP6cHU12OuW3IvIZZCZdJLITorUI";

export default function CVPage() {
  return (
    <>
      <header className="page-header container" data-reveal="fade-up">
        <p className="eyebrow">CV</p>
        <h1>Joy Omowaye</h1>
        <a
          href={`${CV_DOC_URL}/export?format=pdf`}
          className="btn mt-4 min-h-11 text-center focus-visible:outline-2 focus-visible:outline-offset-4"
          target="_blank"
          rel="noopener"
        >
          Download CV (PDF)
        </a>
      </header>

      <div className="container pb-12">
        <iframe
          src={`${CV_DOC_URL}/preview`}
          title="Joy Omowaye CV"
          className="mx-auto block h-[80vh] w-full max-w-[900px] rounded-xl border-0 bg-white md:h-[1150px]"
        />
      </div>
    </>
  );
}
