---
layout: studio
permalink: /
title: "Yuntao Li"
redirect_from:
  - /about/
  - /about.html
---

{% include base_path %}

<section id="about" class="profile" aria-labelledby="profile-name">
  <div class="biography">
    <div class="profile-names">
      <h1 id="profile-name">Yuntao Li</h1>
      <span class="profile-cn" lang="zh-Hans">李云韬</span>
    </div>
    <p>I am a Ph.D. student in Computer &amp; Information Science &amp; Engineering at the <strong>University of Florida</strong>, working with Prof. Hoang-Dung Tran in the <a href="https://sites.google.com/view/v2a2/about">Verification and Validation for Learning-enabled Autonomy Lab (V2LA)</a>.</p>
    <p>Autonomous robots and vehicles rely on deep neural networks and learned world models to perceive uncertain environments, where classical worst-case verification alone is often too conservative or too slow for closed-loop control. My research bridges <strong>formal set-based reachability</strong> (<strong>Star</strong> and <strong>ProbStar</strong> methods in <a href="https://github.com/V2A2/StarV">StarV</a>) with <strong>online quantitative runtime verification</strong> — propagating calibrated perception and scene uncertainty through temporal specifications to certify and guide safe trajectories in real time.</p>
    <p>Much of my work is conducted in collaboration with <strong>Toyota North America R&amp;D</strong>, and I welcome discussions on research collaborations and internships in formal verification, safe AI, and autonomous robotics.</p>
    <div class="wrs-tags">
      <span class="wrs-tag">Formal Methods</span>
      <span class="wrs-tag">Reachability Analysis</span>
      <span class="wrs-tag">Runtime Verification</span>
      <span class="wrs-tag">Robotics &amp; Autonomy</span>
    </div>
  </div>

  <aside class="profile-aside">
    <div class="portrait-frame">
      <img src="{{ base_path }}/images/profile.jpg" alt="Yuntao Li" fetchpriority="high">
      <nav class="portrait-dock" aria-label="Contact and profiles">
        <a aria-label="Copy email" data-hint="Copy yli17@ufl.edu" data-email="yli17@ufl.edu" href="mailto:yli17@ufl.edu" id="email-copy" title="Click to copy email">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2"></rect>
            <path d="m3 7 9 6 9-6"></path>
          </svg>
        </a>
        <a aria-label="Curriculum Vitae" data-hint="CV (PDF)" href="{{ base_path }}/files/CV_YuntaoLi.pdf">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"></path>
            <path d="M14 2v6h6"></path>
            <path d="M8 13h8"></path>
            <path d="M8 17h5"></path>
          </svg>
        </a>
        <a aria-label="Google Scholar" data-hint="Google Scholar" target="_blank" rel="noopener noreferrer" href="https://scholar.google.com/citations?user=_RzS3uMAAAAJ&hl=en">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 3 1.5 9 12 15 22.5 9 12 3Z"></path>
            <path d="M5 12.1v4.2c0 1.2 3.1 3.2 7 3.2s7-2 7-3.2v-4.2l-7 4-7-4Z"></path>
          </svg>
        </a>
        <a aria-label="GitHub" data-hint="GitHub" target="_blank" rel="noopener noreferrer" href="https://github.com/929937690">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .5C5.7.5.6 5.6.6 11.9c0 5 3.3 9.3 7.9 10.8.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 .1.5 2.7 3.2 1.9.1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.6.1-3.1 0 0 1-.3 3.2 1.2.9-.3 1.9-.4 2.9-.4s2 .1 2.9.4c2.2-1.5 3.2-1.2 3.2-1.2.6 1.5.2 2.8.1 3.1.8.9 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.8C23.4 5.6 18.3.5 12 .5Z"></path>
          </svg>
        </a>
      </nav>
    </div>
  </aside>
</section>

<section id="news" class="reading-section" data-collapsible="news" data-collapse-default="{{ site.collapse_settings.news_default | default: 'collapsed' }}" data-collapse-limit="{{ site.collapse_settings.news_limit | default: 4 }}">
  <div class="section-line">
    <h2>News</h2>
    <div class="section-line__meta">
      <button type="button" class="collapse-pill-btn" data-collapse-toggle="news" aria-expanded="false" hidden>Show all</button>
    </div>
  </div>
  <div class="module-box">
    <ul class="updates">
      <li class="news-entry"><time class="news-date-badge">2026</time><span>First-authored journal article on ProbStar quantitative verification published in <span class="news-highlight"><em>Nonlinear Analysis: Hybrid Systems (NAHS)</em></span>.</span></li>
      <li class="news-entry"><time class="news-date-badge">Nov. 2025</time><span>Paper on quantitative verification for temporal properties of massive linear systems published at <span class="news-highlight">ICFEM 2025</span>.</span></li>
      <li class="news-entry"><time class="news-date-badge">Aug. 2025</time><span>Moved with the V2LA Lab to the <span class="news-highlight">University of Florida</span> (CISE) to continue my Ph.D. with Prof. Hoang-Dung Tran.</span></li>
      <li class="news-entry"><time class="news-date-badge">Jul. 2025</time><span><span class="news-highlight">StarV</span> verification tool paper presented at <span class="news-highlight">CAV 2025</span> (co-first author).</span></li>
      <li class="news-entry"><time class="news-date-badge">May 2025</time><span>ProbStar Temporal Logic paper presented at <span class="news-highlight">HSCC 2025</span>; RNN reachability article published in <span class="news-highlight"><em>Nonlinear Analysis: Hybrid Systems (NAHS)</em></span>.</span></li>
      <li class="news-entry"><time class="news-date-badge">2024</time><span>Paper on perception-based runtime monitoring accepted at <span class="news-highlight">MEMOCODE 2024</span>.</span></li>
    </ul>
  </div>
