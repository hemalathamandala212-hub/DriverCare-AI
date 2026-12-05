import { useState } from "react";
import type { FormEvent } from "react";

import {
  HeartHandshake,
  Home,
  Users,
  HeartPulse,
  Heart,
  Moon,
  Wallet,
  BriefcaseBusiness,
  ShieldCheck,
  FileText,
  Sparkles,
  Menu,
  X,
  Plus,
  CarFront,
  MapPin,
  ArrowUpRight,
  ArrowDownRight,
  Stethoscope,
  Bell,
  Search
} from "lucide-react";

type Page =
  | "Dashboard"
  | "Family Care"
  | "Health Care"
  | "Rest & Sleep"
  | "Income"
  | "Jobs"
  | "Benefits"
  | "Documents"
  | "Safety"
  | "AI Assistant";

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
  Income: "Manage your earnings and everyday expenses.",
  Jobs: "Discover new employment opportunities.",
  Benefits: "Explore welfare and government support information.",
  Documents: "Keep your important vehicle documents organised.",
  Safety: "Your safety is our priority.",
  "AI Assistant": "Your personal DriverCare information guide."
};

const features = [
  {
    title: "Family Welfare",
    description: "Education, family support and welfare resources.",
    icon: Users,
    page: "Family Care" as Page,
    color: "green"
  },
  {
    title: "Health Support",
    description: "Healthcare information and nearby medical facilities.",
    icon: Stethoscope,
    page: "Health Care" as Page,
    color: "blue"
  },
  {
    title: "Rest & Sleep",
    description: "Discover rest facilities and learn about fatigue.",
    icon: Moon,
    page: "Rest & Sleep" as Page,
    color: "purple"
  },
  {
    title: "Income Management",
    description: "Record earnings, fuel and maintenance expenses.",
    icon: Wallet,
    page: "Income" as Page,
    color: "orange"
  },
  {
    title: "Employment",
    description: "Explore driver job opportunities.",
    icon: BriefcaseBusiness,
    page: "Jobs" as Page,
    color: "blue"
  },
  {
    title: "Government Benefits",
    description: "Discover verified welfare scheme information.",
    icon: HeartHandshake,
    page: "Benefits" as Page,
    color: "green"
  }
];

