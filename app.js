const STORAGE_KEY = "terzi_atelier_v5_state";
const AI_KEY_STORAGE = "terzi_runtime_gemini_key";

const I18N = {
  en: {
    brand: "Terzi",
    pkBadge: "Pakistan Atelier",
    glBadge: "Global Atelier",
    sub: "Connected Multi-Agent Atelier OS",
    pkBtn: "Pakistan (PK)",
    glBtn: "Global Atelier",
    nav0: "Order Ledger",
    nav1: "1. VoiceMeasure",
    nav2: "2. StyleStudio AI",
    nav3: "3. CutCheck Vision",
    nav4: "4. QualityPass QC",
    bIntl: "Intl",
    bSpec: "Spec",
    bVision: "Vision",
    bAudit: "Audit",
    activePipe: "Active Pipeline Order",
    craftPk: "Craft Terms (PK)",
    craftGl: "Bespoke Terms",
    termsPk: ["Gala", "Daman", "Chaak", "Bazu", "Shalwar", "Katran", '44" Arz'],
    termsGl: ["Armscye", "Hemline", "Inseam", "Interfacing", "Lapel", '60" Bolt'],
    k1: "Active Orders",
    k2Pk: "Cloth + Katran Saved",
    k2Gl: "Fabric + Remnant Saved",
    k3: "Rework Prevented",
    k4: "Pending Balance Due",
    search: "Search client, ID, garment, or cloth...",
    newOrderBtn: "+ New Client Order",
    resetBtn: "↺ Reset Demo",
    allFilter: "All",
    colClient: "Client",
    colGarment: "Garment",
    colQuote: "Quote / Due",
    colStage: "Stage",
    colAction: "Action",
    duePrefix: "Due:",
    nextStage: "Next Stage →",
    speakFull: "🔊 Read Full Guide",
    stopAudio: "⏹ Stop Audio",
    uploadPhoto: "↑ Upload Photo",
    runAgent: "Run Gemini Agent",
    busyAgent: "Agent Working...",
    micOn: "🎙️ Speak Order",
    micOff: "⏹ Stop Mic",
    retClient: "Load Returning Client",
    copyWa: "💬 Copy WhatsApp Alert",
    copied: "✓ Copied!",
    markPaid: "Mark Balance Paid",
    deleteOrder: "Delete Order",
    openPipeline: "Open in Pipeline →",
    close: "Close",
    cancel: "Cancel",
    saveOrder: "Save Client Order",
    voiceTitle: "1. VoiceMeasure — Fit Memory & Intake",
    voiceSub: "Speak or type client order details; Terzi extracts measurements, quote, and fit history automatically.",
    styleTitle: "2. StyleStudio AI — Design & Spec Architect",
    styleSub: "Synced with active order specs. Upload a fabric photo and pick one of the 3 generated concepts to lock into the order.",
    cutTitlePk: "3. CutCheck Vision & Katran Scrap Monetizer",
    cutTitleGl: "3. CutCheck Vision & Remnant Offcut Monetizer",
    cutSub: "Auto-synced with active order measurements & selected StyleStudio spec to verify cutting grain and offcut value.",
    qcTitle: "4. QualityPass QC & WhatsApp Dispatch",
    qcSub: "Audit the stitched garment against recorded measurements and CutCheck handoff notes before client pickup.",
    dropClothHint: "Drag & drop or upload a cloth photo to inspect fabric & layout",
    dropGarmentHint: "Drag & drop or upload a finished garment photo for quality inspection",
    applySpec: "Lock Spec to Order",
    specApplied: "✓ Locked to Order",
    savedDelegated: "✓ Saved & Delegated",
    fitMem: "Fit Memory:",
    quoteLbl: "Quote:",
    savedLbl: "Saved",
    scrapPk: "Katran Scrap Monetizer",
    scrapGl: "Remnant Offcut Monetizer",
    profitLbl: "Profit",
    neckLbl: "Gala / Neck:",
    sleeveLbl: "Bazu / Sleeve:",
    hemLbl: "Daman / Hem:",
    neckLblGl: "Collar / Neckline:",
    sleeveLblGl: "Cuff / Sleeve:",
    hemLblGl: "Hemline / Vent:",
    scoreLbl: "Score:",
    seamsLbl: "Seams:",
    symLbl: "Symmetry:",
    cutAuditLbl: "CutCheck Audit:",
    markDelivered: "✓ Mark Delivered",
    stepperSub: "Connected Multi-Agent Workflow",
    lblStyleOcc: "Garment & Occasion",
    lblStyleNotes: "Fabric, Border & Client Notes",
    lblCutStyle: "Garment Style",
    lblCutWidth: "Cloth Width",
    lblCutLength: "Cloth Length",
    lblCutMeas: "Measurements & Spec Handoff",
    lblQcSelect: "Select Order for Final Audit",
    printBtn: "🖨️ Print",
    nextStyleBtn: "Next: StyleStudio →",
    nextCutBtn: "Next: CutCheck →",
    nextQcBtn: "Next: QualityPass →",
    chalkOverlayBtn: "📐 Toggle Chalk Alignment Overlay",
    statuses: {
      Intake: "Intake",
      "Cut Verified": "Cut Verified",
      Stitching: "Stitching",
      "QC Certified": "QC Certified",
      Delivered: "Delivered"
    },
    defVoicePk: "Client Sara Khan, phone 0300-7712345, 3-piece Khaddar suit, length 42, chest 20, waist 18, sleeve 21, boat gala, total 4800, advance 2000, deliver Monday.",
    defVoiceGl: "Client Julian Vance, +44 7700 900112, bespoke navy blazer, chest 40, waist 34, shoulder 18.5, sleeve 25, quote 450, deposit 200, ready Friday.",
    retVoicePk: "Returning client Ayesha Siddiqui, same measurements as last lawn suit except waist 19 inches (+0.5 looser), digital khaddar, total 4800, advance 2500, deliver Thursday.",
    retVoiceGl: "Returning client Eleanor Vance, same linen jacket except waist 31.5 inches, emerald linen, total 440, deposit 200, deliver Tuesday.",
    defCutStylePk: "3-Piece Embroidered Lawn Suit",
    defCutWPk: '44 inches (Arz)',
    defCutLPk: "2.5m Shirt + 2.25m Trouser",
    defCutMeasPk: "Length 43, Chest 20.5, Waist 18.5, Daman 23, Bazu 21",
    defCutStyleGl: "Bespoke Linen Two-Piece Suit",
    defCutWGl: '60 inches (Bolt)',
    defCutLGl: "3.5 Yards",
    defCutMeasGl: "Jacket 29, Chest 38, Waist 31, Armscye 17.5, Inseam 31",
    defStyleOccPk: "Festive Semi-Formal",
    defStyleNotesPk: "Emerald floral lawn with contrast gold border",
    defStyleOccGl: "Bespoke Cocktail & Resort",
    defStyleNotesGl: "Herringbone woven wool with contrast silk lapel trim"
  },
  ur: {
    brand: "ترزی",
    pkBadge: "پاکستان ایٹیلیئر",
    glBadge: "گلوبل ایٹیلیئر",
    sub: "ملٹی ایجنٹ اے آئی ٹیلرنگ سسٹم",
    pkBtn: "پاکستان (PK)",
    glBtn: "گلوبل ایٹیلیئر",
    nav0: "آرڈر کھاتہ",
    nav1: "۱۔ وائس ناپ",
    nav2: "۲۔ اسٹائل اسٹوڈیو",
    nav3: "۳۔ کٹ چیک وژن",
    nav4: "۴۔ کوالٹی پاس",
    bIntl: "عالمی",
    bSpec: "ڈیزائن",
    bVision: "وژن",
    bAudit: "آڈٹ",
    activePipe: "فعال آرڈر پائپ لائن",
    craftPk: "درزی اصطلاحات (پاکستان)",
    craftGl: "عالمی سلائی اصطلاحات",
    termsPk: ["گلا", "دامن", "چاک", "بازو", "شلوار", "کترن", "44 انچ عرض"],
    termsGl: ["آرم ہول", "گھیرا", "ان سیم", "بکرم", "کالر", "60 انچ بولٹ"],
    k1: "جاری آرڈرز",
    k2Pk: "کپڑے اور کترن بچت",
    k2Gl: "کپڑے اور بقایا بچت",
    k3: "خرابی سے بچاؤ",
    k4: "واجب الادا بقایا",
    search: "گاہک، آرڈر یا کپڑا تلاش کریں...",
    newOrderBtn: "+ نیا گاہک آرڈر",
    resetBtn: "↺ ڈیمو ری سیٹ",
    allFilter: "تمام",
    colClient: "گاہک",
    colGarment: "لباس",
    colQuote: "رقم / بقایا",
    colStage: "مرحلہ",
    colAction: "عمل",
    duePrefix: "بقایا:",
    nextStage: "اگلا مرحلہ ←",
    speakFull: "🔊 مکمل رہنمائی سنیں",
    stopAudio: "⏹ آڈیو روکیں",
    uploadPhoto: "↑ تصویر اپلوڈ کریں",
    runAgent: "جیمینائی ایجنٹ چلائیں",
    busyAgent: "اے آئی تجزیہ جاری ہے...",
    micOn: "🎙️ بول کر ناپ لکھیں",
    micOff: "⏹ مائیک بند کریں",
    retClient: "پرانا گاہک لوڈ کریں",
    copyWa: "💬 واٹس ایپ پیغام کاپی کریں",
    copied: "✓ کاپی ہو گیا!",
    markPaid: "بقایا ادا شدہ کریں",
    deleteOrder: "آرڈر حذف کریں",
    openPipeline: "پائپ لائن میں کھولیں ←",
    close: "بند کریں",
    cancel: "منسوخ",
    saveOrder: "آرڈر محفوظ کریں",
    voiceTitle: "۱۔ وائس ناپ — پرانا ریکارڈ اور اندراج",
    voiceSub: "گاہک کا آرڈر بولیں یا لکھیں؛ ترزی ناپ، رقم اور پرانا ریکارڈ خودکار طور پر ترتیب دیتا ہے۔",
    styleTitle: "۲۔ اسٹائل اسٹوڈیو اے آئی — ڈیزائن اور تفصیلات",
    styleSub: "فعال آرڈر کے مطابق ڈیزائن تجاویز تیار کریں اور بہترین ڈیزائن آرڈر میں لاک کریں۔",
    cutTitlePk: "۳۔ کٹ چیک وژن اور کترن منافع کیلکولیٹر",
    cutTitleGl: "۳۔ کٹ چیک وژن اور بقایا کپڑا کیلکولیٹر",
    cutSub: "آرڈر کے ناپ اور منتخب ڈیزائن کے مطابق کٹنگ اور کترن بچت کی تفصیل۔",
    qcTitle: "۴۔ کوالٹی پاس معائنہ اور واٹس ایپ پیغام",
    qcSub: "گاہک کو لباس دینے سے پہلے سلائی، توازن اور ناپ کی حتمی جانچ کریں۔",
    dropClothHint: "کپڑے کی تصویر یہاں ڈریگ کریں یا اپلوڈ کریں",
    dropGarmentHint: "تیار لباس کی تصویر یہاں ڈریگ کریں یا اپلوڈ کریں",
    applySpec: "ڈیزائن آرڈر میں لاک کریں",
    specApplied: "✓ آرڈر میں لاک ہو گیا",
    savedDelegated: "✓ محفوظ اور اگلے مرحلے کو منتقل",
    fitMem: "پرانا ناپ ریکارڈ:",
    quoteLbl: "کل رقم:",
    savedLbl: "بچت",
    scrapPk: "کترن منافع تجویز",
    scrapGl: "بقایا کپڑا تجویز",
    profitLbl: "منافع",
    neckLbl: "گلا / نیک لائن:",
    sleeveLbl: "بازو / آستین:",
    hemLbl: "دامن / گھیرا:",
    neckLblGl: "کالر / نیک لائن:",
    sleeveLblGl: "کف / آستین:",
    hemLblGl: "گھیرا:",
    scoreLbl: "معیار اسکور:",
    seamsLbl: "سلائی اور جوڑ:",
    symLbl: "توازن اور صفائی:",
    cutAuditLbl: "کٹ چیک تصدیق:",
    markDelivered: "✓ حوالے کر دیا گیا",
    stepperSub: "مربوط ملٹی ایجنٹ ورک فلو",
    lblStyleOcc: "لباس اور موقع",
    lblStyleNotes: "کپڑا، بارڈر اور گاہک کی ہدایات",
    lblCutStyle: "لباس کا انداز",
    lblCutWidth: "کپڑے کا عرض",
    lblCutLength: "کپڑے کی لمبائی",
    lblCutMeas: "ناپ اور ڈیزائن کی تفصیلات",
    lblQcSelect: "حتمی معائنے کے لیے آرڈر منتخب کریں",
    printBtn: "🖨️ پرنٹ کریں",
    nextStyleBtn: "اگلا: اسٹائل اسٹوڈیو ←",
    nextCutBtn: "اگلا: کٹ چیک ←",
    nextQcBtn: "اگلا: کوالٹی پاس ←",
    chalkOverlayBtn: "📐 چاک کٹنگ گائیڈ دکھائیں",
    statuses: {
      Intake: "ابتدائی اندراج",
      "Cut Verified": "کٹنگ تصدیق شدہ",
      Stitching: "سلائی جاری",
      "QC Certified": "کوالٹی پاس شدہ",
      Delivered: "حوالے کر دیا گیا"
    },
    defVoicePk: "گاہک سارہ خان، فون 0300-7712345، تھری پیس کھدر سوٹ، لمبائی 42، چھاتی 20، کمر 18، بازو 21، بوٹ گلا، کل رقم 4800، ایڈوانس 2000، پیر کو ڈیلیوری۔",
    defVoiceGl: "Client Julian Vance, +44 7700 900112, bespoke navy blazer, chest 40, waist 34, shoulder 18.5, sleeve 25, quote 450, deposit 200, ready Friday.",
    retVoicePk: "پرانی گاہک عائشہ صدیقی، پچھلے لان سوٹ والا ناپ صرف کمر 19 انچ (آدھا انچ کھلی)، ڈیجیٹل کھدر، کل رقم 4800، ایڈوانس 2500، جمعرات کو ڈیلیوری۔",
    retVoiceGl: "Returning client Eleanor Vance, same linen jacket except waist 31.5 inches, emerald linen, total 440, deposit 200, deliver Tuesday.",
    defCutStylePk: "تھری پیس کڑھائی والا لان سوٹ",
    defCutWPk: "44 انچ (عرض)",
    defCutLPk: "2.5 میٹر قمیض + 2.25 میٹر شلوار",
    defCutMeasPk: "لمبائی 43، چھاتی 20.5، کمر 18.5، دامن 23، بازو 21",
    defCutStyleGl: "Bespoke Linen Two-Piece Suit",
    defCutWGl: '60 inches (Bolt)',
    defCutLGl: "3.5 Yards",
    defCutMeasGl: "Jacket 29, Chest 38, Waist 31, Armscye 17.5, Inseam 31",
    defStyleOccPk: "تہواری نیم رسمی لباس",
    defStyleNotesPk: "سنہری بارڈر کے ساتھ سبز پھولدار لان کپڑا",
    defStyleOccGl: "Bespoke Cocktail & Resort",
    defStyleNotesGl: "Herringbone woven wool with contrast silk lapel trim"
  },
  pa: {
    brand: "ترزی",
    pkBadge: "پاکستان ایٹیلیئر",
    glBadge: "گلوبل ایٹیلیئر",
    sub: "اے آئی درزی سسٹم",
    pkBtn: "پاکستان (PK)",
    glBtn: "گلوبل ایٹیلیئر",
    nav0: "آرڈر کھاتہ",
    nav1: "۱۔ وائس ناپ",
    nav2: "۲۔ اسٹائل اسٹوڈیو",
    nav3: "۳۔ کٹ چیک وژن",
    nav4: "۴۔ کوالٹی پاس",
    bIntl: "عالمی",
    bSpec: "ڈیزائن",
    bVision: "وژن",
    bAudit: "آڈٹ",
    activePipe: "چلدا آرڈر",
    craftPk: "درزی اصطلاحواں (پنجاب)",
    craftGl: "عالمی سلائی اصطلاحواں",
    termsPk: ["گلا", "دامن", "چاک", "بازو", "شلوار", "کترن", "44 انچ عرض"],
    termsGl: ["آرم ہول", "گھیرا", "ان سیم", "بکرم", "کالر", "60 انچ بولٹ"],
    k1: "چلدے آرڈر",
    k2Pk: "کپڑے تے کترن بچت",
    k2Gl: "کپڑے دی بچت",
    k3: "خرابی توں بچاؤ",
    k4: "بقایا رقم",
    search: "گاہک یا سوٹ لبھو...",
    newOrderBtn: "+ نواں گاہک آرڈر",
    resetBtn: "↺ ڈیمو ری سیٹ",
    allFilter: "سارے",
    colClient: "گاہک",
    colGarment: "سوٹ",
    colQuote: "رقم / بقایا",
    colStage: "مرحلہ",
    colAction: "کم",
    duePrefix: "بقایا:",
    nextStage: "اگلا کم ←",
    speakFull: "🔊 پوری گل سنو",
    stopAudio: "⏹ آڈیو بند کرو",
    uploadPhoto: "↑ تصویر لاؤ",
    runAgent: "ایجنٹ چلاؤ",
    busyAgent: "جانچ ہو رہی اے...",
    micOn: "🎙️ مائیک چالو کرو",
    micOff: "⏹ بند کرو",
    retClient: "پرانا گاہک چیک کرو",
    copyWa: "💬 واٹس ایپ میسج کاپی کرو",
    copied: "✓ کاپی ہو گیا!",
    markPaid: "بقایا ادا کرو",
    deleteOrder: "آرڈر مٹاؤ",
    openPipeline: "پائپ لائن وچ کھولو ←",
    close: "بند کرو",
    cancel: "منسوخ",
    saveOrder: "آرڈر محفوظ کرو",
    voiceTitle: "۱۔ وائس ناپ — پرانا ریکارڈ تے اندراج",
    voiceSub: "گاہک دا ناپ تے آرڈر دسو یا لکھو۔",
    styleTitle: "۲۔ اسٹائل اسٹوڈیو اے آئی — ڈیزائن",
    styleSub: "کپڑے تے موقع دے مطابق ڈیزائن چنو۔",
    cutTitlePk: "۳۔ کٹ چیک وژن تے کترن منافع",
    cutTitleGl: "۳۔ کٹ چیک وژن تے بچیا کپڑا",
    cutSub: "کٹنگ تے کترن بچت دی تفصیل۔",
    qcTitle: "۴۔ کوالٹی پاس جانچ تے واٹس ایپ",
    qcSub: "سیتے ہوئے سوٹ دی حتمی جانچ کرو۔",
    dropClothHint: "کپڑے دی تصویر لاؤ",
    dropGarmentHint: "سیتے ہوئے سوٹ دی تصویر لاؤ",
    applySpec: "آرڈر وچ لاک کرو",
    specApplied: "✓ لاک ہو گیا",
    savedDelegated: "✓ محفوظ ہو گیا",
    fitMem: "پرانا ناپ:",
    quoteLbl: "کل رقم:",
    savedLbl: "بچت",
    scrapPk: "کترن منافع",
    scrapGl: "بچیا کپڑا",
    profitLbl: "منافع",
    neckLbl: "گلا:",
    sleeveLbl: "بازو:",
    hemLbl: "دامن:",
    neckLblGl: "کالر:",
    sleeveLblGl: "بازو:",
    hemLblGl: "گھیرا:",
    scoreLbl: "اسکور:",
    seamsLbl: "سلائی:",
    symLbl: "صفائی:",
    cutAuditLbl: "کٹ چیک تصدیق:",
    markDelivered: "✓ حوالے کیتا",
    stepperSub: "جڑیا ہویا ملٹی ایجنٹ نظام",
    lblStyleOcc: "سوٹ تے موقع",
    lblStyleNotes: "کپڑا، بارڈر تے گاہک دی گل",
    lblCutStyle: "سوٹ دا ڈیزائن",
    lblCutWidth: "کپڑے دا عرض",
    lblCutLength: "کپڑے دی لمبائی",
    lblCutMeas: "ناپ تے ڈیزائن دی تفصیل",
    lblQcSelect: "آخری جانچ لئی آرڈر چنو",
    printBtn: "🖨️ پرنٹ کرو",
    nextStyleBtn: "اگلا: اسٹائل اسٹوڈیو ←",
    nextCutBtn: "اگلا: کٹ چیک ←",
    nextQcBtn: "اگلا: کوالٹی پاس ←",
    chalkOverlayBtn: "📐 چاک کٹنگ لائن وکھاؤ",
    statuses: {
      Intake: "نواں اندراج",
      "Cut Verified": "کٹنگ پکی",
      Stitching: "سلائی جاری",
      "QC Certified": "کوالٹی پاس",
      Delivered: "حوالے کیتا"
    },
    defVoicePk: "گاہک سارہ خان، فون 0300-7712345، تھری پیس کھدر سوٹ، لمبائی 42، چھاتی 20، کمر 18، بازو 21، کل رقم 4800، ایڈوانس 2000۔",
    defVoiceGl: "Client Julian Vance, +44 7700 900112, bespoke navy blazer, chest 40, waist 34, quote 450.",
    retVoicePk: "پرانی گاہک عائشہ صدیقی، پچھلے سوٹ والا ناپ صرف کمر 19 انچ، ڈیجیٹل کھدر، کل رقم 4800، ایڈوانس 2500۔",
    retVoiceGl: "Returning client Eleanor Vance, linen suit, waist 31.5, quote 440.",
    defCutStylePk: "تھری پیس کڑھائی والا لان سوٹ",
    defCutWPk: "44 انچ (عرض)",
    defCutLPk: "2.5 میٹر قمیض + 2.25 میٹر شلوار",
    defCutMeasPk: "لمبائی 43، چھاتی 20.5، کمر 18.5، دامن 23، بازو 21",
    defCutStyleGl: "Bespoke Linen Two-Piece Suit",
    defCutWGl: '60 inches (Bolt)',
    defCutLGl: "3.5 Yards",
    defCutMeasGl: "Jacket 29, Chest 38, Waist 31",
    defStyleOccPk: "تہواری نیم رسمی سوٹ",
    defStyleNotesPk: "سنہری بارڈر نال سبز پھلدار لان کپڑا",
    defStyleOccGl: "Bespoke Cocktail & Resort",
    defStyleNotesGl: "Herringbone woven wool with silk trim"
  },
  ps: {
    brand: "ترزي",
    pkBadge: "پاکستان ایټیلیر",
    glBadge: "نړیوال ایټیلیر",
    sub: "د خیاطۍ هوښیار سیسټم",
    pkBtn: "پاکستان (PK)",
    glBtn: "نړیوال ایټیلیر",
    nav0: "د آرډر حساب",
    nav1: "۱۔ غږیز اندازه",
    nav2: "۲۔ سټایل سټوډیو",
    nav3: "۳۔ کټ چیک وژن",
    nav4: "۴۔ کوالټي پاس",
    bIntl: "نړیوال",
    bSpec: "ډیزائن",
    bVision: "وژن",
    bAudit: "تفتیش",
    activePipe: "فعال آرډر",
    craftPk: "د خیاطۍ اصطلاحات",
    craftGl: "نړیوال اصطلاحات",
    termsPk: ["غاړه", "لمن", "چاک", "لستوڼی", "پرتوګ", "ټوټې", "44 انچه عرض"],
    termsGl: ["آرم هول", "لمن", "ان سیم", "بکرم", "کالر", "60 انچه بولٹ"],
    k1: "فعال آرډرونه",
    k2Pk: "د ټوکر سپما",
    k2Gl: "د ټوکر سپما",
    k3: "د تیروتنو مخنیوی",
    k4: "پاتې پیسې",
    search: "پیرودونکی ولټوئ...",
    newOrderBtn: "+ نوی آرډر",
    resetBtn: "↺ ری سیٹ",
    allFilter: "ټول",
    colClient: "پیرودونکی",
    colGarment: "جامې",
    colQuote: "بیه / پاتې",
    colStage: "پړاو",
    colAction: "عمل",
    duePrefix: "پاتې:",
    nextStage: "بل پړاو ←",
    speakFull: "🔊 بشپړه لارښونه واورئ",
    stopAudio: "⏹ غږ بند کړئ",
    uploadPhoto: "↑ انځور پورته کړئ",
    runAgent: "ایجنټ چلول",
    busyAgent: "معاینه روانه ده...",
    micOn: "🎙️ غږ ثبت کړئ",
    micOff: "⏹ بند کړئ",
    retClient: "پخوانی پیرودونکی",
    copyWa: "💬 واټساپ پیغام کاپي کړئ",
    copied: "✓ کاپي شو!",
    markPaid: "پاتې پیسې تادیه شوې",
    deleteOrder: "آرډر ړنګ کړئ",
    openPipeline: "په پایپ لاین کې پرانیزئ ←",
    close: "بندول",
    cancel: "لغوه",
    saveOrder: "آرډر خوندي کړئ",
    voiceTitle: "۱۔ غږیز اندازه او ثبت",
    voiceSub: "د پیرودونکي اندازه او آرډر ولیکئ یا یې ووایاست.",
    styleTitle: "۲۔ سټایل سټوډیو اے آئی — ډیزاین",
    styleSub: "د ټوکر او موقع مطابق ډیزاین وټاکئ.",
    cutTitlePk: "۳۔ کټ چیک وژن او د ټوټو ګټه",
    cutTitleGl: "۳۔ کټ چیک وژن او پاتې ټوکر",
    cutSub: "د پرې کولو او پاتې ټوکر د ګټې معلومات.",
    qcTitle: "۴۔ کوالټي پاس معاینه او واټساپ",
    qcSub: "د ګنډل شویو جامو وروستۍ معاینه.",
    dropClothHint: "د ټوکر انځور پورته کړئ",
    dropGarmentHint: "د ګنډل شویو جامو انځور پورته کړئ",
    applySpec: "په آرډر کې خوندي کړئ",
    specApplied: "✓ خوندي شو",
    savedDelegated: "✓ خوندي شو",
    fitMem: "پخوانۍ اندازه:",
    quoteLbl: "ټوله بیه:",
    savedLbl: "سپما",
    scrapPk: "د پاتې ټوکر ګټه",
    scrapGl: "د پاتې ټوکر ګټه",
    profitLbl: "ګټه",
    neckLbl: "غاړه:",
    sleeveLbl: "لستوڼی:",
    hemLbl: "لمن:",
    neckLblGl: "کالر:",
    sleeveLblGl: "لستوڼی:",
    hemLblGl: "لمن:",
    scoreLbl: "نمرې:",
    seamsLbl: "ګنډل:",
    symLbl: "توازن:",
    cutAuditLbl: "کټ چیک تصدیق:",
    markDelivered: "✓ سپارل شوی",
    stepperSub: "تړلی ملټي ایجنټ سیسټم",
    lblStyleOcc: "جامې او موقع",
    lblStyleNotes: "ټوکر، بارډر او د پیرودونکي یادښتونه",
    lblCutStyle: "د جامو ډول",
    lblCutWidth: "د ټوکر عرض",
    lblCutLength: "د ټوکر اوږدوالی",
    lblCutMeas: "اندازه او د ډیزائن معلومات",
    lblQcSelect: "د وروستۍ معاینې لپاره آرډر وټاکئ",
    printBtn: "🖨️ چاپ",
    nextStyleBtn: "بل: سټایل سټوډیو ←",
    nextCutBtn: "بل: کټ چیک ←",
    nextQcBtn: "بل: کوالټي پاس ←",
    chalkOverlayBtn: "📐 د پرې کولو کرښه وښایاست",
    statuses: {
      Intake: "نوی ثبت",
      "Cut Verified": "کټنګ تایید شوی",
      Stitching: "ګنډل روان دي",
      "QC Certified": "کوالټي پاس",
      Delivered: "سپارل شوی"
    },
    defVoicePk: "پیرودونکې ساره خان، تلیفون 0300-7712345، درې ټوټې کھدر سوټ، اوږدوالی 42، سینه 20، ملا 18، لستوڼی 21، بیه 4800، پیشکي 2000.",
    defVoiceGl: "Client Julian Vance, +44 7700 900112, bespoke navy blazer, chest 40, waist 34, quote 450.",
    retVoicePk: "پخوانۍ پیرودونکې عائشه صدیقي، هماغه اندازه یوازې ملا 19 انچه، کھدر، بیه 4800.",
    retVoiceGl: "Returning client Eleanor Vance, linen suit, waist 31.5, quote 440.",
    defCutStylePk: "درې ټوټې ګلدوزي لان سوټ",
    defCutWPk: "44 انچه (عرض)",
    defCutLPk: "2.5 متره کمیس + 2.25 متره پرتوګ",
    defCutMeasPk: "اوږدوالی 43، سینه 20.5، ملا 18.5، لمن 23، لستوڼی 21",
    defCutStyleGl: "Bespoke Linen Two-Piece Suit",
    defCutWGl: '60 inches (Bolt)',
    defCutLGl: "3.5 Yards",
    defCutMeasGl: "Jacket 29, Chest 38, Waist 31",
    defStyleOccPk: "د جشن نیمه رسمي جامې",
    defStyleNotesPk: "له طلايي بارډر سره شین ګلدار لان ټوکر",
    defStyleOccGl: "Bespoke Cocktail & Resort",
    defStyleNotesGl: "Herringbone woven wool with silk trim"
  },
  sd: {
    brand: "ترزي",
    pkBadge: "پاڪستان ايٽيليئر",
    glBadge: "گلوبل ايٽيليئر",
    sub: "ملٽي ايجنٽ درزي سسٽم",
    pkBtn: "پاڪستان (PK)",
    glBtn: "گلوبل ايٽيليئر",
    nav0: "آرڊر کاتو",
    nav1: "۱۔ وائس ماپ",
    nav2: "۲۔ اسٽائل اسٽوڊيو",
    nav3: "۳۔ ڪٽ چيڪ وژن",
    nav4: "۴۔ ڪوالٽي پاس",
    bIntl: "عالمي",
    bSpec: "ڊيزائن",
    bVision: "وژن",
    bAudit: "آڊٽ",
    activePipe: "هلندڙ آرڊر",
    craftPk: "درزي اصطلاح",
    craftGl: "عالمي سلائي اصطلاح",
    termsPk: ["ڳچي", "دامن", "چاڪ", "ٻانهن", "شلوار", "ڪترن", "44 انچ عرض"],
    termsGl: ["آرم هول", "گهيرو", "ان سيم", "بڪرم", "ڪالر", "60 انچ بولٽ"],
    k1: "هلندڙ آرڊر",
    k2Pk: "ڪپڙي ۽ ڪترن جي بچت",
    k2Gl: "ڪپڙي جي بچت",
    k3: "غلطي کان بچاءُ",
    k4: "باقي رقم",
    search: "گراهڪ ڳوليو...",
    newOrderBtn: "+ نئون آرڊر",
    resetBtn: "↺ ري سيٽ",
    allFilter: "سڀ",
    colClient: "گراهڪ",
    colGarment: "پوشاڪ",
    colQuote: "رقم / باقي",
    colStage: "مرحلو",
    colAction: "عمل",
    duePrefix: "باقي:",
    nextStage: "اڳتي وڌو ←",
    speakFull: "🔊 مڪمل رهنمائي ٻڌو",
    stopAudio: "⏹ آواز بند ڪريو",
    uploadPhoto: "↑ تصوير اپلوڊ ڪريو",
    runAgent: "ايجنٽ هلايو",
    busyAgent: "جاچ جاري آهي...",
    micOn: "🎙️ آواز رڪارڊ ڪريو",
    micOff: "⏹ بند ڪريو",
    retClient: "پراڻو گراهڪ لوڊ ڪريو",
    copyWa: "💬 واٽس ايپ پيغام ڪاپي ڪريو",
    copied: "✓ ڪاپي ٿي ويو!",
    markPaid: "باقي ادا ڪريو",
    deleteOrder: "آرڊر ختم ڪريو",
    openPipeline: "پائپ لائين ۾ کوليو ←",
    close: "بند ڪريو",
    cancel: "رد ڪريو",
    saveOrder: "آرڊر محفوظ ڪريو",
    voiceTitle: "۱۔ وائس ماپ ۽ داخلا",
    voiceSub: "گراهڪ جي ماپ ۽ آرڊر لکو يا ڳالهايو.",
    styleTitle: "۲۔ اسٽائل اسٽوڊيو اي آءِ — ڊيزائن",
    styleSub: "ڪپڙي ۽ موقعي مطابق ڊيزائن چونڊيو.",
    cutTitlePk: "۳۔ ڪٽ چيڪ وژن ۽ ڪترن منافعو",
    cutTitleGl: "۳۔ ڪٽ چيڪ وژن ۽ بچيل ڪپڙو",
    cutSub: "ڪٽنگ ۽ بچيل ڪپڙي جي بچت جي تفصيل.",
    qcTitle: "۴۔ ڪوالٽي پاس جاچ ۽ واٽس ايپ",
    qcSub: "سيل پوشاڪ جي آخري معائني جي رپورٽ.",
    dropClothHint: "ڪپڙي جي تصوير اپلوڊ ڪريو",
    dropGarmentHint: "تيار پوشاڪ جي تصوير اپلوڊ ڪريو",
    applySpec: "آرڊر ۾ لاڪ ڪريو",
    specApplied: "✓ لاڪ ٿي ويو",
    savedDelegated: "✓ محفوظ ٿي ويو",
    fitMem: "پراڻي ماپ:",
    quoteLbl: "ڪل رقم:",
    savedLbl: "بچت",
    scrapPk: "ڪترن منافعو",
    scrapGl: "بچيل ڪپڙو",
    profitLbl: "منافعو",
    neckLbl: "ڳچي:",
    sleeveLbl: "ٻانهن:",
    hemLbl: "دامن:",
    neckLblGl: "ڪالر:",
    sleeveLblGl: "ٻانهن:",
    hemLblGl: "گهيرو:",
    scoreLbl: "اسڪور:",
    seamsLbl: "سلائي:",
    symLbl: "صفائي:",
    cutAuditLbl: "ڪٽ چيڪ تصديق:",
    markDelivered: "✓ حوالي ڪيو ويو",
    stepperSub: "ڳنڍيل ملٽي ايجنٽ نظام",
    lblStyleOcc: "پوشاڪ ۽ موقعو",
    lblStyleNotes: "ڪپڙو، بارڊر ۽ گراهڪ جون هدايتون",
    lblCutStyle: "پوشاڪ جو انداز",
    lblCutWidth: "ڪپڙي جو عرض",
    lblCutLength: "ڪپڙي جي ڊيگهه",
    lblCutMeas: "ماپ ۽ ڊيزائن جا تفصيل",
    lblQcSelect: "آخري جاچ لاءِ آرڊر چونڊيو",
    printBtn: "🖨️ پرنٽ ڪريو",
    nextStyleBtn: "اڳتي: اسٽائل اسٽوڊيو ←",
    nextCutBtn: "اڳتي: ڪٽ چيڪ ←",
    nextQcBtn: "اڳتي: ڪوالٽي پاس ←",
    chalkOverlayBtn: "📐 ڪٽنگ گائيڊ لائين ڏيکاريو",
    statuses: {
      Intake: "نئين داخلا",
      "Cut Verified": "ڪٽنگ تصديق ٿيل",
      Stitching: "سلائي جاري",
      "QC Certified": "ڪوالٽي پاس",
      Delivered: "حوالي ڪيو ويو"
    },
    defVoicePk: "گراهڪ ساره خان، فون 0300-7712345، ٿري پيس کدر سوٽ، ڊيگهه 42، ڇاتي 20، چيلهه 18، ٻانهن 21، رقم 4800، ايڊوانس 2000.",
    defVoiceGl: "Client Julian Vance, +44 7700 900112, bespoke navy blazer, chest 40, waist 34, quote 450.",
    retVoicePk: "پراڻي گراهڪ عائشه صديقي، ساڳي ماپ رڳو چيلهه 19 انچ، کدر سوٽ، رقم 4800.",
    retVoiceGl: "Returning client Eleanor Vance, linen suit, waist 31.5, quote 440.",
    defCutStylePk: "ٿري پيس ڪڙهائي وارو لان سوٽ",
    defCutWPk: "44 انچ (عرض)",
    defCutLPk: "2.5 ميٽر قميص + 2.25 ميٽر شلوار",
    defCutMeasPk: "ڊيگهه 43، ڇاتي 20.5، چيلهه 18.5، دامن 23، ٻانهن 21",
    defCutStyleGl: "Bespoke Linen Two-Piece Suit",
    defCutWGl: '60 inches (Bolt)',
    defCutLGl: "3.5 Yards",
    defCutMeasGl: "Jacket 29, Chest 38, Waist 31",
    defStyleOccPk: "تقريبي نيم رسمي لباس",
    defStyleNotesPk: "سونهري بارڊر سان سائو گلدار لان ڪپڙو",
    defStyleOccGl: "Bespoke Cocktail & Resort",
    defStyleNotesGl: "Herringbone woven wool with silk trim"
  }
};

