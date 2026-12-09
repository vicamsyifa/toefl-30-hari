// Peta skill buku "Longman Preparation Course for the TOEFL Test: The Paper Test" (Deborah Phillips, 2003).
// Hanya nomor skill, judul singkat, dan nomor halaman buku (untuk melompat ke PDF milikmu sendiri di menu Baca).
// Isi buku TIDAK disalin ke aplikasi. Halaman PDF = halaman buku + off (scan archive.org: +26).
window.TOEFL = window.TOEFL || {};
TOEFL.longman = {
  off: 26,
  // Video yang menyebut nomor skill: id -> nomor Longman, atau [nomor Longman, 'sebutan di video'] bila video memakai buku/penomoran lain.
  vid: {
    v08: 1, v09: 1, v11: 2, v12: 3, v13: 13, v14: 14, v15: 10, v16: [9, 'Skill 7'], v17: 9, v18: 12, v19: 12, v21: 8,
    v23: 15, v24: 17, v26: 18, v28: 25, v29: 26, v39: 48,
    v55: 7, v57: 17, v58: 4, v60: 14, v61: 15, v62: 21, v63: 23,
    v71: 3, v72: [4, 'Skill 3'], v74: 8, v76: 5, v78: [6, 'Skill 4'], v80: 13, v81: 13
  },
  l: {
    1: [12, 'Focus on the second line'], 2: [14, 'Choose answers with synonyms'], 3: [16, 'Avoid similar sounds'],
    4: [19, 'Draw conclusions about who, what, where'], 5: [22, 'Listen for who and what in passives'], 6: [24, 'Listen for who and what with multiple nouns'],
    7: [28, 'Listen for negative expressions'], 8: [30, 'Listen for double negative expressions'], 9: [32, 'Listen for "almost negative" expressions'], 10: [34, 'Listen for negatives with comparatives'],
    11: [38, 'Listen for expressions of agreement'], 12: [40, 'Listen for expressions of uncertainty and suggestion'], 13: [43, 'Listen for emphatic expressions of surprise'],
    14: [46, 'Listen for wishes'], 15: [49, 'Listen for untrue conditions'], 16: [53, 'Listen for two- and three-part verbs'], 17: [55, 'Listen for idioms'],
    18: [61, 'Anticipate the topics (conversation)'], 19: [63, 'Anticipate the questions (conversation)'], 20: [65, 'Determine the topic (conversation)'], 21: [66, 'Draw conclusions about who, what, when, where (conversation)'], 22: [67, 'Listen for answers in order (conversation)'],
    23: [72, 'Anticipate the topics (talk)'], 24: [74, 'Anticipate the questions (talk)'], 25: [76, 'Determine the topic (talk)'], 26: [77, 'Draw conclusions about who, what, when, where (talk)'], 27: [78, 'Listen for answers in order (talk)']
  },
  sw: {
    1: [98, 'Be sure the sentence has a subject and a verb'], 2: [99, 'Be careful of objects of prepositions'], 3: [101, 'Be careful of appositives'], 4: [102, 'Be careful of present participles'], 5: [104, 'Be careful of past participles'],
    6: [107, 'Use coordinate connectors correctly'], 7: [109, 'Use adverb time and cause connectors correctly'], 8: [110, 'Use other adverb connectors correctly'],
    9: [114, 'Use noun clause connectors correctly'], 10: [116, 'Use noun clause connector/subjects correctly'], 11: [117, 'Use adjective clause connectors correctly'], 12: [119, 'Use adjective clause connector/subjects correctly'],
    13: [123, 'Use reduced adjective clauses correctly'], 14: [126, 'Use reduced adverb clauses correctly'],
    15: [131, 'Invert the subject and verb with question words'], 16: [132, 'Invert the subject and verb with place expressions'], 17: [134, 'Invert the subject and verb with negatives'], 18: [136, 'Invert the subject and verb with conditionals'], 19: [138, 'Invert the subject and verb with comparisons'],
    20: [144, 'Make verbs agree after prepositional phrases'], 21: [145, 'Make verbs agree after expressions of quantity'], 22: [146, 'Make inverted verbs agree'], 23: [148, 'Make verbs agree after certain words'],
    24: [152, 'Use parallel structure with coordinate conjunctions'], 25: [153, 'Use parallel structure with paired conjunctions'], 26: [154, 'Use parallel structure with comparisons'],
    27: [158, 'Form comparatives and superlatives correctly'], 28: [159, 'Use comparatives and superlatives correctly'], 29: [160, 'Use the irregular -er, -er structure correctly'],
    30: [164, 'After have, use the past participle'], 31: [165, 'After be, use the present participle or the past participle'], 32: [166, 'After will, would, or other modals, use the base form of the verb'],
    33: [169, 'Know when to use the past with the present'], 34: [170, 'Use have and had correctly'], 35: [172, 'Use the correct tense with time expressions'], 36: [173, 'Use the correct tense with will and would'],
    37: [178, 'Use the correct form of the passive'], 38: [179, 'Recognize active and passive meanings'],
    39: [182, 'Use the correct singular or plural noun'], 40: [183, 'Distinguish countable and uncountable nouns'], 41: [185, 'Recognize irregular plurals of nouns'], 42: [186, 'Distinguish the person from the thing'],
    43: [190, 'Distinguish subject and object pronouns'], 44: [191, 'Distinguish possessive adjectives and pronouns'], 45: [193, 'Check pronoun reference for agreement'],
    46: [196, 'Use basic adjectives and adverbs correctly'], 47: [198, 'Use adjectives after linking verbs'], 48: [200, 'Position adjectives and adverbs correctly'],
    49: [204, 'Recognize -ly adjectives'], 50: [205, 'Use predicate adjectives correctly'], 51: [206, 'Use -ed and -ing adjectives correctly'],
    52: [210, 'Use articles with singular nouns'], 53: [211, 'Distinguish a and an'], 54: [212, 'Make articles agree with nouns'], 55: [213, 'Distinguish specific and general ideas'],
    56: [217, 'Recognize incorrect prepositions'], 57: [218, 'Recognize when prepositions have been omitted'],
    58: [221, 'Distinguish make and do'], 59: [222, 'Distinguish like, alike, unlike, and dislike'], 60: [223, 'Distinguish other, another, and others']
  },
  r: {
    1: [251, 'Answer main idea questions correctly'], 2: [255, 'Recognize the organization of ideas'], 3: [259, 'Answer stated detail questions correctly'], 4: [264, 'Find "unstated" details'], 5: [267, 'Find pronoun referents'],
    6: [275, 'Answer implied detail questions correctly'], 7: [279, 'Answer transition questions correctly'], 8: [288, 'Find definitions from structural clues'], 9: [292, 'Determine meanings from word parts'],
    10: [294, 'Use context to determine meanings of difficult words'], 11: [296, 'Use context to determine meanings of simple words'], 12: [306, 'Determine where specific information is found'], 13: [309, 'Determine the tone, purpose, or course']
  }
};
