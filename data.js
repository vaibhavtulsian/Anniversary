/**
 * 25 Years of Us — 25th Wedding Anniversary Invitation Website Data
 * Couple: Manish Tulsian & Suman Tulsian
 * Hashtag: #sumanish
 */

const INVITATION_DATA = {
  meta: {
    coupleNames: "Manish Tulsian & Suman Tulsian",
    shortNames: "Manish & Suman",
    initials: "M & S",
    hashtag: "#sumanish",
    anniversaryMilestone: "25 Years of Love, Laughter & Family",
    subtitle: "Silver Wedding Anniversary Celebration",
    weddingDate: "2002-02-22",
    day1Start: "2027-02-21T18:00:00+05:30",
    day2Muhurat: "2027-02-22T13:20:00+05:30",
    city: "Mandawa & Jhunjhunu, Rajasthan",
  },

  languages: {
    en: {
      langName: "English",
      envelope: {
        tapPrompt: "Tap the seal to open",
        buttonPrompt: "Open Invitation",
        skipPrompt: "Skip to celebration details",
        invitationHeading: "You Are Cordially Invited",
        subtext: "To celebrate 25 years of love, memories and togetherness"
      },
      hero: {
        badge: "25th Silver Wedding Anniversary",
        title: "25 Years of Us",
        couple: "Manish Tulsian & Suman Tulsian",
        dates: "Sunday 21 & Monday 22 February 2027",
        locations: "Mandawa & Jhunjhunu · Rajasthan",
        countdownTitle: "Celebration Begins In",
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds",
        muhuratBadge: "Auspicious Mangal Path Muhurat: 22 Feb at 1:20 PM IST",
        scrollPrompt: "Scroll down to walk through our 25-year journey",
        exploreStoryBtn: "Explore Our Story"
      },
      storyIntro: {
        kicker: "The Journey",
        title: "From Two Separate Beginnings to a Silver Milestone",
        description: "Before our wedding on 22nd February 2002, we were two worlds waiting to collide. Here is our story across 25 years — year by year, memory by memory."
      },
      chapters: [
        {
          id: 1,
          year: "1978 — 1999",
          title: "Before Us",
          quote: "“Manish always had a sparkle of mischief; Suman was thoughtful, warm, and gracious.”",
          quoter: "Family Elders",
          caption: "Two separate childhoods rooted in Rajasthan's warmth and traditions. Little did we know that destiny was already weaving our paths together.",
          photoCount: 2,
          layout: "split-portrait",
          photos: [
            { label: "Manish, childhood days in Rajasthan", shape: "4:5 Portrait", partner: "Manish" },
            { label: "Suman, school years & early memories", shape: "4:5 Portrait", partner: "Suman" }
          ]
        },
        {
          id: 2,
          year: "2001",
          title: "How We Met",
          quote: "“A shy conversation, sweet smiles, and an instant unspoken connection.”",
          quoter: "Family",
          caption: "A traditional family meeting in the breezy winter of 2001. Nervous glances over hot cups of chai, and an unspoken comfort that marked the beginning of forever.",
          photoCount: 1,
          layout: "single-landscape",
          photos: [
            { label: "First meeting place, winter 2001", shape: "16:9 Landscape" }
          ]
        },
        {
          id: 3,
          year: "Late 2001",
          title: "The Match & The Promise",
          quote: "“When the two families embraced, the whole home lit up in celebrations.”",
          quoter: "Family Elder",
          caption: "Traditions resonated and hearts aligned. With joyous smiles, silver shagun, and heartfelt blessings from elders, the sacred promise was sealed.",
          photoCount: 2,
          layout: "two-mixed",
          photos: [
            { label: "Roka & Engagement ceremony celebration", shape: "Landscape" },
            { label: "Family blessings & shagun exchange", shape: "Landscape" }
          ]
        },
        {
          id: 4,
          year: "22 February 2002",
          title: "The Wedding Day",
          quote: "“The celebration, music, and joy lasted until sunrise.”",
          quoter: "Close Friends",
          caption: "Under the sacred mandap amidst Vedic chants, holy vows, and blessings of our elders, we embarked on this beautiful lifelong journey together.",
          photoCount: 1,
          layout: "hero-landscape",
          photos: [
            { label: "Original Wedding Photo — 22 Feb 2002", shape: "3:2 Landscape" }
          ]
        },
        {
          id: 5,
          year: "2003",
          title: "Our First Home",
          quote: "“Few utensils, simple furniture, and limitless love and optimism.”",
          quoter: "Suman",
          caption: "Setting up our very first home. Managing budgets, learning to cook together, and transforming four walls into an abode of boundless laughter and warmth.",
          photoCount: 1,
          layout: "single-landscape",
          photos: [
            { label: "First home, morning balcony smiles", shape: "Landscape" }
          ]
        },
        {
          id: 6,
          year: "2004 — 2008",
          title: "New Arrivals & Growing Family",
          quote: "“The little feet and laughter that filled our home with endless light.”",
          quoter: "Manish",
          caption: "The birth of our children brought unmatched joy and purpose into our lives. Bedtime stories, school mornings, and a home bustling with vibrant life.",
          photoCount: 3,
          layout: "three-grid",
          photos: [
            { label: "First steps & joyful baby giggles", shape: "Square" },
            { label: "Little hands and festival smiles", shape: "Square" },
            { label: "Family portrait with the little ones", shape: "Square" }
          ]
        },
        {
          id: 7,
          year: "2010 — 2016",
          title: "Trips & Traditions",
          quote: "“Sunday breakfasts and holiday road trips were our favourite rituals.”",
          quoter: "The Children",
          caption: "Holiday road trips to the hills, festive Diwali courtyard lights, summer train journeys, and family celebrations that forged our cherished traditions.",
          photoCount: 3,
          layout: "mixed-shapes",
          photos: [
            { label: "Summer family holiday together", shape: "Landscape" },
            { label: "Diwali courtyard celebration", shape: "Portrait" },
            { label: "Annual family gathering", shape: "Landscape" }
          ]
        },
        {
          id: 8,
          year: "2017 — 2019",
          title: "Strength & Harmony",
          quote: "“Whenever life tested us, we held hands tighter and smiled through.”",
          quoter: "Family",
          caption: "Life brought its share of challenges and decisions, but standing side-by-side with unwavering faith and respect, every hurdle became a testament to our bond.",
          photoCount: 1,
          layout: "single-focus",
          photos: [
            { label: "Quiet evening walk, holding hands", shape: "Landscape" }
          ]
        },
        {
          id: 9,
          year: "2020 — 2025",
          title: "Milestones & New Horizons",
          quote: "“Watching the kids flourish, while rediscovering our own quiet moments together.”",
          quoter: "Family Friend",
          caption: "Graduations, new career heights, silver streaks in hair, and rediscovering peaceful morning teas for two. Watching our dreams blossom in the next generation.",
          photoCount: 2,
          layout: "two-mixed",
          photos: [
            { label: "Celebrating academic milestones", shape: "Landscape" },
            { label: "Silver anniversary preview vacation", shape: "Landscape" }
          ]
        },
        {
          id: 10,
          year: "2027",
          title: "Today: 25 Years of Grace",
          quote: "“A quarter-century together, and each day still feels like a blessing.”",
          quoter: "Manish & Suman",
          caption: "With immense gratitude to the Almighty, our elders, and our beloved family, we warmly invite you to Mandawa & Jhunjhunu to celebrate our Silver Jubilee!",
          photoCount: 1,
          layout: "hero-landscape",
          photos: [
            { label: "Recent Family Portrait — 25 Years Strong", shape: "3:2 Landscape" }
          ]
        }
      ],
      thenAndNow: {
        badge: "Quarter Century Glance",
        title: "Then & Now: 2002 vs 2027",
        description: "Slide across to witness 25 years of shared smiles, laughter, and ever-deepening love.",
        thenLabel: "22 Feb 2002 (Wedding Day)",
        nowLabel: "Feb 2027 (Silver Jubilee)"
      },
      celebration: {
        badge: "Celebration Details",
        title: "Two Days of Festivity & Blessings",
        description: "We have planned two distinct celebrations to cherish memories and seek sacred blessings with all our loved ones.",
        events: [
          {
            dayNumber: "Day 1",
            dateFormatted: "Sunday, 21 February 2027",
            title: "Silver Eve: Dinner & Musical Night",
            time: "6:00 PM onwards",
            venueName: "Aangan Resort, Mandawa",
            venueAddress: "Mukundgarh Road, Mandawa, Jhunjhunu District, Rajasthan 333704",
            dressCode: "Indo-Western / Festive Cocktail (Royal colors, elegant evening wear)",
            description: "Join us under the starlit Shekhawati skies for an evening filled with music, nostalgia, family dance performances, cocktails, and a lavish dinner party.",
            mapLink: "https://maps.google.com/?q=Aangan+Resort+Mandawa+Rajasthan",
            calTitle: "Manish & Suman Tulsian 25th Anniversary — Dinner Party",
            calDesc: "Day 1 Silver Wedding Anniversary Celebration Dinner at Aangan Resort, Mandawa.",
            calStart: "20270221T180000",
            calEnd: "20270221T233000"
          },
          {
            dayNumber: "Day 2",
            dateFormatted: "Monday, 22 February 2027",
            title: "Auspicious Mangal Path & Blessings",
            time: "1:30 PM onwards",
            venueName: "Manglam Residency",
            venueAddress: "",
            dressCode: "Traditional Indian / Ethnic Elegance (Kurta Pyjama, Sarees, Poshaks)",
            description: "On our exact 25th anniversary date, we seek divine blessings with a sacred Mangal Path recited at the auspicious muhurat of 1:20 PM, followed by traditional Mahaprasad lunch.",
            mapLink: "https://maps.google.com/?q=Manglam+Residency+Agarsan+Circle+Jhunjhunu+333001",
            calTitle: "Manish & Suman Tulsian 25th Anniversary — Mangal Path",
            calDesc: "Day 2 Auspicious Mangal Path & Lunch at Manglam Residency, Jhunjhunu.",
            calStart: "20270222T132000",
            calEnd: "20270222T173000"
          }
        ]
      },
      wishes: {
        badge: "Blessings & Memories",
        title: "Wishes Wall",
        description: "Leave a warm memory, blessing, or loving wish for Manish & Suman to cherish forever.",
        namePlaceholder: "Your Name / Family",
        relationPlaceholder: "Your Relation (e.g. Niece, Brother, Friend)",
        messagePlaceholder: "Write your heartfelt blessing here...",
        sendBtn: "Post Blessing",
        moderationNotice: "All messages are lovingly verified to keep this space warm and spam-free.",
        preloaded: [
          { name: "The Tulsian Family", relation: "Family", message: "25 glorious years of love, togetherness, and warmth. Wishing Manish Bhaiya and Suman Bhabhi a very Happy 25th Silver Jubilee!", date: "Nov 2026" },
          { name: "Aman & Rhea", relation: "Children", message: "25 years of showing us what unconditional partnership, love, and patience look like. We love you both so much!", date: "Nov 2026" },
          { name: "Verma Family", relation: "Friends", message: "Wishing you both a wonderful 25th anniversary and a lifetime of continued happiness, health, and joy!", date: "Nov 2026" }
        ]
      },
      gallery: {
        badge: "Memories Across 25 Years",
        title: "Photo Keepsake Gallery",
        description: "A preview of candid memories across two and a half decades. Click any frame to inspect.",
        lightboxClose: "Close Lightbox",
        lightboxPrev: "Previous",
        lightboxNext: "Next"
      },
      footer: {
        quote: "“A great marriage is not when the 'perfect couple' comes together. It is when an imperfect couple learns to enjoy their differences.”",
        author: "Dave Meurer",
        coupleSignoff: "With heartfelt love & gratitude, Manish & Suman Tulsian",
        shareHeading: "Share the Invitation",
        whatsappShareBtn: "Share on WhatsApp",
        copyLinkBtn: "Copy Invitation Link",
        copiedNotice: "Link copied to clipboard!",
        backToSealBtn: "Re-seal Envelope"
      }
    },

    hi: {
      langName: "हिन्दी",
      envelope: {
        tapPrompt: "निमंत्रण पत्र खोलने के लिए सील पर स्पर्श करें",
        buttonPrompt: "निमंत्रण पत्र खोलें",
        skipPrompt: "सीधे कार्यक्रम विवरण पर जाएं",
        invitationHeading: "आप सपरिवार सादर आमंत्रित हैं",
        subtext: "वैवाहिक जीवन के 25 स्वर्णिम वर्ष एवं रजत जयंती महोत्सव में"
      },
      hero: {
        badge: "विवाह की 25वीं रजत जयंती",
        title: "हमारे 25 वर्ष",
        couple: "मनीष तुलस्यान एवं सुमन तुलस्यान",
        dates: "रविवार 21 एवं सोमवार 22 फरवरी 2027",
        locations: "मंडावा एवं झुंझुनूं · राजस्थान",
        countdownTitle: "समारोह प्रारंभ होने में शेष",
        days: "दिन",
        hours: "घंटे",
        minutes: "मिनट",
        seconds: "सेकंड",
        muhuratBadge: "शुभ मंगल पाठ मुहूर्त: 22 फरवरी दोपहर 1:20 बजे (IST)",
        scrollPrompt: "हमारे 25 वर्षों के सफर को देखने के लिए नीचे स्क्रॉल करें",
        exploreStoryBtn: "हमारी जीवन यात्रा"
      },
      storyIntro: {
        kicker: "सफर की कहानी",
        title: "दो अलग बचपन से 25 साल के अटूट रिश्ते तक",
        description: "22 फरवरी 2002 को विवाह के पावन बंधन में बंधने से लेकर आज तक का यह सफर प्रेम, समझ और परिवार के अटूट विश्वास की गाथा है।"
      },
      chapters: [
        {
          id: 1,
          year: "1978 — 1999",
          title: "हमसे पहले का बचपन",
          quote: "“मनीष की आंखों में हमेशा नटखटपन था, और सुमन सादगी और संस्कारों की मूरत थी।”",
          quoter: "परिवार के वरिष्ठ",
          caption: "राजस्थान की पावन धरा पर बीता सादगीपूर्ण बचपन। किसे पता था कि विधाता चुपके से दोनों के भाग्य को एक साथ जोड़ रहा था।",
          photoCount: 2,
          layout: "split-portrait",
          photos: [
            { label: "मनीष का बचपन, राजस्थान", shape: "4:5 पोर्ट्रेट", partner: "मनीष" },
            { label: "सुमन का बचपन, प्रारंभिक स्मृतियां", shape: "4:5 पोर्ट्रेट", partner: "सुमन" }
          ]
        },
        {
          id: 2,
          year: "2001",
          title: "पहली मुलाकात",
          quote: "“चाय की चुस्कियों के बीच हल्की हिचकिचाहट और एक जीवन भर का भरोसा।”",
          quoter: "परिवार",
          caption: "2001 की सर्दियों में दोनों परिवारों का मिलन। पहली नजर की झिझक और एक ऐसी मुस्कान जिसने जीवन भर का संबल दे दिया।",
          photoCount: 1,
          layout: "single-landscape",
          photos: [
            { label: "पहली मुलाकात की यादगार जगह, 2001", shape: "16:9 लैंडस्केप" }
          ]
        },
        {
          id: 3,
          year: "2001 का अंत",
          title: "रिश्ता पक्का & शगुन",
          quote: "“जब दोनों परिवार गले मिले, तो घर खुशियों और मिठाई से महक उठा।”",
          quoter: "परिवार के बड़े",
          caption: "संस्कार और रस्मों के संगम से रिश्ता तय हुआ। चांदी के सिक्के, तिलक और बड़ों के मंगलमय आशीर्वाद से जीवन का नया अध्याय शुरू हुआ।",
          photoCount: 2,
          layout: "two-mixed",
          photos: [
            { label: "सगाई व रोका समारोह", shape: "लैंडस्केप" },
            { label: "परिवार का आशीर्वाद व शगुन", shape: "लैंडस्केप" }
          ]
        },
        {
          id: 4,
          year: "22 फरवरी 2002",
          title: "शुभ विवाह दिवस",
          quote: "“वह पावन अग्नि और सात फेरे, जिन्होंने दो आत्माओं को एक कर दिया।”",
          quoter: "घनिष्ठ मित्र",
          caption: "वैदिक मंत्रोच्चार, पवित्र फेरे और बड़ों के आशीर्वाद के साथ हमने एक-दूजे का हाथ थामा। आज से ठीक 25 साल पहले का वह पावन दिन।",
          photoCount: 1,
          layout: "hero-landscape",
          photos: [
            { label: "विवाह का मूल चित्र — 22 फरवरी 2002", shape: "3:2 लैंडस्केप" }
          ]
        },
        {
          id: 5,
          year: "2003",
          title: "हमारा पहला आशियाना",
          quote: "“हमारे पास दो थालियां थीं और असीम उम्मीदें व प्रेम।”",
          quoter: "सुमन",
          caption: "एक छोटा सा प्यारा घर जहाँ हमने एक-दूसरे को समझना, मिलकर काम करना और दीवारों को प्यार से घर बनाना सीखा।",
          photoCount: 1,
          layout: "single-landscape",
          photos: [
            { label: "पहला छोटा घर, सुबह की बालकनी", shape: "लैंडस्केप" }
          ]
        },
        {
          id: 6,
          year: "2004 — 2008",
          title: "नन्हीं खुशियों का आगमन",
          quote: "“बच्चों की हंसी ने हमारे जीवन को नए रंगों से भर दिया।”",
          quoter: "मनीष",
          caption: "बच्चों के आगमन ने हमारे संसार को पूर्णता प्रदान की। नन्हें कदमों की थाप, स्कूल की सुबहें और अपार खुशियां।",
          photoCount: 3,
          layout: "three-grid",
          photos: [
            { label: "नन्हें कदमों की शुरुआत", shape: "स्क्वायर" },
            { label: "उत्सवों की बाल मुस्कान", shape: "स्क्वायर" },
            { label: "पारिवारिक छायाचित्र", shape: "स्क्वायर" }
          ]
        },
        {
          id: 7,
          year: "2010 — 2016",
          title: "सफर और पारिवारिक परंपराएं",
          quote: "“रविवार की सुबहें और पारिवारिक यात्राएं हमारी सबसे अनमोल धरोहर हैं।”",
          quoter: "बच्चे",
          caption: "पारिवारिक छुट्टियां, दिवाली पर दीपों की जगमगाहट, और अपनों के साथ मनाए गए त्योहार जो हमारी पहचान बन गए।",
          photoCount: 3,
          layout: "mixed-shapes",
          photos: [
            { label: "पारिवारिक अवकाश यात्रा", shape: "लैंडस्केप" },
            { label: "आंगन में दिवाली उत्सव", shape: "पोर्ट्रेट" },
            { label: "वार्षिक पारिवारिक मिलन", shape: "लैंडस्केप" }
          ]
        },
        {
          id: 8,
          year: "2017 — 2019",
          title: "संबल और अटूट विश्वास",
          quote: "“जब भी जिंदगी ने परीक्षा ली, हमने एक-दूसरे का हाथ और मजबूती से थाम लिया।”",
          quoter: "परिवार",
          caption: "जिंदगी में कुछ चुनौतियां भी आईं, लेकिन परस्पर सम्मान और अटूट विश्वास ने हर बाधा को हमारे रिश्ते की ताकत बना दिया।",
          photoCount: 1,
          layout: "single-focus",
          photos: [
            { label: "हाथों में हाथ डाले शांत संध्या वॉक", shape: "लैंडस्केप" }
          ]
        },
        {
          id: 9,
          year: "2020 — 2025",
          title: "नई उड़ान और नए मुकाम",
          quote: "“बच्चों को आत्मनिर्भर बनते देखना और अपने 25 वर्षों के सफर पर गर्व करना।”",
          quoter: "पारिवारिक मित्र",
          caption: "बच्चों की सफलताएं, दीक्षांत समारोह और बालों में चांदी की चमक। जीवन के इस खूबसूरत पड़ाव पर एक-दूसरे का साथ और गहरा हुआ।",
          photoCount: 2,
          layout: "two-mixed",
          photos: [
            { label: "शैक्षणिक सफलता का गौरव", shape: "लैंडस्केप" },
            { label: "रजत जयंती पूर्व यात्रा", shape: "लैंडस्केप" }
          ]
        },
        {
          id: 10,
          year: "2027",
          title: "आज: 25 वर्ष का अटूट विश्वास",
          quote: "“पच्चीस वर्षों की इस खूबसूरत यात्रा के बाद भी, सबसे सुखद स्थान एक-दूसरे का साथ ही है।”",
          quoter: "मनीष एवं सुमन",
          caption: "ईश्वर एवं बड़े-बुजुर्गों के आशीर्वाद से हम अपने समस्त आत्मीय स्वजनों को मंडावा व झुंझुनूं में रजत जयंती महोत्सव हेतु सप्रेम आमंत्रित करते हैं।",
          photoCount: 1,
          layout: "hero-landscape",
          photos: [
            { label: "हालिया पारिवारिक चित्र — 25 वर्ष संपूर्ण", shape: "3:2 लैंडस्केप" }
          ]
        }
      ],
      thenAndNow: {
        badge: "एक चौथाई सदी का दृश्य",
        title: "तब और अब: 2002 बनाम 2027",
        description: "25 वर्षों के परिवर्तन, हंसी और प्रगाढ़ प्रेम को देखने के लिए स्लाइडर को आगे-पीछे करें।",
        thenLabel: "22 फरवरी 2002 (विवाह दिवस)",
        nowLabel: "फरवरी 2027 (रजत जयंती)"
      },
      celebration: {
        badge: "उत्सव का कार्यक्रम",
        title: "दो दिवसीय मंगलमय समारोह",
        description: "यादों को संजोने और ईश्वरीय आशीर्वाद प्राप्त करने के लिए दो विशेष आयोजनों की योजना बनाई गई है।",
        events: [
          {
            dayNumber: "प्रथम दिवस",
            dateFormatted: "रविवार, 21 फरवरी 2027",
            title: "रजत संध्या: संगीतमय प्रीतिभोज",
            time: "सायं 6:00 बजे से",
            venueName: "आंगन रिसॉर्ट, मंडावा",
            venueAddress: "मुकुंदगढ़ रोड, मंडावा, जिला झुंझुनूं, राजस्थान 333704",
            dressCode: "इंडो-वेस्टर्न / उत्सव परिधान (भव्य सायंकालीन परिधान)",
            description: "शेखावाटी के तारों भरे आसमान तले संगीत, पारिवारिक नृत्यों, मधुर यादों और भव्य राजस्थानी व बहुव्यंजन डिनर के साथ एक यादगार शाम।",
            mapLink: "https://maps.google.com/?q=Aangan+Resort+Mandawa+Rajasthan",
            calTitle: "मनीष एवं सुमन तुलस्यान 25वीं वर्षगांठ — संगीतमय डिनर",
            calDesc: "प्रथम दिवस: आंगन रिसॉर्ट, मंडावा में संगीतमय डिनर पार्टी।",
            calStart: "20270221T180000",
            calEnd: "20270221T233000"
          },
          {
            dayNumber: "द्वितीय दिवस",
            dateFormatted: "सोमवार, 22 फरवरी 2027",
            title: "शुभ मंगल पाठ एवं महाप्रसाद",
            time: "दोपहर 1:30 बजे से",
            venueName: "मंगलम रेजीडेंसी",
            venueAddress: "",
            dressCode: "पारंपरिक भारतीय परिधान (कुर्ता-पायजामा, साड़ियां, राजपूती पोशाक)",
            description: "विवाह की ठीक 25वीं वर्षगांठ पर दादी जी के पावन आशीर्वाद हेतु दोपहर 1:20 बजे शुभ मुहूर्त में मंगल पाठ एवं उसके उपरांत महाप्रसाद का आयोजन।",
            mapLink: "https://maps.google.com/?q=Manglam+Residency+Agarsan+Circle+Jhunjhunu+333001",
            calTitle: "मनीष एवं सुमन तुलस्यान 25वीं वर्षगांठ — मंगल पाठ",
            calDesc: "द्वितीय दिवस: मंगलम रेजीडेंसी, झुंझुनूं में मंगल पाठ एवं महाप्रसाद।",
            calStart: "20270222T132000",
            calEnd: "20270222T173000"
          }
        ]
      },
      wishes: {
        badge: "शुभकामनाएं व आशीर्वाद",
        title: "स्नेह संदेश दीवार",
        description: "मनीष एवं सुमन के 25 वर्षों के इस पावन अवसर पर अपना स्नेहिल संदेश व आशीर्वाद साझा करें।",
        namePlaceholder: "आपका नाम / परिवार",
        relationPlaceholder: "संबंध (उदा. भाई, मित्र, रिश्तेदार)",
        messagePlaceholder: "अपना मंगलकारी संदेश यहाँ लिखें...",
        sendBtn: "शुभकामना संदेश भेजें",
        moderationNotice: "सभी संदेश सप्रेम जांचे जाने के बाद दीवार पर प्रदर्शित किए जाते हैं।",
        preloaded: [
          { name: "तुलस्यान परिवार", relation: "परिवार", message: "25 वर्षों के इस खूबसूरत सफर में हमेशा प्यार और मिठास बिखेरने वाले भैया और भाभी को रजत जयंती की हार्दिक शुभकामनाएं!", date: "नवंबर 2026" },
          { name: "अमन एवं रिया", relation: "बच्चे", message: "प्यारे मम्मी-पापा, आप दोनों हमारे आदर्श हैं। 25वीं वर्षगांठ की बहुत-बहुत बधाई!", date: "नवंबर 2026" },
          { name: "वर्मा परिवार", relation: "मित्र", message: "मनीष और सुमन को 25वीं वर्षगांठ की हार्दिक बधाई एवं अगले 50 वर्षों के लिए अशेष मंगलकामनाएं!", date: "नवंबर 2026" }
        ]
      },
      gallery: {
        badge: "25 वर्षों की स्मृतियां",
        title: "छायाचित्र दीर्घा (फोटो गैलरी)",
        description: "ढाई दशकों की कुछ अनमोल झलकियां। बड़ा देखने के लिए किसी भी फ्रेम पर क्लिक करें।",
        lightboxClose: "बंद करें",
        lightboxPrev: "पिछला",
        lightboxNext: "अगला"
      },
      footer: {
        quote: "“एक सफल विवाह दो ऐसे लोगों का सफर है जो अपनी भिन्नताओं में भी एक-दूसरे की खुशियां तलाश लेते हैं।”",
        author: "सुविचार",
        coupleSignoff: "सप्रेम एवं ससम्मान, मनीष तुलस्यान एवं सुमन तुलस्यान",
        shareHeading: "निमंत्रण पत्र साझा करें",
        whatsappShareBtn: "व्हाट्सएप पर शेयर करें",
        copyLinkBtn: "लिंक कॉपी करें",
        copiedNotice: "लिंक कॉपी हो गया!",
        backToSealBtn: "लिफाफा पुनः बंद करें"
      }
    }
  }
};
