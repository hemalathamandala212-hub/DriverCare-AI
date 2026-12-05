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
  
// Family Care navigation
const [familyDetail, setFamilyDetail] = useState<string | null>(null);

  const [healthDetail, setHealthDetail] = useState<string | null>(null);
// Family emergency contacts
const [familyContacts, setFamilyContacts] = useState<
  { name: string; phone: string; relation: string }[]
>([]);

const [contactName, setContactName] = useState("");
const [contactPhone, setContactPhone] = useState("");
const [contactRelation, setContactRelation] = useState("Family member");

// Family financial planning
const [monthlyIncome, setMonthlyIncome] = useState("");
const [monthlyExpenses, setMonthlyExpenses] = useState("");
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
  function addFamilyContact(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  if (!contactName.trim() || !contactPhone.trim()) {
    return;
  }

  setFamilyContacts(old => [
    ...old,
    {
      name: contactName.trim(),
      phone: contactPhone.trim(),
      relation: contactRelation
    }
  ]);

  setContactName("");
  setContactPhone("");
  setContactRelation("Family member");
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


case "Family Care": {
  const familyServices = [
    {
      title: "Children's Education Support",
      description: "Scholarships, educational assistance and learning opportunities.",
      details: [
        "Explore Central and State government scholarships.",
        "Check scholarship eligibility and application dates.",
        "Ask schools and colleges about fee concessions.",
        "Keep academic records and required certificates ready."
      ],
      links: [
        {
          label: "National Scholarship Portal",
          url: "https://scholarships.gov.in/"
        },
        {
          label: "myScheme – Education Schemes",
          url: "https://www.myscheme.gov.in/"
        }
      ]
    },
    {
      title: "Family Welfare Schemes",
      description: "Government welfare programmes and family support resources.",
      details: [
        "Discover government welfare programmes.",
        "Explore Central and Andhra Pradesh schemes.",
        "Check eligibility and required documents.",
        "Follow the official application process."
      ],
      links: [
        {
          label: "myScheme – Find Government Schemes",
          url: "https://www.myscheme.gov.in/"
        },
        {
          label: "India Government Schemes",
          url: "https://www.india.gov.in/my-government/schemes"
        }
      ]
    },
    {
      title: "Healthcare for Families",
      description: "Healthcare awareness, medical facilities and insurance information.",
      details: [
        "Learn about preventive healthcare.",
        "Explore maternal and child healthcare services.",
        "Understand public healthcare programmes.",
        "Contact qualified medical professionals for health concerns."
      ],
      links: [
  {
    
    label: "Government Healthcare Schemes",
    url: "https://www.myscheme.gov.in/"
  }
]
    },
    {
      title: "Emergency Family Contacts",
      description: "Organise important family and emergency contact information.",
      details: [
        "Add trusted family members.",
        "Record their relationship and phone number.",
        "Remove outdated contacts when necessary.",
        "Keep a separate offline copy of essential numbers."
      ],
      links: []
    },
    {
      title: "Family Financial Planning",
      description: "Household budgeting, savings and financial planning.",
      details: [
        "Estimate monthly household income.",
        "Calculate household expenses.",
        "Understand your estimated remaining balance.",
        "Review your budget regularly."
      ],
      links: []
    },
    {
      title: "Women & Family Empowerment",
      description: "Education, skill development and empowerment resources.",
      details: [
        "Explore skill development opportunities.",
        "Discover vocational training resources.",
        "Learn about women's welfare programmes.",
        "Explore entrepreneurship and employment support."
      ],
      links: [
        {
          label: "AP Skill Development – Naipunyam",
          url: "https://naipunyam.ap.gov.in/"
        },
        {
          label: "AP Women & Child Welfare",
          url: "https://visakhapatnam.ap.gov.in/women-child-welfare/"
        },
        {
          label: "Government Welfare Schemes",
          url: "https://www.myscheme.gov.in/"
        }
      ]
    },
    {
      title: "Child Welfare & Development",
      description: "Child development, education, nutrition and wellbeing.",
      details: [
        "Learn about child nutrition and development.",
        "Explore Anganwadi and early childhood education information.",
        "Understand child protection services.",
        "Find official child welfare information."
      ],
      links: [
  {
    label: "AP Women & Child Welfare",
    url: "https://visakhapatnam.ap.gov.in/women-child-welfare/"
  },
  {
    label: "India Government Schemes",
    url: "https://www.india.gov.in/my-government/schemes"
  }
]
    },
    {
      title: "Family Support Information",
      description: "Community resources and social support information.",
      details: [
        "Explore government support programmes.",
        "Find relevant welfare departments.",
        "Check available community services.",
        "Verify application requirements through official authorities."
      ],
      links: [
        {
          label: "myScheme – Government Support Finder",
          url: "https://www.myscheme.gov.in/"
        },
        {
          label: "India Government Services",
          url: "https://www.india.gov.in/"
        }
      ]
    }
  ];

  const selectedService = familyServices.find(
    item => item.title === familyDetail
  );

  return (
    <>
      <section className="page-intro">
        <HeartHandshake size={36} />
        <h2>
          Behind every driver is a family. Every family matters.
        </h2>
        <p>
          Supporting drivers' families through education,
          welfare resources, financial awareness and family wellbeing.
        </p>
      </section>

      {selectedService ? (
        <>
          <button
            className="primary-btn"
            onClick={() => setFamilyDetail(null)}
          >
            ← Back to Family Care
          </button>

          <section className="page-intro">
            <Heart size={32} />
            <h2>{selectedService.title}</h2>
            <p>{selectedService.description}</p>
          </section>

          <section className="feature-card">
            <h3>What you can do here</h3>

            <ul>
              {selectedService.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          </section>

          {selectedService.links.length > 0 && (
            <section className="feature-card">
              <h3>Official Government Resources</h3>

              <p>
                Open these official websites to check current
                scheme information, eligibility and application details.
              </p>

              {selectedService.links.map(link => (
                <p key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="learn-more"
                  >
                    {link.label} ↗
                  </a>
                </p>
              ))}

              <small>
                DriverCare AI is an information platform.
                Applications and eligibility decisions are handled
                by the respective government departments.
              </small>
            </section>
          )}

          {selectedService.title === "Emergency Family Contacts" && (
            <section className="feature-card">
              <h3>Family Contact Organiser</h3>

              <p>
                Add trusted contacts for your reference.
              </p>

              <form onSubmit={addFamilyContact}>
                <input
                  value={contactName}
                  onChange={e => setContactName(e.target.value)}
                  placeholder="Contact name"
                  required
                />

                <input
                  value={contactPhone}
                  onChange={e => setContactPhone(e.target.value)}
                  placeholder="Phone number"
                  type="tel"
                  required
                />

                <select
                  value={contactRelation}
                  onChange={e => setContactRelation(e.target.value)}
                >
                  <option>Family member</option>
                  <option>Parent</option>
                  <option>Spouse</option>
                  <option>Sibling</option>
                  <option>Other</option>
                </select>

                <button className="primary-btn" type="submit">
                  <Plus size={18} />
                  Add Contact
                </button>
              </form>

              <h3>Saved Contacts ({familyContacts.length})</h3>

              {familyContacts.length === 0 ? (
                <p>No contacts added yet.</p>
              ) : (
                familyContacts.map((contact, index) => (
                  <div
                    className="feature-card"
                    key={`${contact.name}-${index}`}
                  >
                    <h3>{contact.name}</h3>
                    <p>{contact.relation}</p>
                    <p>{contact.phone}</p>

                    <button
                      className="primary-btn"
                      type="button"
                      onClick={() =>
                        setFamilyContacts(old =>
                          old.filter((_, i) => i !== index)
                        )
                      }
                    >
                      Remove Contact
                    </button>
                  </div>
                ))
              )}

              <small>
                Demo storage only. Contacts are not uploaded or
                saved permanently.
              </small>
            </section>
          )}

          {selectedService.title === "Family Financial Planning" && (
            <section className="feature-card">
              <h3>Monthly Family Budget Calculator</h3>

              <p>Enter estimated monthly amounts in ₹.</p>

              <input
                type="number"
                min="0"
                value={monthlyIncome}
                onChange={e => setMonthlyIncome(e.target.value)}
                placeholder="Monthly income (₹)"
              />

              <input
                type="number"
                min="0"
                value={monthlyExpenses}
                onChange={e => setMonthlyExpenses(e.target.value)}
                placeholder="Monthly expenses (₹)"
              />

              <div className="stats-grid">
                <Stat
                  title="Monthly Income"
                  value={Number(monthlyIncome) || 0}
                  icon={ArrowDownRight}
                />

                <Stat
                  title="Monthly Expenses"
                  value={Number(monthlyExpenses) || 0}
                  icon={ArrowUpRight}
                />

                <Stat
                  title="Estimated Balance"
                  value={
                    (Number(monthlyIncome) || 0) -
                    (Number(monthlyExpenses) || 0)
                  }
                  icon={Wallet}
                />
              </div>

              <button
                className="primary-btn"
                onClick={() => {
                  setMonthlyIncome("");
                  setMonthlyExpenses("");
                }}
              >
                Reset Budget
              </button>

              <small>
                This is a basic planning calculator.
                Entries are not permanently saved.
              </small>
            </section>
          )}

          <button
            className="primary-btn"
            onClick={() => setFamilyDetail(null)}
          >
            Return to Family Care
          </button>
        </>
      ) : (
        <>
          <div className="section-heading">
            <h2>Explore Family Care Services</h2>
            <p>
              Select any service to explore its features and resources.
            </p>
          </div>

          <div className="feature-grid">
            {familyServices.map(item => (
              <button
                className="feature-card"
                key={item.title}
                onClick={() => setFamilyDetail(item.title)}
              >
                <div className="feature-icon green">
                  <Heart size={24} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <span className="learn-more">
                  Explore service →
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}     
   
case "Health Care": {
  const healthServices = [
    {
      title: "Medical Facilities",
      description: "Find information about hospitals, clinics and healthcare centres.",
      details: [
        "Identify nearby government hospitals and primary health centres.",
        "Keep important hospital and doctor contact information accessible.",
        "Check hospital services and timings before visiting.",
        "For urgent medical needs, contact local emergency services."
      ]
    },
    {
      title: "Preventive Health Checkups",
      description: "Understand routine health checkups and early health awareness.",
      details: [
        "Schedule regular health checkups with a qualified healthcare professional.",
        "Discuss blood pressure, blood sugar and other relevant health checks.",
        "Share your medical history and concerns with your doctor.",
        "Follow professional advice about follow-up appointments."
      ]
    },
    {
      title: "Mental Wellbeing",
      description: "Explore stress management, emotional wellbeing and support resources.",
      details: [
        "Make time for rest and activities that help you relax.",
        "Stay connected with family and trusted people.",
        "Talk to a qualified professional if stress becomes difficult to manage.",
        "Maintain a healthy balance between work and personal life."
      ]
    },
    {
      title: "Nutrition & Healthy Living",
      description: "Learn about balanced nutrition, hydration and healthy daily habits.",
      details: [
        "Choose balanced meals with a variety of food groups.",
        "Drink safe water regularly.",
        "Try to maintain regular meal timings.",
        "Discuss individual dietary needs with a qualified professional."
      ]
    },
    {
      title: "Eye & Vision Care",
      description: "Understand the importance of regular vision checkups.",
      details: [
        "Arrange regular eye examinations.",
        "Use prescribed glasses or lenses as advised.",
        "Avoid driving when your vision is unclear.",
        "Seek professional attention for sudden changes in vision."
      ]
    },
    {
      title: "Occupational Health Awareness",
      description: "Learn about health concerns associated with long working hours.",
      details: [
        "Take appropriate breaks during long working periods.",
        "Use safe lifting and posture practices.",
        "Avoid continuing work when unwell or excessively fatigued.",
        "Seek medical advice about recurring work-related discomfort."
      ]
    },
    {
      title: "Health Insurance Awareness",
      description: "Understand health insurance options and healthcare coverage.",
      details: [
        "Understand what a health insurance policy covers.",
        "Check waiting periods, exclusions and policy limits.",
        "Understand the cashless hospital network, if available.",
        "Keep policy documents and insurer contact details accessible."
      ]
    },
    {
      title: "Medical Emergency Guidance",
      description: "Learn how to identify emergencies and contact appropriate medical services.",
      details: [
        "Contact emergency services when immediate medical help is needed.",
        "In India, call 112 for emergency assistance.",
        "Share the person's location and essential information with responders.",
        "Follow instructions from trained emergency personnel."
      ]
    }
  ];

  const selectedHealth = healthServices.find(
    item => item.title === healthDetail
  );

  return (
    <>
      <section className="page-intro">
        <HeartPulse size={36} />
        <h2>A healthy driver. A healthier journey.</h2>
        <p>
          Supporting drivers with health awareness, preventive care
          and access to medical information.
        </p>
      </section>

      {selectedHealth ? (
        <>
          <button
            className="primary-btn"
            onClick={() => setHealthDetail(null)}
          >
            ← Back to Health Care
          </button>

          <section className="page-intro">
            <HeartPulse size={32} />
            <h2>{selectedHealth.title}</h2>
            <p>{selectedHealth.description}</p>
          </section>

          <section className="feature-card">
            <h3>Useful Information & Guidance</h3>

            <ul>
              {selectedHealth.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          </section>

          <section className="feature-card">
            <h3>Important Health Reminder</h3>
            <p>
              DriverCare AI provides general health awareness
              information. It does not diagnose conditions or
              replace advice from qualified healthcare professionals.
            </p>
          </section>

          <button
            className="primary-btn"
            onClick={() => setHealthDetail(null)}
          >
            ← Return to Health Care
          </button>
        </>
      ) : (
        <>
          <div className="section-heading">
            <h2>Explore Health Care Services</h2>
            <p>
              Select a service to explore useful health information
              and guidance.
            </p>
          </div>

          <div className="feature-grid">
            {healthServices.map(item => (
              <button
                className="feature-card"
                key={item.title}
                onClick={() => setHealthDetail(item.title)}
              >
                <div className="feature-icon blue">
                  <HeartPulse size={24} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <span className="learn-more">
                  Explore service →
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}
        

        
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
                    {page !== "Dashboard" && (
            <button
              className="primary-btn"
              style={{ marginBottom: "20px" }}
              onClick={() => {
                setPage("Dashboard");
                setFamilyDetail(null);
                setMenu(false);
              }}
            >
              <Home size={18} />
              Back to Home
            </button>
          )}

          
          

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
            
