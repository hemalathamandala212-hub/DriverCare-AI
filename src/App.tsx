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
  // Health Care interactive tools
const [healthSearch, setHealthSearch] = useState("");
const [healthNotes, setHealthNotes] = useState("");
const [healthReminders, setHealthReminders] = useState<string[]>([]);
const [newHealthReminder, setNewHealthReminder] = useState("");
const [healthChecklist, setHealthChecklist] = useState<string[]>([]);
const [insuranceType, setInsuranceType] = useState("Family Health Insurance");
const [healthQuestion, setHealthQuestion] = useState("");
const [healthAnswer, setHealthAnswer] = useState("");
  // Rest & Sleep navigation
const [restDetail, setRestDetail] = useState<string | null>(null);
  
// Rest & Sleep tools
const [restReminders, setRestReminders] = useState<string[]>([]);
const [newRestReminder, setNewRestReminder] = useState("");
const [restChecklist, setRestChecklist] = useState<string[]>([]);
const [journeyHours, setJourneyHours] = useState("4");
const [restNotes, setRestNotes] = useState("");
  // Income section navigation
const [incomeDetail, setIncomeDetail] = useState<string | null>(null);
  // Jobs section navigation
const [jobDetail, setJobDetail] = useState<string | null>(null);
// Benefits section navigation
const [benefitDetail, setBenefitDetail] = useState<string | null>(null);

// Benefits interactive tools
const [benefitChecklist, setBenefitChecklist] = useState<string[]>([]);
const [benefitCategory, setBenefitCategory] = useState("All");
const [benefitSearch, setBenefitSearch] = useState("");
 // Documents section
const [documentDetail, setDocumentDetail] = useState<string | null>(null);

type DriverDocument = {
  id: number;
  type: string;
  number: string;
  expiry: string;
  notes: string;
};

const [driverDocuments, setDriverDocuments] = useState<DriverDocument[]>(() => {
  try {
    return JSON.parse(localStorage.getItem("drivercare-documents") || "[]");
  } catch {
    return [];
  }
});

const [documentType, setDocumentType] = useState("Driving Licence");
const [documentNumber, setDocumentNumber] = useState("");
const [documentExpiry, setDocumentExpiry] = useState("");
const [documentNotes, setDocumentNotes] = useState(""); 
// Jobs interactive tools
const [jobSearch, setJobSearch] = useState("");
const [jobLocation, setJobLocation] = useState("Andhra Pradesh");
const [jobCategory, setJobCategory] = useState("Driver");
const [jobAlertEnabled, setJobAlertEnabled] = useState(false);
const [jobAlertEmail, setJobAlertEmail] = useState("");
const [jobChecklist, setJobChecklist] = useState<string[]>([]);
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
function addHealthReminder(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  if (!newHealthReminder.trim()) return;

  setHealthReminders(prev => [...prev, newHealthReminder.trim()]);
  setNewHealthReminder("");
}
  function saveDriverDocument(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  if (!documentNumber.trim() || !documentExpiry) {
    alert("Please enter the document number and expiry date.");
    return;
  }

  const newDocument: DriverDocument = {
    id: Date.now(),
    type: documentType,
    number: documentNumber.trim(),
    expiry: documentExpiry,
    notes: documentNotes.trim()
  };

  const updated = [...driverDocuments, newDocument];

  setDriverDocuments(updated);
  localStorage.setItem("drivercare-documents", JSON.stringify(updated));

  setDocumentNumber("");
  setDocumentExpiry("");
  setDocumentNotes("");

  alert("Document details saved successfully!");
}

function deleteDriverDocument(id: number) {
  const updated = driverDocuments.filter(doc => doc.id !== id);

  setDriverDocuments(updated);
  localStorage.setItem("drivercare-documents", JSON.stringify(updated));
}

function removeHealthReminder(index: number) {
  setHealthReminders(prev => prev.filter((_, i) => i !== index));
}

function askHealthQuestion(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const question = healthQuestion.toLowerCase();

  if (!question.trim()) return;

  if (question.includes("emergency")) {
    setHealthAnswer(
      "For emergency assistance in India, call 112. Share your location clearly and follow the instructions of emergency responders."
    );
  } else if (question.includes("insurance")) {
    setHealthAnswer(
      "Compare policy coverage, exclusions, waiting periods, claim procedures and hospital networks. Read the policy document before choosing a plan."
    );
  } else if (question.includes("eye")) {
    setHealthAnswer(
      "Regular eye examinations are important. If you experience sudden vision changes, consult an eye-care professional promptly."
    );
  } else if (question.includes("food") || question.includes("nutrition")) {
    setHealthAnswer(
      "A balanced diet includes a variety of vegetables, fruits, whole grains and protein sources. Ask a qualified professional about your individual dietary needs."
    );
  } else if (question.includes("sleep") || question.includes("tired")) {
    setHealthAnswer(
      "Adequate rest is important for health and road safety. Avoid driving when excessively tired and take appropriate rest breaks."
    );
  } else {
    setHealthAnswer(
      "DriverCare AI provides general health awareness information. For personal symptoms, diagnosis or treatment, please consult a qualified healthcare professional."
    );
  }
}
  // Rest & Sleep functions
function addRestReminder(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  if (!newRestReminder.trim()) return;

  setRestReminders(prev => [...prev, newRestReminder.trim()]);
  setNewRestReminder("");
}

