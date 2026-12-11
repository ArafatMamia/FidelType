/* FidelType — Stage 3 (Words) vocabulary database.
 *
 * Rules for this file:
 * - Store every word as real Unicode Amharic text. Never transliterate.
 * - Levels run from easy to hard. The typing page starts at the first level
 *   and moves to the next level when a level is done.
 * - The page picks words at random and shows one word at a time.
 * - A word is used only if the GeezIME key map has a key sequence for every
 *   character in it. Unsupported characters are skipped, so no learner meets
 *   a character before the course teaches it.
 * - Add new checked words to the "words" array of a level. Keep the level
 *   order: very short, everyday, activities, objects and places, advanced.
 */
window.FIDEL_WORD_DB = [
  {
    id: 'sw-beginner',
    label: 'Beginner',
    words: [
      'እኔ',      // I
      'አዎ',      // yes
      'አይ',      // no
      'ሰው',      // person
      'ቤት',     // house
      'ላም',     // cow
      'በር',     // door
      'ውሃ',     // water
      'ዳቦ',     // bread
      'ቡና',     // coffee
      'ልጅ',     // child
      'ቀን',     // day
      'አለ',     // there is
      'ነው',     // is
      'ሰላም',   // peace / hello
      'መልካም',  // good
      'አንተ',    // you (m.)
      'እሷ',      // she
      'እሱ',      // he
      'እና'       // and
    ]
  },
  {
    id: 'sw-intermediate',
    label: 'Intermediate',
    words: [
      'እናት',    // mother
      'አባት',    // father
      'ምግብ',    // food
      'ጓደኛ',    // friend
      'መሄድ',    // to go
      'መብላት',  // to eat
      'መጠጣት',  // to drink
      'መጻፍ',    // to write
      'ማንበብ',  // to read
      'መማር',    // to learn
      'መጫወት',  // to play
      'መናገር',  // to speak
      'መሥራት',  // to work / to make
      'መምጣት',  // to come
      'ገበያ',    // market
      'መንገድ',  // road
      'ስልክ',    // telephone
      'ወንበር',  // chair
      'በር',     // door
      'መስኮት'   // window
    ]
  },
  {
    id: 'sw-advanced',
    label: 'Advanced',
    words: [
      'መኪና',        // car
      'ጠረጴዛ',      // table
      'ኮምፒውተር',    // computer
      'ኢትዮጵያ',     // Ethiopia
      'ተማሪ',       // student
      'አስተማሪ',     // teacher
      'ቴክኖሎጂ',    // technology
      'ኃላፊነት',     // responsibility
      'ዕድል',       // chance
      'ሥራ',        // work
      'ፍቅር',       // love
      'ጤና',        // health
      'መሐንዲስ',     // engineer
      'ሕክምና',      // medicine
      'ግብርና',      // agriculture
      'ኢኮኖሚ',     // economy
      'መረጃ',      // information
      'ልማት',       // development
      'ትብብር',      // cooperation
      'ፈጠራ'       // creativity
    ]
  },
  {
    id: 'everyday',
    label: 'Everyday',
    words: [
      'ውሃ',      // water
      'ምግብ',    // food
      'ቡና',      // coffee
      'ዳቦ',      // bread
      'እናት',    // mother
      'አባት',    // father
      'ልጅ',      // child
      'ጓደኛ',    // friend
      'ትምህርት',  // education
      'መጽሐፍ'   // book
    ]
  },
  {
    id: 'activities',
    label: 'Activities',
    words: [
      'መሄድ',    // to go
      'መምጣት',  // to come
      'መብላት',  // to eat
      'መጠጣት',  // to drink
      'መጻፍ',    // to write
      'ማንበብ',  // to read
      'መሥራት',  // to work / to make
      'መማር',    // to learn
      'መጫወት',  // to play
      'መናገር'   // to speak
    ]
  },
  {
    id: 'places',
    label: 'Objects & places',
    words: [
      'መኪና',        // car
      'ገበያ',        // market
      'መንገድ',      // road
      'ስልክ',        // telephone
      'ኮምፒውተር',    // computer
      'ወንበር',      // chair
      'ጠረጴዛ',      // table
      'በር',         // door
      'መስኮት'       // window
    ]
  },
  {
    id: 'advanced',
    label: 'Advanced',
    words: [
      'ኢትዮጵያ',   // Ethiopia
      'አስተማሪ',   // teacher
      'ተማሪ',     // student
      'ቴክኖሎጂ',  // technology
      'ኃላፊነት',   // responsibility
      'ዕድል',     // chance
      'ሥራ',      // work
      'ፍቅር',     // love
      'ጤና'       // health
    ]
  },
  {
    id: 'sw-500',
    label: '500 Words',
    // The full Amharic word pool, shared with the games.
    words: (window.GAME_WORDS && window.GAME_WORDS.am) || []
  }
];
