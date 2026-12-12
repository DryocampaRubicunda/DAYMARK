(() => {
  "use strict";

  const CAPSULE_STORAGE_KEY = "daymark_capsules_v1";
  const SETTINGS_STORAGE_KEY = "daymark_accessibility_v1";
  const LANGUAGE_STORAGE_KEY = "daymark_language_v1";
  const THEME_STORAGE_KEY = "daymark_theme_v1";
  const TRANSLATIONS = {
    mn: {
      skip: "Үндсэн агуулга руу очих", brandHome: "Daymark нүүр хуудас", mainNavLabel: "Үндсэн цэс",
      navHow: "Хэрхэн ажилладаг вэ?", navVideos: "Видеонууд", navCreate: "Капсул үүсгэх", navVault: "Миний капсулууд", navAccessibility: "Хүртээмжийн тохиргоо",
      accessibilityOpen: "Хүртээмжийн тохиргоо нээх", themeToLight: "Гэрэлтэй горимд шилжих", themeToDark: "Харанхуй горимд шилжих", themeLightTitle: "Гэрэлтэй горим", themeDarkTitle: "Харанхуй горим", signIn: "Нэвтрэх", getStarted: "Эхлэх", menuOpen: "Цэс нээх", menuClose: "Цэс хаах", languageLabel: "Хэл сонгох",
      heroKicker: "ӨНӨӨДРӨӨС ИРЭЭДҮЙД", heroTitle: "ИРЭЭДҮЙН ӨӨРТӨӨ<br><em>ЗАХИА ҮЛДЭЭ</em>",
      heroDescription: "Өнөөдрийн бодол, мөрөөдөл, дурсамжаа хадгалаад, ирээдүйн өөртөө захиа илгээгээрэй.",
      heroWrite: "ЦАГ ХУГАЦААНЫ КАПСУЛ ҮҮСГЭХ", heroLearn: "Хэрхэн ажилладгийг мэдэх", heroNote: "Өнөөдрийн бодол — ирээдүйн дурсамж.",
      heroArtAlt: "Ирээдүйд нээхээр битүүмжилсэн захианы зураглал", openWhen: "НЭЭХ ӨДӨР", timeIsRight: "ЦАГ НЬ<br>БОЛОХОД",
      forFuture: "ИРЭЭДҮЙН ӨӨРТӨӨ", dearFuture: "Сайн уу,<br><em>ирээдүйн би минь,</em>", sealedMoment: "НЭГЭН АГШНЫГ ХАДГАЛАВ", momentSafe: "Нандин мөчөө хадгаллаа.",
      featuresLabel: "Daymark-ийн онцлогууд", trustOne: "Ирээдүйн өөрт тань зориулав", trustTwo: "Таны үг, таны сонгосон өдөр", trustThree: "Завгүй өдрийн дундах бяцхан завсарлага",
      videosKicker: "ИРЭЭДҮЙН ӨӨРТЭЙГӨӨ УУЛЗАХ НЬ", videosTitle: "Цаг хугацааны капсулын тухай үзэж, санаа аваарай.", videosIntro: "Ирээдүйн өөртөө захиа бичих санаа болон бодит капсулын түүхүүдтэй танилцаарай.",
      videoOneCategory: "ИРЭЭДҮЙН ӨӨРТӨӨ ЗАХИА БИЧИХ НЬ", videoOneTitle: "5 жилийн дараа өөртөө үлдээсэн захиагаа нээлээ", videoOneText: "2020 онд ирээдүйдээ үлдээсэн бичлэгээ таван жилийн дараа эргэн үзсэн нь.",
      videoTwoCategory: "ЦАГ ХУГАЦААНЫ ТҮҮХ", videoTwoTitle: "Энэ цагийн капсулын бичлэгийг бүтээхэд 50 жил зарцуулжээ", videoTwoText: "Цагийн капсулын тухай тайлбар болон олон жилийн дараа нээсэн дурсамжууд.",
      videoThreeCategory: "ИРЭЭДҮЙН ӨӨРТӨӨ ЗАХИА", videoThreeTitle: "Ирээдүйн өөртөө бичсэн захиа", videoThreeText: "Багадаа өөртөө бичсэн захиагаа өсөж том болоод дахин уншсан богино хэмжээний кино.",
      watchVideo: "YouTube дээр үзэх ↗", videoNote: "Видеонууд YouTube-ээс ачаалагдана. Зарим бичлэг англи хадмалтай байж болно.",
      howKicker: "ГУРВАН ЭНГИЙН АЛХАМ", howTitle: "Гурван алхмаар ирээдүйн өөртөө захиа үлдээгээрэй.", howIntro: "Уран гоё бичих шаардлагагүй. Ирээдүйд өөртөө хэлэхийг хүссэн ганцхан зүйл байхад хангалттай.",
      stepOneTitle: "Захиагаа бич", stepOneText: "Өнөөдөр юу мэдэрч байгаагаа, юунд тэмүүлж байгаагаа эсвэл юуг мартахыг хүсэхгүй байгаагаа бичээрэй.",
      stepTwoTitle: "Нээх өдрөө сонго", stepTwoText: "Ирээдүйн нэг өдрийг сонгоорой. Тэр өдөр хүртэл таны захиа битүүмжлэгдсэн хэвээр байна.",
      stepThreeTitle: "Ирээдүйн өөртэйгөө уулз", stepThreeText: "Сонгосон өдөр буцаж ирээд, өнөөдрийн өөрийнхөө үлдээсэн захиаг уншаарай.",
      writeKicker: "ЗАХИА БИЧИХ ЦАГ", writeTitle: "Ирээдүйн өөртөө юу хэлмээр байна вэ?", writeIntro: "Мөрөөдөл, зорилго, таамаглал эсвэл өөртөө өгөх урам зоригийн үгээ үлдээгээрэй.",
      prompt0: "Амьдралд тань үргэлж хэвээрээ байгаасай гэж хүсдэг зүйл юу вэ?", newPrompt: "Өөр санаа авах",
      privacyNote: "Туршилтын хувилбар: таны капсул зөвхөн энэ вэб хөтөч дээр хадгалагдана. Өөр төхөөрөмжөөс нэвтэрч харахын тулд өгөгдлийн сантай холбох шаардлагатай.",
      composerKicker: "ТАНЫ ЦАГ ХУГАЦААНЫ КАПСУЛ", composerTitle: "Ирээдүйд илгээх захиа", capsuleTitleLabel: "Капсулдаа гарчиг өгөх", capsuleTitlePlaceholder: "Жишээ нь: Ирээдүйн надад үлдээх сануулга…",
      messageLabel: "Таны захиа", characterLimit: "2,000 хүртэл тэмдэгт", messagePlaceholder: "Сайн уу, ирээдүйн би минь. Өнөөдөр чамд нэг зүйлийг сануулмаар байна…", writingTip: "Ирээдүйн өөртэйгөө ярьж байгаа мэт бичээрэй.",
      unlockLabel: "Захиаг нээх өдөр", moodLabel: "Өнөөдрийн сэтгэл санаа", moodHopeful: "✧ Найдвар дүүрэн", moodCurious: "◌ Сониуч", moodGrateful: "♡ Талархсан", moodBrave: "✦ Зоригтой", moodUnsure: "☾ Эргэлзсэн ч хичээж буй", moodToday: "◎ Энгийн нэг өдөр",
      sealCapsule: "Капсулаа хадгалж, битүүмжлэх", clearForm: "Маягтыг арилгах", lockedFootnote: "Таны захиа сонгосон өдөр хүртэл битүүмжлэгдсэн байна.",
      vaultKicker: "ТАНЫ ХАДГАЛСАН ЗАХИАНУУД", vaultTitle: "Ирээдүйд зориулж хадгалсан мөчүүд.", filterLabel: "Капсул шүүх", filterAll: "Бүгд", filterWaiting: "Хүлээгдэж буй", filterReady: "Нээхэд бэлэн", storedLocal: "Энэ төхөөрөмжид хадгалсан",
      emptyTitle: "Таны анхны захиа энд хүлээж байна.", emptyText: "Ирээдүйн өөртөө зориулж өнөөдрийнхөө тухай хэдэн мөр бичээрэй.", emptyLink: "Анхны капсулаа үүсгэх",
      closingKicker: "ӨНӨӨДРӨӨС ҮЛДЭХ ДУРСАМЖ", closingTitle: "Нэг л өдөр өнөөдөр дурсамж болно.", closingText: "Ирээдүйн өөртөө уншаад инээмсэглэх хэдэн мөр үлдээгээрэй.", closingButton: "Захиа бичих",
      footerTagline: "Ирээдүйн өөрт тань зориулан бүтээв.", backTop: "Дээш буцах ↑", closeAuth: "Нэвтрэх цонхыг хаах", authKicker: "Таны цаг хугацааны жижигхэн булан",
      authLoginTitle: "Тавтай морил.", authRegisterTitle: "Шинээр эхэлье.", authLoginDescription: "Үргэлжлүүлэхийн тулд бүртгэлдээ нэвтэрнэ үү.", authRegisterDescription: "Ирээдүйд унших захиануудаа хадгалахын тулд бүртгэл үүсгээрэй.",
      accountOptions: "Бүртгэлийн сонголтууд", createAccount: "Бүртгүүлэх", emailLabel: "И-мэйл хаяг", passwordLabel: "Нууц үг", passwordPlaceholder: "Нууц үгээ оруулна уу", showPassword: "Нууц үг харуулах", hidePassword: "Нууц үг нуух", show: "Харуулах", hide: "Нуух",
      forgotPassword: "Нууц үгээ мартсан уу?", nameLabel: "Таны нэр", namePlaceholder: "Нэрээ оруулна уу", createPassword: "Нууц үг үүсгэх", passwordMinPlaceholder: "8-аас доошгүй тэмдэгт", confirmPassword: "Нууц үг давтах", confirmPasswordPlaceholder: "Нууц үгээ дахин оруулна уу", createMyAccount: "Бүртгэл үүсгэх",
      authDisclaimer: "Туршилтын хувилбар: бүртгүүлэх, нэвтрэх хэсэг одоогоор зөвхөн загвар байдлаар ажиллана. Нууц үг хадгалахгүй. Сайтыг нийтлэхээс өмнө жинхэнэ нэвтрэлтийн систем холбоно уу.",
      closeAccessibility: "Хүртээмжийн тохиргоо хаах", accessKicker: "Өөртөө тохируулан ашиглаарай", accessTitle: "Хүртээмжийн тохиргоо", accessDescription: "Сайтыг өөрт тань илүү тухтай, уншихад хялбар болгох тохиргоог сонгоно уу.",
      textSize: "Бичвэрийн хэмжээ", textSizeHelp: "Дэлгэц дээрх бичвэрийг томруулж, уншихад хялбар болгоно.", highContrast: "Өндөр ялгаралтай өнгө", highContrastHelp: "Бичвэр болон дэвсгэрийн өнгөний ялгааг нэмэгдүүлнэ.", reduceMotion: "Хөдөлгөөнийг багасгах", reduceMotionHelp: "Чимэглэлийн хөдөлгөөн болон шилжилтийн эффектийг багасгана.",
      soundCues: "Дууны дохио", soundCuesHelp: "Үндсэн үйлдлийн дараа богино, намуухан дуу тоглуулна. Анхдагчаар унтраалттай.", settingsNote: "Чухал үйлдэл бүр дэлгэц дээр бичгээр харагдана. Сайтыг ашиглахад дуу шаардлагагүй.", done: "Хаах", closeCapsule: "Капсул хаах",
      countCapsules: "{count} капсул", saved: "Хадгалсан огноо: {date}", opens: "Нээх огноо: {date}", readyStatus: "Нээхэд бэлэн", sealedStatus: "Битүүмжилсэн", openCapsule: "Капсул нээх ↗", viewDetails: "Дэлгэрэнгүй үзэх →", deleteCapsuleLabel: "Капсул устгах: {title}", deleteCapsuleTitle: "Капсул устгах",
      emptyFilterReadyTitle: "Одоогоор нээхэд бэлэн капсул алга.", emptyFilterReadyText: "Нээх өдөр нь болоход битүүмжилсэн захианууд энд харагдана.", emptyFilterWaitingTitle: "Хүлээгдэж буй капсул алга.", emptyFilterWaitingText: "Таны бүх захиа нээхэд бэлэн болжээ.", viewAllCapsules: "Бүх капсулыг харах ↗",
      detailReady: "Нээх өдөр ирлээ", detailWaiting: "Одоогоор битүүмжилсэн хэвээр", detailMetaMoment: "Нээх огноо: {date} · {mood}", readyTomorrow: "Таны захиа маргааш нээгдэнэ.", readyInDays: "Таны захиа {days} хоногийн дараа нээгдэнэ.", comeBackOn: "Захиагаа уншихын тулд {date}-нд дахин зочлоорой.", close: "Хаах", toastNotFound: "Капсул олдсонгүй.", deleteConfirm: "“{title}” капсулыг устгах уу? Энэ үйлдлийг буцаах боломжгүй.", toastDeleted: "Капсул энэ төхөөрөмжөөс устгагдлаа.",
      toastStorage: "Капсулыг энэ хөтөчид хадгалж чадсангүй. Хадгалах зай болон нууцлалын тохиргоогоо шалгана уу.", toastAddTitleMessage: "Капсулыг битүүмжлэхийн өмнө гарчиг болон захиагаа бичнэ үү.", toastFutureDate: "Өнөөдрөөс хойших огноо сонгоно уу.",
      toastSealed: "Таны капсул битүүмжлэгдлээ. Ирээдүйн нэг өдөрт зориулсан захиа тань бэлэн боллоо.", toastCleared: "Маягт ариллаа. Бэлэн болсон үедээ дахин эхлээрэй.", toastPrompt: "Танд шинэ санаа бэлдлээ.", toastLogin: "Та туршилтын хувилбарт нэвтэрлээ. Нийтлэхээс өмнө жинхэнэ нэвтрэлтийн систем холбоно уу.",
      toastPasswordMismatch: "Оруулсан нууц үгнүүд таарахгүй байна.", toastRegistered: "Туршилтын бүртгэл үүслээ. Нууц үг хадгалагдаагүй.", toastForgot: "Нууц үг сэргээх үйлчилгээг нэвтрэлтийн систем холбосны дараа ашиглах боломжтой.", toastHighOn: "Өндөр ялгаралтай өнгө асаалаа.", toastHighOff: "Өндөр ялгаралтай өнгө унтраалаа.", toastMotionOn: "Хөдөлгөөнийг багасгах тохиргоо асаалаа.", toastMotionOff: "Хөдөлгөөнийг багасгах тохиргоо унтраалаа.", toastSoundOn: "Дууны дохио асаалаа.", toastSoundOff: "Дууны дохио унтраалаа.",
      unknownDate: "Огноо тодорхойгүй", moodMoment: "Нэгэн агшин",
      prompts: ["Амьдралд тань үргэлж хэвээрээ байгаасай гэж хүсдэг зүйл юу вэ?", "Саяхан юу таныг инээлгэсэн бэ?", "Ирээдүйн өөртөө мэдүүлэхийг хүсэж буй ямар зорилгын төлөө ажиллаж байна вэ?", "Хэцүү өдөр өөртөө юу гэж хэлэх вэ?", "Одоогоор таны амьдралд хэн хамгийн чухал вэ? Яагаад?", "Та юуг шинээр мэдэж авахыг хүсэж байна вэ?", "Зориг гарган туршиж үзэхийг хүсдэг нэг зүйл юу вэ?", "Хадгалж үлдээмээр энгийн нэг өдрөө дүрслээрэй."]
    },
    en: {
      skip: "Skip to content", brandHome: "Daymark home", mainNavLabel: "Main navigation", navHow: "How it works", navVideos: "Videos", navCreate: "Create a capsule", navVault: "My capsules", navAccessibility: "Accessibility settings",
      accessibilityOpen: "Open accessibility settings", themeToLight: "Switch to light mode", themeToDark: "Switch to dark mode", themeLightTitle: "Light mode", themeDarkTitle: "Dark mode", signIn: "Sign in", getStarted: "Get started", menuOpen: "Open navigation menu", menuClose: "Close navigation menu", languageLabel: "Choose language",
      heroKicker: "FROM TODAY, TO YOUR TOMORROW", heroTitle: "WRITE TO YOUR<br><em>FUTURE SELF</em>", heroDescription: "Save today's thoughts, dreams, and memories. Choose when your future self gets to read them.",
      heroWrite: "CREATE A TIME CAPSULE", heroLearn: "See how it works", heroNote: "A message from who you are, to who you will become.", heroArtAlt: "Illustration of a sealed letter waiting for a future date", openWhen: "OPEN WHEN", timeIsRight: "THE TIME<br>IS RIGHT", forFuture: "FOR YOUR FUTURE SELF", dearFuture: "Dear<br><em>future me,</em>", sealedMoment: "SEALED WITH A MOMENT", momentSafe: "A moment, kept safe.",
      featuresLabel: "Daymark features", trustOne: "Made for your future self", trustTwo: "Your words, your timeline", trustThree: "A small pause in a fast world",
      videosKicker: "MEET YOUR FUTURE SELF", videosTitle: "Watch, explore, and get inspired.", videosIntro: "Discover ideas for writing to your future self and real stories of time capsules across the years.",
      videoOneCategory: "A MESSAGE TO YOUR FUTURE SELF", videoOneTitle: "I left myself a message 5 years ago!", videoOneText: "A video message recorded in 2020 and opened again five years later.",
      videoTwoCategory: "TIME CAPSULE HISTORY", videoTwoTitle: "This Time Capsule Video Took 50 Years to Make", videoTwoText: "A look at capsules opened decades later and the memories they preserved.",
      videoThreeCategory: "A LETTER TO YOUR FUTURE SELF", videoThreeTitle: "Letter to My Future Self", videoThreeText: "A short film about a girl rereading a letter she wrote to her older self as a child.",
      watchVideo: "Watch on YouTube ↗", videoNote: "Videos are loaded from YouTube. English captions may be useful for some of them.", howKicker: "Simple by design", howTitle: "Three steps. One little time machine.", howIntro: "No pressure to write something perfect. Just leave a little something for later.",
      stepOneTitle: "Write what matters", stepOneText: "Tell your future self what today feels like, what you're dreaming about, or what you hope you remember.", stepTwoTitle: "Choose a day", stepTwoText: "Pick a date in the future. Your capsule stays sealed until the day you chose.", stepThreeTitle: "Meet yourself again", stepThreeText: "When the date arrives, come back and read a message from a version of you who was right here.",
      writeKicker: "Start with a thought", writeTitle: "What would you like your future self to know?", writeIntro: "It can be a letter, a goal, a prediction, or a reminder that you are doing your best.", prompt0: "What is something you hope never changes about your life?", newPrompt: "Give me another prompt", privacyNote: "Demo mode: capsules are saved in this browser only. Connect a database to sync them across devices.",
      composerKicker: "YOUR TIME CAPSULE", composerTitle: "A letter to later", capsuleTitleLabel: "Give this capsule a title", capsuleTitlePlaceholder: "A little reminder for me…", messageLabel: "Your message", characterLimit: "Up to 2,000 characters", messagePlaceholder: "Dear future me, today I want you to remember…", writingTip: "Write it like you're talking to yourself.",
      unlockLabel: "Open this capsule on", moodLabel: "A feeling to remember", moodHopeful: "✧ Hopeful", moodCurious: "◌ Curious", moodGrateful: "♡ Grateful", moodBrave: "✦ Brave", moodUnsure: "☾ Unsure, but trying", moodToday: "◎ Just today", sealCapsule: "Seal this capsule", clearForm: "Clear form", lockedFootnote: "Your capsule stays locked until its chosen date.",
      vaultKicker: "Your little time collection", vaultTitle: "The things you've tucked away.", filterLabel: "Filter capsules", filterAll: "All", filterWaiting: "Waiting", filterReady: "Ready to open", storedLocal: "Stored on this device", emptyTitle: "Your first capsule is waiting to be written.", emptyText: "Leave a little note for the person you'll be later.", emptyLink: "Create your first capsule",
      closingKicker: "A thought worth keeping", closingTitle: "Someday, today will be a memory.", closingText: "Leave your future self something kind to find.", closingButton: "Write a little letter", footerTagline: "Made for the you who comes next.", backTop: "Back to top ↑",
      closeAuth: "Close sign in dialog", authKicker: "Your little corner of time", authLoginTitle: "Welcome back.", authRegisterTitle: "A fresh start.", authLoginDescription: "Sign in to continue your journey.", authRegisterDescription: "Create an account for your future notes.", accountOptions: "Account options", createAccount: "Create account", emailLabel: "Email address", passwordLabel: "Password", passwordPlaceholder: "Your password", showPassword: "Show password", hidePassword: "Hide password", show: "Show", hide: "Hide", forgotPassword: "Forgot your password?", nameLabel: "Your name", namePlaceholder: "How should we call you?", createPassword: "Create a password", passwordMinPlaceholder: "At least 8 characters", confirmPassword: "Confirm password", confirmPasswordPlaceholder: "Enter it one more time", createMyAccount: "Create my account", authDisclaimer: "Demo only: account forms are front-end previews. No password is stored or sent. Add real authentication before launch.",
      closeAccessibility: "Close accessibility settings", accessKicker: "Make this space comfortable", accessTitle: "Accessibility settings", accessDescription: "Choose the settings that make Daymark easier for you to use.", textSize: "Text size", textSizeHelp: "Make words easier to read.", highContrast: "High contrast", highContrastHelp: "Increase separation between text and background.", reduceMotion: "Reduce motion", reduceMotionHelp: "Turn off decorative movement and transitions.", soundCues: "Sound cues", soundCuesHelp: "Play a short, gentle tone after key actions. Off by default.", settingsNote: "Important actions always have visible text feedback. Sound is never required to use the site.", done: "Done", closeCapsule: "Close capsule",
      countCapsules: "{count} capsules", saved: "Saved {date}", opens: "Opens {date}", readyStatus: "Ready to open", sealedStatus: "Sealed", openCapsule: "Open capsule ↗", viewDetails: "View details →", deleteCapsuleLabel: "Delete capsule: {title}", deleteCapsuleTitle: "Delete capsule", emptyFilterReadyTitle: "Nothing is ready just yet.", emptyFilterReadyText: "Your sealed letters will appear here when their date arrives.", emptyFilterWaitingTitle: "No waiting capsules.", emptyFilterWaitingText: "Everything you've written is ready to open.", viewAllCapsules: "View all capsules ↗", detailReady: "The day has arrived", detailWaiting: "Still sealed for now", detailMetaMoment: "Opens {date} · {mood}", readyTomorrow: "Your message will be ready tomorrow.", readyInDays: "Your message will be ready in {days} days.", comeBackOn: "Come back on {date} to read it.", close: "Close", toastNotFound: "That capsule could not be found.", deleteConfirm: "Delete “{title}”? This cannot be undone.", toastDeleted: "Capsule deleted from this device.",
      toastStorage: "This browser could not save your capsule. Check available storage space or privacy settings.", toastAddTitleMessage: "Add a title and a message before sealing your capsule.", toastFutureDate: "Choose a date after today.", toastSealed: "Your capsule is sealed. A little message for another day.", toastCleared: "The form is clear. Start whenever you're ready.", toastPrompt: "A fresh prompt, just for you.", toastLogin: "Signed in to the local demo. Connect a real auth service before launch.", toastPasswordMismatch: "Those passwords do not match yet.", toastRegistered: "Your demo profile is ready. No password was stored.", toastForgot: "Password reset will work after you connect an authentication service.", toastHighOn: "High contrast is on.", toastHighOff: "High contrast is off.", toastMotionOn: "Reduced motion is on.", toastMotionOff: "Reduced motion is off.", toastSoundOn: "Sound cues are on.", toastSoundOff: "Sound cues are off.", unknownDate: "Unknown date", moodMoment: "A moment",
      prompts: ["What is something you hope never changes about your life?", "What small thing made you smile recently?", "What are you working toward that future you should know about?", "What would you tell yourself on a difficult day?", "Who is important to you right now, and why?", "What are you curious or excited to discover?", "What is one thing you want to be brave enough to try?", "Describe an ordinary moment you wish you could keep."]
    }
  };

  function readLanguage() {
    try {
      const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
      return saved === "en" || saved === "mn" ? saved : "mn";
    } catch (error) {
      return "mn";
    }
  }

  let currentLanguage = readLanguage();

  function readTheme() {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === "light" ? "light" : "dark";
    } catch (error) {
      return "dark";
    }
  }

  let currentTheme = readTheme();

  function applyTheme() {
    const isLight = currentTheme === "light";
    document.body.classList.toggle("light-mode", isLight);
    const toggle = document.getElementById("themeToggle");
    const icon = document.getElementById("themeIcon");
    if (toggle && icon) {
      icon.textContent = isLight ? "☾" : "☼";
      toggle.setAttribute("aria-label", t(isLight ? "themeToDark" : "themeToLight"));
      toggle.title = t(isLight ? "themeDarkTitle" : "themeLightTitle");
    }
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = isLight ? "#f4f1ff" : "#100e1c";
  }

  function setTheme(theme) {
    if (theme !== "dark" && theme !== "light") return;
    currentTheme = theme;
    try { localStorage.setItem(THEME_STORAGE_KEY, theme); }
    catch (error) { /* Theme remains active for this page view. */ }
    applyTheme();
  }

  function t(key, values = {}) {
    const template = TRANSLATIONS[currentLanguage][key] ?? TRANSLATIONS.en[key] ?? key;
    return String(template).replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ""));
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLanguage;
    document.title = currentLanguage === "mn" ? "Daymark — Ирээдүйн өөртөө бичих захиа" : "Daymark — A note to your future self";
    const description = $("#pageDescription");
    if (description) description.content = currentLanguage === "mn"
      ? "Ирээдүйн өөртөө захиа бич. Хадгалж, нээх өдрөө сонгоод, цаг нь ирэхэд өнөөдрийн үгстэйгээ уулзаарай."
      : "Write a message to your future self. Seal it, choose a date, and meet your words when the time is right.";

    $$('[data-i18n]').forEach(element => { element.textContent = t(element.dataset.i18n); });
    $$('[data-i18n-html]').forEach(element => { element.innerHTML = t(element.dataset.i18nHtml); });
    $$('[data-i18n-placeholder]').forEach(element => { element.placeholder = t(element.dataset.i18nPlaceholder); });
    $$('[data-i18n-aria]').forEach(element => { element.setAttribute("aria-label", t(element.dataset.i18nAria)); });
    $$('[data-i18n-title]').forEach(element => { element.title = t(element.dataset.i18nTitle); });

    $("#languageMn").classList.toggle("active", currentLanguage === "mn");
    $("#languageEn").classList.toggle("active", currentLanguage === "en");
    $("#languageMn").setAttribute("aria-pressed", String(currentLanguage === "mn"));
    $("#languageEn").setAttribute("aria-pressed", String(currentLanguage === "en"));
    if (currentPromptIndex < 0) currentPromptIndex = 0;
    $("#writingPrompt").textContent = TRANSLATIONS[currentLanguage].prompts[currentPromptIndex % TRANSLATIONS[currentLanguage].prompts.length];
    const menuIsOpen = $("#mainNav").classList.contains("open");
    $("#menuToggle").setAttribute("aria-label", t(menuIsOpen ? "menuClose" : "menuOpen"));
    applyTheme();
  }

  function setLanguage(language) {
    if (language !== "mn" && language !== "en") return;
    currentLanguage = language;
    try { localStorage.setItem(LANGUAGE_STORAGE_KEY, language); }
    catch (error) { /* The language still changes for this page view. */ }
    applyStaticTranslations();
    renderCapsules();
    if (authDialog.open) switchAuthTab(activeAuthTab);
    if (capsuleDialog.open && currentCapsuleId) {
      const id = currentCapsuleId;
      capsuleDialog.close();
      openCapsule(id);
    }
  }

  const prompts = [
    "What is something you hope never changes about your life?",
    "What small thing made you smile recently?",
    "What are you working toward that future you should know about?",
    "What would you tell yourself on a difficult day?",
    "Who is important to you right now, and why?",
    "What are you curious or excited to discover?",
    "What is one thing you want to be brave enough to try?",
    "Describe an ordinary moment you wish you could keep."
  ];

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const capsuleForm = $("#capsuleForm");
  const capsuleGrid = $("#capsuleGrid");
  const emptyState = $("#emptyState");
  const toastRegion = $("#toastRegion");
  const authDialog = $("#authDialog");
  const accessDialog = $("#accessibilityDialog");
  const capsuleDialog = $("#capsuleDialog");
  const capsuleDetailContent = $("#capsuleDetailContent");
  let activeFilter = "all";
  let currentCapsuleId = null;
  let toastTimer = null;
  let currentPromptIndex = -1;
  let activeAuthTab = "login";
  let session = null; // Demo-only session. Replace with real authentication later.
  let settings = loadSettings();

  function localDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function parseLocalDate(value) {
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
    date.setHours(0, 0, 0, 0);
    return date;
  }

  function formatDate(value, options = { day: "numeric", month: "short", year: "numeric" }) {
    const date = parseLocalDate(value);
    return date ? new Intl.DateTimeFormat(currentLanguage === "mn" ? "mn-MN" : "en-US", options).format(date) : t("unknownDate");
  }

  function todayStart() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today;
  }

  function isReady(capsule) {
    const unlock = parseLocalDate(capsule.unlockDate);
    return Boolean(unlock && unlock <= todayStart());
  }

  function daysUntil(value) {
    const unlock = parseLocalDate(value);
    if (!unlock) return null;
    return Math.max(0, Math.ceil((unlock.getTime() - todayStart().getTime()) / 86400000));
  }

  function safeRead(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      console.warn(`Could not read ${key} from local storage.`, error);
      return fallback;
    }
  }

  function getCapsules() {
    const value = safeRead(CAPSULE_STORAGE_KEY, []);
    return Array.isArray(value) ? value.filter(item => item && typeof item === "object" && typeof item.id === "string") : [];
  }

  function saveCapsules(capsules) {
    try {
      localStorage.setItem(CAPSULE_STORAGE_KEY, JSON.stringify(capsules));
      return true;
    } catch (error) {
      console.error("Could not save capsules.", error);
      showToast(t("toastStorage"), true);
      return false;
    }
  }

  function loadSettings() {
    const saved = safeRead(SETTINGS_STORAGE_KEY, {});
    return {
      textScale: Number.isInteger(Number(saved.textScale)) && Number(saved.textScale) >= 100 && Number(saved.textScale) <= 200 && Number(saved.textScale) % 10 === 0 ? Number(saved.textScale) : 100,
      highContrast: Boolean(saved.highContrast),
      reduceMotion: typeof saved.reduceMotion === "boolean" ? saved.reduceMotion : window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      soundCues: Boolean(saved.soundCues)
    };
  }

  function persistSettings() {
    try { localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings)); }
    catch (error) { console.warn("Could not save accessibility preferences.", error); }
  }

  function applySettings() {
    document.documentElement.style.setProperty("--type-scale", String(settings.textScale / 100));
    document.body.classList.toggle("high-contrast", settings.highContrast);
    document.body.classList.toggle("reduce-motion", settings.reduceMotion);
    $("#textScale").value = String(settings.textScale);
    $("#textScaleValue").textContent = `${settings.textScale}%`;
    $("#highContrast").checked = settings.highContrast;
    $("#reduceMotion").checked = settings.reduceMotion;
    $("#soundCues").checked = settings.soundCues;
  }

  function showToast(message, isError = false) {
    toastRegion.replaceChildren();
    const toast = document.createElement("div");
    toast.className = `toast${isError ? " error" : ""}`;
    toast.textContent = message;
    toastRegion.append(toast);
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.remove(), 4300);
    if (!isError) playSoundCue();
  }

  function playSoundCue() {
    if (!settings.soundCues) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    try {
      const context = new AudioContextClass();
      const now = context.currentTime;
      [523.25, 659.25].forEach((frequency, index) => {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, now + index * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.045, now + index * 0.12 + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.12 + 0.18);
        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(now + index * 0.12);
        oscillator.stop(now + index * 0.12 + 0.2);
      });
      window.setTimeout(() => context.close().catch(() => {}), 700);
    } catch (error) {
      // Audio is optional; visual feedback always remains available.
    }
  }

  function setDefaultUnlockDate() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = localDateString(tomorrow);
    $("#unlockDate").min = minDate;
    if (!$("#unlockDate").value || $("#unlockDate").value < minDate) {
      $("#unlockDate").value = minDate;
    }
  }

  function moodLabel(value) {
    const moodKeys = { "Hopeful": "moodHopeful", "Curious": "moodCurious", "Grateful": "moodGrateful", "Brave": "moodBrave", "Unsure": "moodUnsure", "Just today": "moodToday" };
    return moodKeys[value] ? t(moodKeys[value]).replace(/^[✧◌♡✦☾◎]\s*/, "") : value;
  }

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function makeCapsuleCard(capsule) {
    const ready = isReady(capsule);
    const card = makeElement("article", "capsule-card");
    const top = makeElement("div", "capsule-card-top");
    const status = makeElement("span", `status-label${ready ? " ready" : ""}`);
    const symbol = makeElement("span", "status-symbol", ready ? "✓" : "◷");
    symbol.setAttribute("aria-hidden", "true");
    status.append(symbol, document.createTextNode(ready ? t("readyStatus") : t("sealedStatus")));
    const created = makeElement("span", "capsule-date", t("saved", { date: formatDate(capsule.createdDate) }));
    top.append(status, created);

    const title = makeElement("h3", "", capsule.title);
    const excerptText = capsule.message.length > 112 ? `${capsule.message.slice(0, 112).trimEnd()}…` : capsule.message;
    const excerpt = makeElement("p", "capsule-excerpt", excerptText);
    const meta = makeElement("div", "capsule-meta");
    meta.append(makeElement("span", "", t("opens", { date: formatDate(capsule.unlockDate) })));
    if (capsule.mood) meta.append(makeElement("span", "", moodLabel(capsule.mood)));

    const actions = makeElement("div", "capsule-card-actions");
    const openButton = makeElement("button", "card-open-button", ready ? t("openCapsule") : t("viewDetails"));
    openButton.type = "button";
    openButton.addEventListener("click", () => openCapsule(capsule.id));
    const removeButton = makeElement("button", "delete-button", "×");
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", t("deleteCapsuleLabel", { title: capsule.title }));
    removeButton.title = t("deleteCapsuleTitle");
    removeButton.addEventListener("click", () => deleteCapsule(capsule.id));
    actions.append(openButton, removeButton);

    card.append(top, title, excerpt, meta, actions);
    return card;
  }

  function renderCapsules() {
    const capsules = getCapsules().sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    const readyCount = capsules.filter(isReady).length;
    const waitingCount = capsules.length - readyCount;
    $("#capsuleCount").textContent = t("countCapsules", { count: capsules.length });
    const filtered = capsules.filter(capsule => {
      if (activeFilter === "waiting") return !isReady(capsule);
      if (activeFilter === "ready") return isReady(capsule);
      return true;
    });

    capsuleGrid.replaceChildren();
    if (filtered.length === 0) {
      const empty = makeElement("div", "empty-state");
      const icon = makeElement("span", "empty-icon", "✉");
      icon.setAttribute("aria-hidden", "true");
      const heading = makeElement("h3", "", capsules.length === 0 ? t("emptyTitle") : activeFilter === "ready" ? t("emptyFilterReadyTitle") : t("emptyFilterWaitingTitle"));
      const message = makeElement("p", "", capsules.length === 0 ? t("emptyText") : activeFilter === "ready" ? t("emptyFilterReadyText") : t("emptyFilterWaitingText"));
      const link = makeElement("a", "text-link", capsules.length === 0 ? `${t("emptyLink")} ↗` : t("viewAllCapsules"));
      link.href = capsules.length === 0 ? "#write" : "#vault";
      if (capsules.length > 0) link.addEventListener("click", event => { event.preventDefault(); setFilter("all"); });
      empty.append(icon, heading, message, link);
      capsuleGrid.append(empty);
    } else {
      filtered.forEach(capsule => capsuleGrid.append(makeCapsuleCard(capsule)));
    }
    // Counts are retained for future enhancement without displaying color-only indicators.
    capsuleGrid.dataset.readyCount = String(readyCount);
    capsuleGrid.dataset.waitingCount = String(waitingCount);
  }

  function setFilter(filter) {
    activeFilter = filter;
    $$(".filter-button").forEach(button => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    renderCapsules();
  }

  function openCapsule(id) {
    const capsule = getCapsules().find(item => item.id === id);
    if (!capsule) {
      showToast(t("toastNotFound"), true);
      renderCapsules();
      return;
    }
    currentCapsuleId = id;
    capsuleDetailContent.replaceChildren();
    const icon = makeElement("div", "detail-mark", isReady(capsule) ? "✧" : "◷");
    icon.setAttribute("aria-hidden", "true");
    const status = makeElement("p", "detail-status", isReady(capsule) ? t("detailReady") : t("detailWaiting"));
    const title = makeElement("h2", "", capsule.title);
    title.id = "capsuleDialogTitle";
    const meta = makeElement("p", "detail-meta", t("detailMetaMoment", { date: formatDate(capsule.unlockDate), mood: capsule.mood ? moodLabel(capsule.mood) : t("moodMoment") }));
    capsuleDetailContent.append(icon, status, title, meta);

    if (isReady(capsule)) {
      const message = makeElement("div", "detail-message", capsule.message);
      message.setAttribute("role", "article");
      capsuleDetailContent.append(message);
    } else {
      const days = daysUntil(capsule.unlockDate);
      const unlockMessage = days === 1 ? t("readyTomorrow") : t("readyInDays", { days });
      const locked = makeElement("div", "detail-locked", `${unlockMessage} ${t("comeBackOn", { date: formatDate(capsule.unlockDate) })}`);
      capsuleDetailContent.append(locked);
    }

    const actions = makeElement("div", "detail-actions");
    const close = makeElement("button", "button button-outline", t("close"));
    close.type = "button";
    close.addEventListener("click", () => capsuleDialog.close());
    actions.append(close);
    capsuleDetailContent.append(actions);
    capsuleDialog.showModal();
  }

  function deleteCapsule(id) {
    const capsule = getCapsules().find(item => item.id === id);
    if (!capsule) return;
    const accepted = window.confirm(t("deleteConfirm", { title: capsule.title }));
    if (!accepted) return;
    const updated = getCapsules().filter(item => item.id !== id);
    if (saveCapsules(updated)) {
      if (currentCapsuleId === id && capsuleDialog.open) capsuleDialog.close();
      renderCapsules();
      showToast(t("toastDeleted"));
    }
  }

  function switchAuthTab(tab) {
    activeAuthTab = tab;
    const loginSelected = tab === "login";
    $("#loginPanel").hidden = !loginSelected;
    $("#registerPanel").hidden = loginSelected;
    $("#loginTab").classList.toggle("active", loginSelected);
    $("#registerTab").classList.toggle("active", !loginSelected);
    $("#loginTab").setAttribute("aria-selected", String(loginSelected));
    $("#registerTab").setAttribute("aria-selected", String(!loginSelected));
    $("#authTitle").textContent = loginSelected ? t("authLoginTitle") : t("authRegisterTitle");
    $("#authDescription").textContent = loginSelected ? t("authLoginDescription") : t("authRegisterDescription");
    const focusTarget = loginSelected ? $("#loginEmail") : $("#registerName");
    window.setTimeout(() => focusTarget.focus(), 60);
  }

  function openAuth(tab = "login") {
    switchAuthTab(tab);
    authDialog.showModal();
  }

  function closeDialogById(id) {
    const dialog = document.getElementById(id);
    if (dialog && dialog.open) dialog.close();
  }

  function resetCapsuleForm() {
    capsuleForm.reset();
    setDefaultUnlockDate();
    $("#characterCount").textContent = "0 / 2000";
  }

  // Main capsule creation: persists on this device only. Replace localStorage with a protected API later.
  capsuleForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!capsuleForm.reportValidity()) return;
    const title = $("#capsuleTitle").value.trim();
    const message = $("#capsuleMessage").value.trim();
    const unlockDate = $("#unlockDate").value;
    if (!title || !message) {
      showToast(t("toastAddTitleMessage"), true);
      return;
    }
    if (!parseLocalDate(unlockDate) || unlockDate <= localDateString()) {
      showToast(t("toastFutureDate"), true);
      $("#unlockDate").focus();
      return;
    }
    const capsule = {
      id: (window.crypto && typeof window.crypto.randomUUID === "function") ? window.crypto.randomUUID() : `capsule-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      title,
      message,
      unlockDate,
      mood: $("#capsuleMood").value,
      createdAt: new Date().toISOString(),
      createdDate: localDateString()
    };
    const capsules = getCapsules();
    capsules.push(capsule);
    if (saveCapsules(capsules)) {
      setFilter("all");
      resetCapsuleForm();
      showToast(t("toastSealed"));
      $("#vault").scrollIntoView({ behavior: settings.reduceMotion ? "auto" : "smooth", block: "start" });
    }
  });

  $("#clearFormButton").addEventListener("click", () => {
    resetCapsuleForm();
    $("#capsuleTitle").focus();
    showToast(t("toastCleared"));
  });

  $("#capsuleMessage").addEventListener("input", event => {
    $("#characterCount").textContent = `${event.target.value.length} / 2000`;
  });

  $("#newPromptButton").addEventListener("click", () => {
    let next = Math.floor(Math.random() * prompts.length);
    if (prompts.length > 1 && next === currentPromptIndex) next = (next + 1) % prompts.length;
    currentPromptIndex = next;
    $("#writingPrompt").textContent = TRANSLATIONS[currentLanguage].prompts[next];
    showToast(t("toastPrompt"));
  });

  $$(".filter-button").forEach(button => button.addEventListener("click", () => setFilter(button.dataset.filter)));

  $("#openLoginButton").addEventListener("click", () => openAuth("login"));
  $("#openRegisterButton").addEventListener("click", () => openAuth("register"));
  $("#loginTab").addEventListener("click", () => switchAuthTab("login"));
  $("#registerTab").addEventListener("click", () => switchAuthTab("register"));
  $("#loginForm").addEventListener("submit", event => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    session = { email: $("#loginEmail").value.trim() };
    authDialog.close();
    showToast(t("toastLogin"));
  });
  $("#registerForm").addEventListener("submit", event => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const password = $("#registerPassword").value;
    const confirm = $("#registerConfirm").value;
    if (password !== confirm) {
      showToast(t("toastPasswordMismatch"), true);
      $("#registerConfirm").focus();
      return;
    }
    session = { name: $("#registerName").value.trim(), email: $("#registerEmail").value.trim() };
    authDialog.close();
    showToast(t("toastRegistered"));
  });
  $("#forgotPasswordButton").addEventListener("click", () => showToast(t("toastForgot")));

  $$('[data-toggle-password]').forEach(button => button.addEventListener("click", () => {
    const input = document.getElementById(button.dataset.togglePassword);
    const revealing = input.type === "password";
    input.type = revealing ? "text" : "password";
    button.textContent = revealing ? t("hide") : t("show");
    button.setAttribute("aria-label", revealing ? t("hidePassword") : t("showPassword"));
  }));

  $("#accessibilityButton").addEventListener("click", () => accessDialog.showModal());
  $("#navAccessibilityButton").addEventListener("click", () => { mainNav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); menuToggle.setAttribute("aria-label", t("menuOpen")); accessDialog.showModal(); });
  $("#languageMn").addEventListener("click", () => setLanguage("mn"));
  $("#languageEn").addEventListener("click", () => setLanguage("en"));
  $("#themeToggle").addEventListener("click", () => setTheme(currentTheme === "dark" ? "light" : "dark"));
  $("#doneSettingsButton").addEventListener("click", () => accessDialog.close());
  $("#textScale").addEventListener("input", event => {
    settings.textScale = Number(event.target.value);
    applySettings();
    persistSettings();
  });
  $("#highContrast").addEventListener("change", event => {
    settings.highContrast = event.target.checked;
    applySettings();
    persistSettings();
    showToast(settings.highContrast ? t("toastHighOn") : t("toastHighOff"));
  });
  $("#reduceMotion").addEventListener("change", event => {
    settings.reduceMotion = event.target.checked;
    applySettings();
    persistSettings();
    showToast(settings.reduceMotion ? t("toastMotionOn") : t("toastMotionOff"));
  });
  $("#soundCues").addEventListener("change", event => {
    settings.soundCues = event.target.checked;
    applySettings();
    persistSettings();
    showToast(settings.soundCues ? t("toastSoundOn") : t("toastSoundOff"));
  });

  $$('[data-close-dialog]').forEach(button => button.addEventListener("click", () => closeDialogById(button.dataset.closeDialog)));
  [authDialog, accessDialog, capsuleDialog].forEach(dialog => {
    dialog.addEventListener("click", event => {
      if (event.target === dialog) dialog.close();
    });
  });

  const menuToggle = $("#menuToggle");
  const mainNav = $("#mainNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", t(isOpen ? "menuClose" : "menuOpen"));
  });
  $$("#mainNav a").forEach(link => link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", t("menuOpen"));
  }));

  $("#currentYear").textContent = String(new Date().getFullYear());
  applyStaticTranslations();
  setDefaultUnlockDate();
  applySettings();
  renderCapsules();
})();
