export function About() {
    return (
        <section id="about" className="mb-20 scroll-mt-28 md:mb-24 lg:mb-28 lg:scroll-mt-24">
            <div className="sticky top-16 z-20 -mx-6 mb-6 w-screen bg-slate-900/75 px-6 py-4 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
                    About
                </h2>
            </div>
            <div className="space-y-4 text-slate-400 leading-relaxed">
                {/* <p>These days I build AI-powered software products.</p> */}
                <p>I focus on overlooked markets: problems that are real, but too niche or inconvenient for most companies to chase. What others ignore, I turn into something valuable.</p>
                <p className="leading-7">
                    Stack:{" "}
                    <span className="font-semibold text-slate-300">
                        Next.js + TypeScript · Node.js · React Native · PostgreSQL · MongoDB · Supabase
                    </span>
                </p>
            </div>
        </section>
    );
}
