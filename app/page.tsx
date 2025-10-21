import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 via-yellow-50 to-green-50">
      {/* Header */}
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="text-lg font-bold font-[family-name:var(--font-plus-jakarta)] flex gap-4">
          <a
            href="https://github.com/siddug/wave/releases/latest"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-1.5 bg-black text-white text-lg font-semibold hover:opacity-90 transition-opacity font-[family-name:var(--font-plus-jakarta)]"
          >
            Download
          </a>
          <a
            href="https://github.com/siddug/wave"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:opacity-70 transition-opacity"
          >
            <i className="ri-github-fill text-xl"></i>
            <span className="text-lg -ml-1">GitHub</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 pt-16 pb-20 min-h-[80vh] flex flex-col justify-center">
        <div className="flex gap-10 flex-col md:flex-row">
          <Image
            src="/wave-logo.png"
            alt="Wave Logo"
            width={208}
            height={208}
            className="w-42 h-42 lg:w-52 lg:h-52"
          />
          <div className=" space-y-6 mb-12">
            <h2 className="text-5xl md:text-7xl lg:text-8xl/20 font-bold leading-tight tracking-tight font-[family-name:var(--font-newsreader)]">
              Talk to your Mac. <br />
              Don&apos;t type.
            </h2>
            <p className="text-lg mb-0 lg:text-xl font-[family-name:var(--font-plus-jakarta)]">
              Wave is a voice-to-text AI for your Mac.
            </p>
            <p className="text-lg lg:text-xl font-[family-name:var(--font-plus-jakarta)]">
              It&apos;s open-source, free, and private.
            </p>
            <a
              href="https://github.com/siddug/wave/releases/latest"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center mt-2 gap-2 px-8 py-2 bg-black text-white text-lg font-semibold hover:opacity-90 transition-opacity font-[family-name:var(--font-plus-jakarta)]"
            >
              Download for Mac OS (Apple Silicon)
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>

            <div className="hidden md:block mt-10">
              <Image
                src="/wave-dashboard.png"
                alt="Wave Dashboard"
                width={1200}
                height={800}
                className="border border-2"
              />
            </div>

            <div className="mt-20">
              <h2 className="text-3xl lg:text-5xl/10 leading-tight tracking-tight font-bold font-[family-name:var(--font-newsreader)]">
                Wave is 4x faster<br/> than typing.
              </h2>
              <p className="text-lg mb-0 mt-2 max-w-xl lg:text-xl font-[family-name:var(--font-plus-jakarta)]">
                Speak from any app, Wave transcribes your voice to text and
                pastes it right where your cursor is. With Wave, you are able to
                add much more context than what you usually type.
              </p>
              <Image
                src="/wave-recordings.png"
                alt="Wave Recordings"
                width={1200}
                height={800}
                className="border border-2 mt-10"
              />
            </div>

            <div className="mt-20">
              <h2 className="text-3xl lg:text-5xl/10 leading-tight tracking-tight font-bold font-[family-name:var(--font-newsreader)]">
                Not just speech-to-text, <br/> AI auto edits your message.
              </h2>
              <p className="text-lg mb-0 mt-2 lg:text-xl max-w-xl font-[family-name:var(--font-plus-jakarta)]">
                Wave&apos;s AI auto edits your message to remove filler words, add punctuation, and
                improve your message.
              </p>
              <Image
                src="/wave-llm-models.png"
                alt="Wave LLM Models"
                width={1200}
                height={800}
                className="border border-2 mt-10"
              />
            </div>

            <div className="mt-20">
              <h2 className="text-3xl lg:text-5xl/10 leading-tight tracking-tight font-bold font-[family-name:var(--font-newsreader)]">
                Wave is customizable.
              </h2>
              <p className="text-lg mb-0 mt-2 lg:text-xl font-[family-name:var(--font-plus-jakarta)]">
                Enhance the prompts or set up your own shortcuts. <br/> Make Wave your own.
              </p>
              <Image
                src="/wave-settings.png"
                alt="Wave Settings"
                width={1200}
                height={800}
                className="border border-2 mt-10"
              />
            </div>

            <div className="mt-20">
              <h2 className="text-3xl lg:text-5xl/10 leading-tight tracking-tight font-bold font-[family-name:var(--font-newsreader)]">
                Wave is private and secure.
              </h2>
              <p className="text-lg mb-0 mt-2 lg:text-xl font-[family-name:var(--font-plus-jakarta)]">
                Wave runs completely on-device, by running the models on your Mac.
              </p>
              <Image
                src="/wave-analytics.png"
                alt="Wave Analytics"
                width={1200}
                height={800}
                className="border border-2 mt-10"
              />
            </div>

            <div className="mt-20">
              <h2 className="text-3xl lg:text-5xl/10 leading-tight tracking-tight font-bold font-[family-name:var(--font-newsreader)]">
                Lastly, a note from the <a href="https://www.siddg.com" target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-600">maker</a>
              </h2>
              <p className="text-lg mb-0 mt-2 lg:text-xl font-[family-name:var(--font-plus-jakarta)]">
                I&apos;ve been using Wave for 4 months now and it&apos;s been a game changer for me. Especially for vibe coding. I&apos;m able to code faster and more efficiently than ever before. Hope it helps you too!
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
