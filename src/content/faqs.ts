export type FaqCategory = "Enrolment" | "Lessons" | "Fees and location";

export type Faq = {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
};

export const faqs: Faq[] = [
  {
    id: "who-can-enrol",
    category: "Enrolment",
    question: "Who can enrol?",
    answer:
      "Adults looking to learn to drive, refresh their skills or build confidence behind the wheel can enquire. Share your experience level and what you would like to achieve, and the school can advise on the most suitable programme. Specific eligibility requirements should be confirmed directly with the school.",
  },
  {
    id: "registration-steps",
    category: "Enrolment",
    question: "How do I register?",
    answer:
      "Start by sending an enquiry on WhatsApp with your name, the programme you are interested in and a convenient way to reach you. The school will explain the registration steps. No registration is processed on this website.",
  },
  {
    id: "first-lesson",
    category: "Enrolment",
    question: "What should I bring to my first lesson?",
    answer:
      "Ask the school when you enquire. They will confirm any documents, requirements and what to bring for your first lesson. This website does not set or interpret licensing requirements.",
  },
  {
    id: "lessons-expect",
    category: "Lessons",
    question: "What should I expect during driving lessons?",
    answer:
      "Lessons are intended to combine clear explanation with supervised time behind the wheel. A typical lesson would focus on one or two practical goals, with feedback as you practise. The exact format will be confirmed with the school.",
  },
  {
    id: "beginner-training",
    category: "Lessons",
    question: "Do you offer beginner training?",
    answer:
      "Beginner Driving Lessons is one of the proposed programmes on this site. The school can confirm whether this programme is currently available and how it is structured.",
  },
  {
    id: "practical-training",
    category: "Lessons",
    question: "Do you offer practical training on real roads?",
    answer:
      "Practical Driving Training is a proposed programme that would focus on supervised practice and road awareness. The school can confirm the current training arrangements.",
  },
  {
    id: "refresher-lessons",
    category: "Lessons",
    question: "Can I take refresher lessons if I already have a licence?",
    answer:
      "Refresher Driving Lessons is a proposed programme for licensed drivers returning to driving after a break. Confirm availability and suitability with the school before enrolling.",
  },
  {
    id: "enquire-fees",
    category: "Fees and location",
    question: "How can I enquire about fees?",
    answer:
      "Fees are not published on this demonstration site. Use WhatsApp or the enquiry form to ask for current fees for the programme you are interested in. The school will confirm what is included.",
  },
  {
    id: "location",
    category: "Fees and location",
    question: "Where is the driving school located?",
    answer:
      "Excellence Driving School is at Banjoko Bus Stop, Along Baiyeku Road, Igbogbo, Ikorodu, Lagos. Use the map on the contact page to open directions.",
  },
  {
    id: "enquire-for-someone",
    category: "Fees and location",
    question: "Can I enquire on behalf of someone else?",
    answer:
      "Yes. Parents, guardians and family members can send an enquiry on behalf of a learner. Include the learner's experience level and what they hope to achieve.",
  },
];

export const faqCategories: FaqCategory[] = [
  "Enrolment",
  "Lessons",
  "Fees and location",
];
