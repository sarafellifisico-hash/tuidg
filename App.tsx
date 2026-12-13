import React, { useEffect, useState } from "react";
import { ArrowUp, BookOpen, Minus, Plus } from "lucide-react";
import fig3 from "container:///mnt/data/src/assets/9c43b270d0be9d18-image_20261213_103252_1.webp";
import fig4 from "container:///mnt/data/src/assets/ab32ce54e41d813f-image_20261213_103252.webp";
import fig5 from "container:///mnt/data/src/assets/88ee332ecdb1a8ca-image_20261213_103253.webp";
import fig6 from "container:///mnt/data/src/assets/4787875c584218f3-image_20261213_103253_1.webp";
import fig7 from "container:///mnt/data/src/assets/194fa65af51b3965-image_20261213_103256.webp";

const shellStyle: React.CSSProperties = { boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" };

const contents = [
  ["abstract", "Abstract", "2"],
  ["chapter-1", "1 · Introduction", "3"],
  ["chapter-2", "2 · Optical Fundamentals", "4"],
  ["chapter-3", "3 · Processor Architecture", "6"],
  ["chapter-4", "4 · The Optical Transistor: The Gate", "8"],
  ["chapter-5", "5 · The Brick: Gate Material", "10"],
  ["chapter-6", "6 · Fabrication", "11"],
  ["chapter-7", "7 · Performance", "12"],
  ["chapter-8", "8 · Challenges", "14"],
  ["chapter-9", "9 · Roadmap", "15"],
  ["conclusion", "Conclusion", "16"],
];

function ChapterHeading({ number, title, id }: { number: string; title: string; id: string }) {
  return (
    <div id={id} className="scroll-mt-28 border-b-2 border-[var(--navy)] pb-4 pt-12">
      <p className="font-sans-thesis text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Chapter {number}</p>
      <h2 className="mt-2 text-[clamp(1.75rem,5vw,2.75rem)] font-semibold leading-[1.08] text-[var(--navy)]">{title}</h2>
    </div>
  );
}

function Figure({ src, alt, number, caption, detail }: { src: string; alt: string; number: string; caption: string; detail: string }) {
  return (
    <figure className="my-8">
      <div className="figure-frame overflow-hidden">
        <img src={src} alt={alt} className="max-h-[560px] w-full object-cover" />
      </div>
      <figcaption className="mt-3 border-b border-[var(--line)] pb-3 text-[0.98rem] leading-relaxed text-[var(--ink-soft)]">
        <span className="font-sans-thesis font-semibold text-[var(--ink)]">{number}.</span> <span className="font-semibold text-[var(--ink)]">{caption}</span> {detail}
      </figcaption>
    </figure>
  );
}

function App() {
  const [scale, setScale] = useState(1);
  const [progress, setProgress] = useState(0);
  const [showToc, setShowToc] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const changeScale = (delta: number) => setScale((s) => Math.min(1.18, Math.max(0.9, +(s + delta).toFixed(2))));

  return (
    <div data-safe-area-inset-root style={shellStyle} className="min-h-screen bg-[#e9e6dd] text-[var(--ink)]">
      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-30 border-b border-[#cbd0d5] bg-[#fbfaf6]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#cover" className="top-link flex items-center gap-2 text-[var(--navy)]">
            <BookOpen size={18} aria-hidden="true" />
            <span className="font-sans-thesis text-[12px] font-semibold uppercase tracking-[0.16em]">WDM Photonic Processor</span>
          </a>
          <nav aria-label="Document navigation" className="flex flex-wrap items-center gap-1">
            <button onClick={() => setShowToc((v) => !v)} className="rounded border border-[var(--line)] px-3 py-2 text-[12px] font-semibold" aria-expanded={showToc}>Contents</button>
            <a href="#abstract" className="top-link hidden rounded px-2 py-2 text-[12px] font-semibold sm:block">Abstract</a>
            <a href="#chapter-3" className="top-link hidden rounded px-2 py-2 text-[12px] font-semibold md:block">Architecture</a>
            <a href="#chapter-7" className="top-link hidden rounded px-2 py-2 text-[12px] font-semibold md:block">Performance</a>
            <div className="ml-1 flex items-center rounded border border-[var(--line)]" aria-label="Text size">
              <button onClick={() => changeScale(-0.06)} className="flex items-center gap-1 px-2 py-2 text-[12px] font-semibold" aria-label="Decrease text size"><Minus size={14} /> A</button>
              <span className="border-x border-[var(--line)] px-2 py-2 text-[12px] tabular-nums">{Math.round(scale * 100)}%</span>
              <button onClick={() => changeScale(0.06)} className="flex items-center gap-1 px-2 py-2 text-[12px] font-semibold" aria-label="Increase text size">A <Plus size={14} /></button>
            </div>
          </nav>
        </div>
        <div className="h-[3px] bg-[#e4e0d5]"><div className="h-full bg-[var(--gold)] transition-[width] duration-150" style={{ width: `${progress}%` }} /></div>
        {showToc && (
          <div className="border-t border-[var(--line)] bg-[#fbfaf6]">
            <div className="mx-auto grid max-w-[1160px] gap-1 px-4 py-4 sm:grid-cols-2 sm:px-6">
              {contents.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setShowToc(false)} className="toc-link rounded px-2 py-2 text-[15px]">{label}</a>)}
            </div>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-[1160px] px-3 pb-10 sm:px-6">
        {/* COVER */}
        <section id="cover" className="mt-4 overflow-hidden bg-[var(--navy)] text-white shadow-xl">
          <div className="px-5 pb-10 pt-12 sm:px-12 sm:pb-14 sm:pt-16 lg:px-20">
            <div className="flex items-center justify-between gap-4">
              <p className="font-sans-thesis text-[11px] font-semibold uppercase tracking-[0.26em] text-[#eadfc0]">Conceptual Architecture Work</p>
              <p className="font-sans-thesis text-[11px] uppercase tracking-[0.18em] text-white/70">December 2026</p>
            </div>
            <div className="gold-rule mt-6 w-24" />
            <p className="mt-8 font-sans-thesis text-[12px] font-semibold uppercase tracking-[0.24em] text-white/70">Technical Work</p>
            <h1 className="mt-4 max-w-[900px] text-[clamp(2.6rem,8vw,5.4rem)] font-semibold leading-[0.95] tracking-[-0.025em]">WDM Photonic Processor with Nonlinear Gate</h1>
            <p className="mt-7 max-w-[760px] text-[clamp(1.25rem,3.4vw,1.85rem)] leading-snug text-[#eadfc0]">96 colors of light, one single chip, parallel processing by wavelength.</p>
            <div className="mt-12 grid gap-8 border-t border-white/20 pt-7 sm:grid-cols-3">
              <div><p className="font-sans-thesis text-[11px] uppercase tracking-[0.18em] text-white/60">Author</p><p className="mt-2 text-xl font-semibold">Anonymous</p></div>
              <div><p className="font-sans-thesis text-[11px] uppercase tracking-[0.18em] text-white/60">Date</p><p className="mt-2 text-xl font-semibold">December 2026</p></div>
              <div><p className="font-sans-thesis text-[11px] uppercase tracking-[0.18em] text-white/60">Document type</p><p className="mt-2 text-xl font-semibold">Architecture proposal</p></div>
            </div>
          </div>
          <div className="cover-note mx-5 mb-8 px-5 py-4 sm:mx-12 sm:px-6 lg:mx-20">
            <p className="text-[15px] leading-relaxed text-white/85"><span className="font-sans-thesis font-semibold text-white">Note.</span> Conceptual architecture work, not a patent or peer reviewed paper.</p>
          </div>
        </section>

        <div className="bg-[var(--paper)] shadow-lg">
          {/* COVER LETTER */}
          <section id="letter" className="px-5 py-10 sm:px-10 lg:px-16">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
              <p className="font-sans-thesis text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Cover letter</p>
              <p className="font-sans-thesis text-[12px] text-[var(--ink-soft)]">December 2026</p>
            </div>
            <h2 className="mt-6 text-[clamp(1.55rem,4vw,2.2rem)] font-semibold text-[var(--navy)]">For evaluation by a research team</h2>
            <div className="mt-6 max-w-[820px] space-y-4 text-[1.08rem] leading-relaxed">
              <p>Dear Research Team,</p>
              <p>I submit this conceptual architecture for evaluation and open technical discussion.</p>
              <p>The proposal combines wavelength-division multiplexing with a nonlinear optical gate for parallel photonic processing.</p>
              <p>I welcome critical review, modelling, and experimental collaboration on the architecture and its material choices.</p>
              <p>Respectfully, <br /><span className="font-semibold">Anonymous</span></p>
            </div>
          </section>

          {/* TOC */}
          <section id="contents" className="border-t border-[var(--line)] px-5 py-10 sm:px-10 lg:px-16">
            <p className="font-sans-thesis text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Contents</p>
            <h2 className="mt-2 text-3xl font-semibold text-[var(--navy)]">Table of Contents</h2>
            <nav aria-label="Table of contents" className="mt-6 border-t border-[var(--ink)]">
              {contents.map(([id, label, page]) => (
                <a key={id} href={`#${id}`} className="toc-link flex items-baseline justify-between gap-4 border-b border-[var(--line)] py-3">
                  <span className="text-[1.08rem]">{label}</span>
                  <span className="font-sans-thesis text-sm text-[var(--ink-soft)]">{page}</span>
                </a>
              ))}
            </nav>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="border border-[var(--line)] p-4"><p className="font-sans-thesis text-2xl font-semibold text-[var(--navy)]">96</p><p className="mt-1 text-sm text-[var(--ink-soft)]">Wavelength channels in the full architecture</p></div>
              <div className="border border-[var(--line)] p-4"><p className="font-sans-thesis text-2xl font-semibold text-[var(--navy)]">5</p><p className="mt-1 text-sm text-[var(--ink-soft)]">Numbered figures from architecture to fabrication</p></div>
              <div className="border border-[var(--line)] p-4"><p className="font-sans-thesis text-2xl font-semibold text-[var(--navy)]">4</p><p className="mt-1 text-sm text-[var(--ink-soft)]">Development phases from prototype to product</p></div>
            </div>
          </section>

          <div className="px-5 pb-12 sm:px-10 lg:px-16" style={{ fontSize: `${scale}rem` }}>
            {/* ABSTRACT */}
            <section id="abstract" className="border-t-2 border-[var(--navy)] pt-10">
              <p className="font-sans-thesis text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Abstract</p>
              <h2 className="mt-2 text-[clamp(1.75rem,5vw,2.6rem)] font-semibold text-[var(--navy)]">Light as the working medium of computation</h2>
              <div className="thesis-body mt-6 max-w-[860px] text-[1.12rem]">
                <p>This work proposes a processor that replaces copper traces with optical waveguides and the electronic transistor with a nonlinear optical gate. Data remain in the optical domain for the operations where light has a structural advantage: transport without resistive loss, and parallel processing through wavelength-division multiplexing (WDM). The architecture uses 12 to 96 distinct colors of light. Each color carries an independent data stream through the same waveguide and the same processing structure.</p>
                <p>The central claim is therefore not that light is faster in an abstract sense. It is that one photonic step can contain 12 to 96 packets of operations in parallel. A single chip can behave, in this limited but important sense, as 12 to 96 virtual processors working in the same physical space. The proposal is most suitable for dense, regular computation, especially matrix operations in artificial-intelligence inference. It is not presented as a universal replacement for general-purpose electronic logic.</p>
              </div>
              <div className="callout mt-5 px-4 py-4 text-[1.02rem]"><strong className="font-sans-thesis">Working hypothesis.</strong> If wavelength parallelism, a cascadable nonlinear gate, and manufacturable photonics can be combined, a photonic processor can deliver a large gain in throughput and energy per operation for matrix-heavy workloads.</div>
            </section>

            {/* CHAPTER 1 */}
            <section>
              <ChapterHeading number="1" title="Introduction" id="chapter-1" />
              <div className="thesis-body mt-6 max-w-[860px] text-[1.12rem]">
                <p>Electronic processors have advanced through decades of transistor scaling, architectural innovation, and manufacturing discipline. That path is now constrained by physics and by economics. Smaller transistors no longer reduce energy per operation at the historical rate. Interconnects consume a large share of power. Heat limits how much work can be packed into a small volume.</p>
                <p>The energy problem is inseparable from the communication problem. In a modern processor, moving data often costs more energy than computing with it. Copper traces have resistance. Resistance produces heat. Heat forces the designer to leave parts of the chip idle, to lower voltage and frequency, or to spend area and power on cooling. These are not temporary engineering details. They follow from the properties of electrons in metal.</p>
                <p>The end of simple transistor scaling does not mean the end of progress. It means progress must come from architecture, materials, and new physical carriers. Light is a logical candidate. A photon in a transparent waveguide does not experience resistive loss in the way an electron in copper does. Different wavelengths can share one waveguide without exchanging information in the linear regime. Optical interference can perform a summation without a transistor switching.</p>
                <h3 className="mt-7 text-[1.45rem] font-semibold text-[var(--navy)]">The clock is a metronome, not one operation</h3>
                <p>A common misunderstanding should be removed at the start. A processor clock is not a count of operations. It is a metronome that coordinates the movement of data and the timing of stages. Modern electronic processors already perform many operations in parallel within one cycle.</p>
                <p>Pipelining divides work into stages. Superscalar execution issues several instructions at once. Vector units apply one instruction to many data elements. A single clock cycle can therefore contain a packet of parallel operations. The photonic processor proposed here extends the same idea through another dimension: wavelength. The clock still coordinates the system. The number of independent operations per step grows because many colors operate at once.</p>
                <p>The thesis is organized as follows. Chapter 2 states the optical fundamentals. Chapter 3 presents the architecture. Chapter 4 defines the nonlinear gate. Chapter 5 compares gate materials. Chapter 6 addresses fabrication. Chapter 7 quantifies performance. Chapters 8 and 9 discuss challenges and a development roadmap.</p>
              </div>
            </section>

            {/* CHAPTER 2 */}
            <section>
              <ChapterHeading number="2" title="Optical Fundamentals" id="chapter-2" />
              <div className="thesis-body mt-6 max-w-[860px] text-[1.12rem]">
                <p>The proposal rests on a small set of optical facts. They determine which materials can be used, which wavelengths are practical, and why a nonlinear process is necessary for logic.</p>
                <h3 className="mt-6 text-[1.45rem] font-semibold text-[var(--navy)]">Photon energy</h3>
                <p>The energy of a photon depends on its wavelength:</p>
                <div className="equation my-5 px-5 py-4 text-center font-mono-thesis text-[1.15rem]">E = h · c / λ</div>
                <p>Here <em>h</em> is Planck’s constant, <em>c</em> is the speed of light, and λ is wavelength. Shorter wavelength means higher photon energy. A useful numerical form is E (eV) ≈ 1240 / λ (nm).</p>
                <div className="my-5 overflow-x-auto"><table className="w-full min-w-[520px] text-left text-[1rem]"><thead><tr><th className="px-4 py-3">Wavelength</th><th className="px-4 py-3">Photon energy</th><th className="px-4 py-3">Interpretation</th></tr></thead><tbody><tr><td className="px-4 py-3">700 nm</td><td className="px-4 py-3">1.77 eV</td><td className="px-4 py-3">Red light; lower photon energy</td></tr><tr><td className="px-4 py-3">630 nm</td><td className="px-4 py-3">1.97 eV</td><td className="px-4 py-3">Shorter wavelength; higher photon energy</td></tr><tr><td className="px-4 py-3">Difference</td><td className="px-4 py-3">0.20 eV</td><td className="px-4 py-3">Energy that must be supplied by a pump</td></tr></tbody></table></div>
                <p>The 0.20 eV difference is not a rounding error. Energy must be conserved. If a process converts a 700 nm photon into a 630 nm photon, the additional energy must come from somewhere. In the gate proposed here, it comes from the pump. The pump pays the bill.</p>
                <h3 className="mt-7 text-[1.45rem] font-semibold text-[var(--navy)]">Why silicon absorbs visible light</h3>
                <p>Silicon has a bandgap of 1.12 eV. A photon with energy above the bandgap can be absorbed and create an electron–hole pair. Visible photons have energies from about 1.65 eV to 3.10 eV, so silicon absorbs them strongly. This makes bulk silicon unsuitable as a transparent transport medium for visible light.</p>
                <p>Silica and silicon nitride behave differently. Their bandgaps are much larger, so visible and near-infrared photons do not have enough energy to drive the same absorption process. They are therefore transparent in the relevant range. This is why the transport layer of the proposed processor is based on silicon nitride rather than silicon.</p>
                <h3 className="mt-7 text-[1.45rem] font-semibold text-[var(--navy)]">Interference and wavelength multiplexing</h3>
                <p>Interference is the sum of waves. When two waves of the same color meet, they can reinforce or cancel each other. The result changes brightness, not color. Interference alone does not create a new wavelength. It performs a sum. That property is useful for matrix operations, but it is not logic.</p>
                <p>Wavelength-division multiplexing uses a different property. In the linear regime, different colors do not interfere with each other. Each color remains an independent channel. The analogy is radio: many stations share the same air, and a receiver selects one station by tuning. In photonics, a filter or demultiplexer selects one wavelength while the others continue unchanged.</p>
                <p>The conclusion is central to the architecture. A single waveguide can carry many independent data streams. Parallelism does not require many parallel wires. It requires precise control of wavelength.</p>
              </div>
            </section>

            {/* CHAPTER 3 */}
            <section>
              <ChapterHeading number="3" title="Processor Architecture" id="chapter-3" />
              <div className="thesis-body mt-6 max-w-[860px] text-[1.12rem]">
                <p>The processor is organized as a pipeline from electrical signals to optical signals, through photonic processing, and back to electrical signals. The optical domain is used where it has an advantage. The electrical domain remains responsible for control, memory interfaces, and most general logic.</p>
              </div>
              <Figure src={fig3} alt="Block architecture of the WDM photonic processor" number="Figure 3" caption="Block architecture." detail="Laser sources feed modulators. A WDM multiplexer combines the colors into a shared waveguide. The photonic tensor core performs the optical computation. A demultiplexer separates the colors for photodetectors." />
              <div className="thesis-body max-w-[860px] text-[1.12rem]">
                <h3 className="mt-4 text-[1.45rem] font-semibold text-[var(--navy)]">From electrical to optical and back</h3>
                <p>Laser sources provide the wavelength carriers. Modulators encode electrical data onto each color. The WDM multiplexer combines the modulated colors into one waveguide. The photonic tensor core applies weights and sums through interference and waveguide coupling. The demultiplexer separates the colors. Photodetectors convert each optical result back into an electrical signal.</p>
                <p>This flow should be read as a system boundary. The expensive operations—transport and parallel summation—take place in the optical domain. Conversion is performed only at the edges of the computation. If conversion were required after every elementary operation, the energy advantage would be lost.</p>
              </div>
              <Figure src={fig4} alt="WDM with 96 lasers combined into one waveguide and separated into 96 parallel outputs" number="Figure 4" caption="WDM with 96 lasers." detail="Ninety-six lasers enter one waveguide as 96 colors. The same waveguide carries all channels. At the output, 96 parallel results are separated by wavelength." />
              <div className="thesis-body max-w-[860px] text-[1.12rem]">
                <h3 className="mt-4 text-[1.45rem] font-semibold text-[var(--navy)]">Ninety-six colors as ninety-six virtual processors</h3>
                <p>When 96 wavelengths carry independent data through the same tensor core, the system performs 96 parallel operations in the same physical structure. The waveguide is shared. The colors are not. Each color behaves as a virtual processor operating on its own data stream.</p>
                <p>This is the architectural meaning of WDM parallelism. The gain is not obtained by replicating the entire processor 96 times. It is obtained by reusing one waveguide and one core for 96 wavelength channels. The challenge is therefore shifted from area to wavelength control: stable lasers, precise filters, low crosstalk, and low loss.</p>
              </div>
            </section>

            {/* CHAPTER 4 */}
            <section>
              <ChapterHeading number="4" title="The Optical Transistor: The Gate" id="chapter-4" />
              <Figure src={fig5} alt="Nonlinear optical gate showing signal input, pump, and filtered output" number="Figure 5" caption="Nonlinear gate." detail="The signal enters the gate region. A pump controls nonlinear frequency conversion. A filter passes only the converted output when the pump is present." />
              <div className="thesis-body max-w-[860px] text-[1.12rem]">
                <p>Interference can add signals, but it cannot decide. A processor also needs a gate: a device in which one signal controls another. The nonlinear gate proposed here uses frequency conversion as the control mechanism.</p>
                <h3 className="mt-6 text-[1.45rem] font-semibold text-[var(--navy)]">Mapping to the electronic transistor</h3>
                <div className="my-5 overflow-x-auto"><table className="w-full min-w-[560px] text-left text-[1rem]"><thead><tr><th className="px-4 py-3">Electronic transistor</th><th className="px-4 py-3">Optical gate</th><th className="px-4 py-3">Role</th></tr></thead><tbody><tr><td className="px-4 py-3">Source</td><td className="px-4 py-3">Signal input</td><td className="px-4 py-3">Data to be controlled</td></tr><tr><td className="px-4 py-3">Gate</td><td className="px-4 py-3">Pump</td><td className="px-4 py-3">Control signal</td></tr><tr><td className="px-4 py-3">Drain</td><td className="px-4 py-3">Output with filter</td><td className="px-4 py-3">Controlled result</td></tr></tbody></table></div>
                <p>The mapping is functional, not literal. The optical gate does not copy the charge physics of a transistor. It reproduces the essential behavior: a control signal determines whether a data signal appears at the output in a selected form.</p>
                <h3 className="mt-7 text-[1.45rem] font-semibold text-[var(--navy)]">Operation</h3>
                <p>Without a pump, the signal passes unchanged. The output frequency equals the input frequency:</p>
                <div className="equation my-5 px-5 py-4 text-center font-mono-thesis text-[1.15rem]">f₂ = f₁ &nbsp; (pump OFF)</div>
                <p>With a pump, sum-frequency generation converts the signal to a new frequency. The output frequency is the sum of the signal and pump frequencies:</p>
                <div className="equation my-5 px-5 py-4 text-center font-mono-thesis text-[1.15rem]">f₂ = f₁ + f<sub>p</sub> &nbsp; (pump ON)</div>
                <p>A narrow filter passes only f₂. The filter therefore transforms frequency conversion into a logical decision. Without conversion, the signal is rejected. With conversion, the signal is accepted. The pump controls the path of the data.</p>
                <p>Energy conservation remains exact. The higher output frequency requires more energy per photon. That energy is supplied by the pump. The gate is not a source of free energy. It is a controlled energy transfer.</p>
                <h3 className="mt-7 text-[1.45rem] font-semibold text-[var(--navy)]">Four requirements for a true transistor</h3>
                <p>A device that merely switches light is not necessarily a transistor. For logic, four requirements must be met.</p>
                <p><strong>Gain.</strong> A small control signal must be able to control a larger output signal. Without gain, each stage attenuates the signal and the system cannot grow.</p>
                <p><strong>Isolation.</strong> The output must not drive the input backward. The control and data paths must remain sufficiently independent for a circuit to behave predictably.</p>
                <p><strong>Level restoration.</strong> The output of one stage must be a valid input for the next stage. Noise and loss must not accumulate until the signal becomes ambiguous.</p>
                <p><strong>Fan-out and cascadability.</strong> One output must be able to drive more than one input. A gate that can only drive itself is a demonstration, not a building block.</p>
                <h3 className="mt-7 text-[1.45rem] font-semibold text-[var(--navy)]">Optical switch versus optical transistor</h3>
                <p>An optical switch changes a path. A transistor provides a logic primitive that can be composed into larger circuits. The distinction is not a matter of terminology. A switch can be useful for routing. A transistor must satisfy the four requirements above and preserve signal quality across many stages. The gate proposed here must therefore be evaluated as a logic device, not only as a switching demonstration.</p>
              </div>
            </section>

            {/* CHAPTER 5 */}
            <section>
              <ChapterHeading number="5" title="The Brick: Gate Material" id="chapter-5" />
              <Figure src={fig6} alt="Material comparison for the photonic gate and waveguide transport" number="Figure 6" caption="Material comparison." detail="No single material is best for every function. Transport requires low loss. The gate requires strong nonlinear conversion. The architecture therefore separates the two functions." />
              <div className="thesis-body max-w-[860px] text-[1.12rem]">
                <p>The material choice determines loss, conversion efficiency, manufacturability, and pump power. The correct question is not which material is best in general, but which material is best for each part of the system.</p>
              </div>
              <div className="my-6 overflow-x-auto"><table className="w-full min-w-[680px] text-left text-[1rem]"><thead><tr><th className="px-4 py-3">Material</th><th className="px-4 py-3">Strength</th><th className="px-4 py-3">Limitation</th><th className="px-4 py-3">Best use</th></tr></thead><tbody><tr><td className="px-4 py-3 font-semibold">Silicon nitride (Si₃N₄)</td><td className="px-4 py-3">Low loss; stable and scalable</td><td className="px-4 py-3">Moderate conversion</td><td className="px-4 py-3">Transport and scaling</td></tr><tr><td className="px-4 py-3 font-semibold">Thin-film lithium niobate (TFLN)</td><td className="px-4 py-3">Strong χ⁽²⁾ conversion</td><td className="px-4 py-3">More complex integration</td><td className="px-4 py-3">Gate with low pump power</td></tr><tr><td className="px-4 py-3 font-semibold">AlGaAs</td><td className="px-4 py-3">Very strong Kerr conversion</td><td className="px-4 py-3">Higher loss</td><td className="px-4 py-3">Short gate region</td></tr></tbody></table></div>
              <div className="thesis-body max-w-[860px] text-[1.12rem]">
                <h3 className="mt-6 text-[1.45rem] font-semibold text-[var(--navy)]">Hybrid architecture</h3>
                <p>The proposed solution is hybrid. Transport takes place in silicon nitride. The gate uses thin-film lithium niobate or AlGaAs, bonded only at the gate region. This keeps the long transport path in the lowest-loss material and confines the higher-loss nonlinear material to the short region where conversion is needed.</p>
                <p>Pure silicon is not a good choice for this visible-light architecture. It absorbs visible light and suffers two-photon absorption at high intensity. Two-photon absorption converts useful signal power into heat and free carriers. It therefore limits efficiency precisely where the gate needs high intensity. Silicon remains valuable for electronics and for some infrared photonics, but it is not the transport medium for this design.</p>
              </div>
            </section>

            {/* CHAPTER 6 */}
            <section>
              <ChapterHeading number="6" title="Fabrication" id="chapter-6" />
              <Figure src={fig7} alt="Comparison of lithography methods and feature sizes for photonics and electronics" number="Figure 7" caption="Lithography comparison." detail="Photonic waveguides are hundreds of nanometres wide. Electronic transistors are only a few nanometres wide. The manufacturing requirements are therefore very different." />
              <div className="thesis-body max-w-[860px] text-[1.12rem]">
                <p>Fabrication is a central advantage of the proposed architecture. A photonic waveguide is typically 450 to 1000 nm wide. A leading-edge transistor is about 3 nm wide. The difference is more than two orders of magnitude. The photonic feature is large by semiconductor standards.</p>
                <p>For this reason, deep-ultraviolet lithography at 193 nm or 248 nm is sufficient. Even 365 nm ultraviolet lithography can be sufficient for a wide waveguide. Extreme-ultraviolet lithography at 13.5 nm is not needed. The process does not depend on the most advanced and most expensive lithography node.</p>
                <p>Silicon photonics uses 193 nm DUV lithography. Silicon nitride uses a Damascene process with DUV, dry etching, and low-pressure chemical vapor deposition (LPCVD). These are mature, well-characterized processes. They are not laboratory curiosities.</p>
                <p>Thin-film lithium niobate requires bonding and argon milling. AlGaAs requires molecular beam epitaxy (MBE) growth. These steps add integration complexity, but the lithography remains the same. The most difficult manufacturing problem is heterogeneous integration, not minimum feature size.</p>
                <p>The conclusion is important for the roadmap. The processor can be manufactured with accessible lithography. The risk is concentrated in materials integration, process control, and packaging, not in the resolution limit of the lithography tool.</p>
              </div>
            </section>

            {/* CHAPTER 7 */}
            <section>
              <ChapterHeading number="7" title="Performance" id="chapter-7" />
              <div className="thesis-body mt-6 max-w-[860px] text-[1.12rem]">
                <p>Performance must be calculated from the architecture, not asserted from wavelength count alone. The number of wavelengths is one factor. Spatial parallelism and operation rate are the other factors.</p>
                <div className="equation my-5 px-5 py-4 text-center font-mono-thesis text-[1.05rem] leading-relaxed">Performance = N<sub>wavelengths</sub> × N<sub>spatial</sub> × rate × 2 per MAC</div>
                <p>Here N<sub>wavelengths</sub> is the number of wavelength channels. N<sub>spatial</sub> is the number of spatial multiply–accumulate units, such as the number of elements in a matrix core. The rate is the number of operations per second. The factor of two accounts for one multiplication and one addition in each MAC.</p>
              </div>
              <div className="my-6 overflow-x-auto"><table className="w-full min-w-[680px] text-left text-[1rem]"><caption className="mb-2 text-left font-sans-thesis text-sm text-[var(--ink-soft)]">Table 3. Four performance scenarios. TOPS = tera-operations per second. PFLOPS = peta-floating-point operations per second.</caption><thead><tr><th className="px-4 py-3">Scenario</th><th className="px-4 py-3">Configuration</th><th className="px-4 py-3">Rate</th><th className="px-4 py-3">Result</th></tr></thead><tbody><tr><td className="px-4 py-3 font-semibold">A</td><td className="px-4 py-3">96 simple colors</td><td className="px-4 py-3">10 GHz</td><td className="px-4 py-3 font-semibold">0.96 TOPS</td></tr><tr><td className="px-4 py-3 font-semibold">B</td><td className="px-4 py-3">96 colors with 64 × 64 matrix</td><td className="px-4 py-3">10 GHz</td><td className="px-4 py-3 font-semibold">7.8 PFLOPS</td></tr><tr><td className="px-4 py-3 font-semibold">C</td><td className="px-4 py-3">Same as B</td><td className="px-4 py-3">50 GHz</td><td className="px-4 py-3 font-semibold">39 PFLOPS</td></tr><tr><td className="px-4 py-3 font-semibold">D</td><td className="px-4 py-3">Same as B</td><td className="px-4 py-3">1 THz</td><td className="px-4 py-3 font-semibold">786 PFLOPS</td></tr></tbody></table></div>
              <div className="thesis-body max-w-[860px] text-[1.12rem]">
                <p>Scenario A shows the result when wavelength parallelism is used without a large matrix core. The gain is real but modest. Scenario B shows why the matrix core matters. A 64 × 64 core supplies 4,096 spatial MAC units. Multiplied by 96 wavelengths and 10 GHz, the result rises to 7.8 PFLOPS.</p>
                <p>The gain is therefore not simply 96 times a single-channel processor. It depends on matrix size and rate. Wavelength parallelism multiplies spatial parallelism. Neither factor alone explains the result.</p>
                <h3 className="mt-7 text-[1.45rem] font-semibold text-[var(--navy)]">Comparison with the B200 GPU</h3>
                <p>The B200 GPU delivers about 4.5 PFLOPS in dense FP8 with about 1000 W. Scenario B already exceeds that nominal throughput. Scenario C reaches about 39 PFLOPS. Scenario D reaches about 786 PFLOPS. In the realistic matrix case, the photonic processor can therefore be roughly 1 to 10 times the B200. In the 1 THz scenario, it can exceed the B200 by more than 100 times.</p>
                <p>This comparison must be interpreted with care. Throughput is not the only metric. Precision, programmability, memory bandwidth, and software maturity also matter. A photonic processor is not a general-purpose replacement for a GPU. Its advantage is strongest for dense matrix operations in inference, where the operation pattern is regular and the dataflow can be fixed.</p>
                <p>The main advantage is energy per operation. Optical transport and optical summation avoid the repeated charging of copper interconnects and the switching of many transistors. If the conversion overhead at the input and output is controlled, the photonic core can perform a large number of operations for a small energy cost. For general logic, electronics still wins.</p>
              </div>
            </section>

            {/* CHAPTER 8 */}
            <section>
              <ChapterHeading number="8" title="Challenges" id="chapter-8" />
              <div className="thesis-body mt-6 max-w-[860px] text-[1.12rem]">
                <p>The proposal is promising, but it is not a finished technology. The following challenges must be solved before a product can be claimed.</p>
                <p><strong>Crosstalk.</strong> Adjacent wavelength channels must remain independent. Imperfect filters, waveguide scattering, and nonlinear mixing can leak one channel into another.</p>
                <p><strong>Total power.</strong> Ninety-six lasers and pump sources consume power. The system-level energy budget must include sources, control electronics, thermal stabilization, and conversion.</p>
                <p><strong>Sharp filtering for close colors.</strong> As channels become closer in wavelength, filters must become sharper. A filter that is too broad passes the wrong channel. A filter that is too narrow is sensitive to fabrication error and temperature.</p>
                <p><strong>Dispersion.</strong> Different wavelengths travel at different speeds and experience different phase shifts. Dispersion must be modeled and compensated, especially over long waveguides and wide wavelength ranges.</p>
                <p><strong>Width control to a few nanometres.</strong> A waveguide that is hundreds of nanometres wide still requires nanometre-level control of width and sidewall roughness. Small errors change the effective index and the coupling between waveguides.</p>
                <p><strong>Gain.</strong> The gate must provide usable gain without excessive pump power. Low conversion efficiency would make cascaded logic impractical.</p>
                <p><strong>Isolation.</strong> Backward propagation and pump leakage must be suppressed. Without isolation, a circuit becomes difficult to design and debug.</p>
                <p><strong>On-chip laser integration.</strong> Stable, efficient, and manufacturable on-chip lasers remain a major integration challenge. External lasers simplify the chip but complicate packaging.</p>
                <p><strong>Packaging.</strong> Fiber alignment, thermal control, and electrical interfaces must be manufacturable at scale. Packaging often dominates cost and yield.</p>
                <p><strong>Testing.</strong> Photonic circuits require optical test access, calibration, and known-good-die methods. Test must be fast, repeatable, and compatible with volume production.</p>
              </div>
            </section>

            {/* CHAPTER 9 */}
            <section>
              <ChapterHeading number="9" title="Roadmap" id="chapter-9" />
              <div className="thesis-body mt-6 max-w-[860px] text-[1.12rem]">
                <p>The roadmap is deliberately incremental. Each phase must demonstrate a specific combination of channel count, loss, conversion efficiency, and rate before the next phase is justified.</p>
              </div>
              <div className="my-6 overflow-x-auto"><table className="w-full min-w-[700px] text-left text-[1rem]"><thead><tr><th className="px-4 py-3">Phase</th><th className="px-4 py-3">Target</th><th className="px-4 py-3">Loss</th><th className="px-4 py-3">Conversion efficiency</th><th className="px-4 py-3">Rate</th></tr></thead><tbody><tr><td className="px-4 py-3 font-semibold">Phase 1 — Prototype</td><td className="px-4 py-3">4 colors; one working gate</td><td className="px-4 py-3">≤ 2 dB/cm</td><td className="px-4 py-3">≥ 1%</td><td className="px-4 py-3">1 GHz</td></tr><tr><td className="px-4 py-3 font-semibold">Phase 2 — Multiplexed core</td><td className="px-4 py-3">16 colors; small matrix</td><td className="px-4 py-3">≤ 1 dB/cm</td><td className="px-4 py-3">≥ 5%</td><td className="px-4 py-3">10 GHz</td></tr><tr><td className="px-4 py-3 font-semibold">Phase 3 — Full WDM</td><td className="px-4 py-3">96 colors; 64 × 64 core</td><td className="px-4 py-3">≤ 0.5 dB/cm</td><td className="px-4 py-3">≥ 10%</td><td className="px-4 py-3">10–50 GHz</td></tr><tr><td className="px-4 py-3 font-semibold">Phase 4 — Product</td><td className="px-4 py-3">AI inference accelerator</td><td className="px-4 py-3">≤ 0.3 dB/cm</td><td className="px-4 py-3">≥ 20%</td><td className="px-4 py-3">≥ 50 GHz</td></tr></tbody></table></div>
              <div className="thesis-body max-w-[860px] text-[1.12rem]">
                <p>Phase 1 validates the gate. It does not need to be fast. It needs to be repeatable and measurable. Phase 2 validates multiplexing and matrix operation. Phase 3 validates the full wavelength count and the hybrid material stack. Phase 4 converts a laboratory system into a product with packaging, software, testing, and reliability.</p>
                <p>The targets in the table are development goals, not measured results. They define the evidence required to proceed. If conversion efficiency or loss does not meet the target, the architecture must be revised before scaling the channel count.</p>
              </div>
            </section>

            {/* CONCLUSION */}
            <section id="conclusion" className="mt-12 border-t-2 border-[var(--navy)] pt-10">
              <p className="font-sans-thesis text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">Conclusion</p>
              <h2 className="mt-2 text-[clamp(1.75rem,5vw,2.6rem)] font-semibold text-[var(--navy)]">A manufacturable path for heavy AI work</h2>
              <div className="thesis-body mt-6 max-w-[860px] text-[1.12rem]">
                <p>The WDM photonic processor is a logical and manufacturable path for heavy AI work. It uses wavelength parallelism to perform many operations in one step. It uses a nonlinear gate to provide control. It uses materials and lithography that are accessible with current manufacturing methods.</p>
                <p>Compared with a universal quantum processor, the proposed system is deterministic, mechanical, and made with DUV lithography. It does not require cryogenic operation, single-photon isolation, or probabilistic computation. It operates on classical optical signals with classical control. Its engineering problems are difficult, but they are of a familiar kind: loss, filtering, integration, packaging, and testing.</p>
                <p>The proposal does not claim that photonics replaces electronics. It claims that photonics can carry a large share of dense, regular computation, especially matrix multiplication for AI inference. Electronics remains responsible for control, general logic, and system coordination. The future processor is therefore hybrid by design: electrons where flexibility matters, photons where parallelism and transport matter.</p>
                <p>The next step is evidence. A four-color prototype with a measured gate, a measured loss, and a measured conversion efficiency would turn this architecture from a proposal into a testable research program.</p>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-5">
                <p className="font-sans-thesis text-sm text-[var(--ink-soft)]">Anonymous · December 2026 · Conceptual architecture work</p>
                <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="flex items-center gap-2 rounded border border-[var(--line)] bg-white px-3 py-2 text-[12px] font-semibold"><ArrowUp size={15} /> Back to cover</button>
              </div>
            </section>
          </div>
        </div>

        <footer className="px-2 py-6 text-center">
          <p className="font-sans-thesis text-[12px] uppercase tracking-[0.18em] text-[#66707a]">WDM Photonic Processor with Nonlinear Gate · Anonymous · December 2026</p>
          <p className="mt-2 text-sm text-[#66707a]">Conceptual architecture work, not a patent or peer reviewed paper.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
