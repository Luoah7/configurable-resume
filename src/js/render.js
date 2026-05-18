(function () {
  const data = window.RESUME_SITE_CONFIG;
  const root = document.getElementById("app");
  const page = root.dataset.page;

  const esc = (value) =>
    String(value ?? "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");

  const list = (items, className = "") =>
    `<ul class="${className}">${items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>`;

  const nav = () => `
    <header class="sticky top-0 z-30 border-b border-white/45 bg-[rgba(252,254,255,0.68)] backdrop-blur-xl no-print">
      <div class="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-8">
        <a href="portfolio.html" class="font-serif text-xl text-slate-900">${esc(data.site.name)}</a>
        <nav class="flex items-center gap-3 text-sm text-slate-600">
          <a class="transition hover:text-slate-950" href="portfolio.html">首页</a>
          <a class="transition hover:text-slate-950" href="resume.html">职业档案</a>
          <a class="rounded-full border border-white/80 bg-white/70 px-4 py-2 text-slate-900 transition hover:bg-white" href="resume-print.html">下载简历</a>
        </nav>
      </div>
    </header>`;

  const footer = () => `
    <footer class="border-t border-white/50 px-5 py-8 md:px-8">
      <div class="mx-auto flex max-w-6xl flex-col gap-2 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
        <span>${esc(data.site.copyright)}</span>
        <span>${esc(data.site.domain)}</span>
      </div>
    </footer>`;

  const renderPortfolio = () => `
    ${nav()}
    <main class="mx-auto max-w-6xl px-5 pb-20 pt-12 md:px-8 md:pt-18">
      <section class="grid gap-8 md:grid-cols-[1.15fr_0.85fr] md:items-end">
        <div>
          <p class="section-mark text-xs text-slate-500">${esc(data.hero.eyebrow)}</p>
          <h1 class="mt-5 max-w-4xl font-serif text-5xl leading-tight text-slate-950 md:text-7xl">${esc(data.hero.title)}</h1>
          <p class="mt-6 max-w-2xl text-base leading-8 text-slate-600">${esc(data.hero.subtitle)}</p>
          <div class="mt-8 flex flex-wrap gap-3 text-sm">
            <a class="rounded-full bg-slate-950 px-5 py-3 font-medium text-white" href="resume.html">${esc(data.hero.primaryAction)}</a>
            <a class="rounded-full border border-white/80 bg-white/70 px-5 py-3 font-medium text-slate-900" href="resume-print.html">${esc(data.hero.secondaryAction)}</a>
          </div>
        </div>
        <div class="panel rounded-[2rem] p-6">
          <p class="text-sm text-slate-500">${esc(data.profile.role)}</p>
          <h2 class="mt-3 font-serif text-4xl text-slate-950">${esc(data.profile.name)} / ${esc(data.profile.englishName)}</h2>
          <p class="mt-4 text-sm leading-7 text-slate-600">${esc(data.profile.summary)}</p>
        </div>
      </section>
      <section class="mt-14 grid gap-4 md:grid-cols-4">
        ${data.metrics.map((item) => `
          <article class="panel rounded-2xl p-5">
            <p class="font-serif text-4xl text-slate-950">${esc(item.value)}</p>
            <p class="mt-2 text-sm text-slate-500">${esc(item.label)}</p>
          </article>`).join("")}
      </section>
      <section class="mt-16">
        <p class="section-mark text-xs text-slate-500">Capabilities</p>
        <div class="mt-5 grid gap-4 md:grid-cols-2">
          ${data.capabilities.map((item) => `
            <article class="panel rounded-2xl p-6">
              <h3 class="text-xl font-medium text-slate-950">${esc(item.title)}</h3>
              <p class="mt-3 text-sm leading-7 text-slate-600">${esc(item.text)}</p>
            </article>`).join("")}
        </div>
      </section>
      <section class="mt-16">
        <p class="section-mark text-xs text-slate-500">Selected Work</p>
        <div class="mt-5 grid gap-5">
          ${data.projects.map((project) => `
            <article class="panel rounded-2xl p-6">
              <div class="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 class="text-2xl font-medium text-slate-950">${esc(project.name)}</h3>
                  <p class="mt-2 text-sm text-slate-500">${esc(project.tag)}</p>
                </div>
              </div>
              <p class="mt-4 text-sm leading-7 text-slate-600">${esc(project.description)}</p>
              ${list(project.results, "mt-4 grid gap-2 text-sm text-slate-600 md:grid-cols-3")}
            </article>`).join("")}
        </div>
      </section>
    </main>
    ${footer()}`;

  const renderResume = () => `
    ${nav()}
    <main class="mx-auto max-w-5xl px-5 pb-20 pt-10 md:px-8 md:pt-14">
      <section class="panel rounded-[2rem] p-7 md:p-10">
        <p class="section-mark text-xs text-slate-500">Profile Archive</p>
        <div class="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 class="font-serif text-4xl text-slate-950 md:text-6xl">职业档案</h1>
            <p class="mt-4 text-base leading-8 text-slate-600 md:max-w-2xl">${esc(data.profile.summary)}</p>
          </div>
          <div class="text-sm leading-7 text-slate-500">
            <p class="font-medium text-slate-950">${esc(data.profile.name)} / ${esc(data.profile.englishName)}</p>
            <p>${esc(data.profile.role)}</p>
            <p>${esc(data.profile.email)}</p>
            <p>${esc(data.profile.phone)}</p>
          </div>
        </div>
      </section>
      <section class="mt-16">
        <p class="section-mark text-xs text-slate-500">Career Timeline</p>
        <div class="mt-6 space-y-8">
          ${data.timeline.map((job) => `
            <article class="timeline-item panel rounded-[1.7rem] p-6 md:p-7">
              <div class="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h2 class="text-2xl font-medium text-slate-950">${esc(job.company)}</h2>
                  <p class="mt-2 text-sm text-slate-500">${esc(job.role)}</p>
                </div>
                <span class="rounded-full border border-white/80 bg-white/60 px-3 py-1 text-sm text-slate-500">${esc(job.period)}</span>
              </div>
              <p class="mt-5 text-sm leading-7 text-slate-600">${esc(job.context)}</p>
              ${list(job.highlights, "mt-5 space-y-3 text-sm leading-7 text-slate-600")}
            </article>`).join("")}
        </div>
      </section>
      <section class="mt-16 grid gap-6 md:grid-cols-2">
        <article class="panel rounded-2xl p-6">
          <p class="section-mark text-xs text-slate-500">Education</p>
          <h2 class="mt-3 text-2xl font-medium text-slate-950">${esc(data.education.school)}</h2>
          <p class="mt-3 text-sm text-slate-600">${esc(data.education.degree)} | ${esc(data.education.period)}</p>
        </article>
        <article class="panel rounded-2xl p-6">
          <p class="section-mark text-xs text-slate-500">Skills</p>
          <div class="mt-4 grid gap-4 text-sm text-slate-600">
            ${data.skills.map((skill) => `<p><span class="font-medium text-slate-950">${esc(skill.title)}：</span>${esc(skill.text)}</p>`).join("")}
          </div>
        </article>
      </section>
    </main>
    ${footer()}`;

  const renderPrint = () => `
    <main class="print-sheet px-6 py-10 md:px-10">
      <header class="no-print mb-6 flex justify-end">
        <button onclick="window.print()" class="rounded-lg bg-slate-950 px-4 py-2 text-sm font-medium text-white">打印 / 保存 PDF</button>
      </header>
      <section class="border-b border-slate-200 pb-4">
        <h1 class="text-4xl font-bold text-slate-950">${esc(data.profile.name)} <span class="text-2xl font-normal text-slate-500">${esc(data.profile.englishName)}</span></h1>
        <p class="mt-2 text-lg font-medium text-blue-700">${esc(data.profile.role)}</p>
        <p class="mt-3 text-sm leading-7 text-slate-600">${esc(data.profile.email)} · ${esc(data.profile.phone)} · ${esc(data.profile.city)}</p>
      </section>
      <section class="print-avoid mt-5">
        <h2 class="section-title text-xl font-bold">个人优势</h2>
        <div class="grid gap-3 md:grid-cols-2 print-grid-2">
          ${data.capabilities.map((item) => `
            <article class="rounded-lg border border-slate-100 bg-slate-50 p-3">
              <h3 class="font-bold text-slate-950">${esc(item.title)}</h3>
              <p class="mt-1 text-sm leading-6 text-slate-600">${esc(item.text)}</p>
            </article>`).join("")}
        </div>
      </section>
      <section class="mt-5">
        <h2 class="section-title text-xl font-bold">工作经历</h2>
        <div class="space-y-4">
          ${data.timeline.map((job) => `
            <article class="timeline-item">
              <div class="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                <h3 class="text-lg font-bold text-slate-950">${esc(job.company)}</h3>
                <span class="text-sm text-slate-500">${esc(job.period)}</span>
              </div>
              <p class="mt-1 text-sm font-medium text-blue-700">${esc(job.role)}</p>
              <p class="mt-2 rounded border-l-4 border-blue-200 bg-slate-50 p-2 text-sm leading-6 text-slate-600">${esc(job.context)}</p>
              ${list(job.highlights, "mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700")}
            </article>`).join("")}
        </div>
      </section>
      <section class="mt-5 grid gap-4 md:grid-cols-3 print-grid-2">
        <article class="print-avoid">
          <h2 class="section-title text-xl font-bold">教育背景</h2>
          <p class="font-bold text-slate-950">${esc(data.education.school)}</p>
          <p class="mt-1 text-sm text-slate-600">${esc(data.education.degree)} | ${esc(data.education.period)}</p>
        </article>
        <article class="print-avoid md:col-span-2">
          <h2 class="section-title text-xl font-bold">资格认证</h2>
          ${list(data.certifications, "grid gap-2 text-sm text-slate-700 md:grid-cols-2")}
        </article>
      </section>
      <section class="mt-4">
        <h2 class="section-title text-xl font-bold">专业技能</h2>
        <div class="grid gap-2 md:grid-cols-4 print-grid-2">
          ${data.skills.map((skill) => `
            <article class="skill-card rounded-lg border border-slate-100 bg-slate-50 p-3">
              <h3 class="font-bold text-slate-950">${esc(skill.title)}</h3>
              <p class="mt-1 text-xs leading-5 text-slate-600">${esc(skill.text)}</p>
            </article>`).join("")}
        </div>
      </section>
    </main>`;

  const renderers = {
    portfolio: renderPortfolio,
    resume: renderResume,
    print: renderPrint,
  };

  root.innerHTML = renderers[page]();
  if (window.lucide) window.lucide.createIcons();
})();
