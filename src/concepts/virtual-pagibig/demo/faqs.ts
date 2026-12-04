/**
 * The real Virtual Pag-IBIG FAQs, word for word. Only the structure changes: lettered runs become
 * lists (bullets for options, numbered steps for how-tos, with each step's details under it), the
 * list joiners (";", "; and", "; or") and question numbers go, and three slips are fixed: a
 * missing space in "(MID) Number", a duplicated sentence in answer 8, a dangling "; and" in 9.
 */

export type FaqListItem = string | { text: string; details: string[] };
export type FaqBlock = { paragraph: string } | { list: "bullets" | "steps"; items: FaqListItem[] };
export type Faq = { question: string; answer: FaqBlock[] };

const mid = "Pag-IBIG Fund Membership ID (MID) Number";
const otp = "Input the One-Time Pin (OTP) sent to your mobile phone";
const securityQuestions =
  "Three (3) security questions and answers to help you retrieve your password in the event you forget this in the future";
const uploadId =
  "Upload a photo of your passport or two (2) valid primary identification cards. Please make sure that your photo is clear and your information on the card are readable";
const uploadSelfie =
  "Upload your selfie picture while holding your passport showing or the two (2) valid identification cards you submitted. Please make sure that your photo is clear and your information on the card are readable";
const createdSms =
  "Receive an SMS confirming that you have successfully created your Virtual Pag-IBIG account";
const activatedSms =
  "Receive another SMS over the next few days informing you that your Virtual Pag-IBIG account has been activated and how you may access it.";
const changePassword =
  "For your security, please change your temporary password immediately to protect your Virtual Pag-IBIG account.";