</section>

<section id="publications" class="reading-section" data-collapsible="publications" data-collapse-default="{{ site.collapse_settings.publications_default | default: 'collapsed' }}" data-collapse-limit="{{ site.collapse_settings.publications_per_category | default: 2 }}">
  <div class="section-line">
    <h2>Publications</h2>
    <div class="section-line__meta">
      <span class="coauthor-note">&ldquo;*&rdquo; indicates co-first authors</span>
      <span class="meta-dot">·</span>
      <a target="_blank" rel="noopener noreferrer" href="https://scholar.google.com/citations?user=_RzS3uMAAAAJ&hl=en">
        <svg width="15" height="15" style="vertical-align:-2.5px;margin-right:4px" aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 3 1.5 9 12 15 22.5 9 12 3Z"></path>
          <path d="M5 12.1v4.2c0 1.2 3.1 3.2 7 3.2s7-2 7-3.2v-4.2l-7 4-7-4Z"></path>
        </svg>Google Scholar ↗
      </a>
      <button type="button" class="collapse-pill-btn" data-collapse-toggle="publications" aria-expanded="false" hidden>Show all</button>
    </div>
  </div>

  <div class="module-box module-box--pubs wrs-pub-groups">
    <div class="pub-group" data-pub-unit="article">
      <button type="button" class="pub-cat-bar" aria-expanded="true">
        <span class="pub-cat-bar__title">Journal Articles</span>
        <span class="pub-cat-bar__right"><span class="pub-cat-count"></span><svg class="pub-cat-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></span>
      </button>
      {% bibliography --query @*[keywords~=journal] %}
    </div>

    <div class="pub-group" data-pub-unit="paper">
      <button type="button" class="pub-cat-bar" aria-expanded="true">
        <span class="pub-cat-bar__title">Conference Papers</span>
        <span class="pub-cat-bar__right"><span class="pub-cat-count"></span><svg class="pub-cat-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></span>
      </button>
      {% bibliography --query @*[keywords~=conference] %}
    </div>

    {% assign has_sub = 'submitted' | scholar_has_public_entries %}
    {% if has_sub %}
    <div class="pub-group" data-pub-unit="manuscript">
      <button type="button" class="pub-cat-bar" aria-expanded="true">
        <span class="pub-cat-bar__title">In Submission</span>
        <span class="pub-cat-bar__right"><span class="pub-cat-count"></span><svg class="pub-cat-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg></span>
      </button>
      {% bibliography --query @*[keywords~=submitted] %}
    </div>
    {% endif %}
  </div>
</section>

<section id="software" class="reading-section">
  <div class="section-line">
    <h2>Open-Source Tools</h2>
  </div>
  <div class="module-box">
    <ul class="project-list">
      <li class="project-row">
        <a href="https://github.com/V2A2/StarV" target="_blank" rel="noopener">
          <div class="project-row__top">
            <span class="project-row__name">StarV</span>
            <small class="project-row__handle">V2A2/StarV</small>
            <span class="project-row__role">Main Developer · CAV '25</span>
            <span class="external" aria-hidden="true">↗</span>
          </div>
          <p class="project-row__desc">Qualitative and quantitative verification framework for learning-enabled systems using Star and ProbStar reachability.</p>
        </a>
      </li>
      <li class="project-row">
        <a href="https://github.com/verivital/nnv" target="_blank" rel="noopener">
          <div class="project-row__top">
            <span class="project-row__name">NNV</span>
            <small class="project-row__handle">verivital/nnv</small>
            <span class="project-row__role">Contributor</span>
            <span class="external" aria-hidden="true">↗</span>
          </div>
          <p class="project-row__desc">Set-based verification toolbox for deep neural networks and learning-enabled autonomous cyber-physical systems.</p>
        </a>
      </li>
    </ul>
  </div>
</section>

