export type Faq = {
  question: string;
  answer: string;
  list?: { ordered: boolean; items: string[] };
  note?: string;
};

const changePassword = "Change your temporary password as soon as you log in.";
const otpStep = "Enter the one-time PIN (OTP) sent to your phone.";
const uploadStep =
  "Upload a clear photo of your passport or two valid IDs, and a selfie holding them.";
const activationStep =
  "You’ll get a text that your application was received, then another within a few days when your account is active.";

/** The real FAQs page's ten questions, in its order, with shorter answers. */
export const faqs: Faq[] = [
  {
    question: "What is Virtual Pag-IBIG?",
    answer:
      "Pag-IBIG Fund’s online service. Use Pag-IBIG services anytime, anywhere, on your phone or computer. A Pag-IBIG officer is also on chat to answer your questions.",
    note: "It’s like your own Pag-IBIG branch, open 24/7.",
  },
  {
    question: "What can I do on Virtual Pag-IBIG?",
    answer: "Without an account, you can:",
    list: {
      ordered: false,
      items: [
        "Register as a member and get your MID number",
        "Open an MP2 savings account",
        "Apply for a multi-purpose loan",
        "Apply for a calamity loan, if your area is under a state of calamity",
        "Start a housing loan application",
        "Apply for a home equity appreciation loan",
        "Check the status of a loan application",
        "Top up your regular savings",
        "Save in MP2",
        "Pay your housing, multi-purpose, calamity or home equity loan",
        "Ask for interest rate repricing on your housing loan",
        "Claim your savings: membership maturity, optional withdrawal, retirement at 65, or MP2 maturity",
        "Chat with a Pag-IBIG officer, 24/7",
      ],
    },
    note: "Create an account to do more.",
  },
  {
    question: "What more can I do with an account?",
    answer: "With a Virtual Pag-IBIG account, you can also:",
    list: {
      ordered: false,
      items: [
        "View your regular savings and the dividends earned",
        "View your MP2 savings and the dividends earned",
        "View your loan records: payments and balance for housing, multi-purpose or calamity loans",
        "View your Loyalty Card Plus balance and transactions (for now, cards from Asia United Bank)",
      ],
    },
  },
  {
    question: "How do I open Virtual Pag-IBIG?",
    answer:
      "Go to pagibigfund.gov.ph on your phone or computer and choose Virtual Pag-IBIG under For Members. Or go straight to pagibigfundservices.com/virtualpagibig.",
  },
  {
    question: "Can I use the services without an account?",
    answer:
      "Yes, most of them. To view your savings and loan records you need an account, which keeps your records safe.",
  },
  {
    question: "How do I create an account?",
    answer:
      "It’s as easy as signing up for email or Facebook. On Virtual Pag-IBIG, choose Create account, then pick one of three ways:",
    list: {
      ordered: false,
      items: [
        "With your Pag-IBIG Loyalty Card Plus",
        "Online, without a card",
        "As an overseas Filipino worker (OFW)",
      ],
    },
  },
  {
    question: "How do I create an account with my Loyalty Card Plus?",
    answer: "This is the quickest way.",
    list: {
      ordered: true,
      items: [
        "Choose Loyalty Card Plus and enter your MID number, the bank that issued your card, and the last 4 digits of the card number.",
        otpStep,
        "Enter your email and three security questions and answers, for when you forget your password.",
        "Check your email for a confirmation and a temporary password.",
        "Log in and set a new password.",
      ],
    },
  },
  {
    question: "How do I create an account online, without a Loyalty Card Plus?",
    answer: "Choose Create and activate online, then:",
    list: {
      ordered: true,
      items: [
        "Enter your MID number, full name, birthdate and mobile number.",
        otpStep,
        "Enter your email, three security questions and answers, your mother’s maiden name and your place of birth.",
        uploadStep,
        activationStep,
      ],
    },
    note: changePassword,
  },
  {
    question: "How do I create an account as an OFW?",
    answer: "Choose Account creation for OFWs, wherever you are in the world, then:",
    list: {
      ordered: true,
      items: [
        "Enter your MID number, full name, birthdate and Philippine mobile number.",
        otpStep,
        "Enter your country of assignment, email, three security questions and answers, your mother’s maiden name and your place of birth.",
        uploadStep,
        activationStep,
      ],
    },
    note: changePassword,
  },
  {
    question: "Will Virtual Pag-IBIG get more services?",
    answer: "Yes. Pag-IBIG Fund keeps adding services to make Pag-IBIG easier to use online.",
  },
];