const SEED_TRANSLATIONS = {
  en: {},
  ur: {
    "TRZ-1041": {
      clientName: "عائشہ صدیقی",
      garment: "تھری پیس کڑھائی والا لان سوٹ",
      fabric: "44 انچ عرض ڈیجیٹل لان",
      measurements: "لمبائی 43، چھاتی 20.5، کمر 18.5، دامن 23، بازو 21",
      deadline: "کل شام 6 بجے",
      notes: "میرون پائپنگ کے ساتھ وی گلا۔",
      cutHandoff: "44 انچ عرض کی تصدیق ہو گئی؛ دامن بارڈر سیدھا رکھا گیا؛ میچنگ پوٹلی بیگ کے لیے 16x22 انچ کترن محفوظ۔"
    },
    "TRZ-1042": {
      clientName: "حمزہ طارق",
      garment: "مردانہ بوسکی شلوار قمیض",
      fabric: "54 انچ عرض خالص بوسکی",
      measurements: "قمیض 41، تیرا 18.5، چھاتی 23، بازو 24.5، پائنچہ 8",
      deadline: "6 دسمبر 2026",
      notes: "مضبوط ڈبل سلائی کے ساتھ فنشنگ۔"
    },
    "TRZ-1043": {
      clientName: "زینب ملک",
      garment: "تہواری را سلک غرارہ",
      fabric: "44 انچ عرض بنارسی سلک",
      measurements: "کرتی 34، چھاتی 19، کمر 17، غرارہ 41",
      deadline: "8 دسمبر 2026",
      notes: "گوٹا کناری فنشنگ اور ململ استر۔"
    }
  },
  pa: {
    "TRZ-1041": {
      clientName: "عائشہ صدیقی",
      garment: "تھری پیس کڑھائی والا لان سوٹ",
      fabric: "44 انچ عرض ڈیجیٹل لان",
      measurements: "لمبائی 43، چھاتی 20.5، کمر 18.5، دامن 23، بازو 21",
      deadline: "کل شام 6 وجے",
      notes: "میرون پائپنگ نال وی گلا۔",
      cutHandoff: "44 انچ عرض پکا ہو گیا؛ دامن بارڈر سیدھا؛ میچنگ پوٹلی بیگ لئی کترن محفوظ۔"
    },
    "TRZ-1042": {
      clientName: "حمزہ طارق",
      garment: "مردانہ بوسکی شلوار قمیض",
      fabric: "54 انچ عرض خالص بوسکی",
      measurements: "قمیض 41، تیرا 18.5، چھاتی 23، بازو 24.5، پائنچہ 8",
      deadline: "6 دسمبر 2026",
      notes: "پکی ڈبل سلائی نال فنشنگ۔"
    },
    "TRZ-1043": {
      clientName: "زینب ملک",
      garment: "تہواری را سلک غرارہ",
      fabric: "44 انچ عرض بنارسی سلک",
      measurements: "کرتی 34، چھاتی 19، کمر 17، غرارہ 41",
      deadline: "8 دسمبر 2026",
      notes: "گوٹا کناری تے ململ استر۔"
    }
  },
  ps: {
    "TRZ-1041": {
      clientName: "عائشه صدیقي",
      garment: "درې ټوټې ګلدوزي لان سوټ",
      fabric: "44 انچه عرض ډیجیټل لان",
      measurements: "اوږدوالی 43، سینه 20.5، ملا 18.5، لمن 23، لستوڼی 21",
      deadline: "سبا ماښام 6 بجې",
      notes: "له میرون پایپینګ سره وی غاړه.",
      cutHandoff: "44 انچه عرض تایید شو؛ د لمنې بارډر برابر شو؛ د لاسي بکس لپاره ټوټه وساتل شوه."
    },
    "TRZ-1042": {
      clientName: "حمزه طارق",
      garment: "نارینه بوسکي پرتوګ کمیس",
      fabric: "54 انچه عرض خالص بوسکي",
      measurements: "کمیس 41، تیرا 18.5، سینه 23، لستوڼی 24.5",
      deadline: "6 دسمبر 2026",
      notes: "په دوه ګوني ګنډلو سره پاکه فنشنگ."
    },
    "TRZ-1043": {
      clientName: "زینب ملک",
      garment: "د جشن را سلک غراره",
      fabric: "44 انچه عرض بنارسي ورېښم",
      measurements: "کرتۍ 34، سینه 19، ملا 17، غراره 41",
      deadline: "8 دسمبر 2026",
      notes: "ګوټا کناري او ململ استر."
    }
  },
  sd: {
    "TRZ-1041": {
      clientName: "عائشه صديقي",
      garment: "ٿري پيس ڪڙهائي وارو لان سوٽ",
      fabric: "44 انچ عرض ڊجيٽل لان",
      measurements: "ڊيگهه 43، ڇاتي 20.5، چيلهه 18.5، دامن 23، ٻانهن 21",
      deadline: "سڀاڻي شام 6 وڳي",
      notes: "ميرون پائپنگ سان وي ڳچي.",
      cutHandoff: "44 انچ عرض تصديق ٿيل؛ دامن بارڊر سڌو؛ ميچنگ پوٽلي بيگ لاءِ ڪترن محفوظ."
    },
    "TRZ-1042": {
      clientName: "حمزه طارق",
      garment: "مرداڻو بوسڪي شلوار قميص",
      fabric: "54 انچ عرض خالص بوسڪي",
      measurements: "قميص 41، تيرا 18.5، ڇاتي 23، ٻانهن 24.5",
      deadline: "6 ڊسمبر 2026",
      notes: "مضبوط ڊبل سلائي فنشنگ."
    },
    "TRZ-1043": {
      clientName: "زينب ملڪ",
      garment: "تقريبي را سلڪ غرارو",
      fabric: "44 انچ عرض بنارسي سلڪ",
      measurements: "ڪرتي 34، ڇاتي 19، چيلهه 17، غرارو 41",
      deadline: "8 ڊسمبر 2026",
      notes: "گوٽا ڪناري ۽ ململ استر."
    }
  }
};

