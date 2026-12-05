import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  HeartHandshake, Home, Users, HeartPulse, Heart, Moon, Wallet,
  BriefcaseBusiness, ShieldCheck, FileText, Sparkles, Menu, X,
  Plus, CarFront, MapPin, ArrowUpRight, ArrowDownRight,
  Stethoscope, GraduationCap, Bell, Search, CheckCircle2,
  Clock, Trash2, BookOpen, IndianRupee
} from "lucide-react";

type Page =
  | "Dashboard" | "Family Care" | "Health Care" | "Rest & Sleep"
  | "Income" | "Jobs" | "Benefits" | "Documents"
  | "Safety" | "AI Assistant";

type Transaction = {
  id: number;
  kind: "income" | "expense";
  amount: number;
  date: string;
};

const navigation = [
  { name: "Dashboard", icon: Home },
  { name: "Family Care", icon: Users },
  { name: "Health Care", icon: HeartPulse },
  { name: "Rest & Sleep", icon: Moon },
  { name: "Income", icon: Wallet },
  { name: "Jobs", icon: BriefcaseBusiness },
  { name: "Benefits", icon: HeartHandshake },
  { name: "Documents", icon: FileText },
  { name: "Safety", icon: ShieldCheck },
  { name: "AI Assistant", icon: Sparkles }
] as const;

const descriptions: Record<Page, string> = {
  Dashboard: "Your wellbeing matters, on the road and at home.",
  "Family Care": "Supporting drivers and the families who depend on them.",
  "Health Care": "Your health deserves attention and care.",
  "Rest & Sleep": "A rested driver is a safer driver.",
  Income: "Understand your earnings and everyday expenses.",
  Jobs: "Explore employment and skill-development resources.",
  Benefits: "Explore government welfare and support information.",
  Documents: "Keep track of important vehicle documents.",
  Safety: "Your safety is our priority.",
  "AI Assistant": "Your DriverCare information guide."
};

const features = [
  { title: "Family Welfare", description: "Education and family support resources.", icon: Users, page: "Family Care" as Page, color: "green" },
  { title: "Health Support", description: "Healthcare information and wellness.", icon: Stethoscope, page: "Health Care" as Page, color: "blue" },
  { title: "Rest & Sleep", description: "Learn about rest and driver fatigue.", icon: Moon, page: "Rest & Sleep" as Page, color: "purple" },
  { title: "Income Management", description: "Track earnings and daily expenses.", icon: Wallet, page: "Income" as Page, color: "orange" },
  { title: "Employment", description: "Explore driver career opportunities.", icon: BriefcaseBusiness, page: "Jobs" as Page, color: "blue" },
  { title: "Government Benefits", description: "Explore welfare scheme information.", icon: HeartHandshake, page: "Benefits" as Page, color: "green" }
];

const jobResources = [
  ["Taxi Driver Opportunities", "Explore taxi and cab driver roles. Check employer requirements, licence conditions and pay before applying."],
  ["Truck and Transport Jobs", "Explore logistics and transport career opportunities."],
  ["Delivery Driver Opportunities", "Explore delivery work and understand the terms before accepting a role."],
  ["Professional Skill Development", "Look for recognised driving, road-safety and vocational training."],
  ["Employment Preparation", "Prepare a current CV, licence details and work experience summary."]
];

const benefitResources = [
  ["e-Shram", "Explore the official portal for information about registration and unorganised-worker support. Eligibility and benefits depend on current government rules."],
  ["Ayushman Bharat PM-JAY", "Check official eligibility and available health coverage information."],
  ["National Career Service", "Explore employment services and career resources on the official government portal."],
  ["State Welfare Schemes", "Check current Andhra Pradesh government announcements and eligibility requirements."],
  ["Social Security and Insurance", "Learn about available insurance and social-security programmes. Verify terms with official providers."]
];

const documentItems = [
  "Driving licence",
  "Vehicle registration certificate (RC)",
  "Vehicle insurance",
  "Pollution Under Control (PUC) certificate",
  "Fitness certificate, where applicable",
  "Permit, where applicable"
];