function App() {
  const [page, setPage] = useState<Page>("Dashboard");
  const [menu, setMenu] = useState(false);

  const [income, setIncome] = useState(0);
  const [expenses, setExpenses] = useState(0);

  const [showForm, setShowForm] = useState(false);
  const [amount, setAmount] = useState("");
  const [kind, setKind] = useState<"income" | "expense">("income");

  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  function addTransaction(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const value = Number(amount);

    if (!Number.isFinite(value) || value <= 0) {
      return;
    }

    if (kind === "income") {
      setIncome(old => old + value);
    } else {
      setExpenses(old => old + value);
    }

    setAmount("");
    setShowForm(false);
  }

  function askAssistant(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!question.trim()) {
      return;
    }

    setAnswer(
      "Thank you for contacting DriverCare AI. Please explore our Family Care, Health Care, Rest & Sleep and Benefits sections. This starter assistant is not connected to live AI services. Always verify important information with official organisations."
    );

    setQuestion("");
  }

  
  function renderPage() {
    switch (page) {
      case "Dashboard":
        return (
          <>
            <section className="hero">
              <div>
                <span className="tagline">
                  <HeartHandshake size={17} />
                  CARE BEYOND THE ROAD
                </span>

                <h2>
                  You care for every journey.
                  <span> Let us care for you.</span>
                </h2>

                <p>
                  Your health, rest, family and livelihood
                  deserve attention too.
                </p>

                <button
                  className="primary-btn"
                  onClick={() => setPage("Family Care")}
                >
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
              <p>
                Everything a driver and family needs in one place.
              </p>
            </div>

            <div className="feature-grid">
              {features.map(item => {
                const Icon = item.icon;

                return (
                  <button
                    className="feature-card"
                    key={item.title}
                    onClick={() => setPage(item.page)}
                  >
                    <div className={`feature-icon ${item.color}`}>
                      <Icon size={25} />
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <span className="learn-more">
                      Explore →
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="section-heading">
              <h2>Your Financial Overview</h2>
            </div>

            <div className="stats-grid">
              <Stat
                title="Total Income"
                value={income}
                icon={ArrowDownRight}
              />

              <Stat
                title="Total Expenses"
                value={expenses}
                icon={ArrowUpRight}
              />

              <Stat
                title="Remaining"
                value={income - expenses}
                icon={Wallet}
              />
            </div>

            <button
              className="primary-btn add-btn"
              onClick={() => setShowForm(true)}
            >
              <Plus size={18} />
              Add Income / Expense
            </button>
          </>
        );


      
case "Family Care":
  return (
    <PageContent
      title="Behind every driver is a family. Every family matters."
      intro="Supporting drivers' families through education, welfare resources, financial awareness and family wellbeing."
      items={[
        [
          "Children's Education Support",
          "Explore scholarships, educational assistance and learning opportunities."
        ],
        [
          "Family Welfare Schemes",
          "Discover government welfare programmes and family support resources."
        ],
        [
          "Healthcare for Families",
          "Explore healthcare awareness, medical facilities and insurance information."
        ],
        [
          "Emergency Family Contacts",
          "Keep important family and emergency contact information organised."
        ],
        [
          "Family Financial Planning",
          "Learn about household budgeting, savings and financial planning."
        ],
        [
          "Women & Family Empowerment",
          "Discover education, skill development and empowerment resources."
        ],
        [
          "Child Welfare & Development",
          "Explore child development, education and wellbeing resources."
        ],
        [
          "Family Support Information",
          "Find information about available community and social support services."
        ]
      ]}
    />
  );
        

case "Health Care":
  return (
    <PageContent
      title="A healthy driver. A healthier journey."
      intro="Supporting drivers with health awareness, preventive care and access to medical information."
      items={[
        [
          "Medical Facilities",
          "Find information about hospitals, clinics and healthcare centres."
        ],
        [
          "Preventive Health Checkups",
          "Understand routine health checkups and early health awareness."
        ],
        [
          "Mental Wellbeing",
          "Explore stress management, emotional wellbeing and support resources."
        ],
        [
          "Nutrition & Healthy Living",
          "Learn about balanced nutrition, hydration and healthy daily habits."
        ],
        [
          "Eye & Vision Care",
          "Understand the importance of regular vision checkups."
        ],
        [
          "Occupational Health Awareness",
          "Learn about common health concerns associated with long working hours."
        ],
        [
          "Health Insurance Awareness",
          "Understand health insurance options and healthcare coverage."
        ],
        [
          "Medical Emergency Guidance",
          "Learn how to identify emergencies and contact appropriate medical services."
        ]
      ]}
    />
  );
      
        
case "Rest & Sleep":
  return (
    <PageContent
      title="Rest well. Travel safely."
      intro="Every driver deserves adequate rest, comfortable facilities and awareness about fatigue."
      items={[
        [
          "Driver Rest Facilities",
          "Discover information about available driver rest centres."
        ],
        [
          "Clean Washrooms",
          "Find information about accessible and hygienic washroom facilities."
        ],
        [
          "Sleep Awareness",
          "Understand the importance of sufficient and quality sleep."
        ],
        [
          "Fatigue Awareness",
          "Recognise fatigue and understand why driving while tired is unsafe."
        ],
        [
          "Journey Break Planning",
          "Learn about planning regular breaks during long journeys."
        ],
        [
          "Rest Stop Information",
          "Explore information about suitable places to pause and rest."
        ],
        [
          "Healthy Sleep Habits",
          "Learn about maintaining a consistent and healthy sleep routine."
        ],
        [
          "Driver Wellbeing",
          "Understand how adequate rest supports physical and mental wellbeing."
        ]
      ]}
    />
  );
        

    
        
case "Income":
  return (
    <>
      <PageContent
        title="Your work. Your earnings."
        intro="Understand your income, know your payment rights and build better financial habits."
        items={[
          ["Income Tracking", `Recorded income: ₹${income}`],
          ["Expense Tracking", `Recorded expenses: ₹${expenses}`],
          ["Financial Literacy", "Learn budgeting, savings and money management."],
          ["Fair Payment Awareness", "Understand fair payment practices and keep clear earnings records."],
          ["Savings & Budgeting", "Plan your monthly budget and build savings habits."],
          ["Earnings Management", "Understand your earnings and everyday financial responsibilities."]
        ]}
      />

      <div className="stats-grid">
        <Stat
          title="Total Income"
          value={income}
          icon={ArrowDownRight}
        />
        <Stat
          title="Total Expenses"
          value={expenses}
          icon={ArrowUpRight}
        />
        <Stat
          title="Remaining"
          value={income - expenses}
          icon={Wallet}
        />
      </div>

      <button
        className="primary-btn"
        onClick={() => setShowForm(true)}
      >
        <Plus size={18} />
        Add Income / Expense
      </button>
    </>
  );
      
        
        
case "Jobs":
  return (
    <PageContent
      title="Build your career. Discover better opportunities."
      intro="Supporting drivers with employment opportunities, professional development and career guidance."
      items={[
        [
          "Verified Driver Job Opportunities",
          "Explore driver vacancies with employer and listing verification."
        ],
        [
          "Employer Connections",
          "Discover transport companies and potential employer contacts."
        ],
        [
          "Job Alerts",
          "Stay informed about new driver employment opportunities."
        ],
        [
          "Skills Development",
          "Improve professional skills and workplace knowledge."
        ],
        [
          "Licence & Training Guidance",
          "Understand driving licence requirements and professional training options."
        ],
        [
          "Employment Support",
          "Explore career guidance, job application support and employment resources."
        ]
      ]}
    />
  );
        

    
case "Benefits":
  return (
    <PageContent
      title="Every driver deserves access to support."
      intro="Discover government welfare programmes, insurance information and support resources for drivers and their families."
      items={[
        [
          "Central Government Schemes",
          "Explore central government welfare programmes relevant to eligible drivers."
        ],
        [
          "Andhra Pradesh State Schemes",
          "Discover state welfare programmes and official application information."
        ],
        [
          "Health & Insurance Support",
          "Understand available health insurance and other insurance options."
        ],
        [
          "Social Security Benefits",
          "Explore information about social security and worker welfare."
        ],
        [
          "Eligibility Guidance",
          "Understand eligibility conditions and required documents."
        ],
        [
          "Application Assistance",
          "Learn how to access official application portals and support services."
        ]
      ]}
    />
  );
        
        
case "Documents":
  return (
    <PageContent
      title="Your documents. Your responsibility. Our guidance."
      intro="Keep important driving and vehicle documents organised and stay aware of renewal requirements."
      items={[
        [
          "Driving Licence",
          "Keep track of driving licence details and validity."
        ],
        [
          "Vehicle Registration Certificate",
          "Organise your vehicle registration information."
        ],
        [
          "Vehicle Insurance",
          "Track insurance details and renewal dates."
        ],
        [
          "PUC Certificate",
          "Keep pollution certificate information organised."
        ],
        [
          "Permit & Fitness Certificate",
          "Understand applicable vehicle permit and fitness requirements."
        ],
        [
          "Document Renewal Reminders",
          "Stay aware of upcoming document expiry and renewal dates."
        ]
      ]}
    />
  );
        
        
case "Safety":
  return (
    <PageContent
      title="Every journey deserves a safe return."
      intro="Helping drivers prepare for emergencies, understand road safety and access reliable assistance."
      items={[
        [
          "Road Safety Awareness",
          "Learn about traffic rules, safe driving practices and responsible road use."
        ],
        [
          "Emergency Contacts",
          "Keep important family and emergency contact information accessible."
        ],
        [
          "Roadside Assistance",
          "Find information about vehicle breakdown support and assistance services."
        ],
        [
          "Hospital & Medical Support",
          "Identify nearby hospitals and emergency medical facilities."
        ],
        [
          "Accident Assistance Guidance",
          "Understand basic steps for seeking help and reporting road incidents."
        ],
        [
          "Vehicle Safety Checks",
          "Learn about routine vehicle maintenance and safety inspections."
        ],
        [
          "Driver Safety Education",
          "Explore information about fatigue awareness, visibility and defensive driving."
        ],
        [
          "Emergency Preparedness",
          "Learn how to prepare important contacts and emergency information before travelling."
        ]
      ]}
    />
  );
        
case "AI Assistant":
  return (
    <div className="assistant-box">
      <Sparkles size={35} />

      <h2>Welcome to DriverCare AI Assistant</h2>

      <p>
        Your personal information guide for drivers and their families.
      </p>

      <div className="feature-grid">
        {[
          "Family welfare and education",
          "Health and medical support",
          "Rest and sleep awareness",
          "Income and financial literacy",
          "Driver jobs and career guidance",
          "Government benefits and schemes",
          "Driving documents and renewals",
          "Road safety and emergency guidance"
        ].map(item => (
          <div className="feature-card" key={item}>
            <Sparkles size={18} />
            <p>{item}</p>
          </div>
        ))}
      </div>

      <form onSubmit={askAssistant}>
        <input
          value={question}
          onChange={e => setQuestion(e.target.value)}
          placeholder="Ask about driver care, jobs, benefits..."
        />

        <button className="primary-btn" type="submit">
          Ask AI
        </button>
      </form>

      {answer && (
        <div className="answer">
          {answer}
        </div>
      )}

      <small>
        Demo assistant. Not connected to a live AI model.
        Always verify important information with official organisations.
      </small>
    </div>
  );
        


      default:
        return null;
    }
  }

  return (
    <div className="app">
      <aside className={`sidebar ${menu ? "open" : ""}`}>
        <div className="brand">
          <HeartHandshake size={32} />

          <div>
            <h2>
              DriverCare <span>AI</span>
            </h2>
            <small>Care Beyond the Road.</small>
          </div>

          <button
            className="close-menu"
            onClick={() => setMenu(false)}
            aria-label="Close menu"
          >
            <X />
          </button>
        </div>

        <div className="profile">
          <div className="profile-avatar">D</div>

          <div>
            <strong>Driver</strong>
            <small>Welcome to DriverCare</small>
          </div>
        </div>

        <p className="nav-title">MAIN MENU</p>

        {navigation.map(item => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={`nav-link ${page === item.name ? "active" : ""}`}
              onClick={() => {
                setPage(item.name);
                setMenu(false);
              }}
            >
              <Icon size={19} />
              {item.name}
            </button>
          );
        })}

        <div className="sidebar-footer">
          <Heart size={18} />
          Every Driver Matters.
        </div>
      </aside>

      {menu && (
        <div
          className="overlay"
          onClick={() => setMenu(false)}
        />
      )}

      <main className="main">
        <header className="topbar">
          <button
            className="menu-btn"
            onClick={() => setMenu(true)}
            aria-label="Open menu"
          >
            <Menu />
          </button>

          <div className="search">
            <Search size={17} />
            <span>Welcome to DriverCare AI</span>
          </div>

          <button
            className="notification"
            aria-label="Notifications"
          >
            <Bell />
          </button>
        </header>

        <div className="content">
          <div className="page-heading">
            <div>
              <h1>{page}</h1>
              <p>{descriptions[page]}</p>
            </div>

            <span className="location">
              <MapPin size={15} />
              India
            </span>
          </div>

          {renderPage()}

          <footer>
            <strong>DriverCare AI</strong>
            <p>
              Care Beyond the Road. Every Driver Matters.
            </p>
          </footer>
        </div>
      </main>

      {showForm && (
        <div className="modal-overlay">
          <form
            className="modal"
            onSubmit={addTransaction}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setShowForm(false)}
              aria-label="Close transaction form"
            >
              <X />
            </button>

            <h2>Add transaction</h2>

            <select
              value={kind}
              onChange={e =>
                setKind(e.target.value as "income" | "expense")
              }
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <input
              type="number"
              min="1"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              placeholder="Amount in ₹"
              required
            />

            <button
              className="primary-btn"
              type="submit"
            >
              Save transaction
            </button>

            <small>
              Demo data is held in this page session only.
            </small>
          </form>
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
      <Icon size={23} />
      <p>{title}</p>
      <h2>₹{value.toLocaleString("en-IN")}</h2>
    </div>
  );
}

function PageContent({
  title,
  intro,
  items
}: {
  title: string;
  intro: string;
  items: [string, string][];
}) {
  return (
    <>
      <section className="page-intro">
        <HeartHandshake size={36} />
        <h2>{title}</h2>
        <p>{intro}</p>
      </section>

      <div className="feature-grid">
        {items.map(([heading, description]) => (
          <div className="feature-card" key={heading}>
            <Heart size={23} className="card-heart" />
            <h3>{heading}</h3>
            <p>{description}</p>
            <span className="learn-more">
              Learn more →
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
            