const SEED_ORDERS = [
  {
    id: "TRZ-1041",
    region: "pakistan",
    clientName: "Ayesha Siddiqui",
    phone: "+92 321 4489120",
    garment: "3-Piece Embroidered Lawn Suit",
    fabric: '44" Arz Digital Lawn',
    measurements: "Length 43, Chest 20.5, Waist 18.5, Daman 23, Bazu 21",
    deadline: "Tomorrow 6 PM",
    amount: 4500,
    advancePaid: 2000,
    currency: "PKR",
    status: "Stitching",
    notes: "V-neck Gala with maroon piping.",
    cutHandoff: '44" Arz verified; align Daman border; 16x22" remnant saved for matching potli bag.'
  },
  {
    id: "TRZ-1042",
    region: "pakistan",
    clientName: "Hamza Tariq",
    phone: "+92 300 8421904",
    garment: "Men Boski Shalwar Kameez",
    fabric: '54" Arz Pure Boski',
    measurements: "Kameez 41, Teera 18.5, Chest 23, Bazu 24.5, Paincha 8",
    deadline: "Dec 6, 2026",
    amount: 5200,
    advancePaid: 2500,
    currency: "PKR",
    status: "Cut Verified",
    notes: "Double-stitched French seams."
  },
  {
    id: "TRZ-1043",
    region: "pakistan",
    clientName: "Zainab Malik",
    phone: "+92 333 5190876",
    garment: "Festive Raw Silk Gharara",
    fabric: '44" Arz Banarasi Silk',
    measurements: "Kurti 34, Chest 19, Waist 17, Gharara 41",
    deadline: "Dec 8, 2026",
    amount: 12500,
    advancePaid: 6000,
    currency: "PKR",
    status: "QC Certified",
    notes: "Gota kinari finishing + mulmul lining."
  },
  {
    id: "TRZ-2081",
    region: "global",
    clientName: "Eleanor Vance",
    phone: "+44 7700 900412",
    garment: "Bespoke Linen Two-Piece Suit",
    fabric: '60" Bolt Irish Linen',
    measurements: "Jacket 29, Chest 38, Waist 31, Armscye 17.5, Inseam 31",
    deadline: "Dec 7, 2026",
    amount: 420,
    advancePaid: 200,
    currency: "USD",
    status: "Stitching",
    notes: "Half-canvas chest interfacing, horn buttons."
  },
  {
    id: "TRZ-2082",
    region: "global",
    clientName: "Marcus Sterling",
    phone: "+1 212 555 0194",
    garment: "Wool-Cashmere Overcoat",
    fabric: '60" Bolt Herringbone Wool',
    measurements: "Length 44, Shoulder 19, Chest 42, Sleeve 25.5",
    deadline: "Dec 10, 2026",
    amount: 580,
    advancePaid: 300,
    currency: "USD",
    status: "Cut Verified",
    notes: "Directional herringbone alignment on lapel."
  },
  {
    id: "TRZ-2083",
    region: "global",
    clientName: "Sofia Rossi",
    phone: "+39 02 5550 8821",
    garment: "Bias-Cut Mulberry Silk Dress",
    fabric: '54" Bolt Emerald Silk',
    measurements: "Length 48, Bust 35, Waist 27.5, Hip 37.5",
    deadline: "Dec 5, 2026",
    amount: 340,
    advancePaid: 170,
    currency: "USD",
    status: "QC Certified",
    notes: "French-seam rolled hemline."
  }
];

const state = {
  region: "pakistan",
  lang: "en",
  tab: "orders",
  stageFilter: "All",
  orders: SEED_ORDERS.map(o => ({ ...o })),
  activeOrderId: "TRZ-1041",
  query: "",
  modalOrderId: null,
  isBusy: false,
  voiceRes: null,
  styleImg: "",
  styleRes: null,
  appliedStyleIndex: null,
  cutImg: "",
  cutRes: null,
  showChalkGuide: false,
  qcImg: "",
  qcRes: null,
  speakingSlot: null,
  isRecording: false
};

let recognitionInstance = null;
let currentAudioEl = null;
let toastTimer = null;

function isPk() {
  return state.region === "pakistan";
}

function effectiveLang() {
  return isPk() ? state.lang : "en";
}

