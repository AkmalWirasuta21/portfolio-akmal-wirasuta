import Lanyard from "@/components/Lanyard";
import RotatingText from "@/components/RotatingText";
import SplitText from "@/components/SplitText";
import BlurText from "@/components/BlurText";
import AnimatedContent from "@/components/AnimatedContent";
import ShapeGrid from "@/components/ShapeGrid";
import SplashCursor from "@/components/SplashCursor";
import GradientText from "@/components/GradientText";
import ScrollVelocity from "@/components/ScrollVelocity";
import { Timeline } from "@/components/ui/timeline";
import TiltedCard from "@/components/TiltedCard";

// ==========================================
// TIMELINE DATA
// ==========================================

const timelineData = [
  {
    title: "Education",
    content: (
      <div className="space-y-6">
        {/* UNIVERSITY */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 hover:border-blue-400/40 transition-colors">
          <span className="text-sm font-semibold text-[#93C5FD]">
            2024 – Present
          </span>

          <h3 className="mt-2 text-xl md:text-2xl font-bold text-white">
            Universitas Islam Negeri Sultan Maulana Hasanuddin Banten
          </h3>

          <p className="mt-2 text-sm text-blue-300">
            S1 Informatika – Fakultas Sains dan Teknologi
          </p>

          <p className="mt-4 leading-relaxed text-white/65">
            Menempuh pendidikan di bidang Informatika dengan fokus pada
            pengembangan teknologi informasi, pemrograman, pengembangan
            perangkat lunak, serta pemahaman sistem dan teknologi digital.
          </p>
        </div>

        {/* HIGH SCHOOL */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 hover:border-blue-400/40 transition-colors">
          <span className="text-sm font-semibold text-[#93C5FD]">
            2021 – 2024
          </span>

          <h3 className="mt-2 text-xl md:text-2xl font-bold text-white">
            SMK Negeri 1 Pandeglang
          </h3>

          <p className="mt-2 text-sm text-blue-300">
            Pendidikan Menengah Kejuruan
          </p>

          <p className="mt-4 leading-relaxed text-white/65">
            Menyelesaikan pendidikan menengah kejuruan sebagai bagian dari
            perjalanan akademik dan pengembangan kompetensi untuk melanjutkan
            pendidikan ke jenjang perguruan tinggi.
          </p>
        </div>
      </div>
    ),
  },

  {
    title: "Organization",
    content: (
      <div className="space-y-6">
        {/* DEMA FACULTY */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 hover:border-blue-400/40 transition-colors">
          <span className="text-sm font-semibold text-[#93C5FD]">2025</span>

          <h3 className="mt-2 text-xl md:text-2xl font-bold text-white">
            DEMA Fakultas Sains dan Teknologi
          </h3>

          <p className="mt-2 text-sm text-blue-300">
            Kepala Departemen Pengembangan Aparatur (PAD)
          </p>

          <p className="mt-4 leading-relaxed text-white/65">
            Bertanggung jawab dalam menjalankan fungsi departemen, mendukung
            pengembangan sumber daya aparatur organisasi, serta berkontribusi
            dalam koordinasi dan pelaksanaan program kerja di lingkungan DEMA
            Fakultas Sains dan Teknologi.
          </p>
        </div>

        {/* DEMA UNIVERSITY */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 hover:border-blue-400/40 transition-colors">
          <span className="text-sm font-semibold text-[#93C5FD]">2026</span>

          <h3 className="mt-2 text-xl md:text-2xl font-bold text-white">
            DEMA Universitas
          </h3>

          <p className="mt-2 text-sm text-blue-300">
            Anggota Kementerian Dalam Negeri dan Biro Hubungan Internal
          </p>

          <p className="mt-4 leading-relaxed text-white/65">
            Berpartisipasi dalam kegiatan organisasi tingkat universitas,
            khususnya dalam bidang hubungan internal, koordinasi kelembagaan,
            serta mendukung komunikasi dan hubungan antarorganisasi mahasiswa.
          </p>
        </div>
      </div>
    ),
  },

  {
    title: "Personal Development",
    content: (
      <div className="space-y-6">
        {/* INTRODUCTION */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          <p className="leading-relaxed text-white/65">
            Saya terus mengembangkan kemampuan di bidang teknologi informasi
            melalui proses pembelajaran, praktik pemrograman, dan pengerjaan
            berbagai proyek akademik.
          </p>
        </div>

        {/* TECHNICAL SKILLS */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          <h3 className="text-xl font-bold text-white mb-5">
            Technical Skills
          </h3>

          <div className="space-y-4">
            {[
              [
                "Web Development",
                "HTML, CSS, JavaScript, dan pengembangan aplikasi web.",
              ],
              ["Programming", "Python dan Java."],
              ["Backend Development", "PHP dan Laravel."],
              [
                "Progressive Web App (PWA)",
                "Instalasi, caching, dan akses offline.",
              ],
              [
                "Internet of Things (IoT)",
                "Perangkat terhubung dan sistem monitoring.",
              ],
            ].map(([title, description]) => (
              <div key={title}>
                <h4 className="font-semibold text-[#93C5FD]">{title}</h4>

                <p className="text-sm text-white/60 mt-1">{description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* PROFESSIONAL SKILLS */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          <h3 className="text-xl font-bold text-white mb-5">
            Professional Skills
          </h3>

          <div className="flex flex-wrap gap-2">
            {[
              "Leadership",
              "Teamwork",
              "Communication",
              "Coordination",
              "Project Planning",
              "Problem Solving",
              "Adaptability",
              "Continuous Learning",
            ].map((skill) => (
              <span
                key={skill}
                className="rounded-full border border-blue-400/30 bg-blue-400/10 px-3 py-2 text-sm text-blue-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* DEVELOPMENT GOALS */}
        <div className="rounded-2xl border border-blue-400/20 bg-blue-400/[0.06] p-6">
          <h3 className="text-xl font-bold text-white mb-3">
            Development Goals
          </h3>

          <p className="leading-relaxed text-white/65">
            Terus meningkatkan kompetensi teknis, memperluas pengalaman
            profesional, serta mengintegrasikan kemampuan teknologi dan
            kepemimpinan untuk menghasilkan solusi yang inovatif dan bermanfaat.
          </p>
        </div>
      </div>
    ),
  },
];

// ==========================================
// MAIN HOME PAGE
// ==========================================

export default function Home() {
  const projectData = [
    {
      number: "01",
      title: "JelajahNusa Travel",
      category: "Web Development",
      description:
        "Website travel untuk menjelajahi berbagai destinasi wisata Nusantara, melihat paket perjalanan, serta layanan sewa kendaraan.",
      tech: ["Web Development", "Travel Website", "UI/UX"],
      link: "https://jelajahbersamanusa.netlify.app/#sewa-kendaraan",
      action: "Visit Website",
      preview: "travel",
    },
    {
      number: "02",
      title: "IoT Weather Station",
      category: "Internet of Things",
      description:
        "Proyek penerapan Internet of Things untuk pemantauan kondisi cuaca menggunakan perangkat sensor dan sistem monitoring.",
      tech: ["IoT", "Sensors", "Monitoring System"],
      link: "https://youtube.com/shorts/q7JJLATG3UA?si=fQNBBTMGPTDj4xUN",
      action: "Watch Demo",
      preview: "iot",
    },
    {
      number: "03",
      title: "Travelease",
      category: "Application Development",
      description:
        "Pengembangan aplikasi Travelease sebagai proyek aplikasi lintas platform menggunakan Flutter dan Dart.",
      tech: ["Flutter", "Dart", "Mobile App"],
      link: "https://github.com/AkmalWirasuta21/travelease",
      action: "View GitHub",
      preview: "app",
    },
  ];

  const certificateData = [
    {
      number: "01",
      title: "Pemrograman Dart Dasar",
      issuer: "ID-Networkers",
      category: "Programming",
      date: null,
      validUntil: "16 Desember 2028",
      credentialId: "IDN-1765822480-4210-71413",
      image: "/certificates/pemrograman-dart-dasar-preview.png",
      pdf: "/certificates/pemrograman-dart-dasar.pdf",
      verify: "https://lms.idn.id/cert-verification",
    },
    {
      number: "02",
      title: "Belajar Prinsip Pemrograman SOLID",
      issuer: "Dicoding Indonesia",
      category: "Software Engineering",
      date: "05 Juni 2026",
      validUntil: "05 Juni 2029",
      credentialId: "JMZVOJOGRXN9",
      image: "/certificates/belajar-prinsip-pemrograman-solid-preview.png",
      pdf: "/certificates/belajar-prinsip-pemrograman-solid.pdf",
      verify: "https://www.dicoding.com/certificates/JMZVOJOGRXN9",
    },
    {
      number: "03",
      title: "Memulai Pemrograman Dengan Java",
      issuer: "Dicoding Indonesia",
      category: "Java Development",
      date: "05 Juni 2026",
      validUntil: "05 Juni 2029",
      credentialId: "JLX1VE5QNZ72",
      image: "/certificates/memulai-pemrograman-java-preview.png",
      pdf: "/certificates/memulai-pemrograman-java.pdf",
      verify: "https://www.dicoding.com/certificates/JLX1VE5QNZ72",
    },
  ];

  return (
    <main
      style={{ backgroundColor: "#19222d" }}
      className="relative isolate min-h-screen"
    >
      {/* SPLASH CURSOR */}
      <SplashCursor
        colors={["#2563EB", "#60A5FA", "#93C5FD"]}
        rainbow={false}
        colorSpeed={0.6}
        intensity={0.8}
        size={1}
        force={1}
        swirl={3}
        trail={1.2}
        momentum={1}
        glow={0.25}
        quality="medium"
        clickSplash={true}
        intro={true}
        theme="dark"
        zIndex={40}
      />

      {/* ================================== */}
      {/* HERO SECTION */}
      {/* ================================== */}

      <section
        id="top"
        style={{ backgroundColor: "#19222d" }}
        className="relative flex min-h-screen w-full flex-col overflow-hidden lg:block"
      >
        {/* TOP NAVIGATION - QUICK ACCESS TO PORTFOLIO SECTIONS */}
        <div className="pointer-events-none absolute left-3 right-3 top-4 z-[60] flex justify-end sm:left-auto sm:right-6 sm:top-5">
          <nav
            aria-label="Portfolio sections"
            className="pointer-events-auto flex w-fit max-w-full flex-nowrap items-center justify-start gap-1.5 overflow-x-auto whitespace-nowrap rounded-2xl border border-white/10 bg-[#202d3b]/90 p-1.5 shadow-2xl backdrop-blur-xl sm:gap-2 sm:p-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <span className="hidden shrink-0 px-2 text-[10px] font-black tracking-[0.2em] text-[#93C5FD] lg:inline">
              EXPLORE
            </span>
            <a
              href="#journey"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#93C5FD]/25 bg-blue-400/10 px-2.5 py-2 text-[10px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#93C5FD] hover:bg-blue-400/20 sm:gap-2 sm:px-3 sm:text-xs"
            >
              <span className="text-xs font-black text-[#93C5FD]">01</span>
              My Journey
              <span aria-hidden="true" className="text-[#93C5FD]">
                ↘
              </span>
            </a>
            <a
              href="#projects"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#93C5FD]/25 bg-blue-400/10 px-2.5 py-2 text-[10px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#93C5FD] hover:bg-blue-400/20 sm:gap-2 sm:px-3 sm:text-xs"
            >
              <span className="text-xs font-black text-[#93C5FD]">02</span>
              My Projects
              <span aria-hidden="true" className="text-[#93C5FD]">
                ↘
              </span>
            </a>
            <a
              href="#certificates"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#93C5FD]/25 bg-blue-400/10 px-2.5 py-2 text-[10px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#93C5FD] hover:bg-blue-400/20 sm:gap-2 sm:px-3 sm:text-xs"
            >
              <span className="text-xs font-black text-[#93C5FD]">03</span>
              My Certificates
              <span aria-hidden="true" className="text-[#93C5FD]">
                ↘
              </span>
            </a>
            <a
              href="#contact"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#93C5FD]/40 bg-[#2563EB]/20 px-2.5 py-2 text-[10px] font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-[#93C5FD] hover:bg-[#2563EB]/35 sm:gap-2 sm:px-3 sm:text-xs"
            >
              <span className="text-xs font-black text-[#93C5FD]">04</span>
              Contact Me
              <span aria-hidden="true" className="text-[#93C5FD]">
                ↘
              </span>
            </a>
          </nav>
        </div>

        {/* BACKGROUND SHAPE GRID */}
        <div className="absolute inset-0 z-0">
          <ShapeGrid
            shape="square"
            cellSize={48}
            lineWidth={1}
            direction="diagonal"
            speed={0.25}
            lineColor="rgba(147, 197, 253, 0.16)"
            hoverColor="#93C5FD"
            hoverFillColor="#2563EB"
            fillOpacity={0.12}
            radius={1.4}
            trail={0.65}
            glow={0.35}
            fade={0.8}
            clickCascade={false}
            intro
            opacity={0.65}
          />
        </div>

        {/* AREA TEXT KIRI */}
        <div className="pointer-events-none relative z-30 flex w-full items-start px-5 pb-8 pt-28 sm:px-8 lg:min-h-screen lg:items-center lg:px-8 lg:py-10">
          <div className="w-full max-w-[680px] lg:w-[55%]">
            {/* READY FOR JOB */}
            <div className="flex items-center gap-2 flex-wrap">
              <AnimatedContent
                distance={30}
                direction="vertical"
                duration={0.8}
                ease="power3.out"
                initialOpacity={0}
                animateOpacity
                blur={4}
                trigger="mount"
                delay={0.1}
                className="inline-block"
              >
                <h1 className="text-2xl text-white font-extrabold tracking-tight font-sans">
                  I'm Ready For Job
                </h1>
              </AnimatedContent>

              <RotatingText
                texts={["Web Design", "Web Depelopment", "Web Programing"]}
                effect="slide"
                direction="up"
                highlight
                highlightColor="#0300aa"
                staggerFrom="last"
                staggerDuration={0.025}
                splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                rotationInterval={2000}
                splitBy="characters"
                mainClassName="text-2xl sm:text-3xl md:text-2xl font-black tracking-tight font-sans"
                elementLevelClassName="font-black transition-all"
                blur={0}
                auto
                loop
                pauseOnHover={false}
              />
            </div>

            {/* NAME AND TECH STACK */}
            <div className="flex flex-col mt-5">
              <SplitText
                text="I'm Akmal Wirasuta"
                className="!text-4xl md:!text-5xl !font-extrabold !text-white font-sans leading-tight"
                color="#ffffff"
                effect="rise"
                splitType="chars"
                delay={50}
                duration={1.25}
                staggerFrom="start"
                trigger="view"
                hoverEffect="lift"
                loop={false}
                loopDelay={1.5}
                mask={false}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="left"
              />

              <SplitText
                text="My Tech Stack"
                className="my-tech-stack !text-4xl md:!text-4xl !font-extrabold font-sans leading-tight"
                color="#93C5FD"
                effect="rise"
                splitType="chars"
                delay={100}
                duration={1.25}
                staggerFrom="start"
                trigger="view"
                hoverEffect="lift"
                loop={false}
                loopDelay={1.5}
                mask={false}
                threshold={0.1}
                rootMargin="-100px"
                textAlign="left"
              />
            </div>

            {/* DESCRIPTION */}
            <div className="mt-5 max-w-[600px]">
              <BlurText
                text="Saya adalah mahasiswa Informatika yang tertarik pada pengembangan teknologi dan pemrograman. Saya memiliki pengalaman organisasi dalam koordinasi tim, perencanaan kegiatan, komunikasi, dan kepemimpinan. Saya terus mengembangkan kemampuan teknis dan manajerial untuk menciptakan solusi yang inovatif dan bermanfaat."
                className="text-sm md:text-base leading-relaxed text-white/80"
                delay={150}
                animateBy="words"
                direction="top"
              />
            </div>

            {/* CONSULTATION BUTTON + CONTACT MENU */}
            <details className="group pointer-events-auto relative z-50 mt-5 w-fit">
              <summary className="flex cursor-pointer list-none items-center gap-3 rounded-xl border border-[#60A5FA]/50 bg-[#19222d] px-6 py-3 shadow-lg transition-all duration-300 hover:border-[#93C5FD] hover:bg-[#26364a] [&::-webkit-details-marker]:hidden">
                <GradientText
                  colors={["#5227FF", "#60A5FA", "#B497CF"]}
                  animationSpeed={8}
                  variant="linear"
                  direction="horizontal"
                  glow={0.25}
                  className="text-lg md:text-xl font-extrabold font-sans"
                >
                  Consultation Now
                </GradientText>
                <span className="text-white transition-transform duration-300 group-open:rotate-180">
                  ↓
                </span>
              </summary>

              <div className="absolute left-0 top-full z-[60] mt-3 w-64 rounded-xl border border-white/10 bg-[#202d3b] p-2 shadow-2xl">
                <a
                  href="https://wa.me/6281284301546"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-green-500/15 hover:text-green-400"
                >
                  WhatsApp
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  href="https://instagram.com/a.wirsuta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-pink-500/15 hover:text-pink-400"
                >
                  Instagram
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  href="https://github.com/AkmalWirasuta21"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10 hover:text-blue-300"
                >
                  GitHub
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </details>
          </div>
        </div>

        {/* AREA LANYARD KANAN */}
        <div className="pointer-events-none relative z-20 h-[420px] w-full overflow-hidden sm:h-[480px] lg:absolute lg:inset-0 lg:h-full lg:w-full">
          <div className="h-full w-full">
            <Lanyard
              frontImage="/images/profil3.jpeg"
              anchor="right"
              size={0.4}
              interactive={true}
              className="pointer-events-auto h-full w-full"
            />
          </div>
        </div>
      </section>

      {/* ================================== */}
      {/* SCROLL VELOCITY SECTION */}
      {/* ================================== */}

      <section className="relative flex min-h-[30vh] w-full items-center overflow-hidden border-y border-white/10 bg-[#19222d]">
        <div className="w-full">
          <ScrollVelocity
            texts={[
              "WEB DEVELOPER FRONTEND DEVELOPER",
              "Tidur adalah fitur yang belum sempat diimplementasikan",
            ]}
            velocity={80}
            numCopies={5}
            damping={50}
            stiffness={400}
            className="font-black tracking-tight"
            separator={<span className="text-white/50">✦</span>}
            gap={30}
            fontSize="clamp(1.5rem, 3.5vw, 3rem)"
            fontWeight={700}
            color="#93C5FD"
            fadeEdges
            pauseOnHover={false}
            skewWithVelocity={2}
            scaleWithVelocity={0.02}
          />
        </div>
      </section>

      {/* ============================================ */}
      {/* MY JOURNEY - ACETERNITY TIMELINE             */}
      {/* ============================================ */}
      <section
        id="journey"
        className="relative w-full scroll-mt-20 overflow-hidden bg-[#19222d]"
      >
        {/* BACKGROUND SHAPE GRID */}
        <div className="absolute inset-0 z-0">
          <ShapeGrid
            shape="square"
            cellSize={48}
            lineWidth={1}
            direction="diagonal"
            speed={0.25}
            lineColor="rgba(147, 197, 253, 0.16)"
            hoverColor="#93C5FD"
            hoverFillColor="#2563EB"
            fillOpacity={0.12}
            radius={1.4}
            trail={0.65}
            glow={0.35}
            fade={0.8}
            clickCascade={false}
            intro
            opacity={0.65}
          />
        </div>

        {/* ISI TIMELINE */}
        <div className="relative z-10">
          <Timeline data={timelineData} />
        </div>
      </section>

      {/* ============================================ */}
      {/* MY PROJECTS SECTION                           */}
      {/* ============================================ */}
      <section
        id="projects"
        className="relative isolate w-full overflow-hidden bg-[#19222d] scroll-mt-20"
      >
        {/* BACKGROUND SHAPE GRID */}
        <div className="absolute inset-0 z-0">
          <ShapeGrid
            shape="square"
            cellSize={48}
            lineWidth={1}
            direction="diagonal"
            speed={0.25}
            lineColor="rgba(147, 197, 253, 0.16)"
            hoverColor="#93C5FD"
            hoverFillColor="#2563EB"
            fillOpacity={0.12}
            radius={1.4}
            trail={0.65}
            glow={0.35}
            fade={0.8}
            clickCascade={false}
            intro
            opacity={0.65}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-10">
          {/* SECTION HEADING */}
          <div className="mb-12 max-w-2xl">
            <span className="mb-3 inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Portfolio
            </span>

            <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
              My <span className="text-[#93C5FD]">Projects</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 md:text-base">
              Beberapa proyek yang pernah saya kerjakan sebagai bentuk penerapan
              kemampuan di bidang web development, Internet of Things, dan
              application development.
            </p>
          </div>

          {/* PROJECT CARDS */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projectData.map((project) => (
              <article
                key={project.number}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] p-4 shadow-lg shadow-black/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/[0.07]"
              >
                {/* PROJECT PREVIEW */}
                <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#111b28] p-4">
                  {project.preview === "travel" ? (
                    <div className="relative h-full w-full overflow-hidden rounded-xl bg-gradient-to-br from-sky-900 via-blue-800 to-cyan-700 p-4">
                      <div className="flex items-center justify-between text-[9px] font-bold text-white">
                        <span>JELAJAHNUSA</span>
                        <div className="flex gap-3 text-white/70">
                          <span>Home</span>
                          <span>Explore</span>
                          <span>Travel</span>
                        </div>
                      </div>

                      <div className="relative z-10 mt-7 max-w-[65%]">
                        <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-cyan-200">
                          Explore Indonesia
                        </p>
                        <h3 className="mt-2 text-xl font-black leading-tight text-white md:text-2xl">
                          Jelajahi Keindahan Nusantara
                        </h3>
                        <div className="mt-3 inline-flex rounded-full bg-white px-3 py-1.5 text-[8px] font-bold text-blue-900">
                          Explore Now
                        </div>
                      </div>

                      <div className="absolute -bottom-8 -right-4 h-32 w-40 rotate-[-12deg] rounded-[45%] bg-emerald-400/50 blur-[1px]" />
                      <div className="absolute -bottom-10 right-16 h-28 w-36 rotate-[18deg] rounded-[45%] bg-cyan-300/40" />
                      <div className="absolute bottom-3 right-4 h-20 w-20 rounded-full bg-yellow-200/80 blur-[1px]" />
                    </div>
                  ) : project.preview === "iot" ? (
                    <div className="h-full w-full rounded-xl border border-cyan-300/20 bg-gradient-to-br from-slate-900 to-[#132b3a] p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[9px] uppercase tracking-[0.18em] text-cyan-200/70">
                            IoT Monitoring
                          </p>
                          <h3 className="mt-1 text-sm font-bold text-white">
                            Weather Station
                          </h3>
                        </div>
                        <span className="flex items-center gap-1.5 text-[9px] text-emerald-300">
                          <span className="h-2 w-2 rounded-full bg-emerald-400" />
                          Live
                        </span>
                      </div>

                      <div className="mt-5 grid grid-cols-2 gap-3">
                        <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3">
                          <p className="text-[9px] text-white/50">
                            Temperature
                          </p>
                          <p className="mt-1 text-2xl font-bold text-white">
                            28°
                            <span className="text-xs text-cyan-200">C</span>
                          </p>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-white/[0.06] p-3">
                          <p className="text-[9px] text-white/50">Humidity</p>
                          <p className="mt-1 text-2xl font-bold text-white">
                            72
                            <span className="text-xs text-cyan-200">%</span>
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex h-10 items-end gap-1.5 rounded-lg bg-white/[0.04] px-3 py-2">
                        {[35, 58, 43, 75, 52, 88, 64, 78, 48, 68, 90, 60].map(
                          (bar, index) => (
                            <span
                              key={index}
                              className="flex-1 rounded-t-sm bg-gradient-to-t from-blue-600 to-cyan-300"
                              style={{ height: `${bar}%` }}
                            />
                          ),
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-full w-full items-center justify-center rounded-xl bg-gradient-to-br from-indigo-950 via-slate-900 to-blue-950">
                      <div className="relative h-40 w-24 rounded-[1.6rem] border-[3px] border-slate-400 bg-slate-950 p-2 shadow-2xl shadow-blue-500/20">
                        <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-slate-600" />
                        <div className="rounded-xl bg-gradient-to-br from-blue-600 to-indigo-500 p-2">
                          <p className="text-center text-[8px] font-black text-white">
                            TRAVELEASE
                          </p>
                          <div className="mt-3 rounded-lg bg-white/15 p-2">
                            <div className="h-2 w-12 rounded bg-white/80" />
                            <div className="mt-1 h-1.5 w-8 rounded bg-white/40" />
                          </div>
                          <div className="mt-2 space-y-1">
                            <div className="h-5 rounded-md bg-white/20" />
                            <div className="h-5 rounded-md bg-white/20" />
                          </div>
                        </div>
                        <div className="mt-2 text-center text-[6px] font-semibold text-blue-200">
                          Find your next journey
                        </div>
                      </div>
                    </div>
                  )}

                  <span className="absolute bottom-3 right-3 rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[10px] font-semibold text-white/80 backdrop-blur">
                    {project.number}
                  </span>
                </div>

                {/* PROJECT DETAILS */}
                <div className="px-1 pb-1 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                    {project.category}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-white transition-colors group-hover:text-[#93C5FD]">
                    {project.title}
                  </h3>

                  <p className="mt-3 min-h-[76px] text-sm leading-relaxed text-white/60">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-blue-300/20 bg-blue-300/[0.08] px-3 py-1.5 text-[11px] font-medium text-blue-100/80"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-xl border border-blue-300/30 bg-blue-400/10 px-4 py-2.5 text-sm font-bold text-blue-200 transition-all duration-300 hover:border-blue-300 hover:bg-blue-400 hover:text-[#111827]"
                  >
                    {project.action}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* MY CERTIFICATES SECTION                       */}
      {/* ============================================ */}
      <section
        id="certificates"
        className="relative isolate w-full overflow-hidden bg-[#19222d] scroll-mt-20"
      >
        {/* BACKGROUND SHAPE GRID */}
        <div className="absolute inset-0 z-0">
          <ShapeGrid
            shape="square"
            cellSize={48}
            lineWidth={1}
            direction="diagonal"
            speed={0.25}
            lineColor="rgba(147, 197, 253, 0.16)"
            hoverColor="#93C5FD"
            hoverFillColor="#2563EB"
            fillOpacity={0.12}
            radius={1.4}
            trail={0.65}
            glow={0.35}
            fade={0.8}
            clickCascade={false}
            intro
            opacity={0.65}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-10">
          {/* SECTION HEADING */}
          <div className="mb-12 max-w-2xl">
            <span className="mb-3 inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Achievement
            </span>

            <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
              My <span className="text-[#93C5FD]">Certificates</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 md:text-base">
              Sertifikat pelatihan dan pembelajaran yang saya peroleh untuk
              mengembangkan kemampuan pemrograman serta pemahaman teknologi.
            </p>
          </div>

          {/* CERTIFICATE CARDS */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {certificateData.map((certificate) => (
              <article
                key={certificate.number}
                className="group rounded-3xl border border-white/10 bg-white/[0.045] p-4 shadow-lg shadow-black/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:bg-white/[0.07]"
              >
                {/* TILTED CERTIFICATE PREVIEW */}
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111b28] p-2">
                  <TiltedCard
                    imageSrc={certificate.image}
                    altText={`Sertifikat ${certificate.title} atas nama Akmal Wirasuta`}
                    captionText={certificate.title}
                    containerHeight="260px"
                    containerWidth="100%"
                    imageHeight="240px"
                    imageWidth="100%"
                    rotateAmplitude={8}
                    scaleOnHover={1.04}
                    showTooltip={true}
                    displayOverlayContent={false}
                  />
                </div>

                {/* CERTIFICATE DETAILS */}
                <div className="px-1 pb-1 pt-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#93C5FD]">
                      {certificate.category}
                    </p>
                    <span className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-[10px] font-bold text-white/60">
                      {certificate.number}
                    </span>
                  </div>

                  <h3 className="mt-3 min-h-[56px] text-lg font-bold leading-snug text-white transition-colors group-hover:text-[#93C5FD]">
                    {certificate.title}
                  </h3>

                  <p className="mt-2 text-sm text-white/65">
                    Penerbit:{" "}
                    <span className="font-semibold text-white/85">
                      {certificate.issuer}
                    </span>
                  </p>

                  {certificate.date && (
                    <p className="mt-1 text-xs text-white/50">
                      Diterbitkan: {certificate.date}
                    </p>
                  )}

                  <p className="mt-1 text-xs text-white/50">
                    Berlaku hingga: {certificate.validUntil}
                  </p>

                  <p className="mt-3 break-all text-[11px] text-white/40">
                    Credential ID: {certificate.credentialId}
                  </p>

                  {/* CERTIFICATE ACTIONS */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    <a
                      href={certificate.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-blue-300/30 bg-blue-400/10 px-3 py-2.5 text-xs font-bold text-blue-200 transition-all duration-300 hover:border-blue-300 hover:bg-blue-400 hover:text-[#111827]"
                    >
                      View Certificate <span aria-hidden="true">↗</span>
                    </a>
                    <a
                      href={certificate.verify}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-2.5 text-xs font-bold text-white/75 transition-all duration-300 hover:border-white/30 hover:bg-white/10 hover:text-white"
                    >
                      Verify <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* CONTACT SECTION - BELOW MY CERTIFICATES       */}
      {/* ============================================ */}
      <section
        id="contact"
        className="relative isolate w-full scroll-mt-20 overflow-hidden border-t border-white/10 bg-[#19222d]"
      >
        {/* BACKGROUND SHAPE GRID */}
        <div className="absolute inset-0 z-0">
          <ShapeGrid
            shape="square"
            cellSize={48}
            lineWidth={1}
            direction="diagonal"
            speed={0.25}
            lineColor="rgba(147, 197, 253, 0.16)"
            hoverColor="#93C5FD"
            hoverFillColor="#2563EB"
            fillOpacity={0.12}
            radius={1.4}
            trail={0.65}
            glow={0.35}
            fade={0.8}
            clickCascade={false}
            intro
            opacity={0.65}
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 md:px-10">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-3 inline-flex rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
              Get In Touch
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
              Let&apos;s <span className="text-[#93C5FD]">Connect</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/60 md:text-base">
              Punya pertanyaan, ingin berdiskusi, atau tertarik bekerja sama?
              Hubungi saya melalui salah satu platform berikut.
            </p>
          </div>

          <div className="mx-auto grid w-full max-w-4xl grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
            {/* WHATSAPP */}
            <article className="group flex h-full min-h-[270px] flex-col rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-lg shadow-black/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300/40 hover:bg-white/[0.07]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-300/25 bg-emerald-400/10 text-lg font-black text-emerald-300">
                WA
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">WhatsApp</h3>
              <p className="mt-2 text-sm text-white/55">
                Hubungi saya secara langsung untuk bertanya atau berdiskusi.
              </p>
              <p className="mt-4 text-sm font-semibold text-white/80">
                +62 812-8430-1546
              </p>
              <a
                href="https://wa.me/6281284301546"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-300/30 bg-emerald-400/10 px-4 py-3 text-sm font-bold text-emerald-200 transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-400 hover:text-[#10251e]"
              >
                Chat on WhatsApp <span aria-hidden="true">↗</span>
              </a>
            </article>

            {/* INSTAGRAM */}
            <article className="group flex h-full min-h-[270px] flex-col rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-lg shadow-black/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-pink-300/40 hover:bg-white/[0.07]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-pink-300/25 bg-pink-400/10 text-lg font-black text-pink-300">
                IG
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">Instagram</h3>
              <p className="mt-2 text-sm text-white/55">
                Temukan saya dan kirim pesan melalui Instagram.
              </p>
              <p className="mt-4 text-sm font-semibold text-white/80">
                @a.wirsuta
              </p>
              <a
                href="https://www.instagram.com/a.wirsuta/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-pink-300/30 bg-pink-400/10 px-4 py-3 text-sm font-bold text-pink-200 transition-all duration-300 hover:border-pink-300 hover:bg-pink-400 hover:text-[#2b1422]"
              >
                Visit Instagram <span aria-hidden="true">↗</span>
              </a>
            </article>
            {/* EMAIL */}
            <article className="group flex h-full min-h-[270px] flex-col rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-lg shadow-black/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/40 hover:bg-white/[0.07]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-300/20 bg-blue-400/10 text-2xl font-black text-blue-300">
                @
              </div>

              <h3 className="mt-5 text-xl font-bold text-white">Email</h3>

              <p className="mt-2 text-sm text-white/55">
                Hubungi saya untuk diskusi, kolaborasi, maupun peluang
                profesional.
              </p>

              <p className="mt-4 break-all text-sm font-semibold text-white/80">
                21akmal21@gmail.com
              </p>

              <a
                href="mailto:21akmal21@gmail.com"
                className="mt-auto pt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-300/30 bg-blue-400/10 px-4 py-3 text-sm font-bold text-blue-200 transition-all duration-300 hover:bg-blue-400/20"
              >
                Send Email ↗
              </a>
            </article>

            {/* GITHUB */}
            <article className="group flex h-full min-h-[270px] flex-col rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-lg shadow-black/10 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300/40 hover:bg-white/[0.07]">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-300/25 bg-blue-400/10 text-lg font-black text-blue-200">
                GH
              </div>
              <h3 className="mt-5 text-xl font-bold text-white">GitHub</h3>
              <p className="mt-2 text-sm text-white/55">
                Lihat proyek, source code, dan perkembangan karya saya.
              </p>
              <p className="mt-4 break-all text-sm font-semibold text-white/80">
                AkmalWirasuta21
              </p>
              <a
                href="https://github.com/AkmalWirasuta21"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto pt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-blue-300/30 bg-blue-400/10 px-4 py-3 text-sm font-bold text-blue-200 transition-all duration-300 hover:border-blue-300 hover:bg-blue-400 hover:text-[#111827]"
              >
                Visit GitHub <span aria-hidden="true">↗</span>
              </a>
            </article>
          </div>

          <p className="mt-12 text-center text-xs text-white/35">
            Terima kasih sudah mengunjungi portofolio saya.
          </p>
        </div>
      </section>

      {/* ============================================ */}
      {/* FOOTER                                       */}
      {/* ============================================ */}
      <footer className="relative border-t border-white/10 bg-[#141d27]">
        <div className="mx-auto max-w-7xl px-6 py-10 md:px-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
            {/* BRAND */}
            <div className="max-w-sm">
              <a
                href="#top"
                className="inline-flex items-center text-xl font-extrabold tracking-tight text-white transition-colors hover:text-[#93C5FD]"
              >
                Akmal <span className="ml-1 text-[#93C5FD]">Wirasuta.</span>
              </a>
              <p className="mt-3 text-sm leading-relaxed text-white/50">
                Mahasiswa Informatika yang terus belajar, berkembang, dan
                membangun solusi melalui teknologi.
              </p>
            </div>

            {/* QUICK LINKS */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD]">
                Explore
              </h3>
              <nav
                aria-label="Footer navigation"
                className="mt-4 flex flex-wrap gap-x-5 gap-y-3"
              >
                <a
                  href="#journey"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  My Journey
                </a>
                <a
                  href="#projects"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  My Projects
                </a>
                <a
                  href="#certificates"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Certificates
                </a>
                <a
                  href="#contact"
                  className="text-sm text-white/60 transition-colors hover:text-white"
                >
                  Contact
                </a>
              </nav>
            </div>

            {/* SOCIAL LINKS */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#93C5FD]">
                Find Me
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href="https://wa.me/6281284301546"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white/70 transition-all hover:border-emerald-300/40 hover:text-emerald-300"
                >
                  WhatsApp ↗
                </a>
                <a
                  href="https://www.instagram.com/a.wirsuta/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white/70 transition-all hover:border-pink-300/40 hover:text-pink-300"
                >
                  Instagram ↗
                </a>
                <a
                  href="https://github.com/AkmalWirasuta21"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white/70 transition-all hover:border-blue-300/40 hover:text-blue-200"
                >
                  GitHub ↗
                </a>
                <a
                  href="mailto:21akmal21@gmail.com"
                  aria-label="Email"
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-white/70 transition-all hover:border-blue-300/40 hover:text-blue-200"
                >
                  Email ↗
                </a>
              </div>
            </div>
          </div>

          {/* COPYRIGHT */}
          <div className="mt-9 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Akmal Wirasuta. All rights reserved.</p>
            <a
              href="#top"
              className="inline-flex w-fit items-center gap-2 font-semibold text-white/55 transition-colors hover:text-[#93C5FD]"
            >
              Back to top <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