<section id="education" class="reading-section">
  <div class="section-line">
    <h2>Education</h2>
  </div>
  <div class="module-box">
    <ul class="edu-list">
      <li class="edu-row">
        <time class="edu-date">2025 – Present</time>
        <div class="edu-body">
          <div class="edu-title"><strong>University of Florida (UF)</strong> — Ph.D. in Computer Science</div>
          <div class="edu-meta">Department of Computer &amp; Information Science &amp; Engineering (CISE) · Advisor: Prof. Hoang-Dung Tran</div>
        </div>
      </li>
      <li class="edu-row">
        <time class="edu-date">2021 – 2025</time>
        <div class="edu-body">
          <div class="edu-title"><strong>University of Nebraska–Lincoln (UNL)</strong> — Ph.D. in Computer Science</div>
          <div class="edu-meta">Advisor: Prof. Hoang-Dung Tran · Transferred with V2LA Lab to the University of Florida</div>
        </div>
      </li>
      <li class="edu-row">
        <time class="edu-date">2016 – 2020</time>
        <div class="edu-body">
          <div class="edu-title"><strong>University of Nebraska at Kearney (UNK)</strong> — B.S. in Computer Science (<em>Summa Cum Laude</em>)</div>
          <div class="edu-meta">Comprehensive Major · Advisor: Prof. Sherri K. Weitl-Harms</div>
        </div>
      </li>
    </ul>
  </div>
</section>

<section id="teaching" class="reading-section">
  <div class="section-line">
    <h2>Service and Teaching</h2>
  </div>
  <div class="module-box">
    <dl class="service-list">
      <div class="service-row">
        <dt>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 6C9 4 6 3.5 2 4v15c4-.5 7 0 10 2 3-2 6-2.5 10-2V4c-4-.5-7 0-10 2Zm0 0v15M5 8l4 1m-4 3 4 1"/></svg>
          Journal Reviewer
        </dt>
        <dd>
          <span>MultiMedia Tools and Applications <time>2023</time> <time>2024</time></span>
          <span>IEEE Design &amp; Test <time>2023</time></span>
        </dd>
      </div>
      <div class="service-row">
        <dt>
          <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="5" r="3"/><path d="M6 13a6 5 0 0 1 12 0M3 13h18v3H3zM6 16l1 6h10l1-6M19 13V8l2-2"/></svg>
          Conference Reviewer / PC
        </dt>
        <dd>
          <span>L4DC <time>2025</time> <time>2026</time> <time>2027</time></span>
          <span>CAV <time>2026</time></span>
          <span>CDC <time>2026</time></span>
          <span>NeuS <time>2026</time></span>
          <span>QEST+FORMATS <time>2025</time></span>
          <span>SAIV <time>2024</time> <time>2026</time></span>
          <span>ERAS <time>2025</time></span>
        </dd>
      </div>
      <div class="service-row">
        <dt>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m9 12 2 2 4-4"/><path d="M12 22c5.5-2.5 8-6.5 8-12V5l-8-3-8 3v5c0 5.5 2.5 9.5 8 12Z"/></svg>
          Artifact Reviewer
        </dt>
        <dd>
          <span>HSCC/ICCPS <time>2026</time> <time>2027</time></span>
          <span>CAV <time>2026</time></span>
          <span>FormaliSE <time>2024</time> <time>2026</time></span>
          <span>QEST+FORMATS <time>2025</time></span>
        </dd>
      </div>
      <div class="service-row">
        <dt>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
          Teaching &amp; Lectures
        </dt>
        <dd class="service-dd-block">
          <div><strong>Guest Lecturer</strong> — CSCE 322 Programming Language Concepts (UNL, <time>Spring '25</time>); CSCE 460/860 Software Engineering for Robotics (UNL, <time>Fall '24</time>)</div>
          <div><strong>Teaching Assistant (UF)</strong> — COP 5556 Programming Language Principles (<time>Fall '26</time>)</div>
          <div><strong>Teaching Assistant (UNL)</strong> — CSCE 322 (<time>Fall '24</time> <time>Spring '25</time>); CSCE 460/860 (<time>Spring '23–'25</time>)</div>
          <div><strong>Teaching Assistant (UNK)</strong> — CYBR 407, CYBR 330 (<time>Fall '20</time>); CYBR 103, CYBR 101 (<time>Spring '20</time>)</div>
        </dd>
      </div>
      <div class="service-row">
        <dt>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          Mentoring
        </dt>
        <dd class="service-dd-block">
          <div><strong>M.S.:</strong> Stuti Ruparel (UF) · <strong>Undergraduates (UF):</strong> Zou Li David, Nathan Chin-Lue, Son Tran, Benjamin Kojusner · <strong>REU:</strong> Skyloer Cole (WPI)</div>
        </dd>
      </div>
    </dl>
  </div>
</section>
