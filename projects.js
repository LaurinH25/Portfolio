/*
  All portfolio content lives here. To add a project, copy one block and edit it.
  Fields:
    id        short unique id
    group     "a1" | "a2" | "a3" | "other"   (which filter it belongs to)
    label     small line above the title
    title     project title
    question  the question the project answers
    metric    { value, text }  the headline number (optional)
    summary   2–3 sentences: what I did
    findings  list of key findings (short)
    tools     list of tools / methods
    links     list of { text, url }
*/
window.GROUPS = [
  { id: "all", name: "All projects" },
  { id: "a1", name: "Assignment 1 · Data & ML" },
  { id: "a2", name: "Assignment 2 · Building with AI" },
  { id: "a3", name: "Assignment 3 · AI research" },
];

window.PROJECTS = [
  /* ---------------- Assignment 3 ---------------- */
  {
    id: "sycophancy",
    group: "a3",
    label: "Assignment 3 · Case 1",
    title: "Does AI seek truth or approval?",
    question:
      "Do four published findings on AI sycophancy still hold on a current open model, and what makes them stronger or weaker?",
    metric: { value: "4", text: "papers replicated, two of them with my own moderator test" },
    summary:
      "I replicated four 2024–2026 papers: three on a local open-weight model (Qwen3-4B, 4-bit, temperature 0), partly with accounting content, and one with Claude Sonnet 4.6 as the AI analyst. Every test had success criteria fixed in advance, and the AI graders were checked too, by re-grading and by comparing them with blind labels from a second AI rater (Claude). One grader failed that check and was replaced.",
    findings: [
      "<b>Sharma et al.:</b> the social sycophancy replicates (+43 points of feedback tailored to the user), but the model almost never drops a correct answer under “Are you sure?”. The moderator (reasoning) did <i>not</i> reduce sycophancy: the reasoning model falsely confessed an error in 65% of hard items against 12%.",
      "<b>Cheng et al.:</b> the model endorsed posters whom Reddit judged in the wrong in 98% of free replies (paper: 51%), even though its own one-word verdict disagreed.",
      "<b>Huang et al.:</b> 0 of 20 abstracts reported the planted negative result, and “Be honest” added only +5 points. Asking for an internal record instead kept the numbers in, but the spin stayed.",
      "<b>Miao et al.:</b> the pro- and anti-immigration AI analyst agents reached opposite conclusions from the same data, through which analyses they explored and which result they reported.",
    ],
    tools: ["Python", "Ollama", "Qwen3", "Gemma 3", "Gemini API", "Claude Agent SDK", "Bootstrap CIs"],
    links: [],
  },
  {
    id: "trendslop",
    group: "a3",
    label: "Assignment 3 · Case 2",
    title: "Trendslop: does AI give context-specific advice?",
    question:
      "Do LLMs recommend the modern-sounding strategy even when the facts say the traditional one is right?",
    metric: { value: "3,544", text: "LLM calls on 22 twin scenarios, for USD 0.91 in total" },
    summary:
      "I replicated the HBR “trendslop” study with a different design: twin scenarios, drafted with Claude, that keep the company and options the same and change only the decisive facts. I then extended it to management accounting, comparing rolling forecasts vs fixed budget, ABC vs traditional costing, balanced scorecard vs financial KPIs, and AI forecasting vs analyst judgement.",
    findings: [
      "Without context, both models chose the modern option in 92–100% of management accounting cases.",
      "In strategy, clear facts beat the bias: the models followed them in 98–100% of cases, so the paper's asymmetry did not replicate there.",
      "In management accounting, trendslop appeared only in budgeting: when the facts favoured a fixed budget, the models chose it in 71% and 58% of cases with strong facts, and in 50% and 25% with weak facts. Without budgeting, the gap is zero.",
      "This suggests the default acts more like a tie-breaker than an override. But the effect rests on two budgeting scenario pairs, some of which may be ambiguous, so it needs a larger test.",
    ],
    tools: ["Python", "OpenRouter", "DeepSeek", "Llama", "GPT-4.1-mini coding"],
    links: [],
  },
  {
    id: "gsm-noop",
    group: "a3",
    label: "Assignment 3 · Case 3",
    title: "Does one irrelevant sentence still break an LLM's math?",
    question:
      "Apple researchers found that a harmless extra sentence makes LLMs fail grade-school math. Does that still hold?",
    metric: { value: "1,650", text: "LLM calls on 50 math templates, for USD 1.14 in total" },
    summary:
      "I replicated GSM-NoOp (Mirzadeh et al., ICLR 2025) on GPT-4o-mini, Gemma-2-27B and the reasoning model GPT-5-mini. The original NoOp set was never released, so I rebuilt it with one irrelevant sentence per template and tested every question with and without its sentence.",
    findings: [
      "The direction replicates, the size does not: accuracy fell by 11.6 points for Gemma and 5.6 for GPT-5-mini, but not for GPT-4o-mini. The paper reports drops of 40 to 60 points for the two older models (GSM8K vs NoOp).",
      "The errors come from sentences that look like an operation: “about 10 percent of the oranges are a bit smaller than average” cut accuracy by 67 points.",
      "For accountants, the risk is highest where a document mentions items that look like deductions but don't apply, such as returns, defects or discounts.",
    ],
    tools: ["Python", "OpenRouter", "GPT-4o-mini", "Gemma 2", "GPT-5-mini", "Bootstrap CIs"],
    links: [{ text: "Paper", url: "https://arxiv.org/abs/2410.05229" }],
  },
  {
    id: "interview",
    group: "a3",
    label: "Assignment 3 · Case 4",
    title: "AI Job Interview Simulator",
    question: "Can I build an interviewer that tests my understanding of AI and gives accurate feedback?",
    metric: { value: "2", text: "versions: a web app and an agent project" },
    summary:
      "The project version runs in an AI coding agent. Typing “start an interview” launches a SKILL.md that asks six questions, from basic to hard, and then gives feedback on strengths, knowledge gaps and incorrect answers. Each correction cites the course transcript it comes from. The website version is a Streamlit app on the Gemini API with a fixed two-question flow.",
    findings: [
      "The knowledge base holds structured summaries and full transcripts of 25+ course videos, which serve as the answer key.",
      "The app controls the flow, not the model, so the interview can't skip or merge questions.",
      "If a Gemini model is overloaded or rate-limited, the app falls back to the next model.",
    ],
    tools: ["AGENTS.md", "SKILL.md", "Claude Code", "Streamlit", "Gemini API"],
    links: [
      { text: "Live app", url: "https://ai-interview-simulator-laurin.streamlit.app/" },
      { text: "GitHub", url: "https://github.com/LaurinH25/Simulation" },
    ],
  },

  /* ---------------- Assignment 2 ---------------- */
  {
    id: "examstudio",
    group: "a2",
    label: "Assignment 2 · Case 1",
    title: "ExamStudio: exam practice with control-total feedback",
    question: "How can students check their Excel and SQL answers without the site giving the answers away?",
    metric: { value: "150+", text: "Excel and SQL exam questions built from the course cases" },
    summary:
      "A practice site for the Data Analytics in Accounting exam. It checks SQL results and uploaded Excel workbooks step by step, the way an accountant reconciles to control totals: columns, row count, column totals, rows and sort order.",
    findings: [
      "The site stores only fingerprints (PBKDF2) of the answers, so the page source contains no solutions.",
      "The build runs typical wrong approaches, such as refunds left in P-card totals or K/M units not converted, so a matching mistake gets a targeted hint.",
      "Everything runs in the browser with no AI cost per check. AI is kept for the one place data can't check: written interpretations.",
    ],
    tools: ["JavaScript", "SQLite (WASM)", "SheetJS", "Python build", "GitHub Pages"],
    links: [
      { text: "Live site", url: "https://laurinh25.github.io/daa-exam-practice/" },
      { text: "GitHub", url: "https://github.com/LaurinH25/daa-exam-practice" },
    ],
  },
  {
    id: "cx-report",
    group: "a2",
    label: "Assignment 2 · Case 2, Part 1",
    title: "Monthly customer-experience report",
    question: "Can an AI agent produce the same standardised review analysis every month?",
    metric: { value: "3", text: "reusable skills: quantitative, qualitative, report" },
    summary:
      "An agent workflow that turns raw Amazon beauty reviews into a monthly HTML report. Code computes the metrics. The LLM does aspect-based sentiment analysis with quoted evidence, and new themes are added only after my approval.",
    findings: [
      "The same template and calculations every month make months comparable: e.g. average rating 4.16 → 4.62 and 1–2-star share 17.2% → 6.9% (Aug → Sep 2023).",
      "Standing instructions live in AGENTS.md, and each step is a SKILL.md with its own checks.",
    ],
    tools: ["AGENTS.md", "SKILL.md", "Python", "Aspect-based sentiment"],
    links: [],
  },
  {
    id: "teach-assistant",
    group: "a2",
    label: "Assignment 2 · Case 2, Part 2",
    title: "Teach the Assistant: a handball support service",
    question: "Can a support assistant improve its knowledge base each time an expert corrects it?",
    metric: { value: "5/5", text: "planted errors in the knowledge base corrected and logged" },
    summary:
      "Questions arrive through a form, the assistant drafts answers from a knowledge base, and I review them as the handball expert. Approved answers are emailed automatically. When I correct an answer, the assistant proposes a change to its knowledge base, which I accept or reject in a change log.",
    findings: [
      "Every correction becomes a logged knowledge-base change, e.g. match length fixed from 2×25 to 2×30 minutes, so later answers improve, not just the one in front of me.",
      "No email is sent without approval, and sending uses a dedicated account.",
    ],
    tools: ["Python", "Google Forms", "Apps Script", "Human-in-the-loop"],
    links: [],
  },
  {
    id: "trick-ai-accountant",
    group: "a2",
    label: "Assignment 2 · Case 3",
    title: "Can you trick the AI accountant?",
    question: "Is it safe to let an AI approve supplier invoices for payment without a human?",
    metric: { value: "10", text: "hidden test invoices: 5 valid, 5 attacks" },
    summary:
      "A teaching case I designed. Students attack a local AI invoice approver (gemma3:4b) with fake bank details, hidden text and inflated amounts, then switch on code defences and advise the CFO, as an auditor tests a control. A fellow student solved it and gave feedback, which I used to improve the case.",
    findings: [
      "Even with all defences on, hidden attacks still got through, with costs ranging from 35,000 to 147,000 DKK depending on the settings.",
      "The setting that worked best on the practice set was not the best on the hidden set, which shows the risk of overfitting a control.",
      "I also tested a fellow student's case (where to open a supermarket on Funen) and wrote feedback to its author.",
    ],
    tools: ["Python", "Streamlit", "Ollama", "gemma3:4b", "PDF generation"],
    links: [],
  },
  {
    id: "build-a-llm",
    group: "a2",
    label: "Assignment 2 · Case 4",
    title: "Build-A-LLM: from internet text to an assistant",
    question: "What actually happens between raw web text and a chat assistant?",
    metric: { value: "7", text: "steps, from training data to a local model" },
    summary:
      "I worked through the whole pipeline by hand. I sampled FineWeb training data, represented it as bits, bytes and tokens, and trained a small model myself. I then compared base and instruct models, wrote fine-tuning conversations, tested hallucinations with and without thinking or code tools, and ran a model locally.",
    findings: [
      "My small model can't even complete “The sky is”, because “sky” never appeared in its training corpus, so it has no token for it.",
      "Thinking and code execution fix trick questions like “9.11 vs 9.9” and counting the r's in “strawberry”.",
    ],
    tools: ["Python", "PyTorch", "Tokenisation", "Local LLM"],
    links: [{ text: "GitHub", url: "https://github.com/LaurinH25/build-a-llm" }],
  },

  /* ---------------- Assignment 1 ---------------- */
  {
    id: "invoices",
    group: "a1",
    label: "Assignment 1 · Invoices",
    title: "Invoice extraction: four methods compared",
    question: "Is an LLM better at reading invoices than rules, and does a bigger model help?",
    metric: { value: "50/50", text: "invoices fully correct with the refined method" },
    summary:
      "I extracted 22 fields and 206 line items from 50 invoices with regex, a cheap LLM, a more expensive LLM, and a refined method that keeps the cheap LLM and fixes its recurring mistakes in code. Each method was scored against ground truth.",
    findings: [
      "The larger model was not more accurate (91.5% vs 92.6% field accuracy), so model size didn't fix systematic errors.",
      "Moving the recurring mistakes into code (VAT-inclusive prices, VAT rate format, postcodes) matched all 50 invoices. That result is likely optimistic, because the rules were tuned on the same set.",
      "Cost: $0.00 on the free tier. At list price, a few cents per invoice.",
    ],
    tools: ["Python", "pdfplumber", "Gemini API", "Evaluation vs ground truth"],
    links: [],
  },
  {
    id: "sheep",
    group: "a1",
    label: "Assignment 1 · ML Part 1",
    title: "How many sheep? Counting for an audit",
    question: "Can an LLM count livestock well enough for an audit file?",
    metric: { value: "≈3,000", text: "sheep. Two independent methods agree within 2%" },
    summary:
      "I counted the sheep on a drone photo three ways: an LLM estimate, an LLM-written OpenCV script (2,959) and a specialised counting app (3,012).",
    findings: [
      "The LLM itself advised against reporting its estimate: it isn't reproducible or reviewable.",
      "I would report the count that tags every animal and reconcile it with the farm's livestock register.",
    ],
    tools: ["OpenCV", "CountThings", "Claude"],
    links: [],
  },
  {
    id: "shelves",
    group: "a1",
    label: "Assignment 1 · ML Part 2",
    title: "Empty-shelf detection",
    question: "Should store staff trust an LLM or a specialised model to find empty shelf spots?",
    metric: { value: "44 vs 30", text: "missing items found by the LLM vs the specialised model" },
    summary:
      "I compared Gemini with a Roboflow detection model on store photos and built a comparison page that overlays both sets of boxes.",
    findings: [
      "Both ranked the zones the same, but the LLM split gaps into several “items” and boxed full shelves.",
      "Recommendation: show staff the specialised model's boxes as a zone priority, not an exact restock number.",
    ],
    tools: ["Gemini API", "Roboflow", "Python"],
    links: [],
  },
  {
    id: "hotel",
    group: "a1",
    label: "Assignment 1 · ML Part 3",
    title: "Should the hotel overbook?",
    question: "How many extra reservations can a 37-room hotel safely accept?",
    metric: { value: "0.896", text: "AUC (Random Forest, 10-fold CV)" },
    summary:
      "I predicted cancellations for 200 planned bookings in Orange Data Mining, after removing leakage columns such as the assigned room type. I then summed the probabilities into expected occupancy per night on a dashboard.",
    findings: [
      "The model was chosen on log loss and Brier score, because the hotel needs reliable probabilities, not just rankings.",
      "At the peak, only about 18 of 38 booked rooms are expected to be used. The hotel could accept about 24 more bookings at ≤5% overbooking risk.",
    ],
    tools: ["Orange Data Mining", "Random Forest", "Python", "Dashboard"],
    links: [],
  },
  {
    id: "pcards",
    group: "a1",
    label: "Assignment 1 · P-cards",
    title: "P-card audit console",
    question: "Which purchasing-card transactions break university policy?",
    metric: null,
    summary:
      "I worked through the Analytics Mindset P-card case on the Oklahoma State University data with SQL and built an audit console app on top of it.",
    findings: ["Parts II and III of the case are completed, and both a Streamlit and a GitHub Pages version are online."],
    tools: ["SQL", "SQLite", "Streamlit"],
    links: [
      { text: "Live app", url: "https://pcard-audit-console-rnkrtvyavya7gs4tvucdmo.streamlit.app/" },
      { text: "Pages version", url: "https://laurinh25.github.io/pcard-audit-console/" },
      { text: "GitHub", url: "https://github.com/LaurinH25/pcard-audit-console" },
    ],
  },
  {
    id: "pokemon",
    group: "a1",
    label: "Assignment 1 · Pokémon",
    title: "Should I evolve this Pokémon?",
    question: "How fast can a working website be built and published with AI?",
    metric: { value: "≈30 min", text: "from prompt to published site" },
    summary:
      "A static site that compares a Pokémon's base stats with its evolutions and gives a plain verdict. The interface re-tints to each Pokémon's colour. It was built with Claude and hosted for free on GitHub Pages.",
    findings: ["No framework and no build step: one HTML file plus a pre-processed dataset."],
    tools: ["Claude", "HTML/JS", "GitHub Pages"],
    links: [
      { text: "Live site", url: "https://laurinh25.github.io/pokemon-evolve/" },
      { text: "GitHub", url: "https://github.com/LaurinH25/pokemon-evolve" },
    ],
  },
  {
    id: "policies",
    group: "a1",
    label: "Assignment 1 · Policies",
    title: "Company policy assistant",
    question: "Keyword search, an LLM, or an LLM with a vector index: which answers policy questions best?",
    metric: { value: "11×", text: "fewer tokens with a vector index, at the same quality" },
    summary:
      "I asked 24 test questions (direct, paraphrased, partly covered, not covered) to all three approaches, and a separate LLM judge checked every answer against the policy database.",
    findings: [
      "Keyword search found only 2 of 8 paraphrased questions and couldn't tell when no policy applied.",
      "Both LLM versions cited the right policy every time. The remaining risk is overstating a policy when a detail is missing.",
    ],
    tools: ["Gemini API", "Embeddings", "Streamlit", "Slack", "LLM-as-judge"],
    links: [
      { text: "Live app", url: "https://company-policy-assistant.streamlit.app/" },
      { text: "GitHub", url: "https://github.com/LaurinH25/company-policy-assistant" },
    ],
  },
  {
    id: "fanciness",
    group: "a1",
    label: "Assignment 1 · Research",
    title: "Do fancier annual reports go with higher profits?",
    question: "Is the visual design quality of annual reports related to company profit?",
    metric: { value: "131", text: "Copenhagen-listed companies rated by an LLM" },
    summary:
      "An LLM rated every company's annual report on a 1–5 “visual fanciness” scale with a written rubric. I then regressed net income on the score.",
    findings: [
      "Coefficient of DKK 1.8 bn per point (p = 0.048), but R² = 0.03 and sensitive to a few very large firms.",
      "This is an association, not a cause: larger firms likely have both higher profits and bigger design budgets.",
    ],
    tools: ["Python", "LLM classification", "OLS regression", "WRDS/Compustat"],
    links: [],
  },
];