function removeRestReminder(index: number) {
  setRestReminders(prev => prev.filter((_, i) => i !== index));
}
  
  
function askAssistant(e: FormEvent<HTMLFormElement>) {
  e.preventDefault();

  const q = question.trim().toLowerCase();

  if (!q) {
    setAnswer("Please enter a question first.");
    return;
  }

  let response = "";

  if (q.includes("family") || q.includes("child") || q.includes("education")) {
    response =
      "Family Care: DriverCare AI encourages family wellbeing, children's education planning and keeping emergency contacts accessible. Explore the Family Care section for more information.";
  } else if (
    q.includes("health") ||
    q.includes("hospital") ||
    q.includes("medical") ||
    q.includes("insurance")
  ) {
    response =
      "Health Care: Regular health checkups, balanced nutrition and access to medical support are important. For emergencies in India, call 112. For personal medical concerns, consult a qualified healthcare professional.";
  } else if (
    q.includes("sleep") ||
    q.includes("rest") ||
    q.includes("tired") ||
    q.includes("fatigue")
  ) {
    response =
      "Rest & Sleep: Adequate sleep and rest breaks support driver wellbeing and road safety. Avoid driving when excessively tired. Visit the Rest & Sleep section for awareness and planning tools.";
  } else if (
    q.includes("income") ||
    q.includes("money") ||
    q.includes("saving") ||
    q.includes("expense")
  ) {
    response =
      "Income: Track earnings and expenses, plan a realistic household budget and build savings when possible. Visit the Income section for financial literacy tools.";
  } else if (
    q.includes("job") ||
    q.includes("career") ||
    q.includes("employment") ||
    q.includes("skill")
  ) {
    response =
      "Jobs & Careers: Explore employment opportunities through the National Career Service at https://www.ncs.gov.in/. Check job details and employer authenticity before applying.";
  } else if (
    q.includes("scheme") ||
    q.includes("benefit") ||
    q.includes("government") ||
    q.includes("welfare")
  ) {
    response =
      "Government Benefits: Explore schemes and check eligibility through https://www.myscheme.gov.in/ and Andhra Pradesh government services at https://www.ap.gov.in/. Eligibility depends on official rules.";
  } else if (
    q.includes("document") ||
    q.includes("licence") ||
    q.includes("license") ||
    q.includes("insurance") ||
    q.includes("puc") ||
    q.includes("permit")
  ) {
    response =
      "Documents: Keep your driving licence, vehicle registration certificate, insurance and applicable PUC and permit documents up to date. Visit https://parivahan.gov.in/ for official transport-related services.";
  } else if (
    q.includes("accident") ||
    q.includes("emergency") ||
    q.includes("road") ||
    q.includes("safety")
  ) {
    response =
      "Road Safety: Follow traffic rules, avoid distractions and use appropriate safety equipment. In an emergency in India, call 112 and share your location with responders.";
  } else if (q.includes("contact") || q.includes("drivercare")) {
    response =
      "Welcome to DriverCare AI! Explore Family Care, Health Care, Rest & Sleep, Income, Jobs, Benefits, Documents and Safety from the main menu.";
  } else {
    response =
      "Thank you for your question. I can currently help with family welfare, health, rest and sleep, income, jobs, government benefits, driving documents and road safety. Please try asking about one of these topics.";
  }

  setAnswer(response);
}
  

  
  function renderPage() {
    switch (page) {
      case "Dashboard":
        return (
          <>
            <DashboardTools onNavigate={setPage} />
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
      description: "Find hospitals, clinics and healthcare centres.",
      details: [
        "Find nearby government hospitals and Primary Health Centres.",
        "Keep hospital contact details available.",
        "Check hospital services and timings before visiting.",
        "Carry relevant medical records when seeking care."
      ]
    },
    {
      title: "Preventive Health Checkups",
      description: "Maintain awareness of routine health examinations.",
      details: [
        "Schedule regular health checkups.",
        "Discuss blood pressure and blood sugar checks with a professional.",
        "Maintain a record of appointments.",
        "Follow your healthcare professional's advice."
      ]
    },
    {
      title: "Mental Wellbeing",
      description: "Explore stress management and emotional wellbeing.",
      details: [
        "Make time for adequate rest.",
        "Stay connected with family and trusted people.",
        "Maintain a healthy work and personal-life balance.",
        "Seek professional support when needed."
      ]
    },
    {
      title: "Nutrition & Healthy Living",
      description: "Learn about balanced food, hydration and healthy habits.",
      details: [
        "Choose a variety of nutritious foods.",
        "Drink safe water regularly.",
        "Maintain regular meal timings when possible.",
        "Discuss individual dietary needs with a professional."
      ]
    },
    {
      title: "Eye & Vision Care",
      description: "Understand the importance of eye examinations.",
      details: [
        "Arrange regular eye examinations.",
        "Use prescribed glasses as advised.",
        "Avoid driving if your vision is unclear.",
        "Seek professional attention for sudden vision changes."
      ]
    },
    {
      title: "Occupational Health Awareness",
      description: "Learn about health concerns associated with long working hours.",
      details: [
        "Take appropriate breaks during long working periods.",
        "Maintain safe posture.",
        "Avoid driving when excessively fatigued.",
        "Seek advice about recurring work-related discomfort."
      ]
    },
    {
      title: "Health Insurance Awareness",
      description: "Understand insurance coverage and healthcare protection.",
      details: [
        "Understand what your policy covers.",
        "Check waiting periods and exclusions.",
        "Check the hospital network.",
        "Keep policy documents and insurer contact details accessible."
      ]
    },
    {
      title: "Medical Emergency Guidance",
      description: "Learn how to respond when urgent medical assistance is needed.",
      details: [
        "Call 112 in India for emergency assistance.",
        "Share the exact location with responders.",
        "Provide essential information about the emergency.",
        "Follow instructions from trained emergency personnel."
      ]
    }
  ];

  const selectedHealth = healthServices.find(
    item => item.title === healthDetail
  );

  const checklistItems = [
    "Schedule a routine health checkup",
    "Check eye examination status",
    "Keep important medical documents accessible",
    "Review health insurance documents",
    "Save emergency contact information",
    "Plan adequate rest breaks"
  ];

  const filteredHealth = healthServices.filter(item =>
    item.title.toLowerCase().includes(healthSearch.toLowerCase()) ||
    item.description.toLowerCase().includes(healthSearch.toLowerCase())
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

      {!selectedHealth ? (
        <>
          <div className="section-heading">
            <h2>Explore Health Care Services</h2>
            <p>Select a service to explore its features.</p>
          </div>

          <input
            type="text"
            placeholder="Search health services..."
            value={healthSearch}
            onChange={e => setHealthSearch(e.target.value)}
            className="form-input"
          />

          <div className="feature-grid">
            {filteredHealth.map(item => (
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

          {filteredHealth.length === 0 && (
            <p>No matching health services found.</p>
          )}

          <section className="feature-card">
            <h3>My Health Checklist</h3>
            <p>Track useful health-related tasks.</p>

            {checklistItems.map(item => (
              <label
                key={item}
                style={{
                  display: "flex",
                  gap: "10px",
                  margin: "12px 0",
                  alignItems: "center"
                }}
              >
                <input
                  type="checkbox"
                  checked={healthChecklist.includes(item)}
                  onChange={e => {
                    setHealthChecklist(prev =>
                      e.target.checked
                        ? [...prev, item]
                        : prev.filter(value => value !== item)
                    );
                  }}
                />
                {item}
              </label>
            ))}

            <p>
              Completed: {healthChecklist.length}/{checklistItems.length}
            </p>
          </section>
        </>
      ) : (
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

          {healthDetail === "Medical Facilities" && (
            <section className="feature-card">
              <h3>Find Medical Facilities</h3>
              <p>
                Search for nearby hospitals and healthcare centres.
              </p>

              <a
                href="https://www.google.com/maps/search/government+hospitals+near+me/"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Find Nearby Hospitals
              </a>

              <p>
                Check the facility's official contact details and
                availability before visiting.
              </p>
            </section>
          )}

          {healthDetail === "Preventive Health Checkups" && (
            <section className="feature-card">
              <h3>Health Checkup Planner</h3>
              <p>Use this checklist to organise routine appointments.</p>

              {[
                "General health consultation",
                "Blood pressure discussion",
                "Blood sugar screening discussion",
                "Eye examination",
                "Follow-up appointment"
              ].map(item => (
                <label
                  key={item}
                  style={{ display: "block", margin: "12px 0" }}
                >
                  <input
                    type="checkbox"
                    checked={healthChecklist.includes(item)}
                    onChange={e =>
                      setHealthChecklist(prev =>
                        e.target.checked
                          ? [...prev, item]
                          : prev.filter(value => value !== item)
                      )
                    }
                  />
                  {" "}{item}
                </label>
              ))}
            </section>
          )}

          {healthDetail === "Mental Wellbeing" && (
            <section className="feature-card">
              <h3>Personal Wellbeing Notes</h3>
              <p>
                Write down activities or routines that help you
                maintain your wellbeing.
              </p>

              <textarea
                value={healthNotes}
                onChange={e => setHealthNotes(e.target.value)}
                placeholder="Write your personal wellbeing notes..."
                rows={5}
                className="form-input"
              />

              <p>
                Your notes remain in this page's current session.
                Avoid entering sensitive personal information.
              </p>
            </section>
          )}

          {healthDetail === "Nutrition & Healthy Living" && (
            <section className="feature-card">
              <h3>Healthy Daily Habits</h3>

              {[
                "Have balanced meals",
                "Drink safe water",
                "Include fruits and vegetables",
                "Maintain regular meal timings",
                "Discuss dietary concerns with a professional"
              ].map(item => (
                <label
                  key={item}
                  style={{ display: "block", margin: "12px 0" }}
                >
                  <input
                    type="checkbox"
                    checked={healthChecklist.includes(item)}
                    onChange={e =>
                      setHealthChecklist(prev =>
                        e.target.checked
                          ? [...prev, item]
                          : prev.filter(value => value !== item)
                      )
                    }
                  />
                  {" "}{item}
                </label>
              ))}
            </section>
          )}

          {healthDetail === "Eye & Vision Care" && (
            <section className="feature-card">
              <h3>Eye Care Checklist</h3>

              {[
                "Plan a routine eye examination",
                "Keep prescribed glasses accessible",
                "Review any vision concerns with an eye specialist",
                "Avoid driving when vision is unclear"
              ].map(item => (
                <label
                  key={item}
                  style={{ display: "block", margin: "12px 0" }}
                >
                  <input
                    type="checkbox"
                    checked={healthChecklist.includes(item)}
                    onChange={e =>
                      setHealthChecklist(prev =>
                        e.target.checked
                          ? [...prev, item]
                          : prev.filter(value => value !== item)
                      )
                    }
                  />
                  {" "}{item}
                </label>
              ))}
            </section>
          )}

          {healthDetail === "Occupational Health Awareness" && (
            <section className="feature-card">
              <h3>Work Health Reminders</h3>

              <form onSubmit={addHealthReminder}>
                <input
                  type="text"
                  value={newHealthReminder}
                  onChange={e => setNewHealthReminder(e.target.value)}
                  placeholder="Example: Take a rest break"
                  className="form-input"
                />

                <button type="submit" className="primary-btn">
                  <Plus size={16} /> Add Reminder
                </button>
              </form>

              {healthReminders.map((item, index) => (
                <div
                  key={`${item}-${index}`}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "12px"
                  }}
                >
                  <span>{item}</span>

                  <button
                    className="primary-btn"
                    onClick={() => removeHealthReminder(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </section>
          )}

          {healthDetail === "Health Insurance Awareness" && (
            <section className="feature-card">
              <h3>Health Insurance Information</h3>
              <p>Select a topic to explore.</p>

              <select
                value={insuranceType}
                onChange={e => setInsuranceType(e.target.value)}
                className="form-input"
              >
                <option>Family Health Insurance</option>
                <option>Individual Health Insurance</option>
                <option>Government Health Schemes</option>
                <option>Health Insurance Claims</option>
              </select>

              <h4>{insuranceType}</h4>

              <p>
                {insuranceType === "Family Health Insurance"
                  ? "Understand family coverage, covered members, policy limits and exclusions."
                  : insuranceType === "Individual Health Insurance"
                  ? "Review individual coverage, premiums, waiting periods and policy exclusions."
                  : insuranceType === "Government Health Schemes"
                  ? "Explore government healthcare programmes and check eligibility through official sources."
                  : "Understand claim documents, hospital network requirements and your insurer's claim process."}
              </p>

              <a
                href="https://www.myscheme.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Explore Government Schemes
              </a>
            </section>
          )}

          {healthDetail === "Medical Emergency Guidance" && (
            <section className="feature-card">
              <h3>Emergency Assistance</h3>

              <h2>112 – India Emergency Number</h2>

              <p>
                Call 112 when emergency assistance is needed.
                Share your location and follow the instructions
                of emergency responders.
              </p>

              <a href="tel:112" className="primary-btn">
                Call Emergency Services
              </a>

              <p>
                This is an emergency contact shortcut, not a
                replacement for professional emergency care.
              </p>
            </section>
          )}

          <section className="feature-card">
            <h3>DriverCare Health Assistant</h3>
            <p>
              Ask a general health-awareness question.
            </p>

            <form onSubmit={askHealthQuestion}>
              <input
                type="text"
                value={healthQuestion}
                onChange={e => setHealthQuestion(e.target.value)}
                placeholder="Example: How can I understand health insurance?"
                className="form-input"
              />

              <button type="submit" className="primary-btn">
                Ask Question
              </button>
            </form>

            {healthAnswer && (
              <p style={{ marginTop: "15px" }}>
                {healthAnswer}
              </p>
            )}
          </section>

          <section className="feature-card">
            <h3>Important Health Disclaimer</h3>
            <p>
              DriverCare AI provides general health awareness and
              educational information. It does not diagnose
              conditions, prescribe treatment or replace advice
              from qualified healthcare professionals.
            </p>
          </section>
        </>
      )}
    </>
  );
}
case "Rest & Sleep": {
  const restServices = [
    {
      title: "Driver Rest Facilities",
      description: "Discover information about available driver rest centres.",
      details: [
        "Look for designated rest areas along your route.",
        "Check available facilities before planning your stop.",
        "Prefer safe and authorised places to rest.",
        "Check opening hours and availability."
      ]
    },
    {
      title: "Clean Washrooms",
      description: "Find information about accessible and hygienic washroom facilities.",
      details: [
        "Prefer clean and maintained public washrooms.",
        "Check whether facilities are accessible.",
        "Use available handwashing facilities.",
        "Report serious hygiene concerns to the facility operator."
      ]
    },
    {
      title: "Sleep Awareness",
      description: "Understand the importance of sufficient and quality sleep.",
      details: [
        "Maintain a regular sleep schedule.",
        "Allow sufficient time for sleep.",
        "Avoid starting a journey when sleepy.",
        "Seek medical advice if sleep difficulties continue."
      ]
    },
    {
      title: "Fatigue Awareness",
      description: "Recognise fatigue and understand why driving while tired is unsafe.",
      details: [
        "Notice difficulty concentrating.",
        "Pay attention to repeated yawning and tiredness.",
        "Do not ignore signs of sleepiness.",
        "Stop somewhere safe and rest before continuing."
      ]
    },
    {
      title: "Journey Break Planning",
      description: "Learn about planning regular breaks during long journeys.",
      details: [
        "Plan rest stops before starting a long journey.",
        "Take breaks at suitable and safe locations.",
        "Do not continue driving when fatigued.",
        "Allow additional time for unexpected delays."
      ]
    },
    {
      title: "Rest Stop Information",
      description: "Explore information about suitable places to pause and rest.",
      details: [
        "Choose authorised and safe stopping places.",
        "Check parking and washroom availability.",
        "Look for food and drinking-water facilities.",
        "Check route conditions before continuing."
      ]
    },
    {
      title: "Healthy Sleep Habits",
      description: "Learn about maintaining a consistent and healthy sleep routine.",
      details: [
        "Try to sleep and wake at consistent times.",
        "Create a comfortable sleeping environment.",
        "Reduce distractions before bedtime.",
        "Seek professional advice about persistent sleep problems."
      ]
    },
    {
      title: "Driver Wellbeing",
      description: "Understand how adequate rest supports physical and mental wellbeing.",
      details: [
        "Give yourself enough time to recover between journeys.",
        "Maintain a balanced daily routine.",
        "Stay connected with family and friends.",
        "Seek support when work-related stress becomes difficult."
      ]
    }
  ];

  const selectedRest = restServices.find(
    item => item.title === restDetail
  );

  return (
    <>
      <section className="page-intro">
        <Moon size={36} />
        <h2>Rest well. Travel safely.</h2>
        <p>
          Every driver deserves adequate rest, comfortable facilities
          and awareness about fatigue.
        </p>
      </section>

      {!selectedRest ? (
        <>
          <div className="section-heading">
            <h2>Explore Rest & Sleep Services</h2>
            <p>Select a service to explore useful information and tools.</p>
          </div>

          <div className="feature-grid">
            {restServices.map(item => (
              <button
                className="feature-card"
                key={item.title}
                onClick={() => setRestDetail(item.title)}
              >
                <div className="feature-icon blue">
                  <Moon size={24} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <span className="learn-more">
                  Learn more →
                </span>
              </button>
            ))}
          </div>

          <section className="feature-card">
            <h3>My Rest Checklist</h3>
            <p>Track your rest and journey preparation tasks.</p>

            {[
              "Plan a safe rest stop",
              "Check washroom availability",
              "Allow sufficient sleep time",
              "Check my fatigue level before driving",
              "Plan suitable journey breaks",
              "Keep drinking water available"
            ].map(item => (
              <label
                key={item}
                style={{
                  display: "flex",
                  gap: "10px",
                  margin: "12px 0",
                  alignItems: "center"
                }}
              >
                <input
                  type="checkbox"
                  checked={restChecklist.includes(item)}
                  onChange={e => {
                    setRestChecklist(prev =>
                      e.target.checked
                        ? [...prev, item]
                        : prev.filter(value => value !== item)
                    );
                  }}
                />
                {item}
              </label>
            ))}

            <p>
              Completed: {restChecklist.length}/6
            </p>
          </section>
        </>
      ) : (
        <>
          <button
            className="primary-btn"
            onClick={() => setRestDetail(null)}
          >
            ← Back to Rest & Sleep
          </button>

          <section className="page-intro">
            <Moon size={32} />
            <h2>{selectedRest.title}</h2>
            <p>{selectedRest.description}</p>
          </section>

          <section className="feature-card">
            <h3>Useful Information & Guidance</h3>

            <ul>
              {selectedRest.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          </section>

          {restDetail === "Driver Rest Facilities" && (
            <section className="feature-card">
              <h3>Find Driver Rest Facilities</h3>

              <p>
                Search for rest facilities and roadside amenities
                along your route.
              </p>

              <a
                href="https://www.google.com/maps/search/driver+rest+areas+near+me/"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Find Rest Facilities
              </a>
            </section>
          )}

          {restDetail === "Clean Washrooms" && (
            <section className="feature-card">
              <h3>Find Public Washrooms</h3>

              <p>
                Search for public washrooms and sanitation facilities.
              </p>

              <a
                href="https://www.google.com/maps/search/public+toilets+near+me/"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Find Nearby Washrooms
              </a>
            </section>
          )}

          {restDetail === "Sleep Awareness" && (
            <section className="feature-card">
              <h3>Sleep Awareness Checklist</h3>

              {[
                "Maintain a regular sleep schedule",
                "Allow enough time for sleep",
                "Create a comfortable sleep environment",
                "Avoid driving when sleepy",
                "Seek professional advice if sleep problems persist"
              ].map(item => (
                <label
                  key={item}
                  style={{ display: "block", margin: "12px 0" }}
                >
                  <input
                    type="checkbox"
                    checked={restChecklist.includes(item)}
                    onChange={e =>
                      setRestChecklist(prev =>
                        e.target.checked
                          ? [...prev, item]
                          : prev.filter(value => value !== item)
                      )
                    }
                  />
                  {" "}{item}
                </label>
              ))}
            </section>
          )}

          {restDetail === "Fatigue Awareness" && (
            <section className="feature-card">
              <h3>Recognise Fatigue</h3>

              <p>
                Fatigue can affect attention, judgement and safe driving.
              </p>

              <ul>
                <li>Difficulty concentrating</li>
                <li>Repeated yawning</li>
                <li>Heavy eyelids or sleepiness</li>
                <li>Difficulty remembering recent parts of a journey</li>
              </ul>

              <h4>Important Safety Reminder</h4>
              <p>
                If you feel sleepy, stop at a safe authorised location.
                Do not rely on music, caffeine or open windows to make
                unsafe driving safe.
              </p>
            </section>
          )}

          {restDetail === "Journey Break Planning" && (
            <section className="feature-card">
              <h3>Journey Break Planner</h3>

              <p>Enter your planned journey duration in hours.</p>

              <select
                value={journeyHours}
                onChange={e => setJourneyHours(e.target.value)}
                className="form-input"
              >
                <option value="2">2 hours</option>
                <option value="3">3 hours</option>
                <option value="4">4 hours</option>
                <option value="5">5 hours</option>
                <option value="6">6 hours</option>
                <option value="8">8 hours</option>
                <option value="10">10 hours</option>
              </select>

              <h4>Journey planning information</h4>

              <p>
                Planned journey duration: {journeyHours} hours.
              </p>

              <p>
                Plan suitable rest stops in advance. Take breaks
                whenever needed and never continue driving while tired.
                This is a planning aid, not a determination that a
                particular driving duration is safe.
              </p>
            </section>
          )}

          {restDetail === "Rest Stop Information" && (
            <section className="feature-card">
              <h3>Find Rest Stops</h3>

              <p>
                Search for suitable stopping places, parking areas
                and roadside amenities.
              </p>

              <a
                href="https://www.google.com/maps/search/rest+stops+near+me/"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Search Rest Stops
              </a>

              <p>
                Check whether the location is authorised and safe
                before stopping.
              </p>
            </section>
          )}

          {restDetail === "Healthy Sleep Habits" && (
            <section className="feature-card">
              <h3>My Sleep Routine Notes</h3>

              <p>
                Write down healthy sleep habits you want to practise.
              </p>

              <textarea
                className="form-input"
                rows={5}
                placeholder="Write your sleep routine notes..."
                value={restNotes}
                onChange={e => setRestNotes(e.target.value)}
              />

              <p>
                Notes are temporary and remain only in the current
                app session.
              </p>
            </section>
          )}

          {restDetail === "Driver Wellbeing" && (
            <section className="feature-card">
              <h3>Driver Wellbeing Reminders</h3>

              <form onSubmit={addRestReminder}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Add a personal reminder..."
                  value={newRestReminder}
                  onChange={e => setNewRestReminder(e.target.value)}
                />

                <button type="submit" className="primary-btn">
                  <Plus size={16} /> Add Reminder
                </button>
              </form>

              {restReminders.map((item, index) => (
                <div
                  key={`${item}-${index}`}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginTop: "12px",
                    gap: "10px"
                  }}
                >
                  <span>{item}</span>

                  <button
                    className="primary-btn"
                    onClick={() => removeRestReminder(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </section>
          )}

          <section className="feature-card">
            <h3>DriverCare Safety Reminder</h3>

            <p>
              Rest and sleep information is educational. Always
              prioritise safety, follow applicable driving rules,
              and stop driving when fatigued.
            </p>
          </section>
        </>
      )}
    </>
  );
}

 case "Income": {
  const incomeServices = [
    {
      title: "Income Tracking",
      description: "Record and understand your earnings.",
      details: [
        "Record income received from driving work.",
        "Keep a record of payment dates.",
        "Compare earnings across different periods.",
        "Keep payment receipts and transaction records."
      ]
    },
    {
      title: "Expense Tracking",
      description: "Understand and monitor everyday expenses.",
      details: [
        "Record fuel and vehicle-related expenses.",
        "Track maintenance and repair costs.",
        "Record food and other work-related expenses.",
        "Review expenses regularly."
      ]
    },
    {
      title: "Financial Literacy",
      description: "Learn budgeting, savings and money management.",
      details: [
        "Understand income and expenses.",
        "Learn the importance of budgeting.",
        "Build an emergency savings habit.",
        "Understand basic banking and digital payments."
      ]
    },
    {
      title: "Fair Payment Awareness",
      description: "Understand fair payment practices and earnings records.",
      details: [
        "Understand the payment terms agreed with your employer.",
        "Keep payment receipts and work records.",
        "Check payment statements carefully.",
        "Raise payment concerns through appropriate official channels."
      ]
    },
    {
      title: "Savings & Budgeting",
      description: "Plan your monthly budget and build savings habits.",
      details: [
        "List your monthly income.",
        "Identify essential and non-essential expenses.",
        "Set realistic savings goals.",
        "Review your budget regularly."
      ]
    },
    {
      title: "Earnings Management",
      description: "Understand your earnings and everyday financial responsibilities.",
      details: [
        "Maintain organised earnings records.",
        "Understand regular and variable income.",
        "Plan for vehicle maintenance expenses.",
        "Keep important financial documents accessible."
      ]
    }
  ];

  const selectedIncome = incomeServices.find(
    item => item.title === incomeDetail
  );

  const remaining = income - expenses;

  return (
    <>
      <section className="page-intro">
        <Wallet size={36} />
        <h2>Your work. Your earnings.</h2>
        <p>
          Understand your income, know your payment rights
          and build better financial habits.
        </p>
      </section>

      {!selectedIncome ? (
        <>
          <div className="section-heading">
            <h2>Explore Income Services</h2>
            <p>
              Manage earnings, expenses and financial awareness.
            </p>
          </div>

          <div className="feature-grid">
            {incomeServices.map(item => (
              <button
                className="feature-card"
                key={item.title}
                onClick={() => setIncomeDetail(item.title)}
              >
                <div className="feature-icon blue">
                  <Wallet size={24} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <span className="learn-more">
                  Learn more →
                </span>
              </button>
            ))}
          </div>

          <div className="stats-grid">
  <div className="feature-card">
    <ArrowUpRight size={22} />
    <h3>Total Income</h3>
    <h2>₹{income.toLocaleString("en-IN")}</h2>
  </div>

  <div className="feature-card">
    <ArrowDownRight size={22} />
    <h3>Total Expenses</h3>
    <h2>₹{expenses.toLocaleString("en-IN")}</h2>
  </div>

  <div className="feature-card">
    <Wallet size={22} />
    <h3>Remaining</h3>
    <h2>₹{remaining.toLocaleString("en-IN")}</h2>
  </div>
</div>

          <section className="feature-card">
            <h3>Add Income / Expense</h3>
            <p>
              Record a transaction to update your financial overview.
            </p>

            <form onSubmit={addTransaction}>
              <label>Transaction Type</label>

              <select
                className="form-input"
                value={kind}
                onChange={e => setKind(e.target.value as typeof kind)}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>

              <label>Amount (₹)</label>

              <input
                className="form-input"
                type="number"
                min="1"
                step="0.01"
                placeholder="Enter amount"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                required
              />

              <button type="submit" className="primary-btn">
                <Plus size={18} />
                Add Transaction
              </button>
            </form>
          </section>
        </>
      ) : (
        <>
          <button
            className="primary-btn"
            onClick={() => setIncomeDetail(null)}
          >
            ← Back to Income
          </button>

          <section className="page-intro">
            <Wallet size={32} />
            <h2>{selectedIncome.title}</h2>
            <p>{selectedIncome.description}</p>
          </section>

          <section className="feature-card">
            <h3>Useful Information & Guidance</h3>

            <ul>
              {selectedIncome.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          </section>

          {incomeDetail === "Income Tracking" && (
            <section className="feature-card">
              <h3>Your Earnings Overview</h3>

              <h2>
                ₹{income.toLocaleString("en-IN")}
              </h2>

              <p>Total recorded income</p>

              <button
                className="primary-btn"
                onClick={() => setIncomeDetail(null)}
              >
                Add or View Transactions
              </button>
            </section>
          )}

          {incomeDetail === "Expense Tracking" && (
            <section className="feature-card">
              <h3>Your Expense Overview</h3>

              <h2>
                ₹{expenses.toLocaleString("en-IN")}
              </h2>

              <p>Total recorded expenses</p>

              <button
                className="primary-btn"
                onClick={() => setIncomeDetail(null)}
              >
                Add or View Transactions
              </button>
            </section>
          )}

          {incomeDetail === "Financial Literacy" && (
            <section className="feature-card">
              <h3>Basic Financial Learning</h3>

              <ul>
                <li>Income means money received.</li>
                <li>Expenses mean money spent.</li>
                <li>Savings are money set aside for future needs.</li>
                <li>A budget helps organise income and expenses.</li>
                <li>Emergency savings can help with unexpected costs.</li>
              </ul>
            </section>
          )}

          {incomeDetail === "Fair Payment Awareness" && (
            <section className="feature-card">
              <h3>Payment Rights Awareness</h3>

              <ul>
                <li>Understand your agreed payment terms.</li>
                <li>Keep work and payment records.</li>
                <li>Request clear payment statements.</li>
                <li>Keep evidence of payments received.</li>
                <li>Seek help through appropriate labour authorities if necessary.</li>
              </ul>
            </section>
          )}

          {incomeDetail === "Savings & Budgeting" && (
            <section className="feature-card">
              <h3>Your Current Budget</h3>

              <p>
                Total income: ₹{income.toLocaleString("en-IN")}
              </p>

              <p>
                Total expenses: ₹{expenses.toLocaleString("en-IN")}
              </p>

              <h3>
                Remaining: ₹{remaining.toLocaleString("en-IN")}
              </h3>

              <p>
                This is a basic calculation using your recorded
                transactions, not a complete monthly budget.
              </p>
            </section>
          )}

          {incomeDetail === "Earnings Management" && (
            <section className="feature-card">
              <h3>Earnings Management Checklist</h3>

              {[
                "Record daily earnings",
                "Keep payment receipts",
                "Track vehicle maintenance expenses",
                "Review monthly income",
                "Organise financial documents"
              ].map(item => (
                <label
                  key={item}
                  style={{ display: "block", margin: "12px 0" }}
                >
                  <input type="checkbox" />
                  {" "}{item}
                </label>
              ))}
            </section>
          )}

          <section className="feature-card">
            <h3>DriverCare Financial Reminder</h3>

            <p>
              Keep your financial records accurate and protect
              personal banking information. DriverCare AI provides
              general financial education, not professional
              financial or legal advice.
            </p>
          </section>
        </>
      )}
    </>
  );
              }       
        
case "Jobs": {
  const jobServices = [
    {
      title: "Verified Driver Job Opportunities",
      description: "Explore driver vacancies and employment resources.",
      details: [
        "Search for driver vacancies using trusted employment platforms.",
        "Check employer identity before applying.",
        "Read job descriptions and eligibility requirements.",
        "Never pay money to an unknown person for a job offer."
      ]
    },
    {
      title: "Employer Connections",
      description: "Discover transport companies and potential employers.",
      details: [
        "Research transport and logistics companies.",
        "Check official company websites.",
        "Understand employment terms before accepting an offer.",
        "Keep written records of communication."
      ]
    },
    {
      title: "Job Alerts",
      description: "Manage your job search preferences.",
      details: [
        "Choose the type of driving work you want.",
        "Select your preferred location.",
        "Check employment websites regularly.",
        "Verify vacancies before applying."
      ]
    },
    {
      title: "Skills Development",
      description: "Improve professional skills and workplace knowledge.",
      details: [
        "Improve communication skills.",
        "Learn road safety practices.",
        "Develop navigation and route-planning knowledge.",
        "Understand basic vehicle maintenance."
      ]
    },
    {
      title: "Licence & Training Guidance",
      description: "Understand driving licence requirements and training options.",
      details: [
        "Check the appropriate licence category for your vehicle.",
        "Understand applicable eligibility requirements.",
        "Explore authorised driving training facilities.",
        "Check official transport department guidance."
      ]
    },
    {
      title: "Employment Support",
      description: "Explore career guidance and job application support.",
      details: [
        "Prepare a clear resume.",
        "Keep relevant licence and experience documents ready.",
        "Practise professional communication.",
        "Understand employment conditions before accepting an offer."
      ]
    }
  ];

  const selectedJob = jobServices.find(
    item => item.title === jobDetail
  );

  const jobLinks = [
    {
      name: "National Career Service",
      description: "Government employment and career services.",
      url: "https://www.ncs.gov.in/"
    },
    {
      name: "AP State Skill Development Corporation",
      description: "Skill development and training information.",
      url: "https://www.apssdc.in/"
    },
    {
      name: "Skill India Digital",
      description: "Explore skills and training opportunities.",
      url: "https://www.skillindiadigital.gov.in/"
    },
    {
      name: "Indeed India",
      description: "Search employment listings.",
      url: "https://in.indeed.com/"
    },
    {
      name: "Naukri",
      description: "Explore job listings and career opportunities.",
      url: "https://www.naukri.com/"
    }
  ];

  const filteredJobs = jobLinks.filter(item =>
    item.name.toLowerCase().includes(jobSearch.toLowerCase()) ||
    item.description.toLowerCase().includes(jobSearch.toLowerCase())
  );

  const applicationChecklist = [
    "Prepare an updated resume",
    "Check driving licence validity",
    "Keep experience details ready",
    "Verify employer details",
    "Read job terms and salary information",
    "Check the application requirements"
  ];

  return (
    <>
      <section className="page-intro">
        <BriefcaseBusiness size={36} />
        <h2>Build your career. Discover better opportunities.</h2>
        <p>
          Supporting drivers with employment opportunities,
          professional development and career guidance.
        </p>
      </section>

      {!selectedJob ? (
        <>
          <div className="section-heading">
            <h2>Explore Employment Services</h2>
            <p>Select a service to explore its features.</p>
          </div>

          <div className="feature-grid">
            {jobServices.map(item => (
              <button
                className="feature-card"
                key={item.title}
                onClick={() => setJobDetail(item.title)}
              >
                <div className="feature-icon blue">
                  <BriefcaseBusiness size={24} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <span className="learn-more">
                  Learn more →
                </span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <button
            className="primary-btn"
            onClick={() => setJobDetail(null)}
          >
            ← Back to Jobs
          </button>

          <section className="page-intro">
            <BriefcaseBusiness size={32} />
            <h2>{selectedJob.title}</h2>
            <p>{selectedJob.description}</p>
          </section>

          <section className="feature-card">
            <h3>Useful Information & Guidance</h3>

            <ul>
              {selectedJob.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          </section>

          {jobDetail === "Verified Driver Job Opportunities" && (
            <section className="feature-card">
              <h3>Find Employment Opportunities</h3>

              <p>
                Search employment platforms for driver vacancies.
                Listings are external and are not verified by DriverCare AI.
              </p>

              <label>Job category</label>

              <select
                className="form-input"
                value={jobCategory}
                onChange={e => setJobCategory(e.target.value)}
              >
                <option value="Driver">Driver</option>
                <option value="Truck Driver">Truck Driver</option>
                <option value="Bus Driver">Bus Driver</option>
                <option value="Delivery Driver">Delivery Driver</option>
                <option value="Transport Supervisor">Transport Supervisor</option>
              </select>

              <label>Preferred location</label>

              <input
                className="form-input"
                value={jobLocation}
                onChange={e => setJobLocation(e.target.value)}
                placeholder="Enter city or state"
              />

              <a
                className="primary-btn"
                href={`https://www.google.com/search?q=${encodeURIComponent(
                  jobCategory + " jobs in " + jobLocation
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Search Driver Jobs
              </a>

              <p>
                Verify the employer, vacancy and employment conditions
                independently before sharing documents or applying.
              </p>
            </section>
          )}

          {jobDetail === "Employer Connections" && (
            <section className="feature-card">
              <h3>Explore Employer Resources</h3>

              {[
                {
                  name: "National Career Service",
                  url: "https://www.ncs.gov.in/"
                },
                {
                  name: "Indeed India",
                  url: "https://in.indeed.com/"
                },
                {
                  name: "Naukri",
                  url: "https://www.naukri.com/"
                }
              ].map(item => (
                <p key={item.name}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.name} ↗
                  </a>
                </p>
              ))}
            </section>
          )}

          {jobDetail === "Job Alerts" && (
            <section className="feature-card">
              <h3>Job Alert Preferences</h3>

              <label>Preferred job category</label>

              <select
                className="form-input"
                value={jobCategory}
                onChange={e => setJobCategory(e.target.value)}
              >
                <option>Driver</option>
                <option>Truck Driver</option>
                <option>Bus Driver</option>
                <option>Delivery Driver</option>
              </select>

              <label>Preferred location</label>

              <input
                className="form-input"
                value={jobLocation}
                onChange={e => setJobLocation(e.target.value)}
                placeholder="Enter preferred location"
              />

              <label>Email address (optional)</label>

              <input
                className="form-input"
                type="email"
                value={jobAlertEmail}
                onChange={e => setJobAlertEmail(e.target.value)}
                placeholder="Enter your email"
              />

              <label style={{ display: "block", margin: "15px 0" }}>
                <input
                  type="checkbox"
                  checked={jobAlertEnabled}
                  onChange={e => setJobAlertEnabled(e.target.checked)}
                />
                {" "}Enable my job search preferences
              </label>

              {jobAlertEnabled && (
                <p>
                  Preferences enabled for {jobCategory} jobs in {jobLocation}.
                  This is a local preference only; automatic job alerts
                  and emails are not connected yet.
                </p>
              )}
            </section>
          )}

          {jobDetail === "Skills Development" && (
            <section className="feature-card">
              <h3>Professional Skills Checklist</h3>

              {[
                "Road safety awareness",
                "Communication skills",
                "Navigation and route planning",
                "Basic vehicle maintenance",
                "Customer service",
                "Digital payment awareness"
              ].map(item => (
                <label
                  key={item}
                  style={{ display: "block", margin: "12px 0" }}
                >
                  <input
                    type="checkbox"
                    checked={jobChecklist.includes(item)}
                    onChange={e =>
                      setJobChecklist(prev =>
                        e.target.checked
                          ? [...prev, item]
                          : prev.filter(value => value !== item)
                      )
                    }
                  />
                  {" "}{item}
                </label>
              ))}

              <p>
                Skills explored: {jobChecklist.length}/6
              </p>

              <a
                href="https://www.skillindiadigital.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Explore Skill India
              </a>
            </section>
          )}

          {jobDetail === "Licence & Training Guidance" && (
            <section className="feature-card">
              <h3>Driving Licence & Training Resources</h3>

              <p>
                Check official licence information, application
                requirements and transport services.
              </p>

              <a
                href="https://parivahan.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Visit Parivahan
              </a>

              <p>
                Check authorised training and skill development
                opportunities through official providers.
              </p>

              <a
                href="https://www.apssdc.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                AP Skill Development
              </a>
            </section>
          )}

          {jobDetail === "Employment Support" && (
            <section className="feature-card">
              <h3>Job Application Checklist</h3>

              {applicationChecklist.map(item => (
                <label
                  key={item}
                  style={{ display: "block", margin: "12px 0" }}
                >
                  <input
                    type="checkbox"
                    checked={jobChecklist.includes(item)}
                    onChange={e =>
                      setJobChecklist(prev =>
                        e.target.checked
                          ? [...prev, item]
                          : prev.filter(value => value !== item)
                      )
                    }
                  />
                  {" "}{item}
                </label>
              ))}

              <p>
                Completed: {applicationChecklist.filter(
                  item => jobChecklist.includes(item)
                ).length}/{applicationChecklist.length}
              </p>

              <a
                href="https://www.ncs.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Visit National Career Service
              </a>
            </section>
          )}
        </>
      )}

      <section className="feature-card">
        <h3>Employment Resource Directory</h3>
        <p>
          Explore external employment and training platforms.
          These are independent services, not verified vacancies.
        </p>

        <input
          className="form-input"
          placeholder="Search employment resources..."
          value={jobSearch}
          onChange={e => setJobSearch(e.target.value)}
        />

        {filteredJobs.map(item => (
          <div key={item.name} style={{ margin: "16px 0" }}>
            <h4>{item.name}</h4>
            <p>{item.description}</p>

            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit website ↗
            </a>
          </div>
        ))}
      </section>
    </>
  );          
}
case "Benefits": {
  const benefitServices = [
    {
      title: "Central Government Schemes",
      description: "Explore central government welfare programmes relevant to eligible drivers.",
      details: [
        "Explore government welfare and social protection programmes.",
        "Check the official eligibility requirements.",
        "Review the benefits offered under each programme.",
        "Use official government portals for applications."
      ]
    },
    {
      title: "Andhra Pradesh State Schemes",
      description: "Discover state welfare programmes and official application information.",
      details: [
        "Explore Andhra Pradesh government welfare services.",
        "Check whether the programme is currently accepting applications.",
        "Review eligibility and required documents.",
        "Use official state government websites for updates."
      ]
    },
    {
      title: "Health & Insurance Support",
      description: "Understand available health insurance and other insurance options.",
      details: [
        "Understand government and private health insurance options.",
        "Review coverage, exclusions and waiting periods.",
        "Check eligibility for relevant health programmes.",
        "Keep insurance documents and contact information accessible."
      ]
    },
    {
      title: "Social Security Benefits",
      description: "Explore information about social security and worker welfare.",
      details: [
        "Understand social security registration options.",
        "Explore worker welfare programmes.",
        "Check applicable contribution and eligibility conditions.",
        "Keep registration information updated."
      ]
    },
    {
      title: "Eligibility Guidance",
      description: "Understand eligibility conditions and required documents.",
      details: [
        "Read the official eligibility conditions.",
        "Check age and income requirements where applicable.",
        "Review occupation and residency requirements.",
        "Confirm the latest conditions with the relevant department."
      ]
    },
    {
      title: "Application Assistance",
      description: "Learn how to access official application portals and support services.",
      details: [
        "Visit the relevant official government portal.",
        "Read application instructions carefully.",
        "Keep required documents ready.",
        "Save your application reference number.",
        "Check application status through official channels."
      ]
    }
  ];

  const benefitResources = [
    {
      name: "myScheme",
      category: "Central Government",
      description: "Discover government schemes based on eligibility.",
      url: "https://www.myscheme.gov.in/"
    },
    {
      name: "National Government Services Portal",
      category: "Central Government",
      description: "Explore government services and information.",
      url: "https://services.india.gov.in/"
    },
    {
      name: "e-Shram",
      category: "Social Security",
      description: "Official portal for unorganised workers.",
      url: "https://eshram.gov.in/"
    },
    {
      name: "Ayushman Bharat PM-JAY",
      category: "Health & Insurance",
      description: "Official information about the health assurance scheme.",
      url: "https://pmjay.gov.in/"
    },
    {
      name: "Andhra Pradesh Government",
      category: "Andhra Pradesh",
      description: "Official state government information.",
      url: "https://www.ap.gov.in/"
    },
    {
      name: "National Career Service",
      category: "Worker Support",
      description: "Government employment and career services.",
      url: "https://www.ncs.gov.in/"
    }
  ];

  const selectedBenefit = benefitServices.find(
    item => item.title === benefitDetail
  );

  const filteredResources = benefitResources.filter(item => {
    const matchesCategory =
      benefitCategory === "All" ||
      item.category === benefitCategory;

    const matchesSearch =
      item.name.toLowerCase().includes(benefitSearch.toLowerCase()) ||
      item.description.toLowerCase().includes(benefitSearch.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const eligibilityItems = [
    "I have checked the scheme's official eligibility conditions",
    "I have checked the age requirements, if applicable",
    "I have checked the income requirements, if applicable",
    "I have checked the occupation requirements",
    "I have checked the required documents",
    "I have confirmed the application process"
  ];

  const applicationItems = [
    "Identify the correct government scheme",
    "Read the official application instructions",
    "Keep identity documents ready",
    "Check address and bank details requirements",
    "Submit the application through the official portal",
    "Save the application acknowledgement"
  ];

  return (
    <>
      <section className="page-intro">
        <ShieldCheck size={36} />
        <h2>Every driver deserves access to support.</h2>
        <p>
          Discover government welfare programmes, insurance
          information and support resources for drivers and
          their families.
        </p>
      </section>

      {!selectedBenefit ? (
        <>
          <div className="section-heading">
            <h2>Explore Welfare & Benefits</h2>
            <p>
              Select a service to explore government support
              and useful information.
            </p>
          </div>

          <div className="feature-grid">
            {benefitServices.map(item => (
              <button
                className="feature-card"
                key={item.title}
                onClick={() => setBenefitDetail(item.title)}
              >
                <div className="feature-icon blue">
                  <ShieldCheck size={24} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <span className="learn-more">
                  Learn more →
                </span>
              </button>
            ))}
          </div>

          <section className="feature-card">
            <h3>Government Benefits Resource Directory</h3>

            <p>
              Search official government portals and support resources.
            </p>

            <input
              className="form-input"
              placeholder="Search schemes and resources..."
              value={benefitSearch}
              onChange={e => setBenefitSearch(e.target.value)}
            />

            <select
              className="form-input"
              value={benefitCategory}
              onChange={e => setBenefitCategory(e.target.value)}
            >
              <option value="All">All categories</option>
              <option value="Central Government">Central Government</option>
              <option value="Andhra Pradesh">Andhra Pradesh</option>
              <option value="Health & Insurance">Health & Insurance</option>
              <option value="Social Security">Social Security</option>
              <option value="Worker Support">Worker Support</option>
            </select>

            {filteredResources.map(item => (
              <div key={item.name} style={{ margin: "16px 0" }}>
                <h4>{item.name}</h4>
                <p>{item.description}</p>

                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit official resource ↗
                </a>
              </div>
            ))}

            {filteredResources.length === 0 && (
              <p>No matching resources found.</p>
            )}
          </section>
        </>
      ) : (
        <>
          <button
            className="primary-btn"
            onClick={() => setBenefitDetail(null)}
          >
            ← Back to Benefits
          </button>

          <section className="page-intro">
            <ShieldCheck size={32} />
            <h2>{selectedBenefit.title}</h2>
            <p>{selectedBenefit.description}</p>
          </section>

          <section className="feature-card">
            <h3>Useful Information & Guidance</h3>

            <ul>
              {selectedBenefit.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          </section>

          {benefitDetail === "Central Government Schemes" && (
            <section className="feature-card">
              <h3>Explore Central Government Schemes</h3>

              <p>
                Use the official myScheme portal to discover
                schemes based on your circumstances and eligibility.
              </p>

              <a
                href="https://www.myscheme.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Explore myScheme
              </a>

              <p>
                Scheme availability and eligibility must be
                confirmed on the official scheme page.
              </p>
            </section>
          )}

          {benefitDetail === "Andhra Pradesh State Schemes" && (
            <section className="feature-card">
              <h3>Andhra Pradesh Government Resources</h3>

              <p>
                Explore official state government information
                and welfare programme announcements.
              </p>

              <a
                href="https://www.ap.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Andhra Pradesh Government
              </a>

              <p>
                Check the relevant department for current scheme
                rules and application availability.
              </p>
            </section>
          )}

          {benefitDetail === "Health & Insurance Support" && (
            <section className="feature-card">
              <h3>Health Insurance Resources</h3>

              <p>
                Explore official information about government
                health coverage.
              </p>
              <a
                href="https://nha.gov.in/"
                target="_blank"
               rel="noopener noreferrer"
               className="primary-btn"
             >
           Visit National Health Authority (NHA)
          <ArrowUpRight size={18} />
         </a>

<p>
  Eligibility and available benefits depend on
  the applicable government criteria.
</p>

              

              <a
                href="https://www.myscheme.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore other government schemes ↗
              </a>
            </section>
          )}

          {benefitDetail === "Social Security Benefits" && (
            <section className="feature-card">
              <h3>e-Shram Registration Information</h3>

              <p>
                e-Shram is the Government of India's portal
                for unorganised workers.
              </p>

              <a
                href="https://eshram.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Visit e-Shram Portal
              </a>

              <p>
                Check registration conditions and available
                services through the official portal.
              </p>
            </section>
          )}

          {benefitDetail === "Eligibility Guidance" && (
            <section className="feature-card">
              <h3>My Eligibility Checklist</h3>

              <p>
                Use this checklist before applying for a scheme.
                It does not determine official eligibility.
              </p>

              {eligibilityItems.map(item => (
                <label
                  key={item}
                  style={{
                    display: "block",
                    margin: "12px 0"
                  }}
                >
                  <input
                    type="checkbox"
                    checked={benefitChecklist.includes(item)}
                    onChange={e =>
                      setBenefitChecklist(prev =>
                        e.target.checked
                          ? [...prev, item]
                          : prev.filter(value => value !== item)
                      )
                    }
                  />
                  {" "}{item}
                </label>
              ))}

              <p>
                Completed: {
                  eligibilityItems.filter(item =>
                    benefitChecklist.includes(item)
                  ).length
                }/{eligibilityItems.length}
              </p>
            </section>
          )}

          {benefitDetail === "Application Assistance" && (
            <section className="feature-card">
              <h3>Application Preparation Checklist</h3>

              <p>
                Organise your application preparation before
                using an official portal.
              </p>

              {applicationItems.map(item => (
                <label
                  key={item}
                  style={{
                    display: "block",
                    margin: "12px 0"
                  }}
                >
                  <input
                    type="checkbox"
                    checked={benefitChecklist.includes(item)}
                    onChange={e =>
                      setBenefitChecklist(prev =>
                        e.target.checked
                          ? [...prev, item]
                          : prev.filter(value => value !== item)
                      )
                    }
                  />
                  {" "}{item}
                </label>
              ))}

              <p>
                Completed: {
                  applicationItems.filter(item =>
                    benefitChecklist.includes(item)
                  ).length
                }/{applicationItems.length}
              </p>
              <a
  href="https://www.india.gov.in/services"
  target="_blank"
  rel="noopener noreferrer"
  className="primary-btn"
>
  Explore Government Services
  <ArrowUpRight size={18} />
</a>
</section>
)}
              

          <section className="feature-card">
            <h3>Important Benefits Disclaimer</h3>

            <p>
              DriverCare AI provides general information about
              government programmes. It does not approve
              applications, determine eligibility or guarantee
              benefits. Always confirm current rules, documents
              and application status through the relevant
              government department.
            </p>
          </section>
        </>
      )}
    </>
  );
}     
        

case "Documents": {
  const documentTypes = [
    "Driving Licence",
    "Vehicle Registration Certificate",
    "Vehicle Insurance",
    "PUC Certificate",
    "Permit & Fitness Certificate"
  ];

  const selectedDocument = documentTypes.find(
    item => item === documentDetail
  );

  return (
    <div>
      <div className="section-heading">
        <h2>Your documents. Your responsibility. Our guidance.</h2>
        <p>
          Keep important driving and vehicle documents organised
          and stay aware of renewal requirements.
        </p>
      </div>

      {!documentDetail ? (
        <>
          <div className="feature-grid">
            {[
              "Driving Licence",
              "Vehicle Registration Certificate",
              "Vehicle Insurance",
              "PUC Certificate",
              "Permit & Fitness Certificate",
              "Document Renewal Reminders"
            ].map((item, index) => (
              <div className="feature-card" key={item}>
                <FileText size={26} />
                <h3>{item}</h3>
                <p>
                  {[
                    "Keep track of driving licence details and validity.",
                    "Organise your vehicle registration information.",
                    "Track insurance details and renewal dates.",
                    "Keep pollution certificate information organised.",
                    "Understand applicable vehicle permit and fitness requirements.",
                    "Stay aware of upcoming document expiry and renewal dates."
                  ][index]}
                </p>
                <button
                  className="primary-btn"
                  onClick={() =>
                    setDocumentDetail(
                      index === 5 ? "Document Renewal Reminders" : item
                    )
                  }
                >
                  Learn more →
                </button>
              </div>
            ))}
          </div>

          <section className="feature-card" style={{ marginTop: "24px" }}>
            <h3>My Saved Documents</h3>
            <p>
              Documents you have entered in DriverCare AI.
            </p>

            <h2>{driverDocuments.length} Documents Saved</h2>

            {driverDocuments.map(doc => (
              <div
                key={doc.id}
                style={{
                  padding: "12px 0",
                  borderBottom: "1px solid #ddd"
                }}
              >
                <strong>{doc.type}</strong>
                <p>Document number: {doc.number}</p>
                <p>Expiry date: {doc.expiry}</p>
                {doc.notes && <p>Notes: {doc.notes}</p>}
                <button
                  className="primary-btn"
                  onClick={() => deleteDriverDocument(doc.id)}
                >
                  Delete
                </button>
              </div>
            ))}
          </section>
        </>
      ) : (
        <section className="feature-card">
          <button
            className="primary-btn"
            onClick={() => setDocumentDetail(null)}
          >
            ← Back to Documents
          </button>

          <h2 style={{ marginTop: "20px" }}>
            {selectedDocument || "Document Renewal Reminders"}
          </h2>

          <form onSubmit={saveDriverDocument}>
            <label>Document type</label>
            <select
              value={documentType}
              onChange={e => setDocumentType(e.target.value)}
              style={{ width: "100%", margin: "10px 0" }}
            >
              {documentTypes.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>

            <label>Document number</label>
            <input
              value={documentNumber}
              onChange={e => setDocumentNumber(e.target.value)}
              placeholder="Enter document number"
              required
              style={{ width: "100%", margin: "10px 0" }}
            />

            <label>Expiry date</label>
            <input
              type="date"
              value={documentExpiry}
              onChange={e => setDocumentExpiry(e.target.value)}
              required
              style={{ width: "100%", margin: "10px 0" }}
            />

            <label>Additional notes</label>
            <textarea
              value={documentNotes}
              onChange={e => setDocumentNotes(e.target.value)}
              placeholder="Enter additional information"
              style={{ width: "100%", margin: "10px 0" }}
            />

            <button type="submit" className="primary-btn">
              <Plus size={17} /> Save Document
            </button>
          </form>

          <p style={{ marginTop: "18px" }}>
            Keep your original documents secure. DriverCare AI
            stores the details you enter, not official document
            copies or government records.
          </p>
        </section>
      )}

      <p style={{ marginTop: "24px" }}>
        Always verify renewal dates and requirements with the
        relevant official government authority.
      </p>
    </div>
  );
}
        
        

    

        case "Safety":
  return <SafetySection />;
        

case "AI Assistant":
  return (
    <div>
      <div className="section-heading">
        <h2>Welcome to DriverCare AI Assistant</h2>
        <p>
          Your personal information guide for drivers and their families.
        </p>
      </div>

      <section className="feature-card">
        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <Sparkles size={42} />
          <h2>How can I help you today?</h2>
          <p>
            Ask questions about driver care, family welfare and support.
          </p>
        </div>

        <h3>Explore topics</h3>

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
          ].map(topic => (
            <button
              key={topic}
              className="feature-card"
              onClick={() => {
                setQuestion(topic);
                setAnswer("");
              }}
            >
              {topic}
            </button>
          ))}
        </div>

        <form onSubmit={askAssistant} style={{ marginTop: "24px" }}>
          <label htmlFor="drivercare-question">
            Ask DriverCare AI
          </label>

          <input
            id="drivercare-question"
            value={question}
            onChange={e => setQuestion(e.target.value)}
            placeholder="Ask about driver care, jobs, benefits..."
            style={{ width: "100%", margin: "12px 0" }}
          />

          <button type="submit" className="primary-btn">
            <Sparkles size={18} /> Ask AI
          </button>
        </form>

        {answer && (
          <div
            className="feature-card"
            style={{ marginTop: "20px" }}
          >
            <h3>
              <HeartHandshake size={20} /> DriverCare AI Answer
            </h3>
            <p style={{ whiteSpace: "pre-wrap" }}>{answer}</p>

            <button
              className="primary-btn"
              onClick={() => {
                setQuestion("");
                setAnswer("");
              }}
            >
              Ask Another Question
            </button>
          </div>
        )}
      </section>

      <p style={{ marginTop: "20px" }}>
        Demo information assistant. Not connected to a live AI model.
        Always verify important information with official organisations.
      </p>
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



function DashboardTools({
  onNavigate
}: {
  onNavigate: (page: Page) => void;
}) {
  const [search, setSearch] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [readNotifications, setReadNotifications] = useState<number[]>([]);

  const notifications = [
    {
      title: "Health reminder",
      message: "Make time for regular health checkups.",
      category: "Health"
    },
    {
      title: "Drive safely",
      message: "Take appropriate rest breaks during journeys.",
      category: "Safety"
    },
    {
      title: "Government benefits",
      message: "Check official portals for available welfare schemes.",
      category: "Benefits"
    },
    {
      title: "Document reminder",
      message: "Check that your driving licence and vehicle documents are up to date.",
      category: "Documents"
    },
    {
      title: "Family matters",
      message: "Stay connected with your family during your journeys.",
      category: "Family"
    }
  ];

  const results = navigation.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const quotes = [
    "Every safe journey begins with a responsible driver.",
    "Your family waits for you. Drive safely and return safely.",
    "A driver's hard work keeps countless lives moving.",
    "Your health matters as much as your journey.",
    "Drive with care. Your life is precious.",
    "Behind every journey is a family waiting with love.",
    "Rest when needed. Safety comes first.",
    "A responsible driver makes every road safer."
  ];

  const today = new Date();
  const dayNumber = Math.floor(
    new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime() /
      86400000
  );
  const dailyQuote = quotes[dayNumber % quotes.length];

  const unreadCount = notifications.filter(
    (_, index) => !readNotifications.includes(index)
  ).length;

  function markAsRead(index: number) {
    setReadNotifications(previous =>
      previous.includes(index) ? previous : [...previous, index]
    );
  }

  return (
    <div style={{ marginBottom: "24px" }}>
      <section className="feature-card">
        <h3>
          <Search size={19} /> Search DriverCare AI
        </h3>

        <input
          type="search"
          placeholder="Search health, jobs, benefits, safety..."
          value={search}
          onChange={event => setSearch(event.target.value)}
          style={{ width: "100%", marginTop: "12px" }}
        />

        {search.trim() && (
          <div style={{ marginTop: "12px" }}>
            {results.length > 0 ? (
              results.map(item => (
                <button
                  key={item.name}
                  className="primary-btn"
                  style={{ margin: "4px" }}
                  onClick={() => {
                    onNavigate(item.name);
                    setSearch("");
                  }}
                >
                  {item.name}
                  <ArrowUpRight size={16} />
                </button>
              ))
            ) : (
              <p>No matching sections found. Try another search.</p>
            )}
          </div>
        )}
      </section>

      <section className="feature-card" style={{ marginTop: "16px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px"
          }}
        >
          <h3>
            <Bell size={19} /> Notifications
          </h3>

          <button
            className="primary-btn"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            {showNotifications ? "Close" : `View (${unreadCount} unread)`}
          </button>
        </div>

        {showNotifications && (
          <div style={{ marginTop: "14px" }}>
            {notifications.map((notification, index) => {
              const isRead = readNotifications.includes(index);

              return (
                <div
                  key={index}
                  style={{
                    padding: "12px 0",
                    borderBottom: "1px solid #ddd"
                  }}
                >
                  <strong>
                    {notification.title}
                    {isRead ? " — Read" : " — New"}
                  </strong>
                  <p>{notification.message}</p>
                  <small>{notification.category}</small>

                  {!isRead && (
                    <div>
                      <button
                        className="primary-btn"
                        style={{ marginTop: "8px" }}
                        onClick={() => markAsRead(index)}
                      >
                        Mark as read
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="feature-card" style={{ marginTop: "16px" }}>
        <h3>
          <Heart size={19} /> Driver's Daily Motivation
        </h3>
        <p style={{ marginTop: "12px", fontStyle: "italic" }}>
          “{dailyQuote}”
        </p>
        <small>Daily inspiration from DriverCare AI</small>
      </section>
    </div>
  );
}

function SafetySection() {
  const [selected, setSelected] = useState<string | null>(null);
  const [contacts, setContacts] = useState<
    { name: string; phone: string; relation: string }[]
  >([]);
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactRelation, setContactRelation] = useState("Family member");

  const [checked, setChecked] = useState<Record<string, string[]>>({});

  const services = [
    {
      title: "Road Safety Awareness",
      description: "Learn about traffic rules, safe driving practices and responsible road use."
    },
    {
      title: "Emergency Contacts",
      description: "Keep important family and emergency contact information accessible."
    },
    {
      title: "Roadside Assistance",
      description: "Find information about vehicle breakdown support and assistance services."
    },
    {
      title: "Hospital & Medical Support",
      description: "Identify nearby hospitals and emergency medical facilities."
    },
    {
      title: "Accident Assistance Guidance",
      description: "Understand basic steps for seeking help and reporting road incidents."
    },
    {
      title: "Vehicle Safety Checks",
      description: "Learn about routine vehicle maintenance and safety inspections."
    },
    {
      title: "Driver Safety Education",
      description: "Explore information about fatigue awareness, visibility and defensive driving."
    },
    {
      title: "Emergency Preparedness",
      description: "Prepare important contacts and emergency information before travelling."
    }
  ];

  const checklistData: Record<string, string[]> = {
    "Road Safety Awareness": [
      "Follow traffic signals and road signs",
      "Wear the appropriate seat belt or helmet",
      "Follow speed limits",
      "Avoid distracted driving",
      "Never drive under the influence of alcohol or drugs"
    ],
    "Vehicle Safety Checks": [
      "Check tyre condition",
      "Check brakes",
      "Check headlights and indicators",
      "Check mirrors and windscreen",
      "Check fuel and essential fluids",
      "Keep required vehicle documents available"
    ],
    "Driver Safety Education": [
      "Plan adequate rest before a journey",
      "Avoid driving when excessively tired",
      "Use appropriate visibility equipment",
      "Maintain a safe following distance",
      "Stay alert to changing road conditions"
    ],
    "Emergency Preparedness": [
      "Save emergency contact numbers",
      "Keep family informed about your journey",
      "Know how to contact emergency services",
      "Keep essential vehicle information accessible",
      "Know the location of nearby medical facilities"
    ]
  };

  function toggleCheck(section: string, item: string) {
    setChecked(previous => {
      const current = previous[section] || [];
      return {
        ...previous,
        [section]: current.includes(item)
          ? current.filter(value => value !== item)
          : [...current, item]
      };
    });
  }

  function addContact(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!contactName.trim() || !contactPhone.trim()) return;

    setContacts(previous => [
      ...previous,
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

  function removeContact(index: number) {
    setContacts(previous => previous.filter((_, i) => i !== index));
  }

  const checklist = checklistData[selected || ""];

  return (
    <div>
      <div className="section-heading">
        <h2>Every journey deserves a safe return.</h2>
        <p>
          Helping drivers prepare for emergencies, understand road
          safety and access reliable assistance.
        </p>
      </div>

      {!selected ? (
        <div className="feature-grid">
          {services.map((service, index) => (
            <div className="feature-card" key={service.title}>
              <ShieldCheck size={26} />
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <button
                className="primary-btn"
                onClick={() => setSelected(service.title)}
              >
                Learn more →
              </button>
            </div>
          ))}
        </div>
      ) : (
        <section className="feature-card">
          <button
            className="primary-btn"
            onClick={() => setSelected(null)}
          >
            ← Back to Safety
          </button>

          <h2 style={{ marginTop: "20px" }}>{selected}</h2>

          {selected === "Emergency Contacts" && (
            <>
              <p>
                Save useful contact details for quick reference.
                These contacts stay in this page's current session.
              </p>

              <form onSubmit={addContact}>
                <label>Contact name</label>
                <input
                  value={contactName}
                  onChange={e => setContactName(e.target.value)}
                  placeholder="Enter contact name"
                  required
                  style={{ width: "100%", margin: "8px 0" }}
                />

                <label>Phone number</label>
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={e => setContactPhone(e.target.value)}
                  placeholder="Enter phone number"
                  required
                  style={{ width: "100%", margin: "8px 0" }}
                />

                <label>Relationship</label>
                <select
                  value={contactRelation}
                  onChange={e => setContactRelation(e.target.value)}
                  style={{ width: "100%", margin: "8px 0" }}
                >
                  <option>Family member</option>
                  <option>Friend</option>
                  <option>Emergency contact</option>
                  <option>Other</option>
                </select>

                <button className="primary-btn" type="submit">
                  <Plus size={17} /> Add Contact
                </button>
              </form>

              <h3 style={{ marginTop: "20px" }}>Saved Contacts</h3>

              {contacts.length === 0 && (
                <p>No contacts added yet.</p>
              )}

              {contacts.map((contact, index) => (
                <div key={index} style={{ padding: "12px 0" }}>
                  <strong>{contact.name}</strong>
                  <p>{contact.relation}</p>
                  <p>{contact.phone}</p>
                  <a href={`tel:${contact.phone}`}>
                    Call contact
                  </a>
                  <br />
                  <button
                    className="primary-btn"
                    style={{ marginTop: "8px" }}
                    onClick={() => removeContact(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </>
          )}

          {selected === "Roadside Assistance" && (
            <>
              <p>
                If your vehicle breaks down, move to a safe location
                if possible, use hazard lights when appropriate and
                contact an authorised roadside assistance provider.
              </p>
              <a
                href="https://www.google.com/maps/search/roadside+assistance+near+me"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Find Roadside Assistance <ArrowUpRight size={17} />
              </a>
            </>
          )}

          {selected === "Hospital & Medical Support" && (
            <>
              <p>
                In a medical emergency, contact emergency services.
                You can also locate nearby hospitals using Maps.
              </p>
              <a href="tel:112" className="primary-btn">
                <HeartPulse size={17} /> Call Emergency 112
              </a>
              <br /><br />
              <a
                href="https://www.google.com/maps/search/hospitals+near+me"
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Find Nearby Hospitals <MapPin size={17} />
              </a>
            </>
          )}

          {selected === "Accident Assistance Guidance" && (
            <>
              <p><strong>If a road accident occurs:</strong></p>
              <ul>
                <li>Move away from immediate danger if it is safe to do so.</li>
                <li>Contact emergency services using 112 when assistance is needed.</li>
                <li>Request medical help for anyone who may be injured.</li>
                <li>Share accurate location information with responders.</li>
                <li>Follow instructions from emergency personnel.</li>
                <li>Contact the relevant authorities and insurer as appropriate.</li>
              </ul>
              <a href="tel:112" className="primary-btn">
                Call Emergency 112
              </a>
            </>
          )}

          {selected === "Road Safety Awareness" && (
            <p>
              Responsible driving includes obeying traffic signs,
              respecting speed limits, avoiding distractions and
              following applicable road safety rules.
            </p>
          )}

          {selected === "Driver Safety Education" && (
            <p>
              Stay alert, plan rest breaks, maintain safe distances
              and avoid driving when tired. Defensive driving helps
              you respond to changing road conditions.
            </p>
          )}

          {selected === "Emergency Preparedness" && (
            <p>
              Prepare emergency contacts, essential vehicle details
              and journey information before travelling.
            </p>
          )}

          {checklist && (
            <div style={{ marginTop: "20px" }}>
              <h3>Safety Checklist</h3>
              {checklist.map(item => (
                <label
                  key={item}
                  style={{
                    display: "flex",
                    gap: "10px",
                    padding: "10px 0",
                    alignItems: "center"
                  }}
                >
                  <input
                    type="checkbox"
                    checked={(checked[selected] || []).includes(item)}
                    onChange={() => toggleCheck(selected, item)}
                  />
                  {item}
                </label>
              ))}
              <p>
                Completed: {(checked[selected] || []).length} / {checklist.length}
              </p>
            </div>
          )}

          <p style={{ marginTop: "20px" }}>
            This information is for general awareness and does not
            replace emergency services or professional advice.
          </p>
        </section>
      )}

      <section className="feature-card" style={{ marginTop: "24px" }}>
        <h3><ShieldCheck size={22} /> Important Emergency Number</h3>
        <p>
          India Emergency Response Support System
        </p>
        <h2>112</h2>
        <a href="tel:112" className="primary-btn">
          Call 112
        </a>
        <p style={{ marginTop: "12px" }}>
          Use 112 for emergency assistance in India.
        </p>
      </section>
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
            