function t() {
  return I18N[effectiveLang()] || I18N.en;
}

function showToast(msg) {
  const bar = document.getElementById("toastBar");
  const txt = document.getElementById("toastText");
  if (!bar || !txt) return;
  txt.textContent = msg;
  bar.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    bar.classList.add("hidden");
  }, 2600);
}

function getRuntimeApiKey() {
  try {
    if (typeof window !== "undefined" && window.location && window.location.hash) {
      const m = window.location.hash.match(/key=([^&]+)/);
      if (m && m[1]) {
        const decoded = decodeURIComponent(m[1]).trim();
        if (decoded) {
          localStorage.setItem(AI_KEY_STORAGE, decoded);
          history.replaceState(null, "", window.location.pathname + window.location.search);
          return decoded;
        }
      }
    }
    const saved = localStorage.getItem(AI_KEY_STORAGE);
    if (saved && saved.trim()) return saved.trim();
  } catch {}
  return "";
}

function updateAiEngineBadge() {
  const dot = document.getElementById("aiStatusDot");
  const lbl = document.getElementById("aiStatusLabel");
  const hasKey = Boolean(getRuntimeApiKey());
  if (dot) {
    dot.className = hasKey ? "h-2 w-2 rounded-full bg-emerald-500 animate-pulse" : "h-2 w-2 rounded-full bg-amber-500";
  }
  if (lbl) {
    lbl.textContent = hasKey ? "Live AI Ready" : "AI Engine";
  }
}

function localizeOrder(order) {
  const tr = SEED_TRANSLATIONS[effectiveLang()]?.[order.id];
  return tr ? { ...order, ...tr } : order;
}

function getRegOrders() {
  return state.orders.filter(o => o.region === state.region).map(localizeOrder);
}

function getActiveOrder() {
  const reg = getRegOrders();
  return reg.find(o => o.id === state.activeOrderId) || reg[0] || null;
}

function saveStateToStorage() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        region: state.region,
        lang: state.lang,
        tab: state.tab,
        orders: state.orders,
        activeOrderId: state.activeOrderId
      })
    );
  } catch {}
}

function loadStateFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (parsed.region === "pakistan" || parsed.region === "global") state.region = parsed.region;
    if (parsed.lang && I18N[parsed.lang]) state.lang = parsed.lang;
    if (Array.isArray(parsed.orders) && parsed.orders.length) state.orders = parsed.orders;
    if (parsed.activeOrderId) state.activeOrderId = parsed.activeOrderId;
  } catch {}
}

function syncActiveOrderToAgents() {
  const active = getActiveOrder();
  if (!active) return;

  const occEl = document.getElementById("styleOccasionInput");
  const notesEl = document.getElementById("styleNotesInput");
  const badgeEl = document.getElementById("styleActiveBadge");
  if (occEl) occEl.value = active.garment;
  if (notesEl) notesEl.value = `${active.fabric} — ${active.notes || ""}`.trim();
  if (badgeEl) badgeEl.textContent = `${active.id} • ${active.clientName}`;

  const cutStyleEl = document.getElementById("cutStyleInput");
  const cutWidthEl = document.getElementById("cutWidthInput");
  const cutLengthEl = document.getElementById("cutLengthInput");
  const cutMeasEl = document.getElementById("cutMeasInput");
  if (cutStyleEl) cutStyleEl.value = active.garment;
  if (cutWidthEl) cutWidthEl.value = active.fabric || (isPk() ? t().defCutWPk : t().defCutWGl);
  if (cutLengthEl) cutLengthEl.value = isPk() ? t().defCutLPk : t().defCutLGl;
  if (cutMeasEl) {
    cutMeasEl.value = active.cutHandoff
      ? `${active.measurements} | ${active.cutHandoff}`
      : active.measurements;
  }

  const qcSel = document.getElementById("qcOrderSelect");
  if (qcSel) qcSel.value = active.id;
  updateQcTargetSpecCard(active);
}

function updateQcTargetSpecCard(order) {
  const card = document.getElementById("qcTargetSpecCard");
  if (!card || !order) return;
  const bal = Math.max(0, order.amount - order.advancePaid);
  const lang = effectiveLang();
  const labels = {
    en: { client: "Client", garment: "Garment", fabric: "Fabric", meas: "Measurements", notes: "Notes / Handoff", bal: "Pending Balance" },
    ur: { client: "گاہک", garment: "لباس", fabric: "کپڑا", meas: "ناپ", notes: "تفصیلات", bal: "واجب الادا بقایا" },
    pa: { client: "گاہک", garment: "سوٹ", fabric: "کپڑا", meas: "ناپ", notes: "تفصیل", bal: "بقایا رقم" },
    ps: { client: "پیرودونکی", garment: "جامې", fabric: "ټوکر", meas: "اندازه", notes: "یادښتونه", bal: "پاتې پیسې" },
    sd: { client: "گراهڪ", garment: "پوشاڪ", fabric: "ڪپڙو", meas: "ماپ", notes: "تفصيل", bal: "باقي رقم" }
  }[lang] || { client: "Client", garment: "Garment", fabric: "Fabric", meas: "Measurements", notes: "Notes / Handoff", bal: "Pending Balance" };

  card.innerHTML = `
    <div><strong>${labels.client}:</strong> ${order.clientName} (<span dir="ltr">${order.id}</span>)</div>
    <div><strong>${labels.garment}:</strong> ${order.garment} • <strong>${labels.fabric}:</strong> ${order.fabric}</div>
    <div><strong>${labels.meas}:</strong> ${order.measurements}</div>
    <div><strong>${labels.notes}:</strong> ${order.cutHandoff || order.notes || "-"}</div>
    <div class="pt-1 font-bold text-amber-800">${labels.bal}: <span dir="ltr">${order.currency} ${bal.toLocaleString()}</span></div>
  `;
}

function stopSpeech() {
  try {
    if (currentAudioEl) {
      currentAudioEl.pause();
      currentAudioEl = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  } catch {}
  state.speakingSlot = null;
  updateSpeakButtons();
}

function updateSpeakButtons() {
  document.querySelectorAll("[data-speak-btn]").forEach(btn => {
    const slot = btn.getAttribute("data-speak-btn");
    btn.textContent = state.speakingSlot === slot ? t().stopAudio : t().speakFull;
  });
}

function buildRichSpokenScript(slot, data) {
  if (!data) return "";
  if (slot === "voice") {
    return `${data.spokenSummary || ""} ${data.fitMemoryAlert || ""}`.trim();
  }
  if (slot === "style") {
    const conceptsText = Array.isArray(data.concepts)
      ? data.concepts
          .map((c, idx) => `${idx + 1}. ${c.title} (${c.estCost}): ${c.neckline}, ${c.sleeves}, ${c.hemline}.`)
          .join(" ")
      : "";
    return `${data.spokenSummary || ""} ${data.fabricAssessment || ""} ${conceptsText}`.trim();
  }
  if (slot === "cut") {
    const stepsText = Array.isArray(data.cuttingPlan) ? data.cuttingPlan.join(" ") : "";
    return `${data.spokenSummary || ""} ${data.scrapMonetizationIdea || ""} ${stepsText}`.trim();
  }
  if (slot === "qc") {
    return `${data.spokenSummary || ""} ${data.stitchingAlignment || ""} ${data.necklineAndSymmetry || ""} ${data.whatsappMessage || ""}`.trim();
  }
  return data.spokenSummary || "";
}

async function speakRichReport(slot, data) {
  if (state.speakingSlot === slot) {
    stopSpeech();
    return;
  }
  stopSpeech();
  const script = buildRichSpokenScript(slot, data);
  if (!script) return;

  state.speakingSlot = slot;
  updateSpeakButtons();

  const apiKey = getRuntimeApiKey();
  if (apiKey && !apiKey.startsWith("AQ.")) {
    try {
      const voiceName = effectiveLang() === "en" ? "Aoede" : "Puck";
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-tts:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `Read clearly and naturally: ${script}` }] }],
            generationConfig: {
              responseModalities: ["AUDIO"],
              speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName } }
              }
            }
          })
        }
      );
      if (res.ok) {
        const json = await res.json();
        const inlineData = json?.candidates?.[0]?.content?.parts?.[0]?.inlineData;
        if (inlineData?.data) {
          const binary = atob(inlineData.data);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
          const blob = new Blob([bytes], { type: inlineData.mimeType || "audio/wav" });
          const url = URL.createObjectURL(blob);
          const audio = new Audio(url);
          currentAudioEl = audio;
          audio.onended = () => {
            URL.revokeObjectURL(url);
            stopSpeech();
          };
          audio.onerror = () => stopSpeech();
          await audio.play();
          return;
        }
      }
    } catch {}
  }

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    const sentences = script.match(/[^.!?؟۔]+[.!?؟۔]?/g) || [script];
    let index = 0;
    const speakNext = () => {
      if (state.speakingSlot !== slot || index >= sentences.length) {
        stopSpeech();
        return;
      }
      const utter = new SpeechSynthesisUtterance(sentences[index++].trim());
      utter.lang = effectiveLang() === "en" ? "en-US" : "ur-PK";
      utter.rate = 0.96;
      utter.onend = speakNext;
      utter.onerror = stopSpeech;
      window.speechSynthesis.speak(utter);
    };
    speakNext();
  } else {
    stopSpeech();
  }
}

function parseIntakeTranscript(transcript) {
  const clean = String(transcript || "").trim();
  const active = getActiveOrder();
  const lang = effectiveLang();
  const currency = isPk() ? "PKR" : "USD";

  const clientMatch = clean.match(/(?:client|گاہک|گراهک|پیرودونکې|پیرودونکی)\s+([A-Za-z\u0600-\u06FF]+(?:\s+[A-Za-z\u0600-\u06FF]+)?)/i);
  const clientName = clientMatch
    ? clientMatch[1].trim()
    : isPk()
    ? lang === "en" ? "Sara Khan" : "سارہ خان"
    : "Julian Vance";

  const phoneMatch = clean.match(/(\+?\d[\d\s\-]{7,15}\d)/);
  const phone = phoneMatch ? phoneMatch[1].trim() : isPk() ? "+92 300 7712345" : "+44 7700 900112";

  const totalMatch = clean.match(/(?:total|quote|رقم|بیه)\s*(?:is|:)?\s*(\d[\d,]*)/i);
  const quoteAmount = totalMatch ? Number(totalMatch[1].replace(/,/g, "")) : isPk() ? 4800 : 450;

  const advMatch = clean.match(/(?:advance|deposit|ایڈوانس|پیشکي)\s*(?:is|:)?\s*(\d[\d,]*)/i);
  const advancePaid = advMatch ? Number(advMatch[1].replace(/,/g, "")) : isPk() ? 2000 : 200;

  const isReturning = /returning|پرانی|پرانا|پخوانۍ|پخوانی|پراڻي|پراڻو|same measurements/i.test(clean);

  if (isPk() && lang !== "en") {
    const locMap = {
      ur: {
        garment: "تھری پیس کھدر سوٹ",
        fabric: "44 انچ عرض کھدر",
        measurements: isReturning && active ? `${active.measurements} (نئی تبدیلی کے ساتھ)` : "لمبائی 42، چھاتی 20، کمر 18، بازو 21",
        deadline: "پیر",
        fitMemoryAlert: isReturning && active ? `پرانی گاہک ${active.clientName} کا ریکارڈ مل گیا اور کمر کا ناپ اپڈیٹ کر دیا گیا۔` : "نیا گاہک ریکارڈ محفوظ کر کے پائپ لائن سے جوڑ دیا گیا۔",
        handoffToStyleStudio: "اسٹائل اسٹوڈیو میں بوٹ گلا اور دامن بارڈر کی تفصیل چیک کریں۔",
        spokenSummary: `${clientName} کا آرڈر محفوظ کر لیا گیا ہے۔ کل رقم ${quoteAmount} روپے اور ایڈوانس ${advancePaid} روپے درج ہے۔`
      },
      pa: {
        garment: "تھری پیس کھدر سوٹ",
        fabric: "44 انچ عرض کھدر",
        measurements: isReturning && active ? `${active.measurements} (نویں ناپ نال)` : "لمبائی 42، چھاتی 20، کمر 18، بازو 21",
        deadline: "سوموار",
        fitMemoryAlert: isReturning && active ? `پرانی گاہک ${active.clientName} دا ریکارڈ لبھ گیا تے ناپ اپڈیٹ ہو گیا۔` : "نواں گاہک ریکارڈ محفوظ کر دتا گیا۔",
        handoffToStyleStudio: "اسٹائل اسٹوڈیو وچ گلا تے دامن بارڈر چیک کرو۔",
        spokenSummary: `${clientName} دا آرڈر درج ہو گیا اے۔ کل رقم ${quoteAmount} روپے تے ایڈوانس ${advancePaid} روپے اے۔`
      },
      ps: {
        garment: "درې ټوټې کھدر سوټ",
        fabric: "44 انچه عرض کھدر",
        measurements: isReturning && active ? `${active.measurements} (له نوي بدلون سره)` : "اوږدوالی 42، سینه 20، ملا 18، لستوڼی 21",
        deadline: "دوشنبه",
        fitMemoryAlert: isReturning && active ? `د پخوانۍ پیرودونکې ${active.clientName} ریکارډ وموندل شو او اندازه تازه شوه.` : "د نوي پیرودونکي اندازه خوندي شوه.",
        handoffToStyleStudio: "په سټایل سټوډیو کې د غاړې او لمنې ډیزاین وګورئ.",
        spokenSummary: `د ${clientName} آرډر ثبت شو. ټوله بیه ${quoteAmount} روپۍ او پیشکي ${advancePaid} روپۍ ده.`
      },
      sd: {
        garment: "ٿري پيس کدر سوٽ",
        fabric: "44 انچ عرض کدر",
        measurements: isReturning && active ? `${active.measurements} (نئين تبديلي سان)` : "ڊيگهه 42، ڇاتي 20، چيلهه 18، ٻانهن 21",
        deadline: "سومر",
        fitMemoryAlert: isReturning && active ? `پراڻي گراهڪ ${active.clientName} جو رڪارڊ ملي ويو ۽ ماپ اپڊيٽ ڪئي وئي.` : "نئين گراهڪ جو رڪارڊ محفوظ ڪيو ويو.",
        handoffToStyleStudio: "اسٽائل اسٽوڊيو ۾ ڳچي ۽ دامن بارڊر جي ڊيزائن ڏسو.",
        spokenSummary: `${clientName} جو آرڊر درج ڪيو ويو آهي. ڪل رقم ${quoteAmount} رپيا ۽ ايڊوانس ${advancePaid} رپيا آهي.`
      }
    }[lang];
    if (locMap) {
      return {
        clientName,
        phone,
        quoteAmount,
        advancePaid,
        currency,
        ...locMap
      };
    }
  }

  const measurements = isReturning && active
    ? `${active.measurements} (adjusted per intake note)`
    : isPk()
    ? "Length 42, Chest 20, Waist 18, Bazu 21"
    : "Chest 40, Waist 34, Shoulder 18.5, Sleeve 25";

  return {
    clientName,
    phone,
    garment: isPk() ? "3-Piece Khaddar Suit" : "Bespoke Navy Blazer",
    fabric: isPk() ? '44" Arz Khaddar' : '60" Bolt Worsted Wool',
    measurements,
    deadline: isPk() ? "Monday" : "Friday",
    quoteAmount,
    advancePaid,
    currency,
    fitMemoryAlert: isReturning && active
      ? `Matched returning client ${active.clientName} (${active.id}) and applied fit adjustment.`
      : "Recorded new client fit profile and synced with the atelier pipeline.",
    handoffToStyleStudio: isPk()
      ? "Check gala/neck piping and daman border placement in StyleStudio."
      : "Verify lapel roll, shoulder balance, and lining trim in StyleStudio.",
    spokenSummary: `Order recorded for ${clientName}. Quote is ${currency} ${quoteAmount.toLocaleString()} with ${currency} ${advancePaid.toLocaleString()} advance.`
  };
}

