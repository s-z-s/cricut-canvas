export interface FontItem {
  name: string;
  family: string;
  category: 'sans-serif' | 'serif' | 'display' | 'handwriting' | 'devanagari';
  fallback: string;
  sampleDevanagari?: string;
  sampleLatin?: string;
}

export const GOOGLE_FONTS: FontItem[] = [
  // =========================================================================
  // --- Devanagari & Nepali/Hindi Fonts (61 verified Google Fonts) ---
  // =========================================================================
  // Featured expressive & sticker-friendly Devanagari first
  { name: 'Kalam', family: 'Kalam', category: 'devanagari', fallback: 'cursive', sampleDevanagari: 'नमस्ते सुंदर' },
  { name: 'Rozha One', family: 'Rozha One', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'शुभ विवाह' },
  { name: 'Yatra One', family: 'Yatra One', category: 'devanagari', fallback: 'cursive', sampleDevanagari: 'सुस्वागतम्' },
  { name: 'Modak', family: 'Modak', category: 'devanagari', fallback: 'cursive', sampleDevanagari: 'मोदक उत्सव' },
  { name: 'Baloo 2', family: 'Baloo 2', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'मस्ती गरौं' },
  { name: 'Bakbak One', family: 'Bakbak One', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'धमाका स्टिकर' },
  { name: 'Gajraj One', family: 'Gajraj One', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'दशैं तिहार' },
  { name: 'Alkatra', family: 'Alkatra', category: 'devanagari', fallback: 'cursive', sampleDevanagari: 'मेरो नेपाल' },
  { name: 'Jaini', family: 'Jaini', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'शुभकामना' },
  { name: 'Jaini Purva', family: 'Jaini Purva', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'प्रेम सन्देश' },
  { name: 'Playpen Sans Deva', family: 'Playpen Sans Deva', category: 'devanagari', fallback: 'cursive', sampleDevanagari: 'हँसमुख दिन' },
  { name: 'Amita', family: 'Amita', category: 'devanagari', fallback: 'cursive', sampleDevanagari: 'माया र सम्झना' },
  { name: 'Tillana', family: 'Tillana', category: 'devanagari', fallback: 'cursive', sampleDevanagari: 'उत्सव नृत्य' },
  { name: 'Dekko', family: 'Dekko', category: 'devanagari', fallback: 'cursive', sampleDevanagari: 'हस्तलेख शैली' },
  { name: 'Ranga', family: 'Ranga', category: 'devanagari', fallback: 'cursive', sampleDevanagari: 'रंगोली कला' },
  { name: 'Poppins', family: 'Poppins', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'नमस्ते नेपाल' },
  { name: 'Khand', family: 'Khand', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'मेरो देश' },
  { name: 'Rajdhani', family: 'Rajdhani', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'राजधानी १२३' },
  { name: 'Teko', family: 'Teko', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'ह्याप्पी दशैं' },
  { name: 'Laila', family: 'Laila', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'धन्यवाद साथी' },
  { name: 'Gotu', family: 'Gotu', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'चिया प्रेमी' },
  { name: 'Kurale', family: 'Kurale', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'स्वागतम्' },
  { name: 'Matangi', family: 'Matangi', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'मातङ्गी कला' },
  { name: 'Anek Devanagari', family: 'Anek Devanagari', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'आधुनिक अक्षर' },
  { name: 'Inknut Antiqua', family: 'Inknut Antiqua', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'काव्य रचना' },
  { name: 'Eczar', family: 'Eczar', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'एकता शक्ति' },
  { name: 'Tiro Devanagari Hindi', family: 'Tiro Devanagari Hindi', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'साहित्य कला' },
  { name: 'Tiro Devanagari Marathi', family: 'Tiro Devanagari Marathi', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'शुभ संदेश' },
  { name: 'Tiro Devanagari Sanskrit', family: 'Tiro Devanagari Sanskrit', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'सत्यमेव जयते' },
  { name: 'Noto Serif Devanagari', family: 'Noto Serif Devanagari', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'सुन्दर नेपाल' },
  { name: 'Noto Sans Devanagari', family: 'Noto Sans Devanagari', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'सफा अक्षर' },
  { name: 'IBM Plex Sans Devanagari', family: 'IBM Plex Sans Devanagari', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'सरल डिजाइन' },
  { name: 'Mukta', family: 'Mukta', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'मुक्त आकाश' },
  { name: 'Hind', family: 'Hind', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'मीठो मुस्कान' },
  { name: 'Akshar', family: 'Akshar', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'अक्षर माला' },
  { name: 'Amiko', family: 'Amiko', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'प्यारो साथी' },
  { name: 'Annapurna SIL', family: 'Annapurna SIL', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'अन्नपूर्ण हिमाल' },
  { name: 'Arya', family: 'Arya', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'आर्यन शैली' },
  { name: 'Asar', family: 'Asar', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'असर डिजाइन' },
  { name: 'Biryani', family: 'Biryani', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'स्वादिष्ट खाना' },
  { name: 'Cambay', family: 'Cambay', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'सौन्दर्य शिल्प' },
  { name: 'Glegoo', family: 'Glegoo', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'खुशीको पल' },
  { name: 'Halant', family: 'Halant', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'प्रकृति प्रेम' },
  { name: 'Jaldi', family: 'Jaldi', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'छिटो छरितो' },
  { name: 'Kadwa', family: 'Kadwa', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'शुभ प्रभात' },
  { name: 'Karma', family: 'Karma', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'कर्म र धर्म' },
  { name: 'Khula', family: 'Khula', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'खुला आकाश' },
  { name: 'Kripa', family: 'Kripa', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'कृपा दृष्टि' },
  { name: 'Martel', family: 'Martel', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'किताब र ज्ञान' },
  { name: 'Martel Sans', family: 'Martel Sans', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'सुन्दर वाक्य' },
  { name: 'Palanquin', family: 'Palanquin', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'प्यारो घर' },
  { name: 'Palanquin Dark', family: 'Palanquin Dark', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'गाढा शीर्षक' },
  { name: 'Pragati Narrow', family: 'Pragati Narrow', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'प्रगति पथ' },
  { name: 'Rhodium Libre', family: 'Rhodium Libre', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'उत्कृष्ट कला' },
  { name: 'Sahitya', family: 'Sahitya', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'साहित्य प्रेम' },
  { name: 'Sarala', family: 'Sarala', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'सरल जीवन' },
  { name: 'Sarpanch', family: 'Sarpanch', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'अनोखा स्टिकर' },
  { name: 'Sumana', family: 'Sumana', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'सुमना फूल' },
  { name: 'Sura', family: 'Sura', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'सुर र ताल' },
  { name: 'Vesper Libre', family: 'Vesper Libre', category: 'devanagari', fallback: 'serif', sampleDevanagari: 'सन्ध्या वन्दन' },
  { name: 'Yantramanav', family: 'Yantramanav', category: 'devanagari', fallback: 'sans-serif', sampleDevanagari: 'नयाँ युग' },

  // =========================================================================
  // --- Cursive, Calligraphy & Handwriting Fonts (58) ---
  // =========================================================================
  { name: 'Great Vibes', family: 'Great Vibes', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Elegance & Love' },
  { name: 'Pacifico', family: 'Pacifico', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Sweet & Crafty' },
  { name: 'Sacramento', family: 'Sacramento', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Delicate Script' },
  { name: 'Satisfy', family: 'Satisfy', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Artisan Vibes' },
  { name: 'Caveat', family: 'Caveat', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Handwritten Note' },
  { name: 'Caveat Brush', family: 'Caveat Brush', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Bold Brush Note' },
  { name: 'Dancing Script', family: 'Dancing Script', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Joyful & Bubbly' },
  { name: 'Shadows Into Light', family: 'Shadows Into Light', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Casual Chalk' },
  { name: 'Architects Daughter', family: 'Architects Daughter', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Blueprint Sketch' },
  { name: 'Kaushan Script', family: 'Kaushan Script', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Brush Calligraphy' },
  { name: 'Patrick Hand', family: 'Patrick Hand', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Cute Sticker Font' },
  { name: 'Indie Flower', family: 'Indie Flower', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Playful Flowers' },
  { name: 'Alex Brush', family: 'Alex Brush', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Wedding Romance' },
  { name: 'Allura', family: 'Allura', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Graceful Flow' },
  { name: 'Bad Script', family: 'Bad Script', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Notebook Diary' },
  { name: 'Cookie', family: 'Cookie', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Vintage 50s Script' },
  { name: 'Courgette', family: 'Courgette', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Stylish Swashes' },
  { name: 'Damion', family: 'Damion', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Retro Brush Pen' },
  { name: 'Gloria Hallelujah', family: 'Gloria Hallelujah', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Marker Pen Fun' },
  { name: 'Grand Hotel', family: 'Grand Hotel', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Bakery Signboard' },
  { name: 'Homemade Apple', family: 'Homemade Apple', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Pencil Cursive' },
  { name: 'Italianno', family: 'Italianno', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Italian Ribbon' },
  { name: 'Marck Script', family: 'Marck Script', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Fountain Ink' },
  { name: 'Monsieur La Doulaise', family: 'Monsieur La Doulaise', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Royal Monogram' },
  { name: 'Mr De Haviland', family: 'Mr De Haviland', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Victorian Letter' },
  { name: 'Niconne', family: 'Niconne', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Smooth Ribbon' },
  { name: 'Parisienne', family: 'Parisienne', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Paris Romance' },
  { name: 'Pinyon Script', family: 'Pinyon Script', category: 'handwriting', fallback: 'cursive', sampleLatin: 'High Society' },
  { name: 'Playball', family: 'Playball', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Varsity Script' },
  { name: 'Reenie Beanie', family: 'Reenie Beanie', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Ballpoint Pen' },
  { name: 'Rochester', family: 'Rochester', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Formal Victorian' },
  { name: 'Tangerine', family: 'Tangerine', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Tall Calligraphy' },
  { name: 'Yellowtail', family: 'Yellowtail', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Neon Diner Script' },
  { name: 'Gochi Hand', family: 'Gochi Hand', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Comic Marker' },
  { name: 'Permanent Marker', family: 'Permanent Marker', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Sharpie Bold' },
  { name: 'Handlee', family: 'Handlee', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Warm Journal' },
  { name: 'Leckerli One', family: 'Leckerli One', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Sweet Brush' },
  { name: 'Amatic SC', family: 'Amatic SC', category: 'handwriting', fallback: 'cursive', sampleLatin: 'QUIRKY TALL' },
  { name: 'Zeyada', family: 'Zeyada', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Whisper Script' },
  { name: 'Ephesis', family: 'Ephesis', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Wedding Card' },
  { name: 'Rancho', family: 'Rancho', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Western Brush' },
  { name: 'Quintessential', family: 'Quintessential', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Fairy Tale' },
  { name: 'Delius', family: 'Delius', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Cute Print' },
  { name: 'Delius Swash Caps', family: 'Delius Swash Caps', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Whimsy Caps' },
  { name: 'Over the Rainbow', family: 'Over the Rainbow', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Sunny Note' },
  { name: 'Beau Rivage', family: 'Beau Rivage', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Luxury Script' },
  { name: 'Festive', family: 'Festive', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Holiday Joy' },
  { name: 'Princess Sofia', family: 'Princess Sofia', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Charming Swirl' },
  { name: 'Comic Neue', family: 'Comic Neue', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Friendly Comic' },
  { name: 'Hachi Maru Pop', family: 'Hachi Maru Pop', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Kawaii Round' },
  { name: 'Annie Use Your Telescope', family: 'Annie Use Your Telescope', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Doodle Note' },
  { name: 'Just Another Hand', family: 'Just Another Hand', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Skinny Marker' },
  { name: 'Just Me Again Down Here', family: 'Just Me Again Down Here', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Notebook Pen' },
  { name: 'Mr Bedfort', family: 'Mr Bedfort', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Vintage Signature' },
  { name: 'Mrs Sheppards', family: 'Mrs Sheppards', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Classic Sign' },
  { name: 'Bonbon', family: 'Bonbon', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Candy Letters' },
  { name: 'Oregano', family: 'Oregano', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Playful Italic' },
  { name: 'Short Stack', family: 'Short Stack', category: 'handwriting', fallback: 'cursive', sampleLatin: 'Chunky Kid Print' },

  // =========================================================================
  // --- Bold & Stylish Display / Sticker Fonts (42) ---
  // =========================================================================
  { name: 'Fredoka', family: 'Fredoka', category: 'display', fallback: 'sans-serif', sampleLatin: 'Bubbly Sticker' },
  { name: 'Bebas Neue', family: 'Bebas Neue', category: 'display', fallback: 'sans-serif', sampleLatin: 'BOLD CRICUT CUT' },
  { name: 'Oswald', family: 'Oswald', category: 'display', fallback: 'sans-serif', sampleLatin: 'STOUT POSTER' },
  { name: 'Anton', family: 'Anton', category: 'display', fallback: 'sans-serif', sampleLatin: 'HEAVY IMPACT' },
  { name: 'Lobster', family: 'Lobster', category: 'display', fallback: 'cursive', sampleLatin: 'Lobster Sticker' },
  { name: 'Lobster Two', family: 'Lobster Two', category: 'display', fallback: 'cursive', sampleLatin: 'Retro Bistro' },
  { name: 'Righteous', family: 'Righteous', category: 'display', fallback: 'sans-serif', sampleLatin: 'Retro Wave 80s' },
  { name: 'Spicy Rice', family: 'Spicy Rice', category: 'display', fallback: 'cursive', sampleLatin: 'Carnival Fiesta' },
  { name: 'Alfa Slab One', family: 'Alfa Slab One', category: 'display', fallback: 'serif', sampleLatin: 'THICK SLAB CUT' },
  { name: 'Abril Fatface', family: 'Abril Fatface', category: 'display', fallback: 'serif', sampleLatin: 'Fashion Headline' },
  { name: 'Creepster', family: 'Creepster', category: 'display', fallback: 'cursive', sampleLatin: 'Spooky Halloween' },
  { name: 'Syncopate', family: 'Syncopate', category: 'display', fallback: 'sans-serif', sampleLatin: 'WIDE TECHNO' },
  { name: 'Press Start 2P', family: 'Press Start 2P', category: 'display', fallback: 'monospace', sampleLatin: '8-BIT RETRO' },
  { name: 'Luckiest Guy', family: 'Luckiest Guy', category: 'display', fallback: 'sans-serif', sampleLatin: 'COMIC BOOM' },
  { name: 'Bungee', family: 'Bungee', category: 'display', fallback: 'sans-serif', sampleLatin: 'SIGN BLOCK' },
  { name: 'Bangers', family: 'Bangers', category: 'display', fallback: 'cursive', sampleLatin: 'POW! BANG!' },
  { name: 'Changa One', family: 'Changa One', category: 'display', fallback: 'sans-serif', sampleLatin: 'HEAVY TITLE' },
  { name: 'Lilita One', family: 'Lilita One', category: 'display', fallback: 'sans-serif', sampleLatin: 'Fat & Cute' },
  { name: 'Rowdies', family: 'Rowdies', category: 'display', fallback: 'sans-serif', sampleLatin: 'Chunky Pop' },
  { name: 'Patua One', family: 'Patua One', category: 'display', fallback: 'serif', sampleLatin: 'Friendly Slab' },
  { name: 'Black Ops One', family: 'Black Ops One', category: 'display', fallback: 'sans-serif', sampleLatin: 'STENCIL CUT' },
  { name: 'Chango', family: 'Chango', category: 'display', fallback: 'sans-serif', sampleLatin: 'BIG BUBBLE' },
  { name: 'Limelight', family: 'Limelight', category: 'display', fallback: 'sans-serif', sampleLatin: 'ART DECO' },
  { name: 'Boogaloo', family: 'Boogaloo', category: 'display', fallback: 'cursive', sampleLatin: 'Groovy Fun' },
  { name: 'Corben', family: 'Corben', category: 'display', fallback: 'serif', sampleLatin: 'Retro Curves' },
  { name: 'Fredericka the Great', family: 'Fredericka the Great', category: 'display', fallback: 'serif', sampleLatin: 'Chalk Sketch' },
  { name: 'Baloo Bhaijaan 2', family: 'Baloo Bhaijaan 2', category: 'display', fallback: 'sans-serif', sampleLatin: 'Round & Happy' },
  { name: 'Baloo Tamma 2', family: 'Baloo Tamma 2', category: 'display', fallback: 'sans-serif', sampleLatin: 'Soft Bold' },
  { name: 'Chelsea Market', family: 'Chelsea Market', category: 'display', fallback: 'cursive', sampleLatin: 'Market Sign' },
  { name: 'Goldman', family: 'Goldman', category: 'display', fallback: 'sans-serif', sampleLatin: 'CYBER BOLD' },
  { name: 'Gravitas One', family: 'Gravitas One', category: 'display', fallback: 'serif', sampleLatin: 'Heavy Deco' },
  { name: 'Aboreto', family: 'Aboreto', category: 'display', fallback: 'sans-serif', sampleLatin: 'LUXURY LINE' },
  { name: 'Mountains of Christmas', family: 'Mountains of Christmas', category: 'display', fallback: 'cursive', sampleLatin: 'Merry & Bright' },
  { name: 'UnifrakturMaguntia', family: 'UnifrakturMaguntia', category: 'display', fallback: 'serif', sampleLatin: 'Gothic Black' },
  { name: 'Germania One', family: 'Germania One', category: 'display', fallback: 'serif', sampleLatin: 'Medieval Cut' },
  { name: 'Aladin', family: 'Aladin', category: 'display', fallback: 'cursive', sampleLatin: 'Magic Lamp' },
  { name: 'Margarine', family: 'Margarine', category: 'display', fallback: 'cursive', sampleLatin: 'Bouncy Pop' },
  { name: 'Londrina Outline', family: 'Londrina Outline', category: 'display', fallback: 'sans-serif', sampleLatin: 'OUTLINE ART' },
  { name: 'Ribeye', family: 'Ribeye', category: 'display', fallback: 'serif', sampleLatin: 'Funky Vintage' },
  { name: 'Comfortaa', family: 'Comfortaa', category: 'display', fallback: 'sans-serif', sampleLatin: 'Smooth Bubbles' },
  { name: 'Megrim', family: 'Megrim', category: 'display', fallback: 'sans-serif', sampleLatin: 'GEO THIN' },
  { name: 'Pompiere', family: 'Pompiere', category: 'display', fallback: 'cursive', sampleLatin: 'Tall Whimsy' },

  // =========================================================================
  // --- Elegant Serif Fonts (26) ---
  // =========================================================================
  { name: 'Playfair Display', family: 'Playfair Display', category: 'serif', fallback: 'serif', sampleLatin: 'Editorial Classic' },
  { name: 'Cinzel', family: 'Cinzel', category: 'serif', fallback: 'serif', sampleLatin: 'ANCIENT ROMAN' },
  { name: 'Cinzel Decorative', family: 'Cinzel Decorative', category: 'serif', fallback: 'serif', sampleLatin: 'Royal Crown' },
  { name: 'DM Serif Display', family: 'DM Serif Display', category: 'serif', fallback: 'serif', sampleLatin: 'Luxury Branding' },
  { name: 'DM Serif Text', family: 'DM Serif Text', category: 'serif', fallback: 'serif', sampleLatin: 'Crisp Invitation' },
  { name: 'Cormorant Garamond', family: 'Cormorant Garamond', category: 'serif', fallback: 'serif', sampleLatin: 'Graceful Elegance' },
  { name: 'Cormorant SC', family: 'Cormorant SC', category: 'serif', fallback: 'serif', sampleLatin: 'Small Caps' },
  { name: 'Lora', family: 'Lora', category: 'serif', fallback: 'serif', sampleLatin: 'Literary Harmony' },
  { name: 'Merriweather', family: 'Merriweather', category: 'serif', fallback: 'serif', sampleLatin: 'Warm Readable' },
  { name: 'Fraunces', family: 'Fraunces', category: 'serif', fallback: 'serif', sampleLatin: 'Soft Groovy Serif' },
  { name: 'Instrument Serif', family: 'Instrument Serif', category: 'serif', fallback: 'serif', sampleLatin: 'Modern Chic' },
  { name: 'Libre Baskerville', family: 'Libre Baskerville', category: 'serif', fallback: 'serif', sampleLatin: 'Classic Book' },
  { name: 'Libre Caslon Text', family: 'Libre Caslon Text', category: 'serif', fallback: 'serif', sampleLatin: 'Timeless Print' },
  { name: 'EB Garamond', family: 'EB Garamond', category: 'serif', fallback: 'serif', sampleLatin: 'Fine Poetry' },
  { name: 'Roboto Slab', family: 'Roboto Slab', category: 'serif', fallback: 'serif', sampleLatin: 'Clean Slab' },
  { name: 'Bree Serif', family: 'Bree Serif', category: 'serif', fallback: 'serif', sampleLatin: 'Friendly Upright' },
  { name: 'Bitter', family: 'Bitter', category: 'serif', fallback: 'serif', sampleLatin: 'Modern Slab' },
  { name: 'PT Serif', family: 'PT Serif', category: 'serif', fallback: 'serif', sampleLatin: 'Balanced Print' },
  { name: 'Noto Serif', family: 'Noto Serif', category: 'serif', fallback: 'serif', sampleLatin: 'Universal Serif' },
  { name: 'Noto Serif Display', family: 'Noto Serif Display', category: 'serif', fallback: 'serif', sampleLatin: 'High Contrast' },
  { name: 'Source Serif 4', family: 'Source Serif 4', category: 'serif', fallback: 'serif', sampleLatin: 'Sharp Editorial' },
  { name: 'Newsreader', family: 'Newsreader', category: 'serif', fallback: 'serif', sampleLatin: 'Magazine Style' },
  { name: 'Gilda Display', family: 'Gilda Display', category: 'serif', fallback: 'serif', sampleLatin: 'Refined Hairline' },
  { name: 'GFS Didot', family: 'GFS Didot', category: 'serif', fallback: 'serif', sampleLatin: 'Haute Couture' },
  { name: 'Cantata One', family: 'Cantata One', category: 'serif', fallback: 'serif', sampleLatin: 'Bold Headline' },
  { name: 'Mate', family: 'Mate', category: 'serif', fallback: 'serif', sampleLatin: 'Vintage Serif' },

  // =========================================================================
  // --- Clean Sans-Serif Fonts (25) ---
  // =========================================================================
  { name: 'Montserrat', family: 'Montserrat', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Modern Geometric' },
  { name: 'Inter', family: 'Inter', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Clean Screen Text' },
  { name: 'Outfit', family: 'Outfit', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Minimal Studio' },
  { name: 'Raleway', family: 'Raleway', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Thin Architectural' },
  { name: 'Quicksand', family: 'Quicksand', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Rounded Geometric' },
  { name: 'Roboto', family: 'Roboto', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Clear Neutral' },
  { name: 'Open Sans', family: 'Open Sans', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Friendly Everyday' },
  { name: 'Lato', family: 'Lato', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Warm Humanist' },
  { name: 'Nunito', family: 'Nunito', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Soft Rounded' },
  { name: 'Nunito Sans', family: 'Nunito Sans', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Balanced Clean' },
  { name: 'DM Sans', family: 'DM Sans', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Crisp Minimal' },
  { name: 'Plus Jakarta Sans', family: 'Plus Jakarta Sans', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Fresh Modern' },
  { name: 'Manrope', family: 'Manrope', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Smooth Geometric' },
  { name: 'Rubik', family: 'Rubik', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Soft Corners' },
  { name: 'Figtree', family: 'Figtree', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Clean & Friendly' },
  { name: 'Urbanist', family: 'Urbanist', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Sleek Contemporary' },
  { name: 'Jost', family: 'Jost', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Futura Inspired' },
  { name: 'Asap', family: 'Asap', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Compact Clarity' },
  { name: 'Kanit', family: 'Kanit', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Bold Tech Label' },
  { name: 'Fjalla One', family: 'Fjalla One', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'TALL CONDENSED' },
  { name: 'Roboto Condensed', family: 'Roboto Condensed', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Narrow Label' },
  { name: 'Unbounded', family: 'Unbounded', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'WIDE MODERN' },
  { name: 'Antonio', family: 'Antonio', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'POSTER NARROW' },
  { name: 'Changa', family: 'Changa', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Square Display' },
  { name: 'Sofia Sans', family: 'Sofia Sans', category: 'sans-serif', fallback: 'sans-serif', sampleLatin: 'Neat Geometric' },
];

const loadedFonts = new Set<string>();
let catalogPreloaded = false;

/**
 * Preloads Google Font stylesheets in small batches of 16 families using default
 * regular weights (so 400-only display/handwriting fonts never cause HTTP 400
 * batch rejections).
 */
export function preloadFontCatalog(): void {
  if (catalogPreloaded || typeof document === 'undefined') return;
  catalogPreloaded = true;

  const batchSize = 16;
  const loadBatches = (list: FontItem[], keyPrefix: string) => {
    for (let i = 0; i < list.length; i += batchSize) {
      const chunk = list.slice(i, i + batchSize);
      const families = chunk
        .map((f) => `family=${encodeURIComponent(f.family.replace(/['"]/g, '')).replace(/%20/g, '+')}`)
        .join('&');
      const linkId = `gf-batch-${keyPrefix}-${i}`;
      if (!document.getElementById(linkId)) {
        const link = document.createElement('link');
        link.id = linkId;
        link.rel = 'stylesheet';
        link.href = `https://fonts.googleapis.com/css2?${families}&display=swap`;
        document.head.appendChild(link);
      }
    }
  };

  // Load Devanagari batches first for instant Hindi/Nepali rendering
  const devanagariFonts = GOOGLE_FONTS.filter((f) => f.category === 'devanagari');
  const otherFonts = GOOGLE_FONTS.filter((f) => f.category !== 'devanagari');

  loadBatches(devanagariFonts, 'dev');
  loadBatches(otherFonts, 'lat');
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    preloadFontCatalog();
  } else {
    window.addEventListener('DOMContentLoaded', preloadFontCatalog);
  }
}

/**
 * Loads a single Google Font (used when applying a font or loading a custom
 * font name typed by the user). Safely loads regular weight so 400-only fonts
 * never fail with HTTP 400.
 */
export async function loadGoogleFont(fontFamily: string): Promise<void> {
  const cleanName = fontFamily.replace(/['"]/g, '').trim();
  if (!cleanName) return Promise.resolve();

  if (loadedFonts.has(cleanName)) {
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const linkId = `google-font-${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      const encoded = encodeURIComponent(cleanName).replace(/%20/g, '+');
      link.href = `https://fonts.googleapis.com/css2?family=${encoded}&display=swap`;
      document.head.appendChild(link);
    }

    const checkTimeout = setTimeout(() => {
      loadedFonts.add(cleanName);
      resolve();
    }, 2500);

    document.fonts
      .load(`1em "${cleanName}"`)
      .then(() => {
        clearTimeout(checkTimeout);
        loadedFonts.add(cleanName);
        resolve();
      })
      .catch(() => {
        clearTimeout(checkTimeout);
        resolve();
      });
  });
}
