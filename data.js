// Content store: everything the app teaches lives in this file.
// To add a question, copy a line and keep the correct option FIRST.
// The app shuffles options before showing them.

const TOPICS = {
  rights: { name: "Fundamental Rights", blurb: "What the State must guarantee you" },
  duties: { name: "Fundamental Duties", blurb: "What the Constitution asks of you" },
  structure: { name: "The Constitution", blurb: "How it was made and how it works" },
  everyday: { name: "Everyday Law", blurb: "FIRs, RTI, consumers and legal aid" }
};

const QUESTIONS = [
  // Fundamental Rights
  { topic: "rights", q: "Which Article guarantees equality before the law?", options: ["Article 14", "Article 19", "Article 25", "Article 32"], why: "Article 14 promises equality before the law and equal protection of the laws to every person in India." },
  { topic: "rights", q: "What does Article 17 abolish?", options: ["Untouchability", "Child labour", "Titles", "Capital punishment"], why: "Article 17 abolishes untouchability and forbids its practice in any form." },
  { topic: "rights", q: "Article 21A makes free and compulsory education a right for which ages?", options: ["6 to 14 years", "3 to 10 years", "5 to 18 years", "10 to 16 years"], why: "Article 21A was added by the 86th Amendment in 2002 and covers children aged 6 to 14." },
  { topic: "rights", q: "Which Article lets you go straight to the Supreme Court to enforce a Fundamental Right?", options: ["Article 32", "Article 14", "Article 51A", "Article 300A"], why: "Article 32 is the right to constitutional remedies. Dr. Ambedkar called it the heart and soul of the Constitution." },
  { topic: "rights", q: "Within how long must an arrested person normally be produced before a magistrate?", options: ["24 hours", "48 hours", "72 hours", "7 days"], why: "Article 22 sets 24 hours, not counting travel time to the court. Preventive detention follows different rules." },
  { topic: "rights", q: "Which freedom is protected by Article 19(1)(a)?", options: ["Speech and expression", "Practising any religion", "Owning property", "Voting in elections"], why: "Article 19(1)(a) protects speech and expression, subject to reasonable restrictions under Article 19(2)." },
  { topic: "rights", q: "What is the legal status of the right to property today?", options: ["A constitutional right, not a Fundamental Right", "A Fundamental Right", "A Fundamental Duty", "Not protected at all"], why: "The 44th Amendment removed it from the Fundamental Rights. It is now protected by Article 300A." },

  // Fundamental Duties
  { topic: "duties", q: "Where in the Constitution are the Fundamental Duties listed?", options: ["Article 51A", "Article 21A", "Article 14", "Article 368"], why: "Article 51A, in Part IVA, lists the Fundamental Duties of citizens." },
  { topic: "duties", q: "Which amendment added the Fundamental Duties?", options: ["42nd Amendment", "44th Amendment", "61st Amendment", "86th Amendment"], why: "They were added by the 42nd Amendment in 1976." },
  { topic: "duties", q: "How many Fundamental Duties are there?", options: ["11", "10", "6", "12"], why: "There were ten at first. The 86th Amendment added an eleventh in 2002." },
  { topic: "duties", q: "What does the eleventh Fundamental Duty ask parents and guardians to do?", options: ["Provide children aged 6 to 14 with chances for education", "Vote in every election", "Teach children two languages", "Enrol children in national service"], why: "Article 51A(k) asks parents and guardians to give children aged 6 to 14 opportunities for education." },
  { topic: "duties", q: "Which of these is a Fundamental Duty?", options: ["Protecting the natural environment", "Paying income tax", "Voting in elections", "Joining a political party"], why: "Article 51A(g) covers forests, lakes, rivers and wildlife. Voting and paying tax are not on the list." },
  { topic: "duties", q: "Can a court punish you directly for breaking a Fundamental Duty?", options: ["No, unless a separate law covers it", "Yes, with a fine", "Yes, with imprisonment", "Only the Supreme Court can"], why: "The duties are not enforceable by themselves, but Parliament can pass laws that give effect to them." },

  // The Constitution
  { topic: "structure", q: "When was the Constitution adopted by the Constituent Assembly?", options: ["26 November 1949", "15 August 1947", "26 January 1950", "2 October 1948"], why: "It was adopted on 26 November 1949, now marked as Constitution Day, and came fully into force on 26 January 1950." },
  { topic: "structure", q: "Who chaired the Drafting Committee?", options: ["Dr. B. R. Ambedkar", "Dr. Rajendra Prasad", "Jawaharlal Nehru", "Sardar Patel"], why: "Dr. Ambedkar chaired the Drafting Committee. Dr. Rajendra Prasad was President of the Constituent Assembly." },
  { topic: "structure", q: "Which words did the 42nd Amendment add to the Preamble?", options: ["Socialist, secular and integrity", "Justice, liberty and equality", "Sovereign, democratic and republic", "Fraternity, dignity and unity"], why: "The 42nd Amendment of 1976 added the words socialist, secular and integrity." },
  { topic: "structure", q: "Which House of Parliament is never dissolved?", options: ["Rajya Sabha", "Lok Sabha", "Both Houses", "Neither House"], why: "The Rajya Sabha is permanent. About one third of its members retire every two years." },
  { topic: "structure", q: "Where must a Money Bill be introduced?", options: ["Lok Sabha", "Rajya Sabha", "Either House", "A joint sitting"], why: "Under Article 109, a Money Bill can be introduced only in the Lok Sabha." },
  { topic: "structure", q: "What did the 61st Amendment change?", options: ["Voting age from 21 to 18", "Number of states", "Length of the President's term", "Number of Fundamental Duties"], why: "It amended Article 326 and lowered the voting age from 21 to 18." },

  // Everyday Law
  { topic: "everyday", q: "How soon must a normal RTI request be answered?", options: ["Within 30 days", "Within 7 days", "Within 60 days", "Within 90 days"], why: "Section 7 of the RTI Act, 2005 sets 30 days. It drops to 48 hours when life or liberty is at stake." },
  { topic: "everyday", q: "What is a Zero FIR?", options: ["An FIR filed at any police station, wherever the crime took place", "An FIR that has been cancelled", "An FIR with no named suspect", "An FIR for minor offences only"], why: "Any station can record it and then transfer it to the station with jurisdiction. Section 173 of the BNSS, 2023 covers this." },
  { topic: "everyday", q: "How much does the informant pay for a copy of the FIR?", options: ["Nothing", "Rs 10", "Rs 100", "It depends on the state"], why: "Section 173(2) of the BNSS says a copy must be given free of cost to the informant or the victim." },
  { topic: "everyday", q: "Which Article directs the State to provide free legal aid?", options: ["Article 39A", "Article 44", "Article 51A", "Article 324"], why: "Article 39A is a Directive Principle. The Legal Services Authorities Act, 1987 puts it into practice." },
  { topic: "everyday", q: "Which law is the main protection for buyers of faulty goods?", options: ["Consumer Protection Act, 2019", "Right to Information Act, 2005", "Companies Act, 2013", "Indian Contract Act, 1872"], why: "The Consumer Protection Act, 2019 replaced the 1986 law and lets consumers complain to consumer commissions." },
  { topic: "everyday", q: "What does the POSH Act, 2013 deal with?", options: ["Sexual harassment of women at work", "Food safety", "Property registration", "Road accidents"], why: "It requires workplaces with 10 or more workers to set up an Internal Committee to hear complaints." }
];

