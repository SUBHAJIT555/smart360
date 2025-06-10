import Footer from "../components/Footer";

const TermsAndConditions = () => {
  return (
    <>
      <div className="relative">
        <div
          className="absolute w-full h-[60vh] bg-fixed bg-center bg-cover -z-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1450101499163-c8848c66ca85?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80')`,
            backgroundAttachment: "fixed",
          }}
        />
        <div className="h-[60vh] flex items-center">
          <h1 className="text-6xl font-black tracking-tighter text-[#03534c] px-4">
            Terms and Conditions
          </h1>
        </div>

        <div className="termsandcondition max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h2 className="text-5xl font-thin tracking-tighter text-[#03534c] mb-8">
            Terms and Conditions
          </h2>
          <p className="text-lg text-[#03534c] mb-8">
            By accessing and using our website, you agree to comply with and be
            bound by these terms and conditions. If you do not agree with these
            terms, please do not use our website.
          </p>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          

          {/* Terms Sections */}
          <section id="use-license" className="mb-12">
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Use License
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              Permission is granted to temporarily download one copy of the
              materials (information or software) on Smart 360's website for
              personal, non-commercial transitory viewing only. This is the
              grant of a license, not a transfer of title, and under this
              license you may not:
            </p>
            <ul className="list-disc list-inside text-lg text-[#03534c] space-y-2 ml-4">
              <li>Modify or copy the materials</li>
              <li>Use the materials for any commercial purpose</li>
              <li>
                Attempt to decompile or reverse engineer any software contained
                on Smart 360's website
              </li>
              <li>
                Remove any copyright or other proprietary notations from the
                materials
              </li>
            </ul>
          </section>

          <section id="disclaimer" className="mb-12">
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Disclaimer
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              The materials on Smart 360's website are provided on an 'as is'
              basis. Smart 360 makes no warranties, expressed or implied, and
              hereby disclaims and negates all other warranties including,
              without limitation, implied warranties or conditions of
              merchantability, fitness for a particular purpose, or
              non-infringement of intellectual property or other violation of
              rights.
            </p>
          </section>

          <section id="limitations" className="mb-12">
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Limitations
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              In no event shall Smart 360 or its suppliers be liable for any
              damages (including, without limitation, damages for loss of data
              or profit, or due to business interruption) arising out of the use
              or inability to use the materials on Smart 360's website.
            </p>
          </section>

          <section id="privacy" className="mb-12">
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Privacy Policy
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              Your privacy is important to us. It is Smart 360's policy to
              respect your privacy regarding any information we may collect
              while operating our website. We only ask for personal information
              when we truly need it to provide a service to you. We collect it
              by fair and lawful means, with your knowledge and consent.
            </p>
          </section>

          <section id="revisions" className="mb-12">
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Revisions and Errata
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              The materials appearing on Smart 360's website could include
              technical, typographical, or photographic errors. Smart 360 does
              not warrant that any of the materials on its website are accurate,
              complete or current. Smart 360 may make changes to the materials
              contained on its website at any time without notice.
            </p>
          </section>

          <section id="governing-law" className="mb-12">
            <h3 className="text-3xl font-thin tracking-tighter text-[#03534c] mb-4">
              Governing Law
            </h3>
            <p className="text-lg text-[#03534c] mb-4">
              These terms and conditions are governed by and construed in
              accordance with the laws of United Arab Emirates and you
              irrevocably submit to the exclusive jurisdiction of the courts in
              that location.
            </p>
          </section>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#CDEA68]"></span>
            <p className="text-lg text-[#03534c]">By accessing this website, you agree to be bound by these terms and conditions.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#CDEA68]"></span>
            <p className="text-lg text-[#03534c]">All content on this site is protected by copyright and intellectual property laws.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#CDEA68]"></span>
            <p className="text-lg text-[#03534c]">We reserve the right to modify these terms at any time without prior notice.</p>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#CDEA68]"></span>
            <p className="text-lg text-[#03534c]">Your continued use of the site constitutes acceptance of any changes to these terms.</p>
          </div>
        </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default TermsAndConditions;