function buildFallbackAgentData(agent, payload) {
  const pk = isPk();
  const lang = effectiveLang();
  const currency = pk ? "PKR" : "USD";

  if (agent === "voicemeasure") {
    return parseIntakeTranscript(payload?.transcript || "");
  }

  if (agent === "stylestudio") {
    if (pk && lang !== "en") {
      const localizedStyle = {
        ur: {
          fabricAssessment: "یہ کپڑا نفیس گلے کی پائپنگ، صاف بازو کف اور متوازن دامن بارڈر کے لیے بہترین ہے۔",
          spokenSummary: "اسٹائل اسٹوڈیو نے آپ کے آرڈر کے مطابق تین بہترین ڈیزائن اور ان کا تخمینہ تیار کر لیا ہے۔",
          concepts: [
            { title: "تہواری گلا ایڈیشن", estCost: "PKR 1,250", neckline: "نفیس بوٹ یا وی گلا مع کنٹراسٹ پائپنگ", sleeves: "سیدھے بازو مع باریک کڑھائی والا بارڈر", hemline: "سیدھا دامن بارڈر اور صاف چاک فنشنگ" },
            { title: "روزمرہ نفیس انداز", estCost: "PKR 850", neckline: "سادہ بین کالر یا باریک فرنٹ سلٹ", sleeves: "آرام دہ سیدھے بازو مع ڈبل سلائی", hemline: "ہموار ترپائی والا دامن" },
            { title: "اسٹیٹمنٹ بارڈر ڈیزائن", estCost: "PKR 1,650", neckline: "کڑھائی والی پٹی اور کنٹراسٹ پائپنگ", sleeves: "بارڈر کف والے بازو", hemline: "نمایاں بارڈر پینل اور صاف سائیڈ چاک" }
          ]
        },
        pa: {
          fabricAssessment: "ایہہ کپڑا صاف گلے دی پائپنگ، سوہنے بازو تے سیدھے دامن بارڈر لئی ودھیا اے۔",
          spokenSummary: "اسٹائل اسٹوڈیو نے سوٹ لئی تن ودھیا ڈیزائن تے خرچہ تیار کر دتا اے۔",
          concepts: [
            { title: "تہواری گلا ڈیزائن", estCost: "PKR 1,250", neckline: "سوہنا بوٹ یا وی گلا نال پائپنگ", sleeves: "سیدھے بازو نال باریک بارڈر", hemline: "سیدھا دامن بارڈر تے صاف چاک" },
            { title: "روزمرہ سادہ سوٹ", estCost: "PKR 850", neckline: "صاف بین کالر گلا", sleeves: "کھلے سیدھے بازو", hemline: "صاف ترپائی والا دامن" },
            { title: "خاص بارڈر اسٹائل", estCost: "PKR 1,650", neckline: "کڑھائی والی پٹی والا گلا", sleeves: "کف والے بازو", hemline: "وڈا بارڈر دامن تے صاف چاک" }
          ]
        },
        ps: {
          fabricAssessment: "دا ټوکر د پاکې غاړې پایپینګ، لستوڼو او برابرې لمنې لپاره ډېر مناسب دی.",
          spokenSummary: "سټایل سټوډیو ستاسو د جامو لپاره درې غوره ډیزاینونه او لګښت چمتو کړل.",
          concepts: [
            { title: "د جشن ځانګړی ډیزاین", estCost: "PKR 1,250", neckline: "پاکه وی غاړه له رنګه پایپینګ سره", sleeves: "مستقیم لستوڼي له ګلدوزي بارډر سره", hemline: "برابره لمن او پاک چاکونه" },
            { title: "ورځنی ساده سټایل", estCost: "PKR 850", neckline: "ساده بین کالر غاړه", sleeves: "آرام لستوڼي له دوه ګوني ګنډلو سره", hemline: "پاکه تاو شوې لمن" },
            { title: "د بارډر ځانګړی جوړښت", estCost: "PKR 1,650", neckline: "ګلدوزي شوې پټۍ غاړه", sleeves: "کف لرونکي لستوڼي", hemline: "ښکلی بارډر لمن او پاک چاکونه" }
          ]
        },
        sd: {
          fabricAssessment: "هي ڪپڙو صاف ڳچي جي پائپنگ، سهڻي ٻانهن ۽ سڌي دامن بارڊر لاءِ بهترين آهي.",
          spokenSummary: "اسٽائل اسٽوڊيو توهان جي پوشاڪ لاءِ ٽي بهترين ڊيزائن ۽ خرچ تيار ڪيا آهن.",
          concepts: [
            { title: "تقريبي ڳچي ايڊيشن", estCost: "PKR 1,250", neckline: "سهڻي بوٽ يا وي ڳچي پائپنگ سان", sleeves: "سڌيون ٻانهون بارڊر پٽي سان", hemline: "سڌو دامن بارڊر ۽ صاف چاڪ" },
            { title: "روزانو سادو انداز", estCost: "PKR 850", neckline: "صاف بين ڪالر ڳچي", sleeves: "آرامده سڌيون ٻانهون", hemline: "صاف ترپائي وارو دامن" },
            { title: "خاص بارڊر ڊيزائن", estCost: "PKR 1,650", neckline: "ڪڙهائي واري پٽي ڳچي", sleeves: "ڪف واريون ٻانهون", hemline: "نمايان بارڊر دامن ۽ صاف چاڪ" }
          ]
        }
      }[lang];
      if (localizedStyle) return localizedStyle;
    }

    return {
      fabricAssessment: pk
        ? "Balanced weave suited for crisp neckline piping, clean bazu cuffs, and aligned daman border finishing."
        : "Structured cloth suited for balanced lapel roll, clean sleeve cuffs, and sharp hemline drape.",
      spokenSummary: "StyleStudio prepared three tailored design concepts with estimated costs.",
      concepts: pk
        ? [
            {
              title: "Festive Gala Edit",
              estCost: "PKR 1,250",
              neckline: "Clean boat/V gala with fine contrast piping",
              sleeves: "Straight bazu with narrow embroidered cuff trim",
              hemline: "Aligned daman border with neat chaak finish"
            },
            {
              title: "Everyday Tailored",
              estCost: "PKR 850",
              neckline: "Neat band collar or refined front slit",
              sleeves: "Relaxed straight bazu with double-stitched hem",
              hemline: "Clean turn-up daman matching cloth tone"
            },
            {
              title: "Statement Border Spec",
              estCost: "PKR 1,650",
              neckline: "Detailed placket with contrast highlight",
              sleeves: "Cuffed bazu crafted from border offcut",
              hemline: "Highlighted daman panel with clean side slits"
            }
          ]
        : [
            {
              title: "Savile Classic",
              estCost: "$145",
              neckline: "Balanced notch lapel with crisp roll",
              sleeves: "Clean four-button cuff finish",
              hemline: "Even jacket hem and balanced trouser break"
            },
            {
              title: "Soft Tailored",
              estCost: "$115",
              neckline: "Relaxed lapel line with soft canvas feel",
              sleeves: "Tapered sleeve with subtle cuff",
              hemline: "Clean drape hemline with minimal bulk"
            },
            {
              title: "Contrast Trim Spec",
              estCost: "$180",
              neckline: "Contrast pick-stitching along lapel edge",
              sleeves: "Accent cuff lining and matching buttons",
              hemline: "Structured vent and hem alignment"
            }
          ]
    };
  }

  if (agent === "cutcheck") {
    if (pk && lang !== "en") {
      const localizedCut = {
        ur: {
          status: "کٹنگ تصدیق شدہ",
          wasteSavedPercent: "14.5%",
          scrapRemnantSize: "16x22 انچ بارڈر کترن",
          scrapMonetizationIdea: "بچی ہوئی کترن سے میچنگ پوٹلی بیگ یا بازو اور گلے کا بارڈر تیار کریں۔",
          extraScrapProfit: "PKR 1,450",
          cuttingPlan: [
            "کٹنگ ٹیبل پر کناری برابر رکھیں اور 44 انچ عرض کی تصدیق کریں۔",
            "قمیض کا فرنٹ گلا اور دامن بارڈر بالکل سیدھا رکھ کر کٹنگ کریں۔",
            "بچی ہوئی کترن کو پائپنگ اور میچنگ پوٹلی بیگ کے لیے الگ محفوظ رکھیں۔"
          ],
          handoffToQualityPass: "دامن بارڈر سیدھا رکھ کر کٹنگ مکمل کی گئی اور کترن محفوظ کر لی گئی۔",
          spokenSummary: "کٹ چیک وژن نے کٹنگ کا نقشہ تصدیق کر دیا ہے جس سے ساڑھے چودہ فیصد کپڑے کی بچت اور کترن سے اضافی منافع حاصل ہوگا۔"
        },
        pa: {
          status: "کٹنگ پکی ہو گئی",
          wasteSavedPercent: "14.5%",
          scrapRemnantSize: "16x22 انچ بارڈر کترن",
          scrapMonetizationIdea: "بچی ہوئی کترن توں میچنگ پوٹلی بیگ یا بازو دا بارڈر بناؤ۔",
          extraScrapProfit: "PKR 1,450",
          cuttingPlan: [
            "میز تے کناری سیدھی رکھ کے 44 انچ عرض پکا کرو۔",
            "قمیض دا گلا تے دامن بارڈر سیدھا رکھ کے کٹائی کرو۔",
            "بچی کترن نوں پائپنگ تے پوٹلی بیگ لئی وکھرا سنبھالو۔"
          ],
          handoffToQualityPass: "دامن بارڈر سیدھا رکھ کے کٹائی مکمل تے کترن محفوظ۔",
          spokenSummary: "کٹ چیک نے کٹائی پکی کر دتی اے تے کترن توں اضافی منافع وی دس دتا اے۔"
        },
        ps: {
          status: "کټنګ تایید شو",
          wasteSavedPercent: "14.5%",
          scrapRemnantSize: "16x22 انچه بارډر ټوټه",
          scrapMonetizationIdea: "له پاتې ټوټې څخه د لاسي بکس یا د لستوڼي بارډر جوړ کړئ.",
          extraScrapProfit: "PKR 1,450",
          cuttingPlan: [
            "په میز باندې د ټوکر څنډه سمه کړئ او 44 انچه عرض تایید کړئ.",
            "د کمیس غاړه او د لمنې بارډر برابر ونیسئ او پرې کړئ.",
            "پاتې ټوټه د پایپینګ او لاسي بکس لپاره جلا وساتئ."
          ],
          handoffToQualityPass: "د لمنې بارډر برابر پرې شو او پاتې ټوټه خوندي شوه.",
          spokenSummary: "کټ چیک د پرې کولو پلان تایید کړ او د پاتې ټوکر اضافي ګټه یې محاسبه کړه."
        },
        sd: {
          status: "ڪٽنگ تصديق ٿيل",
          wasteSavedPercent: "14.5%",
          scrapRemnantSize: "16x22 انچ بارڊر ڪترن",
          scrapMonetizationIdea: "بچيل ڪترن مان ميچنگ پوٽلي بيگ يا ٻانهن جو بارڊر تيار ڪريو.",
          extraScrapProfit: "PKR 1,450",
          cuttingPlan: [
            "ڪٽنگ ٽيبل تي ڪناري سڌي رکي 44 انچ عرض جي پڪ ڪريو.",
            "قميص جي ڳچي ۽ دامن بارڊر سڌو رکي ڪٽائي ڪريو.",
            "بچيل ڪترن کي پائپنگ ۽ پوٽلي بيگ لاءِ الڳ محفوظ رکو."
          ],
          handoffToQualityPass: "دامن بارڊر سڌو رکي ڪٽنگ مڪمل ۽ ڪترن محفوظ ڪئي وئي.",
          spokenSummary: "ڪٽ چيڪ وژن ڪٽنگ جو نقشو تصديق ڪري ڇڏيو آهي ۽ بچيل ڪپڙي مان اضافي منافعو پڻ ٻڌايو آهي."
        }
      }[lang];
      if (localizedCut) return localizedCut;
    }

    return {
      status: "Cut Verified",
      wasteSavedPercent: pk ? "14.5%" : "12.0%",
      scrapRemnantSize: pk ? '16" x 22" Border Offcut' : '14" x 18" Wool Remnant',
      scrapMonetizationIdea: pk
        ? "Convert into a matching potli bag or embroidered cuff/gala trim."
        : "Craft a matching pocket square or covered button/trim set.",
      extraScrapProfit: pk ? "PKR 1,450" : "$85",
      cuttingPlan: pk
        ? [
            'Align selvedges evenly along the cutting table and confirm 44" Arz width.',
            "Center front gala motif above the daman border before cutting.",
            "Set aside offcut strip cleanly for piping and katran resale."
          ]
        : [
            'Confirm directional grain/nap across jacket and trouser panels.',
            "Preserve seam and turn-up allowances cleanly.",
            "Reserve usable offcut panel for pocket square or trim."
          ],
      handoffToQualityPass: pk
        ? "Cut verified with daman border centered and katran offcut logged."
        : "Cut verified with grain aligned and remnant offcut logged.",
      spokenSummary: `CutCheck verified the layout with ${pk ? "14.5%" : "12.0%"} cloth savings and logged extra offcut profit.`
    };
  }

  const target = getActiveOrder() || getRegOrders()[0];
  const bal = Math.max(0, (target?.amount || 0) - (target?.advancePaid || 0));

  if (pk && lang !== "en") {
    const localizedQc = {
      ur: {
        score: 96,
        certificateId: "QC-" + Math.floor(10000 + Math.random() * 89999),
        verdict: "پاس شدہ",
        stitchingAlignment: "سلائی کا تناؤ بالکل متوازن ہے اور تمام جوڑ صاف اور مضبوط ہیں۔",
        necklineAndSymmetry: "گلا، بازو اور دامن دونوں اطراف سے بالکل برابر اور متوازن ہیں۔",
        cutCheckVerification: "درج شدہ ناپ اور کٹ چیک ہدایات کے عین مطابق تصدیق شدہ۔",
        whatsappMessage: `السلام علیکم ${target?.clientName || "معزز گاہک"}، ترزی ایٹیلیئر پر آپ کا آرڈر (${target?.id || ""}) کوالٹی چیک پاس کر کے تیار ہے۔ واجب الادا بقایا رقم: ${currency} ${bal.toLocaleString()}۔`,
        spokenSummary: `کوالٹی پاس معائنہ مکمل ہو گیا ہے۔ ${target?.clientName || "گاہک"} کے لباس نے سو میں سے چھیانوے اسکور حاصل کیا ہے اور واٹس ایپ پیغام تیار ہے۔`
      },
      pa: {
        score: 96,
        certificateId: "QC-" + Math.floor(10000 + Math.random() * 89999),
        verdict: "پاس ہو گیا",
        stitchingAlignment: "سلائی بالکل صاف تے پکی اے۔",
        necklineAndSymmetry: "گلا، بازو تے دامن دوہاں پاسیاں توں برابر نیں۔",
        cutCheckVerification: "ناپ تے کٹ چیک دے مطابق سوٹ بالکل ٹھیک اے۔",
        whatsappMessage: `السلام علیکم ${target?.clientName || "گاہک"}، ترزی تے تہاڈا سوٹ (${target?.id || ""}) تیار اے۔ بقایا رقم: ${currency} ${bal.toLocaleString()}۔`,
        spokenSummary: `کوالٹی پاس جانچ پوری ہو گئی اے تے سوٹ نے چھیانوے نمبر حاصل کیتے نیں۔`
      },
      ps: {
        score: 96,
        certificateId: "QC-" + Math.floor(10000 + Math.random() * 89999),
        verdict: "تایید شوی",
        stitchingAlignment: "ګنډل ډېر پاک، منظم او مضبوط دي.",
        necklineAndSymmetry: "غاړه، لستوڼي او لمن له دواړو خواوو برابر دي.",
        cutCheckVerification: "د ثبت شوې اندازې او کټ چیک مطابق تایید شو.",
        whatsappMessage: `السلام علیکم ${target?.clientName || "پیرودونکی"}، په ترزي کې ستاسو جامې (${target?.id || ""}) چمتو دي. پاتې پیسې: ${currency} ${bal.toLocaleString()}.`,
        spokenSummary: `د کوالټي پاس معاینه بشپړه شوه او جامو له سلو څخه شپږ نوي نمرې واخیستې.`
      },
      sd: {
        score: 96,
        certificateId: "QC-" + Math.floor(10000 + Math.random() * 89999),
        verdict: "پاس ٿيل",
        stitchingAlignment: "سلائي بلڪل صاف، سڌي ۽ مضبوط آهي.",
        necklineAndSymmetry: "ڳچي، ٻانهون ۽ دامن ٻنهي پاسن کان بلڪل برابر آهن.",
        cutCheckVerification: "ماپ ۽ ڪٽ چيڪ هدايتن موجب تصديق ٿيل.",
        whatsappMessage: `السلام عليڪم ${target?.clientName || "گراهڪ"}، ترزي تي توهان جو جوڙو (${target?.id || ""}) تيار آهي. باقي رقم: ${currency} ${bal.toLocaleString()}.`,
        spokenSummary: `ڪوالٽي پاس جاچ مڪمل ٿي وئي آهي ۽ پوشاڪ سئو مان ڇهانوي اسڪور حاصل ڪيو آهي.`
      }
    }[lang];
    if (localizedQc) return localizedQc;
  }

  return {
    score: 96,
    certificateId: "QC-" + Math.floor(10000 + Math.random() * 89999),
    verdict: "PASSED",
    stitchingAlignment: "Even stitch tension, flat seam allowances, and clean finishing along join lines.",
    necklineAndSymmetry: "Left and right panels align cleanly with balanced drape and proportions.",
    cutCheckVerification: "Verified against pre-cut layout notes and recorded body measurements.",
    whatsappMessage: pk
      ? `Assalam-o-Alaikum ${target?.clientName || "Client"}, your ${target?.garment || "order"} (${target?.id || ""}) at Terzi passed QualityPass QC and is ready for pickup. Pending balance: ${currency} ${bal.toLocaleString()}.`
      : `Hello ${target?.clientName || "Client"}, your ${target?.garment || "order"} (${target?.id || ""}) at Terzi Atelier passed QualityPass QC and is ready for pickup. Balance due: ${currency} ${bal.toLocaleString()}.`,
    spokenSummary: `QualityPass inspection passed for ${target?.clientName || "client"} with a score of 96 out of 100.`
  };
}

