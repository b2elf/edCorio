// edCore Seeded Database — Karakoram Valley Academy (Skardu Campus)
const DB_KEY = "edcore_kva_db_v1";

function getSeedData() {
  return {
    school: {
      name: "Karakoram Valley Academy",
      campus: "Skardu Main Campus",
      region: "Gilgit-Baltistan",
      academicYear: "2026–2027",
      term: "Term 2 (Autumn)",
      curriculum: "Single National Curriculum + EVOLVE Enrichment"
    },
    users: {
      admin: {
        id: "u_admin",
        role: "admin",
        name: "Dr. Tariq Mehmood",
        title: "Principal & Academic Director",
        email: "tariq.mehmood@kva.edu.pk",
        initials: "TM"
      },
      teacher: {
        id: "u_teacher",
        role: "teacher",
        name: "Ms. Sana Balti",
        title: "Grade 3 Class Teacher (Urdu & Science)",
        email: "sana.balti@kva.edu.pk",
        initials: "SB",
        assignedClass: "Grade 3 - A"
      },
      parent: {
        id: "u_parent",
        role: "parent",
        name: "Mr. Ali Raza",
        title: "Parent / Guardian (Zoya Raza — Grade 3 - A)",
        email: "ali.raza@example.com",
        initials: "AR",
        childId: "stu_1"
      },
      student: {
        id: "u_student",
        role: "student",
        name: "Zoya Raza",
        title: "Grade 3 - A · K2 House",
        email: "zoya.raza@student.kva.edu.pk",
        initials: "ZR",
        studentId: "stu_1"
      }
    },
    students: [
      { id: "stu_1", name: "Zoya Raza", grade: "Grade 3 - A", house: "K2", attendance: "Present", level: "Developing", guardian: "Mr. Ali Raza", feeStatus: "Paid", feeAmount: 4500 },
      { id: "stu_2", name: "Hamza Shigri", grade: "Grade 3 - A", house: "Deosai", attendance: "Present", level: "Consistent", guardian: "Mrs. Amina Shigri", feeStatus: "Pending", feeAmount: 4500 },
      { id: "stu_3", name: "Mehwish Batool", grade: "Grade 3 - A", house: "Indus", attendance: "Late", level: "Independent", guardian: "Mr. Kazim Hussain", feeStatus: "Paid", feeAmount: 4500 },
      { id: "stu_4", name: "Daniyal Abbas", grade: "Grade 3 - A", house: "Baltoro", attendance: "Present", level: "Exploring", guardian: "Mr. Sajjad Abbas", feeStatus: "Paid", feeAmount: 4500 },
      { id: "stu_5", name: "Fatima Noor", grade: "Grade 3 - A", house: "K2", attendance: "Absent", level: "Developing", guardian: "Mr. Ghulam Nabi", feeStatus: "Overdue", feeAmount: 4500 }
    ],
    admissions: [
      { id: "adm_1", child: "Ayan Haider", grade: "Grade 1", guardian: "Mr. Salman Haider", date: "Dec 14, 2026", status: "Under Review" },
      { id: "adm_2", child: "Hira Bano", grade: "Grade 4", guardian: "Mrs. Rubina Bano", date: "Dec 12, 2026", status: "Interview Scheduled" }
    ],
    homeLearningSessions: [
      {
        id: "hl_today",
        date: "2026-12-17",
        title: "Grade 3 Evening Assisted Session",
        totalMinutes: 90,
        assignedBy: "Ms. Sana Balti",
        parentSignedOff: false,
        parentNote: "",
        signedOffAt: null,
        segments: [
          {
            id: "seg_1",
            type: "edriot_urdu",
            title: "EdRiot Lab: Urdu Word Builder & Tracing",
            minutes: 30,
            status: "pending",
            guidance: "Sit beside Zoya while she builds each 3-letter word. Ask her to say the sound of the middle letter before checking her trace."
          },
          {
            id: "seg_2",
            type: "reading",
            title: "Guided Reading: The Boy Who Mapped the Glacier",
            minutes: 30,
            status: "pending",
            guidance: "Read the first paragraph together, then let her read the second aloud. Ask: 'Why did the village need a map before summer?'"
          },
          {
            id: "seg_3",
            type: "evolve",
            title: "EVOLVE Seed & Spark: Kitchen Sink Observation",
            minutes: 30,
            status: "pending",
            guidance: "Gather 3 small household items (e.g., spoon, cork, coin). Let Zoya predict which float or sink before testing—no lecturing, just curiosity!"
          }
        ]
      }
    ],
    edriotLogs: [
      { id: "log_1", studentId: "stu_1", tool: "Urdu Word Builder", item: "کتاب (Book)", accuracy: 92, date: "Dec 16, 2026" },
      { id: "log_2", studentId: "stu_1", tool: "Arabic Combinations", item: "بَ + تَ + بَ", accuracy: 88, date: "Dec 15, 2026" }
    ],
    challenges: [
      {
        id: "ch_1",
        track: "S&S",
        trackName: "Seed & Spark",
        title: "Map Your Neighbourhood Trees",
        houseScope: "Intra-School · Grades 2–4",
        due: "Dec 24, 2026",
        submissions: 14,
        description: "Sketch or photograph 3 different trees near your home and note one interesting feature about their leaves or bark."
      },
      {
        id: "ch_2",
        track: "C&C",
        trackName: "Core & Catalyst",
        title: "Winter Heating Heat-Loss Check",
        houseScope: "Intra-School · Grades 3–6",
        due: "Dec 28, 2026",
        submissions: 9,
        description: "With a parent, find 2 places in your home where warm air escapes and suggest a simple low-cost way to reduce heat loss."
      },
      {
        id: "ch_3",
        track: "F&F",
        trackName: "Friction & Forge",
        title: "Build a Cardboard Bridge (500g Load)",
        houseScope: "Intra-School · All Houses",
        due: "Jan 05, 2027",
        submissions: 11,
        description: "Using only scrap cardboard and tape, design a bridge spanning 20 cm that can hold a small book or water bottle."
      },
      {
        id: "ch_4",
        track: "R&R",
        trackName: "Riot & Rigor",
        title: "Explain a Concept Without Memorising",
        houseScope: "Intra-School · Grade 3–6",
        due: "Jan 10, 2027",
        submissions: 6,
        description: "Pick one maths or science idea you learned this term and explain it in your own words to a younger sibling or parent."
      }
    ],
    portfolio: [
      { id: "pf_1", studentId: "stu_1", title: "Built first Urdu word set (کتاب، قلم، گھر)", category: "EdRiot Labs", level: "Developing", date: "Dec 16, 2026", note: "Clear stroke control on initial kaf." },
      { id: "pf_2", studentId: "stu_1", title: "Leaf Rubbing & Bark Observation Card", category: "Seed & Spark (EVOLVE)", level: "Consistent", date: "Dec 10, 2026", note: "Asked thoughtful questions about winter dormancy." },
      { id: "pf_3", studentId: "stu_1", title: "Recited & explained short Arabic letter joins", category: "Arabic Lab", level: "Developing", date: "Dec 06, 2026", note: "Confident on medial form of ba and ta." }
    ],
    messages: [
      { id: "msg_1", from: "Ms. Sana Balti", role: "teacher", to: "Mr. Ali Raza", text: "Zoya did very well in today's Urdu reading circle. Tonight's Home Learning Session includes tracing joined letters for 30 minutes.", time: "Today, 2:15 PM" },
      { id: "msg_2", from: "Mr. Ali Raza", role: "parent", to: "Ms. Sana Balti", text: "Thank you Ms. Sana! We will sit together right after Maghrib and log her session notes.", time: "Today, 3:04 PM" }
    ],
    announcements: [
      { id: "ann_1", title: "Winter Reading Week Starts Monday", audience: "All Parents & Students", date: "Dec 17, 2026", body: "Students are encouraged to read one story each evening during their assisted home learning session." },
      { id: "ann_2", title: "Intra-School Science & Forge Showcase", audience: "Houses: K2, Deosai, Indus, Baltoro", date: "Dec 15, 2026", body: "Friction & Forge cardboard bridge prototypes will be tested in the main hall next Friday." }
    ],
    safeguardingNotes: [
      { id: "sg_1", studentId: "stu_5", author: "Ms. Sana Balti", date: "Dec 16, 2026", level: "Restricted", text: "Fatima has missed two consecutive days due to seasonal cold; parent confirmed recovery by Friday." }
    ],
    ecosystem: {
      allianceEnabled: true,
      edriotEnabled: true,
      ariaConsent: false
    },
    invoices: [
      { id: "inv_1", studentId: "stu_1", month: "December 2026 Tuition", amount: 4500, status: "Paid", due: "Dec 10, 2026" },
      { id: "inv_2", studentId: "stu_1", month: "January 2027 Tuition", amount: 4500, status: "Pending", due: "Jan 10, 2027" }
    ]
  };
}

function loadDB() {
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  const seed = getSeedData();
  saveDB(seed);
  return seed;
}

function saveDB(db) {
  localStorage.setItem(DB_KEY, JSON.stringify(db));
}

function resetDB() {
  const seed = getSeedData();
  saveDB(seed);
  return seed;
}