// Cards for the "Right or Duty?" game.
const STATEMENTS = [
  { text: "Speak and express yourself freely", type: "right", ref: "Article 19(1)(a)" },
  { text: "Respect the National Flag and the National Anthem", type: "duty", ref: "Article 51A(a)" },
  { text: "Be treated equally before the law", type: "right", ref: "Article 14" },
  { text: "Protect forests, lakes, rivers and wildlife", type: "duty", ref: "Article 51A(g)" },
  { text: "Free education between ages 6 and 14", type: "right", ref: "Article 21A" },
  { text: "Safeguard public property", type: "duty", ref: "Article 51A(i)" },
  { text: "Follow and practise your religion", type: "right", ref: "Article 25" },
  { text: "Develop a scientific temper", type: "duty", ref: "Article 51A(h)" },
  { text: "Assemble peacefully and without arms", type: "right", ref: "Article 19(1)(b)" },
  { text: "Defend the country when called upon", type: "duty", ref: "Article 51A(d)" },
  { text: "Approach the Supreme Court for a remedy", type: "right", ref: "Article 32" },
  { text: "Value our composite culture and heritage", type: "duty", ref: "Article 51A(f)" },
  { text: "Consult a lawyer of your choice if arrested", type: "right", ref: "Article 22" },
  { text: "Uphold the unity and integrity of India", type: "duty", ref: "Article 51A(c)" },
  { text: "Move freely throughout India", type: "right", ref: "Article 19(1)(d)" },
  { text: "Strive for excellence in all you do", type: "duty", ref: "Article 51A(j)" },
  { text: "Life and personal liberty", type: "right", ref: "Article 21" },
  { text: "Promote harmony and common brotherhood", type: "duty", ref: "Article 51A(e)" },
  { text: "Protection from forced labour", type: "right", ref: "Article 23" },
  { text: "Cherish the ideals of the freedom struggle", type: "duty", ref: "Article 51A(b)" }
];

const RANKS = [
  { xp: 0, name: "New Citizen" },
  { xp: 100, name: "Aware Citizen" },
  { xp: 250, name: "Rights Defender" },
  { xp: 500, name: "Constitution Champion" }
];

const BADGES = {
  first: { name: "First Hearing", how: "Finish any quiz or game" },
  perfect: { name: "Clean Record", how: "Get every answer right in a quiz" },
  quick: { name: "Quick Judgment", how: "Sort 12 cards correctly in one game" },
  scholar: { name: "Full Bench", how: "Finish a quiz in all four topics" }
};

// Made-up players so the leaderboard is not empty in the demo.
const SAMPLE_PLAYERS = [
  { name: "Asha", xp: 320 },
  { name: "Kabir", xp: 180 },
  { name: "Meera", xp: 90 }
];
