/* FidelType — Chapter 2, 3 and 4 stage content (Stage 5 to Stage 23).
 *
 * Rules for this file:
 * - Text is real Unicode Amharic. Keep the spelling and the punctuation.
 * - "mode": "words" shows one word at a time and waits for Space.
 *           "text"  shows a sentence or a paragraph and types it continuously.
 * - "seconds" is the time limit of the stage.
 * - Every character must have a GeezIME key in the stage page.
 * - Add an item to "items". Add an optional name to "titles" at the same index.
 */
window.FIDEL_STAGE_DB = window.FIDEL_STAGE_DB || {};
window.FIDEL_STAGE_DB.am = {
  5: {
    chapter: 2, title: 'Common Amharic Vocabulary', mode: 'words', seconds: 120,
    levels: [
      { label: 'Everyday nouns', items: ['ውሃ', 'ምግብ', 'ቡና', 'ዳቦ', 'ቤት', 'ገበያ', 'መንገድ', 'ሰላም', 'አበባ', 'ዛፍ'] },
      { label: 'Verbs', items: ['መሄድ', 'መምጣት', 'መብላት', 'መጠጣት', 'መጻፍ', 'ማንበብ', 'መሥራት', 'መማር', 'ማየት', 'መስማት'] },
      { label: 'Abstract nouns', items: ['ፍቅር', 'ጤና', 'ዕድል', 'ኃላፊነት', 'ስኬት', 'ትጋት', 'ተስፋ', 'እውቀት', 'ነፃነት', 'እኩልነት'] }
    ]
  },
  6: {
    chapter: 2, title: 'Long and Complex Words', mode: 'words', seconds: 150,
    levels: [
      { label: 'Long words', items: ['ኮምፒውተር', 'ቴክኖሎጂ', 'ዩኒቨርሲቲ', 'መሐንዲስ', 'ሕክምና', 'ግብርና', 'ኢኮኖሚ', 'መረጃ', 'መንግሥት', 'አገልግሎት', 'ልማት', 'ትብብር', 'ፈጠራ', 'ምርምር', 'ሥርዓት'] },
      { label: 'Work words', items: ['አስተዳደር', 'ልማት', 'ትብብር', 'አገልግሎት', 'ምርምር', 'ፈጠራ', 'ተጠያቂነት', 'ሥርዓት', 'መንግሥት', 'ትምህርት', 'ጤና', 'አገር', 'ሕዝብ', 'ባህል', 'ታሪክ'] },
      { label: 'Professions', items: ['ምህንድስና', 'ጋዜጠኝነት', 'አስተምህርት', 'ሒሳብ', 'ሕግ', 'ፖለቲካ', 'ዲፕሎማሲ', 'ስነጥበብ', 'አስተማሪ', 'ተማሪ', 'ሳይንስ', 'አገር', 'ሕዝብ', 'ባህል', 'ታሪክ'] }
    ]
  },
  7: {
    chapter: 2, title: 'Sentences & Conversations', mode: 'text', seconds: 120,
    levels: [
      {
        label: 'Short sentences',
        titles: ['Morning', 'Breakfast', 'School', 'Home', 'Reading', 'Homework', 'Evening', 'Dinner', 'Book', 'Sleep'],
        items: [
          'እኔ ተማሪ ነኝ።',
          'ዛሬ ጠዋት ተነሳሁ።',
          'ቁርስ በላሁ።',
          'ወደ ትምህርት ቤት ሄድኩ።',
          'ከጓደኞቼ ጋር አነበብን።',
          'ቤት ሥራዬን ሠራሁ።',
          'ምሽት ላይ ወደ ቤት ተመለስኩ።',
          'እራት በላሁ።',
          'መጽሐፍ አነበብኩ።',
          'እንቅልፍ አገኘሁ።'
        ]
      },
      {
        label: 'With a friend',
        titles: ['Friend', 'Reading', 'Going home', 'Coffee', 'Study', 'Play', 'Talk', 'Friendship', 'Together', 'Future'],
        items: [
          'ጓደኛዬ መጽሐፍ አመጣ።',
          'እኛ አብረን አነበብን።',
          'ከዚያም ቤት ተመለስን።',
          'ምሽት ላይ ቡና ጠጣን።',
          'በየቀኑ አብረን እንማራለን።',
          'ከጓደኞቼ ጋር እንጫወታለን።',
          'በእረፍት ጊዜ እንወራለን።',
          'ጓደኝነት በጣም ጠቃሚ ነው።',
          'አብረን መጫወት እንወዳለን።',
          'ወደፊትም አብረን እንሄዳለን።'
        ]
      }
    ]
  },
  8: {
    chapter: 2, title: 'Questions, Answers & Punctuation', mode: 'text', seconds: 120,
    levels: [
      {
        label: 'Questions and answers',
        titles: ['Name', 'Home', 'Age', 'Work', 'Family', 'Friend', 'Travel', 'Food', 'Drink', 'Return'],
        items: [
          'ስምህ ማን ነው፧',
          'ስሜ ሳሙኤል ነው።',
          'የት ትኖራለህ፧',
          'በአዲስ አበባ እኖራለሁ።',
          'ቤተሰብህ ማን ነው፧',
          'እናቴና አባቴ ናቸው።',
          'ጓደኛ አለህ፧',
          'አዎ፣ ብዙ ጓደኞች አሉኝ።',
          'የት ትሄዳለህ፧',
          'ወደ ትምህርት ቤት እሄዳለሁ።'
        ]
      },
      {
        label: 'Punctuation marks',
        titles: ['Age', 'Work', 'Food', 'Drink', 'Return', 'Thanks', 'How', 'What', 'When', 'Where'],
        items: [
          'ስንት ዓመት ሆንህ፧',
          'ሃያ ዓመት ሆነኝ።',
          'ምን ትሠራለህ፧',
          'በቢሮ ውስጥ እሠራለሁ።',
          'ምን በላህ፧',
          'ቁርስ በላሁ።',
          'ቡና ጠጣህ፧',
          'አዎ፣ ቡና ጠጣሁ።',
          'መቼ ትመለሳለህ፧',
          'ምሽት ላይ እመለሳለሁ።'
        ]
      }
    ]
  },
  9: {
    chapter: 2, title: 'Everyday Paragraphs', mode: 'text', seconds: 180,
    levels: [
      {
        label: 'My day',
        titles: ['Morning', 'Evening'],
        items: [
          'በየቀኑ ጠዋት ስድስት ሰዓት ላይ እነሳለሁ። ፊቴን እታጠባለሁ፣ ቁርስ እበላለሁ። ከዚያም ወደ ሥራ እሄዳለሁ። ምሽት ላይ ቤቴ ተመልሼ መጽሐፍ አነባለሁ።',
          'ከሰዓት በኋላ ጓደኞቼን አገኛለሁ። አብረን እንራመዳለን፣ እንወያያለን። ቤት ስንመለስ እናቴ ምግብ ታዘጋጃለች። ከዚያም ትምህርቴን አጠናለሁ።'
        ]
      },
      {
        label: 'My family',
        titles: ['Family', 'My school'],
        items: [
          'ቤተሰቤ አምስት ሰዎች አሉት። እናቴ፣ አባቴና ሁለት ታናሽ ወንድሞቼ አሉ። እኛ በአንድ ቤት ውስጥ እንኖራለን። በየምሽቱ አብረን እንመገባለን።',
          'ትምህርት ቤቴ ከቤታችን ብዙም አይርቅም። በየቀኑ በእግሬ እሄዳለሁ። አስተማሪዎቼ በጣም ደግ ናቸው። ተማሪዎችም አብረን እንማራለን።'
        ]
      }
    ]
  },
  10: {
    chapter: 2, title: 'Chapter 2 Speed Test', mode: 'text', seconds: 90,
    levels: [
      {
        label: 'Speed set A',
        titles: ['Day', 'Family', 'School'],
        items: [
          'ጠዋት ተነስቼ ፊቴን ታጥቤ ቁርስ በላሁ። ከዚያም ወደ ትምህርት ቤት ሄድኩ።',
          'ቤተሰቤ አምስት ሰዎች አሉት። አብረን እንኖራለን። ሁላችንም እንወዳደራለን።',
          'አስተማሪው ትምህርቱን አስረዳ። ተማሪዎቹ ጥያቄ ጠየቁ። ከዚያም ሁሉም ተመለሱ።'
        ]
      },
      {
        label: 'Speed set B',
        titles: ['Market', 'Coffee', 'Evening'],
        items: [
          'ወደ ገበያ ሄጄ አትክልትና ፍራፍሬ ገዛሁ። ዋጋውም ተመጣጣኝ ነበር።',
          'ቡና በጣም ይቀልጣል። ሰዎች ጠዋት ላይ ቡና ይጠጣሉ። ከዚያም ሥራቸውን ይጀምራሉ።',
          'ምሽት ላይ መጽሐፍ አነበብኩ። ከዚያም ስልኬን አጠፋሁ። በጥሩ ሁኔታ ተኛሁ።'
        ]
      }
    ]
  },
  11: {
    chapter: 3, title: 'Advanced Vocabulary', mode: 'words', seconds: 180,
    levels: [
      { label: 'Society', items: ['ልማት', 'ማኅበረሰብ', 'ኢኮኖሚ', 'አስተዳደር', 'ፖሊሲ', 'ሥርዓት', 'ሕግ', 'ፍትሕ', 'መንግሥት', 'አገልግሎት', 'ትብብር', 'ፈጠራ', 'አገር', 'ሕዝብ', 'ባህል', 'ታሪክ', 'ቋንቋ', 'ጤና', 'ሥራ', 'ዕድል'] },
      { label: 'Technology', items: ['ቴክኖሎጂ', 'ኢንተርኔት', 'መረጃ', 'ፕሮግራም', 'ሶፍትዌር', 'ኔትወርክ', 'ሲስተም', 'ዳታቤዝ', 'ልማት', 'ማኅበረሰብ', 'ኢኮኖሚ', 'አስተዳደር', 'ፖሊሲ', 'ሥርዓት', 'ሕግ', 'ፍትሕ', 'መንግሥት', 'አገልግሎት', 'ትብብር', 'ፈጠራ'] },
      { label: 'Academic', items: ['ምርምር', 'ትምህርት', 'ዩኒቨርሲቲ', 'ዲግሪ', 'ማስተማር', 'መመራመር', 'ትንተና', 'መደምደሚያ', 'ሳይንስ', 'አስተማሪ', 'ተማሪ', 'ጤና', 'ሥራ', 'ፍቅር', 'ዕድል', 'አገር', 'ሕዝብ', 'ባህል', 'ታሪክ', 'ቋንቋ'] }
    ]
  },
  12: {
    chapter: 3, title: 'Numbers, Dates & Symbols', mode: 'text', seconds: 120,
    levels: [
      {
        label: 'Numbers',
        titles: ['Date', 'Price', 'Phone', 'Count'],
        items: [
          'ቀን 9 ዲሴምበር 2026 ዓመተ ምሕረት።',
          'ዋጋው 250 ብር ነው።',
          'ስልክ ቁጥሬ 0911 ነው።',
          'በክፍሉ ውስጥ 45 ተማሪዎች አሉ።'
        ]
      },
      {
        label: 'Dates and lists',
        titles: ['Year', 'List', 'Number', 'Score'],
        items: [
          'ትምህርት ቤቱ በ1998 ዓመተ ምሕረት ተከፈተ።',
          'ገበያ ላይ ዳቦ፣ ወተትና ስኳር ገዛሁ።',
          'ቁጥሩ 1200 ነው፤ ይህም ትልቅ ቁጥር ነው።',
          'ውጤቴ 95 በመቶ ነው።'
        ]
      }
    ]
  },
  13: {
    chapter: 3, title: 'Long Sentences', mode: 'text', seconds: 180,
    levels: [
      {
        label: 'One sentence',
        titles: ['Study', 'Work', 'City'],
        items: [
          'ተማሪዎች በየቀኑ ትምህርታቸውን በትጋት ሲከታተሉ የወደፊት ሕይወታቸውን የሚያሻሽሉበትን ዕድል ያገኛሉ።',
          'ሠራተኞች ጠዋት ስምንት ሰዓት ላይ ሥራ ጀምረው ከሰዓት አምስት ሰዓት ላይ ይጨርሳሉ።',
          'አዲስ አበባ ብዙ ሰዎችን፣ ብዙ መንገዶችንና ብዙ የሥራ ዕድሎችን የያዘች ትልቅ ከተማ ናት።'
        ]
      },
      {
        label: 'Two clauses',
        titles: ['Weather', 'Reading', 'Health'],
        items: [
          'ዛሬ ጠዋት ዝናብ ስለጣለ ወደ ትምህርት ቤት በመኪና ተጓዝኩ፤ ነገር ግን ምሽት ላይ ፀሐይ ወጣች።',
          'መጽሐፍ ማንበብ እውቀትን ይጨምራል፣ ቃላትንም ያስተምራል፤ ስለዚህ በየቀኑ ትንሽ ቢሆን ማንበብ ጥሩ ነው።',
          'ጤናን ለመጠበቅ በየቀኑ መንቀሳቀስ፣ ትክክለኛ ምግብ መብላትና በሰዓቱ መተኛት ያስፈልጋል።'
        ]
      }
    ]
  },
  14: {
    chapter: 3, title: 'News and Articles', mode: 'text', seconds: 180,
    levels: [
      {
        label: 'News items',
        titles: ['Road', 'Water'],
        items: [
          'አዲስ የመንገድ ግንባታ በከተማዋ ተጀመረ። በርካታ ሰዎች በሥራው ላይ ተቀጥረዋል። ግንባታው በሚቀጥለው ዓመት ይጠናቀቃል።',
          'የመጠጥ ውሃ አቅርቦት በአካባቢው ተስፋፍቷል። ነዋሪዎች ውሃውን በቅርብ ማግኘት ችለዋል። መንግሥትም ተጨማሪ ግንባታ ያቅዳል።'
        ]
      },
      {
        label: 'Articles',
        titles: ['Technology', 'Education'],
        items: [
          'ቴክኖሎጂ የሥራ ዘዴን ቀይሯል። ብዙ ቢሮዎች ሰነዶችን በኮምፒውተር ያዘጋጃሉ። ይህም ጊዜንና ወጪን ይቆጥባል።',
          'ትምህርት የልማት መሠረት ነው። ጥሩ ትምህርት ያገኙ ወጣቶች ለአገሪቱ ኢኮኖሚ ይጠቅማሉ። ስለዚህ በትምህርት ላይ መዋዕለ ንዋይ ማዋል ያስፈልጋል።'
        ]
      }
    ]
  },
  15: {
    chapter: 3, title: 'Long-form Paragraphs', mode: 'text', seconds: 240,
    levels: [
      {
        label: 'Long passage',
        titles: ['Work and time', 'Learning'],
        items: [
          'ጊዜ ለሁሉም ሰው እኩል ይሰጣል። ግን ሰዎች ጊዜያቸውን የሚጠቀሙበት መንገድ ይለያያል። አንዳንዶች ጠዋት በማለዳ ተነስተው ሥራቸውን ይጀምራሉ፤ ሌሎች ደግሞ እስከ ምሽት ይጠብቃሉ። የተሳካ ሰው ግን ጊዜውን አስቀድሞ ያቅዳል። ትንሽ ሥራን በየቀኑ ማከናወን ከትልቅ ሥራ በኋላ ከመጣደፍ ይበሻል።',
          'መማር ቀላል ሥራ አይደለም። ተማሪ በየቀኑ ጥቂት ሰዓት ቢያጠና በዓመቱ መጨረሻ ብዙ እውቀት ያገኛል። መጽሐፍ ማንበብ፣ ማስታወሻ መጻፍና ጥያቄ መጠየቅ መማርን ያመቻቻል። ስህተት መሥራት አያሳፍርም፤ ምክንያቱም ከስህተት ነው ብዙ የምንማረው።'
        ]
      }
    ]
  },
  16: {
    chapter: 3, title: 'Accuracy Challenge', mode: 'text', seconds: 150,
    levels: [
      {
        label: 'Tricky letters',
        titles: ['Labialized', 'Punctuation', 'Mixed'],
        items: [
          'ቋንቋ በጣም ጠቃሚ ነው። ጓደኛዬ ቋንቋ ይማራል። ሏም ቢሆን በቀላሉ ይጻፋል።',
          'ጥያቄው አስቸጋሪ ነበር፧ መልሱን ማን ያውቃል፧ እኔ አላውቅም፤ አንተስ ትውቃለህ፧',
          'ሰላም፣ ፍቅርና አንድነት ለማኅበረሰብ ጠቃሚ ናቸው። ሰዎች በአንድነት ሲሠሩ ብዙ ያከናውናሉ።'
        ]
      }
    ]
  },
  17: {
    chapter: 3, title: 'Professional Speed Test', mode: 'text', seconds: 180,
    levels: [
      {
        label: 'Professional set',
        titles: ['Office', 'Project', 'Report'],
        items: [
          'ቢሮው በየቀኑ ጠዋት ስምንት ሰዓት ላይ ይከፈታል። ሠራተኞቹ ሰነዶችን ያዘጋጃሉ፣ ስብሰባዎችንም ይከታተላሉ።',
          'ፕሮጀክቱ ሁለት ዓመት ይወስዳል። ቡድኑ በየሳምንቱ ሪፖርት ያቀርባል። ውጤቱም በተገቢው ሰዓት ይታያል።',
          'ሪፖርቱ የሥራውን ውጤት፣ የወጪውን መጠንና የሚቀጥለውን እርምጃ ያብራራል።'
        ]
      }
    ]
  },
  18: {
    chapter: 4, title: 'Document Typing', mode: 'text', seconds: 180,
    levels: [
      {
        label: 'Document parts',
        titles: ['Title block', 'Body'],
        items: [
          'የትምህርት ሚኒስቴር የሰነድ ቁጥር 12 ቀን 9 ዲሴምበር 2026 ዓመተ ምሕረት።',
          'ይህ ሰነድ ስለ ቢሮው የዕለት ተዕለት ሥራ የሚያብራራ ሲሆን፣ ለሁሉም ሠራተኞች ተሰራጭቷል።'
        ]
      }
    ]
  },
  19: {
    chapter: 4, title: 'Business Letters', mode: 'text', seconds: 180,
    levels: [
      {
        label: 'Formal letter',
        titles: ['Greeting', 'Request'],
        items: [
          'ክቡር አቶ አበበ፣ ሰላምታዬ ይድረስዎ። ድርጅታችንን ወክሌ ይህን ደብዳቤ እጽፋለሁ።',
          'እባክዎ ስለ ስብሰባው ቀንና ሰዓት መረጃ ይላኩልን። በትብብርዎ እናመሰግናለን።'
        ]
      }
    ]
  },
  20: {
    chapter: 4, title: 'Educational Texts', mode: 'text', seconds: 180,
    levels: [
      {
        label: 'Lesson text',
        titles: ['Water cycle', 'Reading'],
        items: [
          'ውሃ ከመሬት ላይ ተነስቶ ወደ ሰማይ ይሄዳል። ከዚያም ደመና ይሆናል። በኋላ ዝናብ ሆኖ ወደ መሬት ይመለሳል።',
          'ማንበብ ቃላትን ያስተምራል፣ አስተሳሰብንም ያስፋፋል። ተማሪዎች በየቀኑ ቢያነቡ የቋንቋ ክህሎታቸው ያድጋል።'
        ]
      }
    ]
  },
  21: {
    chapter: 4, title: 'Office Documents', mode: 'text', seconds: 180,
    levels: [
      {
        label: 'Memo and agenda',
        titles: ['Memo', 'Agenda'],
        items: [
          'ለሁሉም ሠራተኞች፤ ነገ ጠዋት ስምንት ሰዓት ላይ ስብሰባ ይኖራል። በሰዓቱ እንዲገኙ እናሳስባለን።',
          'የስብሰባው አጀንዳ፣ የሪፖርት ግምገማ፣ የበጀት ውይይትና የቀጣይ ሥራ እቅድ።'
        ]
      }
    ]
  },
  22: {
    chapter: 4, title: 'Free Typing Practice', mode: 'text', seconds: 300,
    levels: [
      {
        label: 'Open practice',
        titles: ['Choice', 'Goals', 'Practice'],
        items: [
          'የተመረጠውን ጽሑፍ በራስዎ ፍጥነት ይጻፉ። ትክክለኛነትን ከፍጥነት ይሻሻሉ። ስህተት ሲሠሩ ቀስ ብለው ይቀጥሉ።',
          'ግብዎን በግልጽ ይጻፉ። ትንሽ ግብ በየቀኑ ማሳካት ትልቅ ለውጥ ያመጣል። ጊዜዎን በጥንቃቄ ይጠቀሙ።',
          'በየቀኑ ለአስራ አምስት ደቂቃ ቢለማመዱ በሳምንት ውስጥ ግልጽ ለውጥ ያያሉ። ትዕግስት ይኑርዎ።'
        ]
      }
    ]
  },
  23: {
    chapter: 4, title: 'Final Typing Assessment', mode: 'text', seconds: 240,
    levels: [
      {
        label: 'Assessment',
        titles: ['Part 1', 'Part 2', 'Part 3'],
        items: [
          'ትምህርት ለሰው ልጅ ትልቅ ጥቅም አለው። ተማሪዎች በየቀኑ አዳዲስ ነገሮችን ይማራሉ።',
          'ጊዜ በጣም ጠቃሚ ሀብት ነው። ያለፈ ጊዜ እንደገና አይመለስም።',
          'ኢትዮጵያ በታሪክ፣ በባህልና በተፈጥሮ ሀብት የበለጸገች አገር ናት። የአገሪቱን እድገት ለማፋጠን ትምህርትና ትብብር አስፈላጊ ናቸው።'
        ]
      }
    ]
  }
};
