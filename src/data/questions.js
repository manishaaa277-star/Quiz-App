export const questionsData = [
  // --- WEB DEVELOPMENT ---
  {
    id: 1,
    category: "Web Development",
    difficulty: "easy",
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyperlink and Text Markup Language",
      "Home Tool Markup Language"
    ],
    answerIndex: 0,
    explanation: "HTML stands for Hyper Text Markup Language. It is the standard markup language for creating web pages."
  },
  {
    id: 2,
    category: "Web Development",
    difficulty: "medium",
    question: "Which hook is used to perform side effects in React?",
    options: [
      "useState",
      "useContext",
      "useEffect",
      "useReducer"
    ],
    answerIndex: 2,
    explanation: "The useEffect hook allows you to perform side effects in function components, such as data fetching, subscriptions, or manually changing the DOM."
  },
  {
    id: 3,
    category: "Web Development",
    difficulty: "medium",
    question: "What is the correct syntax for referencing an external script called 'app.js'?",
    options: [
      "<script href=\"app.js\">",
      "<script name=\"app.js\">",
      "<script src=\"app.js\">",
      "<script file=\"app.js\">"
    ],
    answerIndex: 2,
    explanation: "The HTML <script> tag's 'src' attribute specifies the URL or file path of an external script file to be loaded."
  },
  {
    id: 4,
    category: "Web Development",
    difficulty: "hard",
    question: "What is the purpose of React.memo?",
    options: [
      "To store data in browser memory",
      "To memoize a component to prevent unnecessary re-renders when props haven't changed",
      "To cache the result of an expensive calculation inside a component",
      "To automatically debug component state changes"
    ],
    answerIndex: 1,
    explanation: "React.memo is a higher-order component that shallowly compares props and skips re-rendering if they haven't changed, optimizing performance."
  },
  {
    id: 5,
    category: "Web Development",
    difficulty: "hard",
    question: "Which of the following is true about closure in JavaScript?",
    options: [
      "It allows a function to access variables from an outer scope even after that outer scope has closed",
      "It is a way to terminate a loop prematurely",
      "It refers to closing a database connection automatically",
      "It prevents variables from being modified by any code"
    ],
    answerIndex: 0,
    explanation: "A closure is the combination of a function bundled together with references to its surrounding state (the lexical environment). It gives an inner function access to the outer function's scope."
  },

  // --- SPACE & ASTRONOMY ---
  {
    id: 6,
    category: "Space & Astronomy",
    difficulty: "easy",
    question: "Which planet in our solar system is known as the Red Planet?",
    options: [
      "Venus",
      "Mars",
      "Jupiter",
      "Saturn"
    ],
    answerIndex: 1,
    explanation: "Mars is called the Red Planet because iron minerals in its soil oxidize, or rust, causing the soil and atmosphere to look red."
  },
  {
    id: 7,
    category: "Space & Astronomy",
    difficulty: "medium",
    question: "What is the name of the first human-made satellite launched into space?",
    options: [
      "Apollo 11",
      "Sputnik 1",
      "Voyager 1",
      "Hubble"
    ],
    answerIndex: 1,
    explanation: "Sputnik 1 was launched by the Soviet Union on October 4, 1957, marks the beginning of the space age."
  },
  {
    id: 8,
    category: "Space & Astronomy",
    difficulty: "medium",
    question: "What is the approximate age of the Universe?",
    options: [
      "4.5 billion years",
      "13.8 billion years",
      "9.3 billion years",
      "20 billion years"
    ],
    answerIndex: 1,
    explanation: "Scientists estimate the age of the universe to be approximately 13.8 billion years, based on measurements of cosmic microwave background radiation."
  },
  {
    id: 9,
    category: "Space & Astronomy",
    difficulty: "hard",
    question: "What is the boundary surrounding a black hole beyond which nothing, not even light, can escape?",
    options: [
      "Singularity",
      "Event Horizon",
      "Accretion Disk",
      "Schwarzschild Limit"
    ],
    answerIndex: 1,
    explanation: "The event horizon is the threshold around a black hole where the escape velocity exceeds the speed of light. Nothing that crosses it can return."
  },
  {
    id: 10,
    category: "Space & Astronomy",
    difficulty: "hard",
    question: "Which moon is the largest satellite in our Solar System?",
    options: [
      "Titan (Saturn)",
      "Ganymede (Jupiter)",
      "Europa (Jupiter)",
      "Io (Jupiter)"
    ],
    answerIndex: 1,
    explanation: "Ganymede, a moon of Jupiter, is the largest moon in our solar system. It is even larger than the planet Mercury."
  },

  // --- GENERAL SCIENCE ---
  {
    id: 11,
    category: "General Science",
    difficulty: "easy",
    question: "What is the chemical symbol for Water?",
    options: [
      "O2",
      "H2O",
      "CO2",
      "NaCl"
    ],
    answerIndex: 1,
    explanation: "H2O represents two hydrogen atoms bonded to one oxygen atom, forming a molecule of water."
  },
  {
    id: 12,
    category: "General Science",
    difficulty: "easy",
    question: "Which gas do plants absorb from the atmosphere to perform photosynthesis?",
    options: [
      "Oxygen",
      "Nitrogen",
      "Carbon Dioxide",
      "Hydrogen"
    ],
    answerIndex: 2,
    explanation: "Plants absorb Carbon Dioxide (CO2) and water, using sunlight to convert them into glucose and oxygen."
  },
  {
    id: 13,
    category: "General Science",
    difficulty: "medium",
    question: "What is the hardest natural substance on Earth?",
    options: [
      "Gold",
      "Diamond",
      "Quartz",
      "Iron"
    ],
    answerIndex: 1,
    explanation: "Diamond is the hardest known natural material on Earth, consisting of carbon atoms arranged in a crystal structure."
  },
  {
    id: 14,
    category: "General Science",
    difficulty: "medium",
    question: "Which human organ is responsible for pumping blood throughout the body?",
    options: [
      "Lungs",
      "Liver",
      "Heart",
      "Kidneys"
    ],
    answerIndex: 2,
    explanation: "The heart is a muscular organ that pumps blood through the blood vessels of the circulatory system."
  },
  {
    id: 15,
    category: "General Science",
    difficulty: "hard",
    question: "What is the primary function of mitochondria in a cell?",
    options: [
      "DNA replication",
      "Protein synthesis",
      "Energy production (ATP)",
      "Waste elimination"
    ],
    answerIndex: 2,
    explanation: "Mitochondria are known as the powerhouses of the cell. They generate most of the cell's supply of adenosine triphosphate (ATP), used as a source of chemical energy."
  }
];