function App() {
  const [page, setPage] = useState<Page>("Dashboard");
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [amount, setAmount] = useState("");
  const [kind, setKind] = useState<"income" | "expense">("income");
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [checkedDocs, setCheckedDocs] = useState<string[]>([]);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("drivercare-transactions");
      if (saved) setTransactions(JSON.parse(saved));
    } catch {
      setTransactions([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("drivercare-transactions", JSON.stringify(transactions));
    } catch {
      // The app remains usable if local storage is unavailable.
    }
  }, [transactions]);

  const income = useMemo(
    () => transactions.filter(t => t.kind === "income").reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  const expenses = useMemo(
    () => transactions.filter(t => t.kind === "expense").reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );

  const filteredNavigation = navigation.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  function addTransaction(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const value = Number(amount);
    if (!Number.isFinite(value) || value <= 0) return;

    setTransactions(old => [
      { id: Date.now(), kind, amount: value, date: new Date().toLocaleDateString("en-IN") },
      ...old
    ]);
    setAmount("");
    setShowForm(false);
  }

  function deleteTransaction(id: number) {
    setTransactions(old => old.filter(item => item.id !== id));
  }

  function toggleDocument(item: string) {
    setCheckedDocs(old =>
      old.includes(item) ? old.filter(doc => doc !== item) : [...old, item]
    );
  }

  function askAssistant(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = question.trim().toLowerCase();
    if (!q) return;

    let response =
      "I can help you explore DriverCare topics such as family support, health awareness, rest, income tracking, jobs, government benefits, documents and road safety. Choose a section from the menu for more information.";

    if (q.includes("benefit") || q.includes("scheme") || q.includes("government")) {
      response = "Explore the Benefits section for starting points such as e-Shram, PM-JAY and employment resources. Scheme eligibility, registration and benefits can change. Always confirm details on the official government portal before applying.";
    } else if (q.includes("job") || q.includes("work") || q.includes("employment")) {
      response = "Visit the Jobs section for driver employment and skill-development resources. Check the employer, job location, licence requirements, payment terms and working conditions before accepting an offer.";
    } else if (q.includes("health") || q.includes("hospital") || q.includes("medical")) {
      response = "Visit Health Care for general wellness and healthcare information. For urgent medical concerns, contact local emergency services or a qualified healthcare professional.";
    } else if (q.includes("sleep") || q.includes("rest") || q.includes("tired")) {
      response = "Visit Rest & Sleep for information about adequate rest and fatigue awareness. Never continue driving when you are too tired to do so safely. Stop somewhere safe and rest.";
    } else if (q.includes("income") || q.includes("expense") || q.includes("money")) {
      response = "Open Income to record your earnings and expenses. Your entries are saved in this browser on this device. They are not uploaded to a cloud account.";
    } else if (q.includes("document") || q.includes("licence") || q.includes("license")) {
      response = "Open Documents to use the vehicle document checklist. Tick each item when you have checked it. The checklist is a reminder, not official document verification.";
    } else if (q.includes("family") || q.includes("education")) {
      response = "Visit Family Care for education, family welfare and household financial-planning resources.";
    } else if (q.includes("safety") || q.includes("emergency")) {
      response = "Visit Safety for road-safety awareness and emergency preparedness. For an emergency in India, call the appropriate local emergency service; 112 is the national emergency number.";
    }

    setAnswer(response);
    setQuestion("");
  }

  function openPage(nextPage: Page) {
    setPage(nextPage);
    setMenu(false);
    setSearch("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderResourcePage(
    title: string,
    intro: string,
    items: string[][]
  ) {
    const filtered = items.filter(item =>
      item.join(" ").toLowerCase().includes(search.toLowerCase())
    );

    return (
      <>
        <section className="page-intro">
          <HeartHandshake size={36} />
          <h2>{title}</h2>
          <p>{intro}</p>
        </section>
        <div className="section-search">
          <Search size={18} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search this section..."
          />
        </div>
        <div className="feature-grid">
          {filtered.map(([heading, description]) => (
            <article className="feature-card" key={heading}>
              <Heart size={23} className="card-heart" />
              <h3>{heading}</h3>
              <p>{description}</p>
            </article>
          ))}
          {filtered.length === 0 && <p>No matching information found.</p>}
        </div>
      </>
    );
  }

  function renderPage() {
    switch (page) {
      case "Dashboard":
        return (
          <>
            <section className="hero">
              <div>
                <span className="tagline">
                  <HeartHandshake size={17} /> CARE BEYOND THE ROAD
                </span>
                <h2>You care for every journey.<span> Let us care for you.</span></h2>
                <p>Your health, rest, family and livelihood deserve attention too.</p>
                <button className="primary-btn" onClick={() => openPage("Family Care")}>
                  Explore Family Care →
                </button>
              </div>
              <div className="hero-icon">
                <CarFront size={100} />
                <HeartHandshake size={45} />
              </div>
            </section>

            <div className="section-heading">
              <h2>Our Care Services</h2>
              <p>Information and tools for drivers and their families.</p>
            </div>

            <div className="feature-grid">
              {features.map(item => {
                const Icon = item.icon;
                return (
                  <button className="feature-card" key={item.title} onClick={() => openPage(item.page)}>
                    <div className={`feature-icon ${item.color}`}><Icon size={25} /></div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <span className="learn-more">Explore →</span>
                  </button>
                );
              })}
            </div>

            <div className="section-heading"><h2>Your Financial Overview</h2></div>
            <div className="stats-grid">
              <Stat title="Total Income" value={income} icon={ArrowDownRight} />
              <Stat title="Total Expenses" value={expenses} icon={ArrowUpRight} />
              <Stat title="Remaining" value={income - expenses} icon={Wallet} />
            </div>
            <button className="primary-btn add-btn" onClick={() => setShowForm(true)}>
              <Plus size={18} /> Add Income / Expense
            </button>
          </>
        );

      case "Family Care":
        return renderResourcePage("Your family matters.", "Behind every driver is a family with hopes, responsibilities and dreams.", [
          ["Education Support", "Explore scholarships and education assistance through official institutions."],
          ["Family Welfare", "Discover verified family welfare resources and support services."],
          ["Emergency Contacts", "Keep important family and trusted contact details available privately on your own device."],
          ["Financial Planning", "Explore household budgeting, savings and financial education."]
        ]);

      case "Health Care":
        return renderResourcePage("Take care of your health.", "Access general health information and learn how to find appropriate healthcare.", [
          ["Medical Facilities", "Use trusted maps and official health directories to find medical facilities."],
          ["Preventive Checkups", "Learn why routine health checkups and qualified medical advice matter."],
          ["Mental Wellbeing", "Explore general wellbeing information and professional support resources."],
          ["Health Awareness", "Learn about hydration, nutrition, movement and healthy habits."]
        ]);

      case "Rest & Sleep":
        return renderResourcePage("Rest is not a luxury. It is a necessity.", "Every driver deserves a safe opportunity to rest and recover.", [
          ["Rest Facilities", "Look for verified facilities along your route before travelling."],
          ["Washroom Facilities", "Check facility availability and accessibility before relying on a location."],
          ["Sleep Awareness", "Learn about the importance of sufficient sleep and fatigue awareness."],
          ["Break Planning", "Plan regular breaks and stop safely whenever you feel too tired to drive."]
        ]);

      case "Income":
        return (
          <>
            <section className="page-intro">
              <Wallet size={36} />
              <h2>Your work. Your earnings.</h2>
              <p>Record income and expenses to understand your finances.</p>
            </section>
            <div className="stats-grid">
              <Stat title="Total Income" value={income} icon={ArrowDownRight} />
              <Stat title="Total Expenses" value={expenses} icon={ArrowUpRight} />
              <Stat title="Remaining" value={income - expenses} icon={Wallet} />
            </div>
            <button className="primary-btn add-btn" onClick={() => setShowForm(true)}>
              <Plus size={18} /> Add Transaction
            </button>
            <div className="section-heading"><h2>Transaction History</h2></div>
            <div className="transaction-list">
              {transactions.length === 0 ? (
                <p>No transactions yet. Add your first income or expense.</p>
              ) : transactions.map(item => (
                <div className="transaction-row" key={item.id}>
                  <div>
                    <strong>{item.kind === "income" ? "Income" : "Expense"}</strong>
                    <small>{item.date}</small>
                  </div>
                  <strong className={item.kind === "income" ? "positive" : "negative"}>
                    {item.kind === "income" ? "+" : "-"}₹{item.amount.toLocaleString("en-IN")}
                  </strong>
                  <button onClick={() => deleteTransaction(item.id)} aria-label="Delete transaction">
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
            </div>
            <p className="privacy-note">Your entries are stored locally in this browser on this device. Clearing browser data may erase them. This is not a secure accounting or banking service.</p>
          </>
        );

      case "Jobs":
        return renderResourcePage("Better opportunities for every driver.", "Explore employment and professional development starting points.", jobResources);

      case "Benefits":
        return (
          <>
            {renderResourcePage("You deserve access to benefits.", "Explore these starting points and verify current eligibility and application details with official sources.", benefitResources)}
            <p className="privacy-note">Useful official websites: <a href="https://eshram.gov.in/" target="_blank" rel="noreferrer">e-Shram</a> · <a href="https://nha.gov.in/" target="_blank" rel="noreferrer">National Health Authority</a> · <a href="https://www.ncs.gov.in/" target="_blank" rel="noreferrer">National Career Service</a> · <a href="https://www.ap.gov.in/" target="_blank" rel="noreferrer">Andhra Pradesh Government</a>.</p>
          </>
        );

      case "Documents":
        return (
          <>
            <section className="page-intro">
              <FileText size={36} />
              <h2>Your documents, organised.</h2>
              <p>Use this checklist as a reminder. Do not upload or share private document numbers here.</p>
            </section>
            <div className="checklist">
              <div className="checklist-progress">
                <strong>{checkedDocs.length} of {documentItems.length} checked</strong>
                <span>{Math.round((checkedDocs.length / documentItems.length) * 100)}% complete</span>
              </div>
              {documentItems.map(item => (
                <label className="checklist-item" key={item}>
                  <input type="checkbox" checked={checkedDocs.includes(item)} onChange={() => toggleDocument(item)} />
                  <span>{item}</span>
                  {checkedDocs.includes(item) && <CheckCircle2 size={19} />}
                </label>
              ))}
              <button className="secondary-btn" onClick={() => setCheckedDocs([])}>Reset checklist</button>
            </div>
          </>
        );

      case "Safety":
        return renderResourcePage("Every driver's safety matters.", "Build awareness and prepare for unexpected situations.", [
          ["Emergency Preparedness", "Keep important contacts accessible and know how to contact local emergency services."],
          ["Roadside Assistance", "Check your insurer or vehicle provider for verified roadside assistance options."],
          ["Road Safety", "Follow traffic laws, wear seatbelts and avoid distractions while driving."],
          ["Fatigue Awareness", "Do not continue driving when tired. Stop somewhere safe and rest."]
        ]);

      case "AI Assistant":
        return (
          <div className="assistant-box">
            <Sparkles size={35} />
            <h2>DriverCare AI Assistant</h2>
            <p>Ask a question about driver welfare, jobs, benefits, health or safety.</p>
            <form onSubmit={askAssistant}>
              <input value={question} onChange={e => setQuestion(e.target.value)} placeholder="How can I find driver benefits?" />
              <button className="primary-btn" type="submit">Ask Assistant</button>
            </form>
            {answer && <div className="answer">{answer}</div>}
            <small>This is a basic demo assistant using predefined responses. It is not connected to a live AI model.</small>
          </div>
        );
    }
  }

  return (
    <div className="app">
      <aside className={`sidebar ${menu ? "open" : ""}`}>
        <div className="brand">
          <HeartHandshake size={32} />
          <div><h2>DriverCare <span>AI</span></h2><small>Care Beyond the Road.</small></div>
          <button className="close-menu" onClick={() => setMenu(false)} aria-label="Close menu"><X /></button>
        </div>

        <div className="profile">
          <div className="profile-avatar">D</div>
          <div><strong>Public Access</strong><small>No account required</small></div>
        </div>

        <p className="nav-title">EXPLORE</p>
        
        <nav className="nav-list">
          <div className="section-search">
            <Search size={17} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search sections..."
            />
          </div>

          {filteredNavigation.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.name}
                className={`nav-item ${page === item.name ? "active" : ""}`}
                onClick={() => openPage(item.name)}
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </button>
            );
          })}

          {filteredNavigation.length === 0 && (
            <p>No sections found.</p>
          )}
        </nav>

        <div className="sidebar-footer">
          <Heart size={17} />
          <span>Every Driver Matters.</span>
        </div>
      </aside>

      {menu && (
        <button
          className="sidebar-overlay"
          onClick={() => setMenu(false)}
          aria-label="Close navigation"
        />
      )}

      <main className="main-content">
        <header className="topbar">
          <button
            className="menu-toggle"
            onClick={() => setMenu(true)}
            aria-label="Open menu"
          >
            <Menu size={23} />
          </button>

          <div className="topbar-title">
            <h1>{page}</h1>
            <p>{descriptions[page]}</p>
          </div>

          <div className="topbar-badge">
            <ShieldCheck size={17} />
            Public Access
          </div>
        </header>

        <div className="content">
          {renderPage()}
        </div>

        <footer className="footer">
          <HeartHandshake size={19} />
          <p>
            DriverCare AI © 2026. Care Beyond the Road.
          </p>
        </footer>
      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="transaction-modal">
            <button
              className="modal-close"
              onClick={() => setShowForm(false)}
              aria-label="Close form"
            >
              <X size={21} />
            </button>

            <h2>Add Transaction</h2>
            <p>Record your income or everyday expenses.</p>

            <form onSubmit={addTransaction}>
              <label htmlFor="transaction-kind">
                Transaction type
              </label>

              <select
                id="transaction-kind"
                value={kind}
                onChange={e =>
                  setKind(e.target.value as "income" | "expense")
                }
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>

              <label htmlFor="transaction-amount">
                Amount (₹)
              </label>

              <input
                id="transaction-amount"
                type="number"
                min="0.01"
                step="0.01"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="Enter amount"
                required
              />

              <button className="primary-btn" type="submit">
                <Plus size={18} />
                Save Transaction
              </button>

              <button
                className="secondary-btn"
                type="button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function Stat({
  title,
  value,
  icon: Icon
}: {
  title: string;
  value: number;
  icon: typeof Wallet;
}) {
  return (
    <div className="stat-card">
      <div className="stat-icon">
        <Icon size={23} />
      </div>
      <div>
        <p>{title}</p>
        <h3>
          ₹{value.toLocaleString("en-IN", {
            maximumFractionDigits: 2
          })}
        </h3>
      </div>
    </div>
  );
}

export default App;
  
        