export const faqs: Faq[] = [
  {
    question: "What is Virtual Pag-IBIG?",
    answer: [
      {
        paragraph:
          "The Virtual Pag-IBIG is Pag-IBIG Fund’s online service facility that allows you to safely and conveniently access Pag-IBIG Fund’s services anytime, anywhere using just your smartphone or computer with internet connection.",
      },
      {
        paragraph:
          "It also provides a chat service with a Lingkod Pag-IBIG service officer ready to answer your inquiries or concerns.",
      },
      { paragraph: "It’s like having your own Pag-IBIG Fund branch ready to serve you 24/7!" },
    ],
  },
  {
    question: "What services does the Virtual Pag-IBIG provide?",
    answer: [
      {
        paragraph:
          "By simply visiting www.pagibigfundservices.com/virtualpagibig, you can immediately enjoy the following services:",
      },
      {
        list: "bullets",
        items: [
          "Register as a Pag-IBIG Fund member and get your permanent Membership ID (MID) Number",
          "Open a MP2 Savings Account",
          "Apply for a Pag-IBIG Multi-Purpose Loan (MPL)",
          "Apply for Pag-IBIG Calamity Loan (for members whose area of residence is declared under a state of calamity)",
          "Take the first step in applying for a Pag-IBIG Housing Loan",
          "Apply for a Pag-IBIG Home Equity Appreciation Loan (HEAL)",
          "View the status of your loan (Housing, Multi-Purpose, Calamity or Home Equity Appreciation Loan)",
          "Top-Up your Pag-IBIG Regular Savings",
          "Save in the Pag-IBIG MP2 Savings",
          "Pay your Pag-IBIG loans (Housing, Multi-Purpose, Calamity or Home Equity Appreciation Loan)",
          "Apply for Interest-Rate Repricing on your Housing Loan",
          "Claim your Pag-IBIG Savings (due to membership maturity, optional withdrawal of savings, retirement at age 65, and MP2 Savings maturity)",
          "Chat with a Lingkod Pag-IBIG, 24/7, to help you learn more about your Pag-IBIG Fund benefits.",
        ],
      },
      { paragraph: "Enjoy even more services by opening a Virtual Pag-IBIG Account!" },
    ],
  },
  {
    question: "What added services will I enjoy with a Virtual Pag-IBIG account?",
    answer: [
      {
        paragraph: "With a Virtual Pag-IBIG account, you can enjoy the following premium services:",
      },
      {
        list: "bullets",
        items: [
          "View your Pag-IBIG Regular Savings records, including the annual dividends it has earned",
          "View your MP2 Savings records, including the annual dividends it has earned",
          "View your loan records (payments made and the outstanding balance of your Housing, Multi-Purpose, or Calamity Loan)",
          "View the account balance and transaction history of your Loyalty Card Plus (currently available for cards issued by Asia United Bank)",
        ],
      },
    ],
  },
  {
    question: "How can I access the Virtual Pag-IBIG?",
    answer: [
      {
        paragraph:
          "Using just your smartphone or computer with internet connection, you can easily access the Virtual Pag-IBIG by visiting www.pagibigfund.gov.ph, and clicking on the Virtual Pag-IBIG, For Members link on the main menu.",
      },
      {
        paragraph:
          "You may also click www.pagibigfundservices.com/virtualpagibig/ to directly access Virtual Pag-IBIG.",
      },
    ],
  },
  {
    question: "I don’t have a Virtual Pag-IBIG account. Can I still enjoy its services?",
    answer: [
      {
        paragraph:
          "Yes! You can still have access to many of Pag-IBIG Fund’s services even if you do not have a Virtual Pag-IBIG account.",
      },
      {
        paragraph:
          "However, to enjoy premium services, such as viewing your savings and loan records, you would need to create your own account. This is to ensure that your records with Pag-IBIG are kept safe.",
      },
    ],
  },
  {
    question: "How can I create my Virtual Pag-IBIG account?",
    answer: [
      {
        paragraph:
          "Opening a Virtual Pag-IBIG account is as easy as creating an email address or a Facebook Profile.",
      },
      {
        paragraph:
          "Simply visit Virtual Pag-IBIG at the Pag-IBIG Fund website, click the “Create Account” button, and choose how to create your account from the following options:",
      },
      {
        list: "bullets",
        items: [
          "Via your Pag-IBIG Loyalty Card Plus",
          "Via Online Activation",
          "Via Account Creation for Overseas Filipino Workers (OFWs)",
        ],
      },
    ],
  },
  {
    question: "How do I create a Virtual Pag-IBIG account using my Loyalty Card Plus?",
    answer: [
      {
        paragraph:
          "The most convenient way to create a Virtual Pag-IBIG account is by using your Pag-IBIG Loyalty Card Plus. If you have one, choose this option and key in details found on your card to create your account.",
      },
      {
        paragraph:
          "Here are the steps to create your Virtual Pag-IBIG account using your Pag-IBIG Loyalty Card Plus:",
      },
      {
        list: "steps",
        items: [
          {
            text: "After choosing to create your account via your Pag-IBIG Loyalty Card Plus, key in the following information:",
            details: [
              mid,
              "Bank which issued your Loyalty Card Plus",
              "Last four (4) digits of your card number found at the reverse side of your Loyalty Card Plus",
            ],
          },
          otp,
          {
            text: "Key in the following information:",
            details: ["Email Address", securityQuestions],
          },
          "Receive confirmation of your account creation and your temporary password via email",
          "Create your new password and log-in to start enjoying the full range of services of Virtual Pag-IBIG",
        ],
      },
    ],
  },
  {
    question:
      "How do I create a Virtual Pag-IBIG account online, even without a Pag-IBIG Loyalty Card Plus?",
    answer: [
      {
        paragraph:
          "Members without a Pag-IBIG Loyalty Card Plus can still create a Virtual Pag-IBIG account by choosing the “Create and Activate your account online” option.",
      },
      {
        paragraph:
          "Create your Virtual Pag-IBIG account using this option by following these simple steps:",
      },
      {
        list: "steps",
        items: [
          {
            text: "After choosing to create your account via the “Create and Activate Online” option, key in the following information:",
            details: [mid, "Complete name", "Date of birth", "Mobile phone number"],
          },
          otp,
          {
            text: "Key in the following information:",
            details: ["Email Address", securityQuestions, "Mother’s Maiden Name", "Place of Birth"],
          },
          uploadId,
          uploadSelfie,
          createdSms,
          activatedSms,
        ],
      },
      { paragraph: changePassword },
    ],
  },
  {
    question:
      "How do I create a Virtual Pag-IBIG account if I am an Overseas Filipino Worker (OFW)?",
    answer: [
      {
        paragraph:
          "Overseas Filipino Workers (OFWs) may also create their accounts anytime, wherever they may be around the world by choosing the “Account Creation for OFWs” option.",
      },
      { paragraph: "Here’s how:" },
      {
        list: "steps",
        items: [
          {
            text: "After choosing to create your account via the “Account Creation for OFWs” option, key in the following information:",
            details: [mid, "Complete name", "Date of birth", "Philippine Mobile phone number"],
          },
          otp,
          {
            text: "Key in the following information:",
            details: [
              "Country of Assignment",
              "Email Address",
              securityQuestions,
              "Mother’s Maiden Name",
              "Place of Birth",
            ],
          },
          uploadId,
          uploadSelfie,
          createdSms,
          activatedSms,
        ],
      },
      { paragraph: changePassword },
    ],
  },
  {
    question: "Will the Virtual Pag-IBIG have even more services in the future?",
    answer: [
      {
        paragraph:
          "Yes. We are continuously developing the services available for you via the Virtual Pag-IBIG to make you feel Pag-IBIG online even more!",
      },
    ],
  },
];