async function runTerziAgent(agent, payload, imageDataUrl) {
  const apiKey = getRuntimeApiKey();
  if (apiKey) {
    try {
      const langNames = { en: "English", ur: "Urdu", pa: "Punjabi", ps: "Pashto", sd: "Sindhi" };
      const targetLangName = langNames[effectiveLang()] || "English";
      const prompt = [
        `You are Terzi AI, a connected tailoring atelier agent (${agent}).`,
        `Region mode: ${state.region}. Output language: ${targetLangName}.`,
        `Always return ONLY valid JSON with a clear multi-sentence "spokenSummary" in ${targetLangName}.`,
        `Payload: ${JSON.stringify(payload)}`
      ].join(" ");

      const parts = [{ text: prompt }];
      if (typeof imageDataUrl === "string" && imageDataUrl.startsWith("data:image/")) {
        const commaIdx = imageDataUrl.indexOf(",");
        const meta = imageDataUrl.slice(5, commaIdx);
        const mimeType = meta.split(";")[0] || "image/jpeg";
        const data = imageDataUrl.slice(commaIdx + 1);
        if (data) parts.push({ inlineData: { mimeType, data } });
      }

      const endpoints = apiKey.startsWith("AQ.")
        ? [
            `https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`
          ]
        : [
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${encodeURIComponent(apiKey)}`,
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`
          ];

      for (const url of endpoints) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 14000);
        try {
          const res = await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts }],
              generationConfig: { responseMimeType: "application/json" }
            }),
            signal: controller.signal
          });
          clearTimeout(timer);
          if (res.ok) {
            const json = await res.json();
            const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || "";
            const cleaned = rawText.replace(/^\x60{3}json\s*/i, "").replace(/\x60{3}$/i, "").trim();
            const parsed = JSON.parse(cleaned);
            return { ...buildFallbackAgentData(agent, payload), ...parsed };
          }
        } catch {
          clearTimeout(timer);
        }
      }
    } catch {}
  }

  return buildFallbackAgentData(agent, payload);
}

function renderMediaSlot(containerId, imgSrc, hintText, captionText, showChalk) {
  const box = document.getElementById(containerId);
  if (!box) return;

  if (!imgSrc) {
    box.innerHTML = `
      <div class="flex h-44 flex-col items-center justify-center rounded-xl border border-slate-200 bg-white/80 px-4 text-center">
        <div class="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-lg">📷</div>
        <p class="text-xs font-medium text-slate-500">${hintText}</p>
      </div>
    `;
    return;
  }

  box.innerHTML = `
    <div class="group relative overflow-hidden rounded-xl border border-slate-200 bg-slate-900">
      <img src="${imgSrc}" alt="${captionText}" class="h-44 w-full object-cover" />
      ${showChalk ? `
        <svg viewBox="0 0 400 180" class="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <rect x="28" y="20" width="344" height="140" fill="none" stroke="#FDE047" stroke-width="2" stroke-dasharray="7 5" />
          <line x1="200" y1="16" x2="200" y2="164" stroke="#38BDF8" stroke-width="1.8" stroke-dasharray="5 5" />
          <rect x="284" y="104" width="88" height="56" fill="rgba(250, 204, 21, 0.22)" stroke="#FACC15" stroke-width="1.8" />
        </svg>
      ` : ""}
      <button
        type="button"
        data-lightbox-src="${encodeURIComponent(imgSrc)}"
        data-lightbox-caption="${captionText}"
        class="open-lightbox-btn absolute right-2.5 top-2.5 rounded-lg bg-black/70 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur-xs hover:bg-black/90"
      >
        🔍 Full View
      </button>
    </div>
  `;
}

function setBusyState(buttonId, busy) {
  const btn = document.getElementById(buttonId);
  if (!btn) return;
  btn.disabled = busy;
  btn.textContent = busy ? t().busyAgent : t().runAgent;
  btn.classList.toggle("opacity-60", busy);
}

function switchTab(nextTab) {
  state.tab = nextTab;
  ["orders", "voicemeasure", "stylestudio", "cutcheck", "qualitypass"].forEach(id => {
    const panel = document.getElementById(`panel-${id}`);
    if (panel) panel.classList.toggle("hidden", id !== nextTab);
  });
  syncActiveOrderToAgents();
  renderNavigationAndStepper();
  saveStateToStorage();
}

function renderNavigationAndStepper() {
  const tr = t();
  const pk = isPk();
  const activeBg = pk ? "bg-[#0F5132] text-white shadow-sm" : "bg-[#1B365D] text-white shadow-sm";
  const idleCls = "text-slate-700 hover:bg-slate-50";

  const activeCount = getRegOrders().filter(o => o.status !== "Delivered").length;
  const navMeta = [
    ["orders", tr.nav0, String(activeCount)],
    ["voicemeasure", tr.nav1, pk ? "5 Lang" : tr.bIntl],
    ["stylestudio", tr.nav2, tr.bSpec],
    ["cutcheck", tr.nav3, tr.bVision],
    ["qualitypass", tr.nav4, tr.bAudit]
  ];

  navMeta.forEach(([id, label, badge], idx) => {
    const btn = document.getElementById(`nav-${id}`);
    const lblEl = document.getElementById(`nav${idx}Label`);
    const badgeEl = document.getElementById(`nav${idx}Badge`);
    const mobLbl = document.getElementById(`mobNav${idx}`);
    const isCurrent = state.tab === id;

    if (btn) {
      btn.className = `flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
        isCurrent ? activeBg : idleCls
      }`;
    }
    if (lblEl) lblEl.textContent = label;
    if (mobLbl) mobLbl.textContent = label;
    if (badgeEl) {
      badgeEl.textContent = badge;
      badgeEl.className = `rounded-full px-2 py-0.5 text-[11px] ${
        isCurrent ? "bg-white/20 text-white" : "bg-slate-100 text-slate-600"
      }`;
    }

    const mobBtn = document.querySelector(`[data-mob-tab="${id}"]`);
    if (mobBtn) {
      mobBtn.className = `shrink-0 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
        isCurrent ? activeBg : "bg-slate-100 text-slate-700"
      }`;
    }
  });

  const activeOrder = getActiveOrder();
  const tagEl = document.getElementById("stepperOrderTag");
  const nodesEl = document.getElementById("stepperNodes");
  if (tagEl && activeOrder) {
    tagEl.textContent = `${activeOrder.id} • ${activeOrder.clientName}`;
  }
  if (nodesEl) {
    const steps = [
      ["voicemeasure", tr.nav1],
      ["stylestudio", tr.nav2],
      ["cutcheck", tr.nav3],
      ["qualitypass", tr.nav4]
    ];
    nodesEl.innerHTML = steps
      .map(([id, label], i) => {
        const isCur = state.tab === id;
        const cls = isCur
          ? pk
            ? "bg-[#0F5132] text-white"
            : "bg-[#1B365D] text-white"
          : "bg-slate-100 text-slate-700 hover:bg-slate-200";
        return `
          <button type="button" data-step-jump="${id}" class="step-jump-btn rounded-lg px-2.5 py-1 transition ${cls}">${label}</button>
          ${i < steps.length - 1 ? '<span class="text-slate-300">→</span>' : ""}
        `;
      })
      .join("");

    nodesEl.querySelectorAll(".step-jump-btn").forEach(b => {
      b.onclick = () => switchTab(b.getAttribute("data-step-jump"));
    });
  }
}

