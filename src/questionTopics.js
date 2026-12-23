// Matches the December 23 syllabus catalogue. Each list contains either timed
// question IDs or the original answer text for shuffled quick questions.
// An unknown item must stay unmapped until its topic is checked.
export const questionTopics = {
  "Cambridge A-Level": {
    "Accounting": {
      "Cost and Management Accounting": [222, 226],
      "Budgeting and Investment": [223],
      "Accounting for Companies": [224, 225],
    },
    "Art and Design": {
      "Painting and Mixed Media": ["Chiaroscuro", "Impasto", "Glazing", "Scumbling"],
    },
    "Biology": {
      "Coordination and Response": [462],
      "Selection and Evolution": [463],
      "Inherited Change": [464, 128],
      "Biodiversity and Conservation": [465, 130],
      "Immunity": [466],
      "Cell Membranes and Transport": [127],
      "Energy and Respiration": [129],
      "Transport in Plants": [131],
    },
    "Business": {
      "Marketing": [147, 148, 151],
      "Human Resource Management": [149],
      "Operations Management": [150],
    },
    "Chemistry": {
      "Chemical Energetics": [457, 458],
      "Introduction to Organic Chemistry": [459, 123],
      "Hydrocarbons": [460],
      "Nitrogen and Sulfur": [122],
      "Atoms Molecules and Stoichiometry": [124],
      "Chemical Bonding": [125],
      "Equilibria": [126],
    },
    "Computer Science": {
      "Algorithm Design": [142, 145],
      "Recursive Algorithms": [143],
      "Abstract Data Types": [144],
      "Databases": [146],
    },
    "Design and Technology": {
      "Design Process": ["Specification"],
      "CAD and Prototyping": ["Prototype"],
      "Materials and Manufacturing": ["Tolerance"],
      "Product Design": ["Ergonomics"],
    },
    "Divinity": {
      "Old Testament": ["Exodus", "Psalms"],
      "New Testament": ["Acts", "Luke"],
    },
    "Economics": {
      "Basic Economic Ideas": [132],
      "Government Intervention": [133],
      "International Trade": [134, 136],
      "Monetary and Fiscal Policy": [135],
    },
    "English Language": {
      "Spoken Language": [227],
      "Language and Context": [228, 230],
      "Language Variation": [229, 231],
    },
    "English Literature": {
      "Poetry": [232, 234],
      "Drama": [233, 236],
      "Prose Fiction": [235],
    },
    "Environmental Management": {
      "Ecosystems and Biodiversity": [247, 248, 251],
      "Natural Resources": [249],
      "Climate Change": [250],
    },
    "French": {
      "Advanced Grammar": ["sois", "serais", "serai", "étais"],
    },
    "Further Mathematics": {
      "Complex Numbers": ["−1", "5"],
      "Matrices": ["−2", "0"],
    },
    "General Paper": {
      "Critical Thinking": ["Anecdote", "False dilemma"],
      "Argument and Persuasion": ["Counterargument"],
      "Data Analysis": ["Correlation"],
    },
    "Geography": {
      "Hydrology and Fluvial Geomorphology": [207],
      "Population": [208],
      "Economic Transition": [209],
      "Environmental Management": [210],
      "Migration": [211],
    },
    "Global Perspectives": {
      "Global Issues": [237, 238, 239, 240, 241],
    },
    "History": {
      "The Cold War": [212, 213, 214, 216],
      "Decolonisation in Africa": [215],
    },
    "Information Technology": {
      "Database Management": ["Primary key", "Foreign key", "Index", "View"],
    },
    "Law": {
      "Nature of Law": [157],
      "Contract Law": [158],
      "Criminal Law": [159],
      "Sources of Law": [160],
      "Law of Tort": [161],
    },
    "Marine Science": {
      "Ocean Systems": [257, 259, 261],
      "Marine Ecosystems": [258],
      "Ocean Chemistry": [260],
    },
    "Mathematics": {
      "Pure Mathematics - Differentiation": [447, 448, 450, 137],
      "Pure Mathematics - Integration": [449, 138],
      "Pure Mathematics - Algebra": [139],
    },
    "Media Studies": {
      "Digital Media": [252],
      "Media Audiences": [253, 256],
      "Media Representation": [254],
      "Media Language": [255],
    },
    "Music": {
      "Music Theory and Harmony": ["Perfect", "Plagal", "Interrupted", "Imperfect"],
    },
    "Physical Education": {
      "Biomechanics": ["Agonist", "Antagonist", "Fulcrum", "Moment"],
    },
    "Physics": {
      "Superposition": [452],
      "Quantum Physics": [454, 117, 118, 121],
      "Particle Physics": [455],
    },
    "Psychology": {
      "Research Methods": [155],
      "Social Psychology": [156],
    },
    "Sociology": {
      "Sociological Theories": [217, 218, 221],
      "Education": [219],
      "Social Stratification": [220],
    },
    "Thinking Skills": {
      "Argument Analysis": [242, 243, 245],
      "Critical Thinking": [244],
      "Logical Reasoning": [246],
    },
    "Travel and Tourism": {
      "Global Tourism": ["Seasonality"],
      "Tourism Development": ["Leakage", "Multiplier effect"],
      "Sustainable Tourism": ["Carrying capacity"],
    },
  },
  "Cambridge O-Level": {
    "Accounting": {
      "Introduction to Accounting": [202, 203, 204, 206],
      "Trial Balance": [205],
    },
    "Additional Mathematics": {
      "Functions": ["7", "3"],
      "Quadratic Functions": ["2", "−1"],
    },
    "Art and Design": {
      "Painting Techniques": ["Hue", "Tone"],
      "Drawing and Observation": ["Texture", "Perspective"],
    },
    "Biology": {
      "Movement in and out of Cells": [427, 82],
      "Human Nutrition": [428],
      "Transport in Plants": [429],
      "Inheritance": [431, 84],
      "Plant Nutrition": [83],
      "Characteristics of Living Organisms": [86],
    },
    "Business Studies": {
      "Understanding Business Activity": [197, 200],
      "Marketing": [198],
      "Financial Information": [199],
      "People in Business": [201],
    },
    "Chemistry": {
      "Experimental Techniques": [437, 441],
      "Atomic Structure": [438],
      "Chemical Reactions": [439],
      "Acids Bases and Salts": [440],
    },
    "Combined Science": {
      "Biology - Cell Structure": ["Nucleus", "Chloroplast", "Cell membrane", "Cell wall"],
    },
    "Computer Science": {
      "Data Representation": [182, 183],
      "Software": [184],
      "Algorithm Design": [185],
      "Internet and Networks": [186],
    },
    "Design and Technology": {
      "Design Process": ["Brief", "Sketch"],
      "CAD and Prototyping": ["Prototype"],
      "Product Evaluation": ["Evaluation"],
    },
    "Economics": {
      "Allocation of Resources": [442, 443, 89, 90, 91],
      "International Trade": [444],
      "Economic Indicators": [445],
      "Government and Economy": [446],
      "Basic Economic Problem": [87, 88],
    },
    "English First Language": {
      "Language Analysis": ["Simile", "Personification", "Alliteration", "Onomatopoeia"],
    },
    "English Second Language": {
      "Grammar and Vocabulary": ["Although", "Because", "Before", "Unless"],
    },
    "Food and Nutrition": {
      "Nutrients and Diet": ["Protein", "Vitamin C", "Iron", "Fibre"],
    },
    "French": {
      "Greetings and Introductions": ["Bonjour", "Au revoir", "Merci", "Enchanté"],
    },
    "Geography": {
      "Weather Climate and Ecosystems": [188],
      "Population and Settlement": [189, 191],
      "Rivers and Water Supply": [190],
    },
    "History": {
      "World War One Causes": [192],
      "Paris Peace Conference": [193],
      "League of Nations": [194],
      "Rise of Dictators": [195],
      "Cold War Origins": [196],
    },
    "ICT": {
      "Hardware and Software": ["RAM", "SSD", "CPU"],
      "Networks and Internet": ["Router"],
    },
    "Literature in English": {
      "Prose Fiction": ["Narrator", "Setting", "Theme", "Conflict"],
    },
    "Mathematics": {
      "Coordinate Geometry": [397, 48],
      "Algebra": [398, 49],
      "Trigonometry": [399, 50],
      "Probability": [400],
      "Mensuration": [401, 51],
      "Number": [47],
    },
    "Music": {
      "Rhythm and Melody": ["Semibreve", "Minim", "Quaver", "Semiquaver"],
    },
    "Physical Education": {
      "Physical Fitness": ["Flexibility", "Agility", "Balance", "Muscular endurance"],
    },
    "Physics": {
      "General Physics": [432, 436],
      "Properties of Waves": [433, 434],
      "Electricity and Magnetism": [435],
    },
    "Religious Studies": {
      "Christianity - Practices": ["Baptism", "Eucharist"],
      "Islam - Practices": ["Zakat", "Hajj"],
    },
    "Sociology": {
      "Culture and Identity": ["Socialisation", "Sanction", "Norm", "Role"],
    },
    "Travel and Tourism": {
      "Introduction to Travel and Tourism": ["Domestic tourism", "Inbound tourism", "Outbound tourism", "Transit"],
    },
  },
  "ZIMSEC A-Level": {
    "Accounting": {
      "Financial Analysis": [113, 114],
      "Partnership Accounts": [115],
    },
    "Agriculture": {
      "Soil Science": ["Leaching", "Capillary rise", "Erosion", "Compaction"],
    },
    "Animal Science": {
      "Animal Physiology": ["Rumen", "Abomasum", "Oesophagus", "Small intestine"],
    },
    "Art and Design": {
      "Painting and Mixed Media": ["Chiaroscuro", "Impasto", "Glazing", "Scumbling"],
    },
    "Biology": {
      "Genetics and Molecular Biology": [417, 418, 419, 108],
      "Microbiology and Biotechnology": [420],
      "Homeostasis": [421, 111],
      "Cell Biology and Biochemistry": [107, 110],
      "Ecology and Evolution": [109],
    },
    "Business Enterprise": {
      "Financial Management": ["Break-even point", "Contribution per unit", "Margin of safety", "Net cash flow"],
    },
    "Business Studies": {
      "Human Resource Management": ["Job rotation", "Job enrichment", "Induction", "Appraisal"],
    },
    "Chemistry": {
      "Chemical Equilibrium": [412],
      "Organic Chemistry": [413, 416],
      "Reaction Kinetics": [414, 105],
      "Energetics and Thermodynamics": [415, 103],
      "Acids and Bases": [104],
      "Atomic Structure and Bonding": [106],
    },
    "Communication Skills": {
      "Business Communication": ["Agenda", "Minutes"],
      "Research and Report Writing": ["Executive summary", "Bibliography"],
    },
    "Computer Science": {
      "Data Structures and Algorithms": ["Stack", "Queue", "Binary search", "Recursion"],
    },
    "Crop Science": {
      "Crop Physiology": ["Transpiration", "Translocation", "Osmosis", "Photosynthesis"],
    },
    "Dance": {
      "Choreography": ["Canon", "Unison", "Retrograde", "Augmentation"],
    },
    "Divinity": {
      "Old Testament Studies": ["Exodus", "Psalms"],
      "New Testament Studies": ["Acts", "Luke"],
    },
    "Economic History": {
      "Pre Colonial Economic Systems": ["Barter", "Tribute"],
      "Colonial Economic Policies": ["Hut tax"],
      "Industrialization in Zimbabwe": ["Wage labour"],
    },
    "Economics": {
      "Microeconomic Theory": [422, 35],
      "Macroeconomic Theory": [423, 424, 33],
      "Development Economics": [425],
      "International Trade and Finance": [426],
      "National Income and GDP": [32],
      "Market Structures and Competition": [34],
      "Fiscal and Monetary Policy": [36],
    },
    "English Language": {
      "Language and Context": ["Register", "Deixis"],
      "Language Change and Variation": ["Idiolect"],
      "Spoken Language": ["Code-switching"],
    },
    "Family and Religious Studies": {
      "African Traditional Religion": ["Ancestral veneration"],
      "Philosophy of Religion": ["Monotheism"],
      "Religion and Society": ["Rite of passage", "Pilgrimage"],
    },
    "French": {
      "Advanced Grammar": ["sois", "serais", "serai", "étais"],
    },
    "Further Mathematics": {
      "Complex Numbers": ["−1", "5"],
      "Matrices and Transformations": ["−2", "0"],
    },
    "Geography": {
      "Geomorphology": ["Hydraulic action", "Attrition", "Solution", "Saltation"],
    },
    "Guidance and Counselling": {
      "Introduction to Counselling": ["Paraphrasing", "Open question", "Reflection of feeling", "Summarising"],
    },
    "Heritage Studies": {
      "Heritage Theory and Concepts": ["Intangible heritage", "Oral history"],
      "Zimbabwean Heritage Sites": ["Built heritage"],
      "Heritage Management": ["Conservation"],
    },
    "History": {
      "Zimbabwe Pre Colonial History": ["Great Zimbabwe", "Mutapa", "Rozvi", "Ndebele"],
    },
    "ICT": {
      "Database Management": ["Primary key", "Foreign key", "Index", "View"],
    },
    "Literature in English": {
      "Poetry Analysis": ["Enjambment", "Caesura", "Anaphora"],
      "Drama": ["Dramatic irony"],
    },
    "Literature in Ndebele": {
      "Advanced Ndebele Poetry": ["Praise poetry"],
      "Oral Literature": ["Proverb", "Folktale"],
      "Ndebele Drama": ["Stage direction"],
    },
    "Literature in Shona": {
      "Advanced Shona Poetry": ["Praise poetry"],
      "Oral Literature": ["Proverb", "Riddle"],
      "Shona Drama": ["Stage direction"],
    },
    "Mathematics": {
      "Differentiation": [402, 405, 92],
      "Integration": [403, 93],
      "Sequences and Series": [404, 95],
      "Exponentials and Logarithms": [406, 94],
      "Coordinate Geometry": [96],
    },
    "Music": {
      "Advanced Music Theory": ["Perfect", "Plagal", "Interrupted", "Imperfect"],
    },
    "Ndebele": {
      "Izimpawu Zolimi": ["Isaga"],
      "Izinganekwane": ["Inganekwane"],
      "Izinkondlo": ["Inkondlo"],
      "Ukuhlolwa Kwezincwadi": ["Umlobi"],
    },
    "Physical Education": {
      "Biomechanics": ["Agonist", "Antagonist", "Fulcrum", "Moment"],
    },
    "Physics": {
      "Quantum Physics": [407, 409],
      "Astrophysics": [408],
      "Electricity and Magnetism": [410, 411, 97, 98],
      "Waves and Oscillations": [99],
      "Mechanics": [100],
      "Nuclear Physics": [101],
    },
    "Pure Mathematics": {
      "Sequences and Series": ["6"],
      "Differentiation": ["4"],
      "Coordinate Geometry": ["−2"],
      "Algebra and Functions": ["8"],
    },
    "Shona": {
      "Mazano Erurimi": ["Tsumo", "Dimikira"],
      "Nyaya Dzevanhu": ["Ngano"],
      "Nhetembo Dzechivanhu": ["Nhetembo"],
    },
    "Sociology": {
      "Research Methods": ["Longitudinal study", "Participant observation", "Stratified sampling", "Triangulation"],
    },
    "Sport Science": {
      "Human Anatomy": ["Tendon", "Ligament", "Articular cartilage", "Synovial fluid"],
    },
    "Statistics": {
      "Normal Distribution": ["0.5", "1"],
      "Probability Distributions": ["0.25", "0.75"],
    },
    "Theatre Arts": {
      "Advanced Acting": ["Subtext"],
      "Directing and Production": ["Blocking"],
      "Playwriting": ["Soliloquy", "Aside"],
    },
  },
  "ZIMSEC O-Level": {
    "Additional Mathematics": {
      "Differentiation": [272],
      "Integration": [273],
      "Indices and Surds": [274],
      "Quadratic Functions": [275],
    },
    "Agriculture": {
      "Crop Production": [57, 58, 61],
      "Soil Fertility and Fertilisers": [59],
      "Irrigation and Water Management": [60],
    },
    "Animal Science": {
      "Animal Nutrition": [287],
      "Introduction to Animal Science": [288],
      "Animal Breeding": [289],
      "Animal Health and Disease": [290],
      "Livestock Production": [291],
    },
    "Art and Design": {
      "Elements of Art": ["Hue", "Tone", "Texture"],
      "Drawing and Sketching": ["Perspective"],
    },
    "Biology": {
      "Cell Structure and Function": [372, 17, 19],
      "Nutrition in Plants": [373, 18],
      "Transport in Animals": [374, 20, 21],
      "Reproduction in Plants": [375],
      "Excretion": [376],
    },
    "Building Technology": {
      "Foundation and Masonry": ["Foundation", "Lintel", "Mortar", "Damp-proof course"],
    },
    "Business Enterprise": {
      "Introduction to Enterprise": [307],
      "Business Idea Generation": [308],
      "Business Planning": [309],
      "Market Research": [310],
      "Financial Planning": [311],
    },
    "Business Studies": {
      "Business Activity and Environment": [42],
      "Finance and Accounting": [43, 46],
      "Forms of Business Organisation": [44],
      "Marketing": [45],
    },
    "Chemistry": {
      "Introduction to Chemistry": [367, 12],
      "Chemical Bonding": [368],
      "Atomic Structure": [369, 13],
      "Electrochemistry": [370],
      "Chemical Equations and Reactions": [371],
      "Acids Bases and Salts": [14, 15],
      "Periodic Table": [16],
    },
    "Combined Science": {
      "Chemistry - Atomic Structure": [172, 176],
      "Biology - Cell Structure": [173],
      "Physics - Electricity": [174],
      "Biology - Nutrition": [175],
    },
    "Commerce": {
      "Introduction to Commerce": [67],
      "Home Trade": [68],
      "Insurance": [69],
      "Banking and Finance": [70],
    },
    "Computer Science": {
      "Hardware Components": [37, 39, 40],
      "Number Systems and Binary": [38],
      "Cyber Security": [41],
    },
    "Crop Science": {
      "Crop Propagation": [292],
      "Introduction to Crop Science": [293, 295, 296],
      "Pest and Disease Control": [294],
    },
    "Dance": {
      "Introduction to Dance": ["Tempo"],
      "Dance Composition": ["Level", "Pathway", "Formation"],
    },
    "Economic History": {
      "Pre Colonial Economic Systems": [177],
      "Mining and Industrialization": [178],
      "Land and Agriculture in Colonial Zimbabwe": [179, 181],
    },
    "Economics": {
      "Basic Economic Concepts": [392, 312],
      "Money and Banking": [393],
      "Government and Economy": [394, 395, 316],
      "International Trade": [396],
      "Demand and Supply": [313, 314],
      "Price Mechanism": [315],
    },
    "English for Communication": {
      "Listening and Speaking": [267, 268, 270],
      "Formal Letter Writing": [269],
      "Oral Presentation": [271],
    },
    "English Language": {
      "Grammar and Punctuation": [377, 378, 379, 380, 381, 262, 263, 264, 6, 8],
      "Vocabulary and Word Usage": [265, 266, 7],
    },
    "Family and Religious Studies": {
      "Christianity": [62],
      "Islam": [63],
      "Human Rights and Ethics": [64, 65],
      "Marriage and Relationships": [66],
    },
    "Fashion and Fabrics": {
      "Fibres and Fabrics": [327, 328],
      "Fabric Construction": [329],
      "Garment Construction": [330],
      "Pattern Making": [331],
    },
    "Food Technology and Design": {
      "Nutrients and Diet": [322, 323, 325],
      "Food Safety and Hygiene": [324],
      "Food Preservation": [326],
    },
    "French": {
      "Greetings and Introductions": [297, 298, 300],
      "School and Education": [299],
      "Shopping and Food": [301],
    },
    "Geography": {
      "Rivers and Water Features": [387, 23],
      "Weather and Climate": [388, 24],
      "Agriculture in Zimbabwe": [389],
      "Population and Settlement": [390],
      "Rocks and Soils": [391],
      "Map Reading and Interpretation": [22, 25, 26],
    },
    "Heritage Studies": {
      "Great Zimbabwe": [72, 77],
      "Intangible Heritage": [73, 75, 76, 78, 80, 81],
      "Heritage and Tourism": [74, 79],
    },
    "History": {
      "Colonial Zimbabwe 1890-1945": [382],
      "Zimbabwe Independence": [383, 27, 28, 29, 31],
      "Nationalism and Liberation Movements": [384, 385, 386, 30],
    },
    "Home Management": {
      "Family Resource Management": ["Budget", "Inventory"],
      "Family and Consumer Science": ["Receipt", "Warranty"],
    },
    "Hospitality Management": {
      "Front Office Operations": ["Reception", "Concierge"],
      "Housekeeping": ["Housekeeping"],
      "Food and Beverage Service": ["Room service"],
    },
    "ICT": {
      "Introduction to ICT": [167],
      "Spreadsheets": [168],
      "Databases": [169],
      "Internet and Email": [170],
      "Networks": [171],
    },
    "Literature in English": {
      "Literary Devices": [302, 303],
      "Prose Fiction": [304, 305],
      "Poetry Analysis": [306],
    },
    "Literature in Ndebele": {
      "Izinkondlo": [337],
      "Inganekwane": [338],
      "Indaba": [339, 340],
      "Izifengqo": [341],
    },
    "Literature in Shona": {
      "Nhetembo": [332],
      "Ngano": [333],
      "Mifananidzo Yerurimi": [334],
      "Inganyo": [335],
      "Hurukuro": [336],
    },
    "Mathematics": {
      "Linear Equations and Inequalities": [1, 2, 353],
      "Number and Number Sense": [3, 356, 361],
      "Quadratic Equations": [4, 358, 360],
      "Mensuration": [5, 354, 357],
      "Graphs and Functions": [352],
      "Indices and Logarithms": [355],
      "Statistics and Probability": [359],
    },
    "Metal Technology": {
      "Types of Metals and Properties": ["Ductility", "Malleability", "Hardness", "Elasticity"],
    },
    "Music": {
      "Rhythm and Melody": ["Semibreve", "Minim", "Quaver", "Semiquaver"],
    },
    "Ndebele": {
      "Grammar - Izinhlobo Zamagama": [347],
      "Grammar - Izenzo": [348],
      "Ukubhala Incwadi": [349],
      "Ukuzwisisa Ulimi": [350, 351],
    },
    "Physical Education": {
      "Physical Fitness and Health": [317, 318, 319, 320],
      "Introduction to Physical Education": [321],
    },
    "Physics": {
      "Motion and Forces": [9],
      "Light and Optics": [10, 366],
      "Newtons Laws of Motion": [11],
      "Pressure": [362],
      "Sound": [363],
      "Work Energy and Power": [364],
      "Electricity and Magnetism": [365],
    },
    "Principles of Accounting": {
      "Balance Sheet": [52],
      "Ledger Accounts": [53],
      "Trading and Profit Loss Account": [54],
      "Depreciation": [55],
      "Introduction to Accounting": [56],
    },
    "Pure Mathematics": {
      "Functions": [277, 278, 279],
      "Algebra": [280, 281],
    },
    "Shona": {
      "Grammar - Mazita": [342],
      "Grammar - Maumbiriro": [343],
      "Kunyora Tsamba": [344],
      "Nhetembo": [345],
      "Kunzwisisa Rurimi": [346],
    },
    "Sign Language": {
      "Introduction to Sign Language": ["Handshape", "Location", "Orientation", "Non-manual features"],
    },
    "Sociology": {
      "Introduction to Sociology": [162],
      "Socialisation": [163],
      "The Family": [164],
      "Social Stratification": [165],
      "Culture and Society": [166],
    },
    "Sport Management": {
      "Event Management": ["Fixture list", "Knockout", "Round robin"],
      "Sport Marketing": ["Sponsorship"],
    },
    "Statistics": {
      "Measures of Central Tendency": [282, 283, 284],
      "Measures of Dispersion": [285],
      "Probability": [286],
    },
    "Technical Graphics": {
      "Introduction to Technical Drawing": ["Centre line", "Hidden line", "Dimension line"],
      "Orthographic Projection": ["Cutting plane line"],
    },
    "Theatre Arts": {
      "Stage Design and Production": ["Props", "Costume", "Set"],
      "Script Writing": ["Script"],
    },
    "Wood Technology": {
      "Wood Joints and Constructions": ["Mortise and tenon", "Dovetail", "Butt joint", "Halving joint"],
    },
  },
}
