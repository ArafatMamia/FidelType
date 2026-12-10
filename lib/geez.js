// GeezIME keystroke map, shared by the game pages.
const GEEZ = (function () {
  const lang = (typeof localStorage !== 'undefined' && localStorage.getItem('fidelLang')) || 'am';
  if (lang !== 'am') {
    const chars = 'abcdefghijklmnopqrstuvwxyz'.split('');
    const keymap = {};
    chars.forEach(function (c) { keymap[c] = [c]; });
    const enWords = ['water','food','bread','house','road','flower','tree','book','pen','school','go','come','eat','drink','write','read','work','learn','see','hear'];
    const omWords = ['buna','mana','kara','gadaa','biyya','nama','dubbi','hojii','barumsa','gammachuu','nagaa','fayyaa','jaalala','sabaa','aadaa'];
    return { allChars: chars, shiftChars: [], keymap: keymap, words: (lang === 'om' ? omWords : enWords) };
  }
  const allChars = ['ሀ','ለ','ሐ','መ','ሠ','ረ','ሰ','ሸ','ቀ','በ','ተ','ቸ','ኀ','ነ','ኘ','አ','ከ','ኸ','ወ','ዐ','ዘ','ዠ','የ','ደ','ጀ','ገ','ጠ','ጨ','ጰ','ጸ','ፀ','ፈ','ፐ'];
  const shiftChars = ['ሐ','ሠ','ሸ','ኀ','ዐ','ዘ','ዠ','ጠ','ጨ','ጸ','ፀ']; // needs shift/2
  // === GEEZ MAP START ===
  // Full GeezIME map: 7 vowel orders for every family, plus shift, 2-key and labialized forms.
  const vowelOrderSuffix = ['e', 'u', 'i', 'a', 'ie', '', 'o'];
  const geezFamilies = {
    h: ['ሀ','ሁ','ሂ','ሃ','ሄ','ህ','ሆ'], H: ['ሐ','ሑ','ሒ','ሓ','ሔ','ሕ','ሖ'],
    l: ['ለ','ሉ','ሊ','ላ','ሌ','ል','ሎ'], m: ['መ','ሙ','ሚ','ማ','ሜ','ም','ሞ'],
    r: ['ረ','ሩ','ሪ','ራ','ሬ','ር','ሮ'], s: ['ሰ','ሱ','ሲ','ሳ','ሴ','ስ','ሶ'],
    S: ['ሸ','ሹ','ሺ','ሻ','ሼ','ሽ','ሾ'], q: ['ቀ','ቁ','ቂ','ቃ','ቄ','ቅ','ቆ'],
    Q: ['ቐ','ቑ','ቒ','ቓ','ቜ','ቕ','ቖ'], b: ['በ','ቡ','ቢ','ባ','ቤ','ብ','ቦ'],
    v: ['ቨ','ቩ','ቪ','ቫ','ቬ','ቭ','ቮ'], t: ['ተ','ቱ','ቲ','ታ','ቴ','ት','ቶ'],
    T: ['ጠ','ጡ','ጢ','ጣ','ጤ','ጥ','ጦ'], c: ['ቸ','ቹ','ቺ','ቻ','ቼ','ች','ቾ'],
    C: ['ጨ','ጩ','ጪ','ጫ','ጬ','ጭ','ጮ'], n: ['ነ','ኑ','ኒ','ና','ኔ','ን','ኖ'],
    N: ['ኘ','ኙ','ኚ','ኛ','ኜ','ኝ','ኞ'], k: ['ከ','ኩ','ኪ','ካ','ኬ','ክ','ኮ'],
    K: ['ኸ','ኹ','ኺ','ኻ','ኼ','ኽ','ኾ'], w: ['ወ','ዉ','ዊ','ዋ','ዌ','ው','ዎ'],
    z: ['ዘ','ዙ','ዚ','ዛ','ዜ','ዝ','ዞ'], Z: ['ዠ','ዡ','ዢ','ዣ','ዤ','ዥ','ዦ'],
    y: ['የ','ዩ','ዪ','ያ','ዬ','ይ','ዮ'], d: ['ደ','ዱ','ዲ','ዳ','ዴ','ድ','ዶ'],
    j: ['ጀ','ጁ','ጂ','ጃ','ጄ','ጅ','ጆ'], g: ['ገ','ጉ','ጊ','ጋ','ጌ','ግ','ጎ'],
    f: ['ፈ','ፉ','ፊ','ፋ','ፌ','ፍ','ፎ'], p: ['ፐ','ፑ','ፒ','ፓ','ፔ','ፕ','ፖ'],
    P: ['ጰ','ጱ','ጲ','ጳ','ጴ','ጵ','ጶ'], x: ['ጸ','ጹ','ጺ','ጻ','ጼ','ጽ','ጾ'],
    O: ['ዐ','ዑ','ዒ','ዓ','ዔ','ዕ','ዖ'], a: ['አ','ኡ','ኢ','ኣ','ኤ','እ','ኦ'],
    s2: ['ሠ','ሡ','ሢ','ሣ','ሤ','ሥ','ሦ'],
    h2: ['ኀ','ኁ','ኂ','ኃ','ኄ','ኅ','ኆ'],
    x2: ['ፀ','ፁ','ፂ','ፃ','ፄ','ፅ','ፆ']
  };
  const keymap = {};
  Object.keys(geezFamilies).forEach(function (k) {
    geezFamilies[k].forEach(function (ch, i) {
      if (!keymap[ch]) keymap[ch] = (k + vowelOrderSuffix[i]).split('');
    });
  });
  const specialKeymap = {
    'አ': ['a'],
    'ኵ': ['k','W'], 'ኲ': ['k','W','i'], 'ቍ': ['q','W'], 'ቋ': ['q','u','a'],
    'ሷ': ['s','u','a'], 'ሏ': ['l','u','a'], 'ኗ': ['n','u','a'], 'ጓ': ['g','u','a'],
    'ኋ': ['K','u','a'], 'ኳ': ['k','u','a'], 'ቷ': ['t','u','a'], 'ሯ': ['r','u','a'],
    ' ': [' '], '።': ['.'], '፣': [','], '፤': [';'], '፧': ['?','?']
  };
  Object.keys(specialKeymap).forEach(function (ch) { keymap[ch] = specialKeymap[ch]; });

  // Wordtris word list (every word must be fully typable with the map above)
  const amharicWords = ['ቡና','ዳቦ','ውሃ','ቤት','መንገድ','ሰላም','ፍቅር','ጤና','ሥራ','ትምህርት','መጽሐፍ','ጓደኛ','አበባ','ዛፍ','አገር','ሕዝብ','ባህል','ታሪክ'];
  return { allChars: allChars, shiftChars: shiftChars, keymap: keymap, words: amharicWords };
})();

export default GEEZ;