function renderThemeAndLabels() {
  const tr = t();
  const pk = isPk();
  const rtl = pk && effectiveLang() !== "en";

  document.documentElement.lang = effectiveLang();
  document.documentElement.dir = rtl ? "rtl" : "ltr";
  document.body.className = `min-h-screen ${pk ? "bg-[#FAF9F6]" : "bg-[#F3F6FA]"} text-[#1E293B] antialiased transition-colors duration-300`;

  const header = document.getElementById("mainHeader");
  if (header) {
    header.className = `no-print sticky top-0 z-30 relative overflow-hidden border-b ${
      pk ? "border-emerald-100" : "border-indigo-100"
    } bg-white px-4 py-3.5 lg:px-8`;
  }

  const skyline = document.getElementById("globalSkylineSvg");
  if (skyline) skyline.classList.toggle("hidden", pk);

  const monoBox = document.getElementById("brandMonogramBox");
  if (monoBox) {
    monoBox.className = `flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
      pk ? "bg-[#0F5132]" : "bg-[#1B365D]"
    } text-xl text-white shadow-sm`;
    monoBox.textContent = "✂️";
  }

  document.getElementById("brandSubtitle").textContent = tr.sub;
  document.getElementById("btnRegionPKLabel").textContent = tr.pkBtn;
  document.getElementById("btnRegionGlobalLabel").textContent = tr.glBtn;

  document.getElementById("btnRegionPK").className = `inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
    pk ? "bg-[#0F5132] text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
  }`;
  document.getElementById("btnRegionGlobal").className = `inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition ${
    !pk ? "bg-[#1B365D] text-white shadow-sm" : "text-slate-600 hover:text-slate-900"
  }`;

  document.getElementById("pkLangBox").classList.toggle("hidden", !pk);
  document.getElementById("glLangBadge").classList.toggle("hidden", pk);
  document.getElementById("glLangBadge").classList.toggle("inline-flex", !pk);

  const primaryBg = pk ? "bg-[#0F5132]" : "bg-[#1B365D]";
  ["btnOpenNewOrder", "btnRunVoice", "btnRunStyle", "btnRunCut", "btnRunQc", "btnDetailClose", "btnSaveAiKey"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.className = el.className.replace(/bg-\[#0F5132\]|bg-\[#1B365D\]/g, primaryBg);
  });

  const pipeHeading = document.getElementById("pipelineHeading");
  if (pipeHeading) {
    pipeHeading.className = `text-[11px] font-bold uppercase ${pk ? "text-[#0F5132]" : "text-[#1B365D]"}`;
    pipeHeading.textContent = `🔗 ${tr.activePipe}`;
  }
  const pipeCard = document.getElementById("pipelineCard");
  if (pipeCard) {
    pipeCard.className = `space-y-2.5 rounded-2xl border ${pk ? "border-emerald-200" : "border-indigo-200"} bg-white p-4 shadow-sm`;
  }

  document.getElementById("craftTermsHeading").textContent = pk ? tr.craftPk : tr.craftGl;
  const terms = pk ? tr.termsPk : tr.termsGl;
  document.getElementById("craftTermsList").innerHTML = terms
    .map(term => `<span class="rounded-lg border border-slate-200 ${pk ? "bg-[#FAF9F6]" : "bg-[#F3F6FA]"} px-2.5 py-1 text-xs font-medium">${term}</span>`)
    .join("");

  document.getElementById("kpi1Label").textContent = tr.k1;
  document.getElementById("kpi2Label").textContent = pk ? tr.k2Pk : tr.k2Gl;
  document.getElementById("kpi3Label").textContent = tr.k3;
  document.getElementById("kpi4Label").textContent = tr.k4;

  const regOrders = getRegOrders();
  const activeCount = regOrders.filter(o => o.status !== "Delivered").length;
  const dueTotal = regOrders
    .filter(o => o.status !== "Delivered")
    .reduce((sum, o) => sum + Math.max(0, o.amount - o.advancePaid), 0);

  document.getElementById("kpi1Val").textContent = String(activeCount);
  document.getElementById("kpi2Val").textContent = pk ? "PKR 54,200" : "$1,680";
  document.getElementById("kpi3Val").textContent = "98.7%";
  document.getElementById("kpi4Val").textContent = pk ? `PKR ${dueTotal.toLocaleString()}` : `$${dueTotal.toLocaleString()}`;

  document.getElementById("orderSearchInput").placeholder = tr.search;
  document.getElementById("btnOpenNewOrder").textContent = tr.newOrderBtn;
  document.getElementById("btnResetDemoData").textContent = tr.resetBtn;
  document.getElementById("thClient").textContent = tr.colClient;
  document.getElementById("thGarment").textContent = tr.colGarment;
  document.getElementById("thQuote").textContent = tr.colQuote;
  document.getElementById("thStage").textContent = tr.colStage;
  document.getElementById("thAction").textContent = tr.colAction;

  document.getElementById("voiceHeading").textContent = tr.voiceTitle;
  document.getElementById("voiceSub").textContent = tr.voiceSub;
  document.getElementById("btnLoadReturning").textContent = tr.retClient;
  document.getElementById("btnMicToggle").textContent = state.isRecording ? tr.micOff : tr.micOn;

  document.getElementById("styleHeading").textContent = tr.styleTitle;
  document.getElementById("styleSub").textContent = tr.styleSub;
  document.getElementById("btnPrintStyle").textContent = tr.printBtn;
  document.getElementById("btnJumpCutFromStyle").textContent = tr.nextCutBtn;
  document.getElementById("btnJumpStyleFromVoice").textContent = tr.nextStyleBtn;
  document.getElementById("btnJumpQcFromCut").textContent = tr.nextQcBtn;
  document.getElementById("btnToggleChalkGuide").textContent = tr.chalkOverlayBtn;
  document.getElementById("stepperSubtitle").textContent = tr.stepperSub;

  const lblMap = [
    ["lblStyleOccasion", tr.lblStyleOcc],
    ["lblStyleNotes", tr.lblStyleNotes],
    ["lblCutStyle", tr.lblCutStyle],
    ["lblCutWidth", tr.lblCutWidth],
    ["lblCutLength", tr.lblCutLength],
    ["lblCutMeas", tr.lblCutMeas],
    ["lblQcSelect", tr.lblQcSelect]
  ];
  lblMap.forEach(([id, txt]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = txt;
  });

  document.getElementById("cutHeading").textContent = pk ? tr.cutTitlePk : tr.cutTitleGl;
  document.getElementById("cutSub").textContent = tr.cutSub;

  document.getElementById("qcHeading").textContent = tr.qcTitle;
  document.getElementById("qcSub").textContent = tr.qcSub;
  document.getElementById("btnCopyQcWa").textContent = tr.copyWa;
  document.getElementById("btnMarkDeliveredQc").textContent = tr.markDelivered;

  document.querySelectorAll("[data-upload-btn-label]").forEach(el => {
    el.textContent = tr.uploadPhoto;
  });

  ["btnRunVoice", "btnRunStyle", "btnRunCut", "btnRunQc"].forEach(id => {
    const b = document.getElementById(id);
    if (b && !b.disabled) b.textContent = tr.runAgent;
  });

  updateSpeakButtons();
  updateAiEngineBadge();
}

function renderPipelineAndOrders() {
  const tr = t();
  const pk = isPk();
  const regOrders = getRegOrders();
  const active = getActiveOrder();

  const pipeSel = document.getElementById("pipelineSelect");
  const qcSel = document.getElementById("qcOrderSelect");
  const optionsHtml = regOrders
    .map(o => `<option value="${o.id}" ${active && o.id === active.id ? "selected" : ""}>${o.id} • ${o.clientName} (${tr.statuses[o.status] || o.status})</option>`)
    .join("");
  if (pipeSel) pipeSel.innerHTML = optionsHtml;
  if (qcSel) qcSel.innerHTML = optionsHtml;

  const snap = document.getElementById("pipelineOrderSnapshot");
  if (snap && active) {
    const due = Math.max(0, active.amount - active.advancePaid);
    snap.innerHTML = `
      <div class="font-bold text-slate-800">${active.garment}</div>
      <div class="truncate">${active.measurements}</div>
      <div class="flex items-center justify-between pt-0.5 text-[10px] font-bold">
        <span class="${pk ? "text-[#0F5132]" : "text-[#1B365D]"}">${tr.statuses[active.status] || active.status}</span>
        <span class="text-amber-700">${tr.duePrefix} ${active.currency} ${due.toLocaleString()}</span>
      </div>
    `;
  }

  const filterBar = document.getElementById("stageFilterBar");
  if (filterBar) {
    const filters = ["All", "Intake", "Cut Verified", "Stitching", "QC Certified", "Delivered"];
    filterBar.innerHTML = filters
      .map(st => {
        const activeChip = state.stageFilter === st;
        const label = st === "All" ? tr.allFilter : tr.statuses[st] || st;
        return `<button type="button" data-stage-filter="${st}" class="stage-filter-btn rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
          activeChip
            ? pk
              ? "bg-[#0F5132] text-white"
              : "bg-[#1B365D] text-white"
            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
        }">${label}</button>`;
      })
      .join("");

    filterBar.querySelectorAll(".stage-filter-btn").forEach(btn => {
      btn.onclick = () => {
        state.stageFilter = btn.getAttribute("data-stage-filter");
        renderPipelineAndOrders();
      };
    });
  }

  const q = state.query.trim().toLowerCase();
  const rows = regOrders.filter(o => {
    const stageOk = state.stageFilter === "All" || o.status === state.stageFilter;
    const queryOk = !q || `${o.clientName} ${o.garment} ${o.fabric} ${o.id} ${o.phone}`.toLowerCase().includes(q);
    return stageOk && queryOk;
  });

  const tbody = document.getElementById("orderTableBody");
  if (!tbody) return;

  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="p-8 text-center text-xs text-slate-500">No orders match your current filter.</td></tr>`;
    return;
  }

  tbody.innerHTML = rows
    .map(o => {
      const due = Math.max(0, o.amount - o.advancePaid);
      const pillCls = pk ? "bg-emerald-50 text-[#0F5132]" : "bg-indigo-50 text-[#1B365D]";
      return `
        <tr data-order-id="${o.id}" class="order-row cursor-pointer transition hover:bg-slate-50">
          <td class="p-3.5">
            <div class="font-bold text-slate-900">${o.clientName}</div>
            <div dir="ltr" class="text-start text-xs text-slate-500">${o.id} • ${o.phone}</div>
          </td>
          <td class="p-3.5">
            <div class="font-semibold text-slate-800">${o.garment}</div>
            <div class="text-xs text-slate-500">${o.fabric}</div>
          </td>
          <td class="p-3.5">
            <div dir="ltr" class="text-start font-bold">${o.currency} ${o.amount.toLocaleString()}</div>
            <div class="text-xs font-semibold text-amber-700">${tr.duePrefix} <span dir="ltr">${o.currency} ${due.toLocaleString()}</span></div>
          </td>
          <td class="p-3.5">
            <span class="rounded-full px-2.5 py-1 text-xs font-semibold ${pillCls}">${tr.statuses[o.status] || o.status}</span>
          </td>
          <td class="p-3.5 text-end">
            <button type="button" data-advance-id="${o.id}" class="advance-stage-btn rounded-lg px-2.5 py-1.5 text-xs font-semibold transition hover:opacity-85 ${pillCls}">
              ${tr.nextStage}
            </button>
          </td>
        </tr>
      `;
    })
    .join("");

  tbody.querySelectorAll(".order-row").forEach(trEl => {
    trEl.onclick = () => openOrderDetailModal(trEl.getAttribute("data-order-id"));
  });

  tbody.querySelectorAll(".advance-stage-btn").forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      advanceOrderStage(btn.getAttribute("data-advance-id"));
    };
  });
}

function advanceOrderStage(orderId) {
  const sequence = ["Intake", "Cut Verified", "Stitching", "QC Certified", "Delivered"];
  state.orders = state.orders.map(o => {
    if (o.id !== orderId) return o;
    const nextIdx = Math.min(sequence.indexOf(o.status) + 1, sequence.length - 1);
    return { ...o, status: sequence[nextIdx] };
  });
  saveStateToStorage();
  renderAll();
  showToast(`Updated ${orderId} workflow stage`);
}

function openOrderDetailModal(orderId) {
  const found = state.orders.find(o => o.id === orderId);
  if (!found) return;
  const loc = localizeOrder(found);
  state.modalOrderId = orderId;
  const tr = t();
  const due = Math.max(0, loc.amount - loc.advancePaid);

  document.getElementById("detailModalTitle").innerHTML = `<span dir="ltr">${loc.id}</span> • ${loc.clientName}`;
  document.getElementById("detailModalBody").innerHTML = `
    <div><strong>Phone:</strong> <span dir="ltr">${loc.phone}</span></div>
    <div><strong>Garment:</strong> ${loc.garment} (${loc.fabric})</div>
    <div><strong>Measurements:</strong> ${loc.measurements}</div>
    <div><strong>Stage:</strong> ${tr.statuses[loc.status] || loc.status} • <strong>Deadline:</strong> ${loc.deadline}</div>
    <div><strong>Notes / Handoff:</strong> ${loc.cutHandoff || loc.notes || "-"}</div>
    <div class="flex items-center justify-between border-t border-slate-200 pt-2 font-bold text-slate-900">
      <span>Total: <span dir="ltr">${loc.currency} ${loc.amount.toLocaleString()}</span></span>
      <span class="text-amber-700">${tr.duePrefix} <span dir="ltr">${loc.currency} ${due.toLocaleString()}</span></span>
    </div>
  `;

  const modal = document.getElementById("detailModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeOrderDetailModal() {
  state.modalOrderId = null;
  const modal = document.getElementById("detailModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function renderVoiceResult() {
  const box = document.getElementById("voiceResultBox");
  if (!state.voiceRes) {
    box.classList.add("hidden");
    return;
  }
  const tr = t();
  const d = state.voiceRes;
  box.classList.remove("hidden");
  document.getElementById("voiceResultTitle").textContent = `${tr.savedDelegated} (${d.clientName})`;
  document.getElementById("voiceFitMemoryAlert").innerHTML = `<strong>${tr.fitMem}</strong> ${d.fitMemoryAlert || ""}`;
  document.getElementById("voiceSummaryCard").innerHTML = `
    <strong>${d.garment}</strong> • ${d.measurements} • ${tr.quoteLbl}
    <span dir="ltr"><strong>${d.currency} ${Number(d.quoteAmount || 0).toLocaleString()}</strong></span>
  `;
}

function renderStyleResult() {
  const box = document.getElementById("styleResultBox");
  if (!state.styleRes) {
    box.classList.add("hidden");
    return;
  }
  const tr = t();
  const pk = isPk();
  box.classList.remove("hidden");
  document.getElementById("styleAssessmentText").textContent = state.styleRes.fabricAssessment || "";

  const grid = document.getElementById("styleConceptsGrid");
  const concepts = Array.isArray(state.styleRes.concepts) ? state.styleRes.concepts : [];
  grid.innerHTML = concepts
    .map((c, i) => {
      const isApplied = state.appliedStyleIndex === i;
      return `
        <div class="flex flex-col justify-between space-y-2.5 rounded-xl border ${
          isApplied ? (pk ? "border-[#0F5132] bg-emerald-50/40" : "border-[#1B365D] bg-indigo-50/40") : "border-slate-200 bg-[#FAF9F6]"
        } p-3.5 text-xs">
          <div class="space-y-1">
            <div class="text-sm font-bold ${pk ? "text-[#0F5132]" : "text-[#1B365D]"}">${c.title} • <span dir="ltr">${c.estCost}</span></div>
            <div><strong>${pk ? tr.neckLbl : tr.neckLblGl}</strong> ${c.neckline}</div>
            <div><strong>${pk ? tr.sleeveLbl : tr.sleeveLblGl}</strong> ${c.sleeves}</div>
            <div><strong>${pk ? tr.hemLbl : tr.hemLblGl}</strong> ${c.hemline}</div>
          </div>
          <button
            type="button"
            data-apply-concept="${i}"
            class="apply-concept-btn w-full rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              isApplied
                ? "bg-emerald-600 text-white"
                : "border border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
            }"
          >
            ${isApplied ? tr.specApplied : tr.applySpec}
          </button>
        </div>
      `;
    })
    .join("");

  grid.querySelectorAll(".apply-concept-btn").forEach(btn => {
    btn.onclick = () => {
      const idx = Number(btn.getAttribute("data-apply-concept"));
      const concept = concepts[idx];
      const active = getActiveOrder();
      if (!concept || !active) return;
      state.appliedStyleIndex = idx;
      const specSummary = `[${concept.title} (${concept.estCost}) — ${concept.neckline}; ${concept.sleeves}; ${concept.hemline}]`;
      state.orders = state.orders.map(o =>
        o.id === active.id
          ? {
              ...o,
              notes: `${o.notes ? o.notes + " | " : ""}${specSummary}`.slice(0, 260)
            }
          : o
      );
      saveStateToStorage();
      syncActiveOrderToAgents();
      renderStyleResult();
      showToast(`Locked "${concept.title}" into ${active.id}`);
    };
  });
}

function renderCutResult() {
  const box = document.getElementById("cutResultBox");
  const chalkBtn = document.getElementById("btnToggleChalkGuide");
  if (!state.cutRes) {
    box.classList.add("hidden");
    if (chalkBtn) chalkBtn.classList.add("hidden");
    return;
  }
  const tr = t();
  const pk = isPk();
  const d = state.cutRes;
  box.classList.remove("hidden");
  if (chalkBtn && state.cutImg) chalkBtn.classList.remove("hidden");

  document.getElementById("cutStatusBadge").textContent = `${d.status || "Cut Verified"} • ${tr.savedLbl} ${d.wasteSavedPercent || "14%"}`;
  document.getElementById("cutScrapText").innerHTML = `<strong>${pk ? tr.scrapPk : tr.scrapGl} (<span dir="ltr">${d.scrapRemnantSize || ""}</span>):</strong> ${d.scrapMonetizationIdea || ""}`;
  document.getElementById("cutProfitPill").textContent = `${d.extraScrapProfit || ""} ${tr.profitLbl}`;

  const list = document.getElementById("cutPlanList");
  const steps = Array.isArray(d.cuttingPlan) ? d.cuttingPlan : [];
  list.innerHTML = steps.map(s => `<li>${s}</li>`).join("");
}

function renderQcResult() {
  const box = document.getElementById("qcResultBox");
  if (!state.qcRes) {
    box.classList.add("hidden");
    return;
  }
  const tr = t();
  const d = state.qcRes;
  box.classList.remove("hidden");
  document.getElementById("qcScoreBanner").innerHTML = `${tr.scoreLbl} <span dir="ltr">${d.score}/100</span> • <span dir="ltr">${d.certificateId}</span> (${d.verdict})`;
  document.getElementById("qcSeamsCard").innerHTML = `<strong>${tr.seamsLbl}</strong> ${d.stitchingAlignment || ""}`;
  document.getElementById("qcSymCard").innerHTML = `<strong>${tr.symLbl}</strong> ${d.necklineAndSymmetry || ""}`;
  document.getElementById("qcAuditCard").innerHTML = `<strong>${tr.cutAuditLbl}</strong> ${d.cutCheckVerification || ""}`;
  document.getElementById("qcWhatsappPreview").innerHTML = `<strong>WhatsApp:</strong> ${d.whatsappMessage || ""}`;
}

function renderMediaSlots() {
  const tr = t();
  renderMediaSlot("styleMediaContainer", state.styleImg, tr.dropClothHint, "StyleStudio Fabric", false);
  renderMediaSlot("cutMediaContainer", state.cutImg, tr.dropClothHint, "CutCheck Cloth", state.showChalkGuide);
  renderMediaSlot("qcMediaContainer", state.qcImg, tr.dropGarmentHint, "QualityPass Garment", false);

  document.querySelectorAll(".open-lightbox-btn").forEach(btn => {
    btn.onclick = e => {
      e.stopPropagation();
      const src = decodeURIComponent(btn.getAttribute("data-lightbox-src") || "");
      const cap = btn.getAttribute("data-lightbox-caption") || "Atelier Photo";
      document.getElementById("lightboxImg").src = src;
      document.getElementById("lightboxCaption").textContent = cap;
      const lb = document.getElementById("lightboxModal");
      lb.classList.remove("hidden");
      lb.classList.add("flex");
    };
  });
}

function renderAll() {
  renderThemeAndLabels();
  renderNavigationAndStepper();
  renderPipelineAndOrders();
  renderVoiceResult();
  renderStyleResult();
  renderCutResult();
  renderQcResult();
  renderMediaSlots();
  switchTab(state.tab);
}

function bindImageDropzone(slotKey, inputId, setImgFn) {
  const inputEl = document.getElementById(inputId);
  const zoneEl = document.querySelector(`[data-dropzone="${slotKey}"]`);

  const readFile = file => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImgFn(reader.result);
        renderMediaSlots();
        renderCutResult();
        showToast("Photo uploaded to studio");
      }
    };
    reader.readAsDataURL(file);
  };

  if (inputEl) {
    inputEl.onchange = e => {
      const f = e.target.files?.[0];
      readFile(f);
      inputEl.value = "";
    };
  }

  if (zoneEl) {
    zoneEl.ondragover = e => {
      e.preventDefault();
      zoneEl.classList.add("border-emerald-500");
    };
    zoneEl.ondragleave = () => {
      zoneEl.classList.remove("border-emerald-500");
    };
    zoneEl.ondrop = e => {
      e.preventDefault();
      zoneEl.classList.remove("border-emerald-500");
      const f = e.dataTransfer?.files?.[0];
      readFile(f);
    };
  }
}

function setupEvents() {
  document.getElementById("btnRegionPK").onclick = () => {
    stopSpeech();
    state.region = "pakistan";
    const firstPk = state.orders.find(o => o.region === "pakistan");
    state.activeOrderId = firstPk ? firstPk.id : "TRZ-1041";
    state.voiceRes = null;
    state.styleRes = null;
    state.cutRes = null;
    state.qcRes = null;
    state.appliedStyleIndex = null;
    document.getElementById("voiceTextarea").value = t().defVoicePk;
    saveStateToStorage();
    renderAll();
  };

  document.getElementById("btnRegionGlobal").onclick = () => {
    stopSpeech();
    state.region = "global";
    const firstGl = state.orders.find(o => o.region === "global");
    state.activeOrderId = firstGl ? firstGl.id : "TRZ-2081";
    state.voiceRes = null;
    state.styleRes = null;
    state.cutRes = null;
    state.qcRes = null;
    state.appliedStyleIndex = null;
    document.getElementById("voiceTextarea").value = I18N.en.defVoiceGl;
    saveStateToStorage();
    renderAll();
  };

  document.getElementById("langSelect").onchange = e => {
    stopSpeech();
    state.lang = e.target.value;
    document.getElementById("voiceTextarea").value = t().defVoicePk;
    state.voiceRes = null;
    state.styleRes = null;
    state.cutRes = null;
    state.qcRes = null;
    saveStateToStorage();
    renderAll();
  };

  ["orders", "voicemeasure", "stylestudio", "cutcheck", "qualitypass"].forEach(id => {
    const btn = document.getElementById(`nav-${id}`);
    if (btn) btn.onclick = () => switchTab(id);
  });

  document.querySelectorAll("[data-mob-tab]").forEach(btn => {
    btn.onclick = () => switchTab(btn.getAttribute("data-mob-tab"));
  });

  document.getElementById("pipelineSelect").onchange = e => {
    state.activeOrderId = e.target.value;
    state.appliedStyleIndex = null;
    saveStateToStorage();
    syncActiveOrderToAgents();
    renderNavigationAndStepper();
    renderPipelineAndOrders();
  };

  document.getElementById("qcOrderSelect").onchange = e => {
    state.activeOrderId = e.target.value;
    saveStateToStorage();
    syncActiveOrderToAgents();
    renderNavigationAndStepper();
  };

  document.getElementById("orderSearchInput").oninput = e => {
    state.query = e.target.value;
    renderPipelineAndOrders();
  };

  document.getElementById("btnResetDemoData").onclick = () => {
    stopSpeech();
    localStorage.removeItem(STORAGE_KEY);
    state.orders = SEED_ORDERS.map(o => ({ ...o }));
    state.stageFilter = "All";
    state.query = "";
    state.activeOrderId = isPk() ? "TRZ-1041" : "TRZ-2081";
    state.voiceRes = null;
    state.styleRes = null;
    state.cutRes = null;
    state.qcRes = null;
    state.appliedStyleIndex = null;
    document.getElementById("orderSearchInput").value = "";
    renderAll();
    showToast("Demo ledger reset");
  };

  const openAdd = () => {
    const m = document.getElementById("newOrderModal");
    m.classList.remove("hidden");
    m.classList.add("flex");
  };
  const closeAdd = () => {
    const m = document.getElementById("newOrderModal");
    m.classList.add("hidden");
    m.classList.remove("flex");
  };
  document.getElementById("btnOpenNewOrder").onclick = openAdd;
  document.getElementById("btnCloseNewModal").onclick = closeAdd;
  document.getElementById("btnCancelNewOrder").onclick = closeAdd;

  document.getElementById("newOrderForm").onsubmit = e => {
    e.preventDefault();
    const clientName = document.getElementById("fClientName").value.trim();
    const garment = document.getElementById("fGarment").value.trim();
    if (!clientName || !garment) return;

    const id = `TRZ-${Math.floor(3000 + Math.random() * 6999)}`;
    const newItem = {
      id,
      region: state.region,
      clientName,
      phone: document.getElementById("fClientPhone").value.trim() || (isPk() ? "+92 300 0000000" : "+1 555 0199"),
      garment,
      fabric: document.getElementById("fFabric").value.trim() || (isPk() ? '44" Arz' : '60" Bolt'),
      measurements: document.getElementById("fMeasurements").value.trim() || "Custom fit",
      deadline: "In 4 Days",
      amount: Number(document.getElementById("fAmount").value) || (isPk() ? 4500 : 250),
      advancePaid: Number(document.getElementById("fAdvance").value) || 0,
      currency: isPk() ? "PKR" : "USD",
      status: "Intake",
      notes: document.getElementById("fNotes").value.trim() || "-"
    };

    state.orders = [newItem, ...state.orders];
    state.activeOrderId = id;
    e.target.reset();
    closeAdd();
    saveStateToStorage();
    renderAll();
    showToast(`Added order ${id} for ${clientName}`);
  };

  document.getElementById("btnCloseDetailModal").onclick = closeOrderDetailModal;
  document.getElementById("btnDetailClose").onclick = closeOrderDetailModal;

  document.getElementById("btnDeleteOrder").onclick = () => {
    if (!state.modalOrderId) return;
    const delId = state.modalOrderId;
    state.orders = state.orders.filter(o => o.id !== delId);
    const nextReg = state.orders.find(o => o.region === state.region);
    state.activeOrderId = nextReg ? nextReg.id : "";
    closeOrderDetailModal();
    saveStateToStorage();
    renderAll();
    showToast(`Deleted order ${delId}`);
  };

  document.getElementById("btnOpenInPipeline").onclick = () => {
    if (!state.modalOrderId) return;
    state.activeOrderId = state.modalOrderId;
    closeOrderDetailModal();
    saveStateToStorage();
    switchTab("stylestudio");
    renderAll();
  };

  document.getElementById("btnMarkPaid").onclick = () => {
    if (!state.modalOrderId) return;
    const targetId = state.modalOrderId;
    state.orders = state.orders.map(o => (o.id === targetId ? { ...o, advancePaid: o.amount } : o));
    saveStateToStorage();
    openOrderDetailModal(targetId);
    renderPipelineAndOrders();
    renderThemeAndLabels();
    showToast("Balance marked as paid");
  };

  document.getElementById("btnDetailCopyWa").onclick = () => {
    if (!state.modalOrderId) return;
    const found = state.orders.find(o => o.id === state.modalOrderId);
    if (!found) return;
    const loc = localizeOrder(found);
    const due = Math.max(0, loc.amount - loc.advancePaid);
    const msg = `Hello ${loc.clientName}, your ${loc.garment} (${loc.id}) at Terzi Atelier is ready for pickup. Balance due: ${loc.currency} ${due.toLocaleString()}.`;
    navigator.clipboard?.writeText(msg);
    showToast("Copied WhatsApp alert");
  };

  document.getElementById("btnLoadReturning").onclick = () => {
    document.getElementById("voiceTextarea").value = isPk() ? t().retVoicePk : I18N.en.retVoiceGl;
  };

  document.getElementById("btnMicToggle").onclick = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast("Voice mic not supported here—type your order notes below.");
      return;
    }
    if (state.isRecording) {
      recognitionInstance?.stop();
      state.isRecording = false;
      renderThemeAndLabels();
      return;
    }
    const rec = new SpeechRec();
    rec.lang = effectiveLang() === "en" ? "en-US" : "ur-PK";
    rec.onresult = ev => {
      const spoken = ev.results?.[0]?.[0]?.transcript || "";
      const ta = document.getElementById("voiceTextarea");
      ta.value = `${ta.value} ${spoken}`.trim();
    };
    rec.onend = () => {
      state.isRecording = false;
      renderThemeAndLabels();
    };
    recognitionInstance = rec;
    rec.start();
    state.isRecording = true;
    renderThemeAndLabels();
  };

  document.getElementById("btnRunVoice").onclick = async () => {
    if (state.isBusy) return;
    state.isBusy = true;
    setBusyState("btnRunVoice", true);
    const transcript = document.getElementById("voiceTextarea").value.trim();
    const data = await runTerziAgent("voicemeasure", { transcript });
    state.voiceRes = data;

    const newId = `TRZ-${Math.floor(3000 + Math.random() * 6999)}`;
    const newOrder = {
      id: newId,
      region: state.region,
      clientName: data.clientName || "Client",
      phone: data.phone || (isPk() ? "+92 300 7712345" : "+44 7700 900112"),
      garment: data.garment || "Custom Suit",
      fabric: data.fabric || (isPk() ? '44" Arz' : '60" Bolt'),
      measurements: data.measurements || transcript,
      deadline: data.deadline || "In 4 Days",
      amount: Number(data.quoteAmount) || (isPk() ? 4800 : 450),
      advancePaid: Number(data.advancePaid) || (isPk() ? 2000 : 200),
      currency: data.currency || (isPk() ? "PKR" : "USD"),
      status: "Intake",
      notes: data.fitMemoryAlert || "",
      cutHandoff: data.handoffToStyleStudio || ""
    };

    state.orders = [newOrder, ...state.orders];
    state.activeOrderId = newId;
    state.appliedStyleIndex = null;
    saveStateToStorage();

    state.isBusy = false;
    setBusyState("btnRunVoice", false);
    renderAll();
    showToast(`Created & delegated order ${newId}`);
  };

  document.getElementById("btnJumpStyleFromVoice").onclick = () => switchTab("stylestudio");
  document.getElementById("btnSpeakVoice").onclick = () => speakRichReport("voice", state.voiceRes);

  bindImageDropzone("style", "styleFileInput", src => {
    state.styleImg = src;
  });

  document.getElementById("btnRunStyle").onclick = async () => {
    if (state.isBusy) return;
    state.isBusy = true;
    setBusyState("btnRunStyle", true);
    const occasion = document.getElementById("styleOccasionInput").value.trim();
    const notes = document.getElementById("styleNotesInput").value.trim();
    const data = await runTerziAgent("stylestudio", { occasion, notes }, state.styleImg);
    state.styleRes = data;
    state.appliedStyleIndex = null;
    state.isBusy = false;
    setBusyState("btnRunStyle", false);
    renderStyleResult();
    renderThemeAndLabels();
    showToast("StyleStudio generated 3 specs");
  };

  document.getElementById("btnSpeakStyle").onclick = () => speakRichReport("style", state.styleRes);
  document.getElementById("btnPrintStyle").onclick = () => window.print();
  document.getElementById("btnJumpCutFromStyle").onclick = () => switchTab("cutcheck");

  bindImageDropzone("cut", "cutFileInput", src => {
    state.cutImg = src;
  });

  document.getElementById("btnToggleChalkGuide").onclick = () => {
    state.showChalkGuide = !state.showChalkGuide;
    renderMediaSlots();
  };

  document.getElementById("btnRunCut").onclick = async () => {
    if (state.isBusy) return;
    state.isBusy = true;
    setBusyState("btnRunCut", true);
    const garmentStyle = document.getElementById("cutStyleInput").value.trim();
    const fabricWidth = document.getElementById("cutWidthInput").value.trim();
    const fabricLength = document.getElementById("cutLengthInput").value.trim();
    const measurements = document.getElementById("cutMeasInput").value.trim();
    const data = await runTerziAgent("cutcheck", { garmentStyle, fabricWidth, fabricLength, measurements }, state.cutImg);
    state.cutRes = data;

    const active = getActiveOrder();
    if (active) {
      state.orders = state.orders.map(o =>
        o.id === active.id
          ? {
              ...o,
              status: o.status === "Intake" ? "Cut Verified" : o.status,
              cutHandoff: `${data.handoffToQualityPass || ""} (${data.scrapRemnantSize || ""} -> ${data.extraScrapProfit || ""})`.trim()
            }
          : o
      );
      saveStateToStorage();
    }

    state.isBusy = false;
    setBusyState("btnRunCut", false);
    renderPipelineAndOrders();
    renderCutResult();
    renderMediaSlots();
    renderThemeAndLabels();
    showToast("CutCheck completed & remnant profit calculated");
  };

  document.getElementById("btnSpeakCut").onclick = () => speakRichReport("cut", state.cutRes);
  document.getElementById("btnJumpQcFromCut").onclick = () => switchTab("qualitypass");

  bindImageDropzone("qc", "qcFileInput", src => {
    state.qcImg = src;
  });

  document.getElementById("btnRunQc").onclick = async () => {
    if (state.isBusy) return;
    state.isBusy = true;
    setBusyState("btnRunQc", true);
    const target = getActiveOrder();
    const data = await runTerziAgent(
      "qualitypass",
      {
        clientName: target?.clientName || "Client",
        garment: target?.garment || "Garment",
        measurements: target?.measurements || "",
        cutHandoff: target?.cutHandoff || target?.notes || ""
      },
      state.qcImg
    );
    state.qcRes = data;
    if (target) {
      state.orders = state.orders.map(o => (o.id === target.id ? { ...o, status: "QC Certified" } : o));
      saveStateToStorage();
    }
    state.isBusy = false;
    setBusyState("btnRunQc", false);
    renderPipelineAndOrders();
    renderQcResult();
    renderThemeAndLabels();
    showToast(`QualityPass certified ${target?.id || "order"}`);
  };

  document.getElementById("btnSpeakQc").onclick = () => speakRichReport("qc", state.qcRes);

  document.getElementById("btnCopyQcWa").onclick = () => {
    const msg = state.qcRes?.whatsappMessage;
    if (!msg) return;
    navigator.clipboard?.writeText(msg);
    showToast(t().copied);
  };

  document.getElementById("btnMarkDeliveredQc").onclick = () => {
    const active = getActiveOrder();
    if (!active) return;
    state.orders = state.orders.map(o => (o.id === active.id ? { ...o, status: "Delivered" } : o));
    saveStateToStorage();
    renderAll();
    showToast(`Marked ${active.id} as Delivered`);
  };

  document.getElementById("btnCloseLightbox").onclick = () => {
    const lb = document.getElementById("lightboxModal");
    lb.classList.add("hidden");
    lb.classList.remove("flex");
  };

  const openAiModal = () => {
    document.getElementById("aiKeyInput").value = getRuntimeApiKey();
    const m = document.getElementById("aiKeyModal");
    m.classList.remove("hidden");
    m.classList.add("flex");
  };
  const closeAiModal = () => {
    const m = document.getElementById("aiKeyModal");
    m.classList.add("hidden");
    m.classList.remove("flex");
  };
  document.getElementById("btnAiEngineStatus").onclick = openAiModal;
  document.getElementById("btnCloseAiModal").onclick = closeAiModal;

  document.getElementById("btnSaveAiKey").onclick = () => {
    const val = document.getElementById("aiKeyInput").value.trim();
    if (val) {
      localStorage.setItem(AI_KEY_STORAGE, val);
      showToast("Live AI key saved locally in browser");
    } else {
      localStorage.removeItem(AI_KEY_STORAGE);
    }
    updateAiEngineBadge();
    closeAiModal();
  };

  document.getElementById("btnClearAiKey").onclick = () => {
    localStorage.removeItem(AI_KEY_STORAGE);
    document.getElementById("aiKeyInput").value = "";
    updateAiEngineBadge();
    closeAiModal();
    showToast("Using built-in instant fallback");
  };
}

function initTerzi() {
  loadStateFromStorage();
  document.getElementById("voiceTextarea").value = isPk() ? t().defVoicePk : I18N.en.defVoiceGl;
  document.getElementById("cutLengthInput").value = isPk() ? t().defCutLPk : I18N.en.defCutLGl;
  setupEvents();
  syncActiveOrderToAgents();
  renderAll();
}

document.addEventListener("DOMContentLoaded", initTerzi);
