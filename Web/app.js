/**
 * HOROSCOPE WEB APP ENGINE
 * Controls: HTML5 Canvas Starfield, Zodiac Database, Compatibility Match, Daily Card Pulling
 */

// ==========================================================================
// 1. ZODIAC DATABASE (繁體中文星座資料庫)
// ==========================================================================
const zodiacData = {
  aries: {
    name: '牡羊座',
    english: 'Aries',
    date: '03/21 - 04/19',
    element: 'fire',
    elementName: '火象星座',
    ruler: '火星',
    strengths: '勇敢、積極、熱情、有領導力、直率且行動力強',
    weaknesses: '衝動、急躁、缺乏耐心、自我中心、容易三分鐘熱度',
    personality: '牡羊座是黃道十二宮的第一個星座，象徵著新的開始與無盡的生命力。你擁有如火焰般炙熱的熱情與冒險精神，面對挑戰從不畏懼，總是衝鋒在最前線。直率坦誠的性格讓你深受朋友喜愛，但有時過於急躁或說話太過直接，容易無意間刺傷他人。學習在行動前深呼吸、沉澱思緒，能讓你卓越的領導力更加圓融完美。',
    love: '在感情中，牡羊座是熱烈且主動的追逐者。你相信一見鍾情，一旦鎖定目標，就會毫不保留地展現愛意。你討厭曖昧不清與拖泥帶水，渴望直率、充滿激情的戀愛關係。不過，熱情來得快去得也快是需要注意的缺點。與能帶給你新鮮感、同時包容你脾氣的風象星座（如雙子、天秤）或同屬火象的獅子、射手最為契合。',
    career: '牡羊座是天生的開拓者與領導者。你適合充滿挑戰、需要自主決策的工作，如創業家、業務主管、軍警、運動員或新創產業。你討厭墨守成規的例行公事，在充滿競爭與變革的環境中更能激發潛力。建議加強團隊協調能力與耐力，避免因一時受挫而輕言放棄。',
    health: '牡羊座主導頭部與大腦。由於精力旺盛且容易緊張，你經常面臨偏頭痛、失眠、眼部疲勞或因火氣大引起的皮膚問題。建議多做深呼吸、冥想，並保持充足水分，適度運動能幫助你宣洩過剩的精力，維持身心平衡。',
    lucky: {
      number: '9',
      color: '鮮紅色、亮橙色',
      stone: '鑽石、紅寶石',
      direction: '東方'
    },
    scores: { love: 92, career: 88, wealth: 80, health: 85 }
  },
  taurus: {
    name: '金牛座',
    english: 'Taurus',
    date: '04/20 - 05/20',
    element: 'earth',
    elementName: '土象星座',
    ruler: '金星',
    strengths: '踏實、耐性十足、審美極佳、忠誠、值得信賴',
    weaknesses: '固執、佔有慾強、過度務實、抗拒改變、不知變通',
    personality: '金牛座由象徵愛與美的金星守護，這賦予了你非凡的審美眼光與對物質生活的追求。你行事穩重、腳踏實地，做任何決定前都會深思熟慮，追求安全感與穩定性。你擁有驚人的毅力，一旦定下目標，便會默默耕耘直至成功。然而，你對習慣與物質的執著有時會顯得過於固執，甚至被認為缺乏彈性。學會適度妥協與擁抱改變，人生會更開闊。',
    love: '金牛座的愛如同細水長流，雖然缺乏驚心動魄的激情，卻能給予伴侶最深切的安全感。你在感情中非常慢熱，需要時間觀察與建立信任，但一旦認定對方，便會極其忠誠且渴望長相廝守。你對伴侶有較強的佔有慾，也注重感官的享受與生活品質。與同樣追求穩定的處女座、摩羯座，或溫柔的巨蟹座是極佳的絕配。',
    career: '你擁有出色的理財能力與對價值的敏銳度，適合從事金融財務、藝術設計、美食餐飲、園藝或房地產等領域。你做事條理分明、重視細節且極具耐力，是團隊中不可或缺的穩定基石。有時需克服拖延與過度保守的傾向。',
    health: '金牛座主導頸部、喉嚨與聲帶。你容易患有喉嚨痛、扁桃腺發炎或甲狀腺相關問題。此外，金牛座熱愛美食，需注意控制飲食分量，避免體重過重或消化系統的負擔，規律的溫和運動是保持健康的良方。',
    lucky: {
      number: '6',
      color: '粉綠色、大地色',
      stone: '祖母綠、翡翠',
      direction: '東南方'
    },
    scores: { love: 85, career: 90, wealth: 95, health: 88 }
  },
  gemini: {
    name: '雙子座',
    english: 'Gemini',
    date: '05/21 - 06/21',
    element: 'air',
    elementName: '風象星座',
    ruler: '水星',
    strengths: '聰明伶俐、適應力強、幽默風趣、求知慾旺盛、擅長社交',
    weaknesses: '善變、雙重人格、缺乏深度、容易焦慮、多話且不夠專注',
    personality: '雙子座由水星守護，思維敏捷、口才極佳，且擁有雙重性格。你像一陣風一樣，對世間萬物充滿好奇心，學習能力極強，能快速吸收新知。你擅長交際，能輕鬆融入各種社交場合，是團體中的開心果。然而，廣而不精是你的軟肋，容易因分心而半途而廢。學會專注於一件事情並深入鑽研，才能將你的聰明才智發揮到極致。',
    love: '對雙子座而言，愛情的起點通常是心靈的溝通與思想的碰撞。你無法忍受枯燥乏味的關係，渴望一個能陪你天馬行空聊天、分享新奇事物的伴侶。你喜歡輕鬆幽默的相處氛圍，有時會讓人覺得有些花心或捉摸不定。與同樣靈活的雙子、射手，或是能理解你的天秤、水瓶在一起，生活將永遠充滿樂趣。',
    career: '你適合高度依賴溝通、資訊傳播與快速變動的職業，如新聞媒體、公關策劃、行銷推廣、寫作翻譯、旅遊或教育業。你點子多、應變能力強，但需要避免眼高手低，並在執行細節時多一些耐心與毅力。',
    health: '雙子座主導雙手、肩膀與呼吸系統。你容易面臨支氣管炎、感冒、神經衰弱或因心智過度活躍導致的慢性焦慮與失眠。多進行戶外健行、練習深度呼吸與放空心靈，對你的神經系統極有幫助。',
    lucky: {
      number: '5',
      color: '明黃色、淺藍色',
      stone: '瑪瑙、黃水晶',
      direction: '西方'
    },
    scores: { love: 80, career: 85, wealth: 78, health: 82 }
  },
  cancer: {
    name: '巨蟹座',
    english: 'Cancer',
    date: '06/22 - 07/22',
    element: 'water',
    elementName: '水象星座',
    ruler: '月亮',
    strengths: '溫柔體貼、保護欲強、重情重義、直覺敏銳、熱愛家庭',
    weaknesses: '多愁善感、過度敏感、缺乏安全感、防衛心重、容易逃避',
    personality: '巨蟹座由月亮守護，擁有細膩敏銳的靈魂與豐富的情感波動。你像螃蟹一樣，外表有著堅硬的殼保護自己，內心卻無比柔軟。你極具同理心，總是體貼照顧身邊的人，視家庭與摯友為最珍貴的避風港。由於受月亮月相變化的影響，你的情緒起伏較大，容易陷入悲觀或自我防衛。學會建立健全的心理邊界，能讓你的溫柔更有力量。',
    love: '在愛情中，巨蟹座追求的是絕對的安全感與歸屬感。一旦你愛上一個人，就會將對方納入自己的保護傘下，給予無微不至的照顧與深情。你渴望穩定、溫馨的家庭生活，對於背叛極度敏感。與能帶給你安全感的土象星座（如金牛、處女、摩羯）或感性契合的天蠍、雙魚是最心心相印的組合。',
    career: '你適合需要耐心、同理心與照顧他人的職業，如護理社工、心理諮商、幼兒教育、餐飲民宿、室內設計或人力資源。你強烈的直覺與保護色彩，也讓你在團隊中扮演守護者與協調者的重要角色。',
    health: '巨蟹座主導胸部、胃部與消化系統。情緒對你的身體健康有著直接且巨大的影響，「情緒性胃痛」是你常見的毛病。建議保持心情愉快，飲食定時定量，多攝取溫熱易消化的食物，並適時宣洩壓抑的情感。',
    lucky: {
      number: '2',
      color: '銀白色、珍珠色',
      stone: '月光石、珍珠',
      direction: '北方'
    },
    scores: { love: 95, career: 82, wealth: 85, health: 80 }
  },
  leo: {
    name: '獅子座',
    english: 'Leo',
    date: '07/23 - 08/22',
    element: 'fire',
    elementName: '火象星座',
    ruler: '太陽',
    strengths: '慷慨大方、自信開朗、具領導氣質、忠誠、有創造力',
    weaknesses: '傲慢自大、愛面子、控制慾強、難以接受批評、需要過度關注',
    personality: '獅子座由太陽守護，天生自帶光芒與王者氣度。你自信開朗、心胸寬大，對於朋友極其慷慨熱情，樂於在舞台上展現才華並成為焦點。你擁有強烈的正義感與尊嚴，極力護衛弱小。然而，強烈的自尊心有時會演變成愛面子與頑固，無法忍受忽視與批評。學會放下身段、傾聽他人的聲音，會讓你真正贏得發自內心的尊敬。',
    love: '獅子座的戀愛就像一部高調華麗的偶像劇。你渴望熱烈、忠誠且值得驕傲的愛情，樂於向全世界宣告你的伴侶。在關係中你非常大方且具保護欲，但也有點霸道與強烈佔有慾，需要伴侶時常讚美與崇拜你。與熱情相投的牡羊、射手，或能給予你足夠空間與知性交流的天秤、雙子是極佳的伴侶。',
    career: '你天生適合站在舞台中心或擔任決策者，如演藝娛樂、藝術創作、企業高管、政治公關、公眾人物或教育者。你強大的組織能力與號召力能帶領團隊前行，但要注意避免獨斷獨行，多尊重合作夥伴的意見。',
    health: '獅子座主導心臟、血液循環與背部。你容易面臨高血壓、心悸或脊椎酸痛等問題。平時應避免過度勞累與情緒激動，規律進行心肺功能訓練（如慢跑、有氧運動），並維持低鹽低脂的清淡飲食。',
    lucky: {
      number: '1',
      color: '金色、黃色',
      stone: '琥珀、黃水晶',
      direction: '南方'
    },
    scores: { love: 88, career: 95, wealth: 90, health: 85 }
  },
  virgo: {
    name: '處女座',
    english: 'Virgo',
    date: '08/23 - 09/22',
    element: 'earth',
    elementName: '土象星座',
    ruler: '水星',
    strengths: '細心謹慎、邏輯力強、樂於助人、追求完美、盡職盡責',
    weaknesses: '吹毛求疵、愛嘮叨、過度焦慮、缺乏自信、墨守成規',
    personality: '處女座由水星守護，是十二星座中最注重細節、秩序與效率的星座。你擁有強大的分析能力與清晰的邏輯，做起事來井井有條，對自我要求極高，追求完美。你樂於服務他人，是個極度可靠且謙虛的朋友。但這種對完美的偏執，容易讓你不自覺地陷入吹毛求疵、對自己與他人過度苛刻的循環中，進而引發焦慮。學會「放過自己」，接受生活中的不完美，是終身課題。',
    love: '處女座在感情中非常務實且謹慎，不會輕易投入，而是默默觀察對方的言行舉止與品格。你表達愛意的方式非常低調——體現在日常瑣事的貼心照顧與默默付出中。你追求的是精神上的契合與共同成長的夥伴關係。與同樣注重細節的金牛、摩羯，或是溫柔包容的巨蟹、雙魚能建立穩定踏實的幸福。',
    career: '你細緻入微、擅長整理分析的特質，非常適合品質控管、數據分析、醫療護理、編輯寫作、精細科研、審計會計等領域。你敬業負責、追求卓越，是團隊中最讓人放心的把關者。注意不要因糾結於細節而耽誤整體進度。',
    health: '處女座主導腸道、腹部與神經系統。焦慮與壓力容易直接反映在你的腸胃上，如腸躁症、胃潰瘍或便秘。建議保持清淡飲食，固定進食時間，並透過瑜珈、散步或正念練習來釋放緊繃的神經壓力。',
    lucky: {
      number: '5',
      color: '灰色、米白色',
      stone: '藍寶石、瑪瑙',
      direction: '西北方'
    },
    scores: { love: 82, career: 92, wealth: 88, health: 84 }
  },
  libra: {
    name: '天秤座',
    english: 'Libra',
    date: '09/23 - 10/23',
    element: 'air',
    elementName: '風象星座',
    ruler: 'Venus',
    rulerName: '金星',
    strengths: '優雅迷人、善於協調、公正客觀、極具美感、愛好和平',
    weaknesses: '優柔寡斷、逃避衝突、迎合他人、意志不堅、過度在乎外表',
    personality: '天秤座由金星守護，象徵著天平的平衡與和諧。你追求公正，天生具有極佳的協調溝通天賦，總是能在各種衝突中找到折衷點，維持和平。你擁有優雅的氣質與對時尚、藝術的敏銳品味，十分在乎生活美感與人際關係的和諧。然而，為了追求完美的平衡，你經常陷入優柔寡斷的困境，甚至為了迎合他人而壓抑真實想法。學會勇敢表達自身立場與快速做決定，是你重要的成長。',
    love: '對天秤座而言，伴侶關係是生命中不可或缺的拼圖。你渴望充滿浪漫、和諧且充滿知性對談的愛情。你非常注重戀愛的儀式感與對方的外在形象及談吐。在感情中，你總是試圖保持對等的付出，但有時會顯得有些計較平衡。與風象的雙子、水瓶，或熱情互補的牡羊、獅子是讓人羨慕的登對伴侶。',
    career: '你適合需要人際協調、公關外交、藝術美學或法律公正的職業，如外交官、律師調解人、室內設計師、化妝造型師、公關公關或藝術經紀人。你優秀的社交手腕能建立廣泛的黃金人脈圈，但需要克服在關鍵時刻做決策的遲疑。',
    health: '天秤座主導腎臟、腰部與皮膚。你需要特別注意水分的補充與排毒功能，防範尿道炎、腎結石或皮膚過敏。平時避免過度飲酒與熬夜，多喝水，多攝取新鮮蔬果，維持體內的酸鹼平衡。',
    lucky: {
      number: '7',
      color: '粉藍色、粉紅色',
      stone: '蛋白石、粉晶',
      direction: '西方'
    },
    scores: { love: 90, career: 84, wealth: 82, health: 88 }
  },
  scorpio: {
    name: '天蠍座',
    english: 'Scorpio',
    date: '10/24 - 11/22',
    element: 'water',
    elementName: '水象星座',
    ruler: '冥王星',
    strengths: '意志堅定、深謀遠慮、直覺驚人、忠誠專一、極具神秘魅力',
    weaknesses: '嫉妒心強、報復心重、猜忌多疑、佔有慾極強、孤僻不善敞開心扉',
    personality: '天蠍座由冥王星與火星共同守護，擁有深不可測的神秘氣息與強大的意志力。你對人事物有著穿透性的直覺，能輕易看穿謊言與事物的本質。你非常有決心，面對逆境擁有鳳凰涅槃般的重生能力。你的情感深沉且極端，愛恨分明。由於防衛心重，你不會輕易信任他人，這讓你顯得孤僻與難以接近。學會釋懷與寬容，放下過度的掌控欲，會讓你的心靈獲得真正的自由。',
    love: '天蠍座的愛是極致、深沉且具有毀滅性的。你要求靈魂深處的絕對忠誠，一旦投入感情，便會付出全部的生命力，同時也伴隨著極強的佔有慾與嫉妒心。你無法接受任何欺騙與背叛。若能贏得你的信任，你將是最深情不移的伴侶。與同樣深情的巨蟹、雙魚，或內斂沉穩的處女、摩羯是心靈契合的黃金搭檔。',
    career: '你擁有敏銳的洞察力與研究精神，適合從事秘密偵查、心理分析、醫學科研、刑事鑑識、危機管理、金融投資或玄學探討等需要深挖底細的行業。你強大的專注力與執行力常能帶領你走向事業巔峰。',
    health: '天蠍座主導生殖器官與排泄系統。需注意泌尿系統感染、生殖系統疾病或便秘問題。定期進行身體檢查，保持私密處衛生，並透過冥想與適度運動來抒解深層積壓的精神壓力與壓抑情緒。',
    lucky: {
      number: '8',
      color: '深紅色、黑色',
      stone: '黃玉、黑曜石',
      direction: '西南方'
    },
    scores: { love: 88, career: 90, wealth: 92, health: 83 }
  },
  sagittarius: {
    name: '射手座',
    english: 'Sagittarius',
    date: '11/23 - 12/21',
    element: 'fire',
    elementName: '火象星座',
    ruler: '木星',
    strengths: '樂觀開朗、嚮往自由、慷慨大方、具哲學思考、適應力強',
    weaknesses: '粗心大意、直言不諱、缺乏責任感、過度樂觀、盲目自信',
    personality: '射手座由木星守護，象徵著智慧、擴張與幸運。你熱愛自由、熱情奔放，天生是個無可救藥的樂觀主義者。你將人生視為一場壯麗的冒險，渴望探索世界、學習多元文化並思考深奧的哲學道理。你待人真誠直率，但有時說話不拐彎抹角，容易在無意中傷人，或因粗心大意而犯錯。在追逐遠大理想的同時，學會腳踏實地與在乎細節，會讓你的理想更容易實現。',
    love: '在感情中，射手座最在乎的是精神上的自由與默契。你抗拒黏人或限制重重的關係，渴望與伴侶像朋友一樣輕鬆相處，攜手看世界。你容易被有智慧、熱愛冒險的異性吸引。雖然有時會被認為有些難以定下來，但一旦遇到能與你並肩飛翔的靈魂，你也會展現極大的忠誠。與牡羊、獅子，或雙子、天秤十分契合。',
    career: '你適合需要頻繁出差、對外交往或具備傳播性質的職業，如外語導遊、翻譯、外交官、大學教授、傳播媒體、航空業或出版業。你開闊的眼界與冒險精神能帶來源源不絕的創意，但要注意加強專案落實的持續力。',
    health: '射手座主導臀部、大腿與肝臟。你容易面臨大腿拉傷、坐骨神經痛或因過度飲酒、熬夜飲食無度引起的肝臟負擔。多進行戶外拉伸與慢跑，避免暴飲暴食，給肝臟足夠的休息時間是維持健康的關鍵。',
    lucky: {
      number: '3',
      color: '紫色、寶藍色',
      stone: '綠松石、紫水晶',
      direction: '東北方'
    },
    scores: { love: 85, career: 88, wealth: 85, health: 90 }
  },
  capricorn: {
    name: '摩羯座',
    english: 'Capricorn',
    date: '12/22 - 01/19',
    element: 'earth',
    elementName: '土象星座',
    ruler: '土星',
    strengths: '沉穩內斂、腳踏實地、紀律嚴明、極具野心、堅韌不拔',
    weaknesses: '嚴肅死板、悲觀抑鬱、過度壓抑、利己主義、缺乏生活情趣',
    personality: '摩羯座由土星守護，是十二星座中最具時間觀念、責任感與自律精神的星座。你沉穩內斂，從小就清楚自己的野心與目標，甘願付出長期的努力，一步一腳印地往山頂攀爬。你像一位嚴肅的長者，重視規律與社會秩序，值得信賴。但強烈的責任感與得失心，容易讓你顯得嚴肅刻板，甚至陷入悲觀焦慮中。適度釋放壓力，給自己一些娛樂的時間，你的成功會更加精彩。',
    love: '摩羯座的愛情觀保守且傳統。你不相信花言巧語的承諾，而是用默默耕耘的實際行動去構築未來的家。你在感情中非常慢熱且不擅表達甜言蜜語，但卻能給伴侶最堅實的物質與心理保障。你尋找的是能同甘共苦、共同奮鬥的終身伴侶。與金牛、處女是最完美的務實伴侶，與巨蟹、天蠍也能形成互補且深情的關係。',
    career: '你非常適合高度講求組織、層級與法規的行業，如企業高管、政府官員、金融審計、地產建築、學術研究或法律管理。你堅韌的毅力與出色的危機處理能力，往往能讓你在團隊中爬到至高無上的領導地位。',
    health: '摩羯座主導骨骼、關節、膝蓋與牙齒。你需要防範關節炎、骨質疏鬆、皮膚粗糙或牙齒疾患。平時要多補充鈣質，規律做溫和的伸展拉伸運動，並注意保暖關節處，避免長時間維持同一姿勢。',
    lucky: {
      number: '4',
      color: '深綠色、咖啡色',
      stone: '紅榴石、黑瑪瑙',
      direction: '北方'
    },
    scores: { love: 80, career: 98, wealth: 92, health: 86 }
  },
  aquarius: {
    name: '水瓶座',
    english: 'Aquarius',
    date: '01/20 - 02/18',
    element: 'air',
    elementName: '風象星座',
    ruler: '天王星',
    strengths: '創意無限、特立獨行、關懷社會、理性冷靜、思想前衛',
    weaknesses: '反叛叛逆、冷漠疏離、缺乏情感溫度、不按牌理出牌、難以捉摸',
    personality: '水瓶座由天王星守護，象徵著變革、創意與人道主義。你思維超前、特立獨行，討厭世俗的標籤與束縛，天生帶有叛逆的改革精神。你非常理性，喜歡用客觀的角度剖析事物，擁有強大的博愛精神，關心社會與人類整體的福祉。然而，這種極致的理性有時會讓你顯得有些冷漠孤傲，讓人覺得難以走入你的內心深處。多一點情感的流露與溫暖，人際關係會更圓融。',
    love: '在愛情中，水瓶座追求的是「心靈伴侶」與「最好的朋友」的雙重關係。你排斥過度黏膩與依賴的情感，需要極大的個人空間與隱私。你欣賞獨立、有獨特見解且智慧的伴侶。在戀愛中你表現得很冷靜，有時會讓對方誤以為不夠在乎。與雙子、天秤，或是熱情奔放、想法契合的射手、牡羊最能譜出驚艷的火花。',
    career: '你前衛的創意思維非常適合高科技創新、人工智能、科學研究、社會公益、藝術設計、科幻寫作或新媒體等行業。你討厭被指手畫腳，在自由度高、能發揮獨特觀點的團隊中，最能發揮石破天驚的創造力。',
    health: '水瓶座主導小腿、腳踝與循環系統。你容易面臨小腿痙攣、腳踝扭傷或末梢血液循環不良等狀況。平時應多做腿部按摩、促進循環的足浴，避免久坐久站，並進行規律的全身性有氧運動。',
    lucky: {
      number: '7',
      color: '天藍色、金屬色',
      stone: '紫水晶、藍寶石',
      direction: '東北方'
    },
    scores: { love: 82, career: 90, wealth: 85, health: 84 }
  },
  pisces: {
    name: '雙魚座',
    english: 'Pisces',
    date: '02/19 - 03/20',
    element: 'water',
    elementName: '水象星座',
    ruler: '海王星',
    strengths: '善良慈悲、想像力豐富、極富藝術細胞、直覺靈敏、體貼溫柔',
    weaknesses: '愛幻想、意志薄弱、容易受他人影響、多愁善感、不切實際逃避現實',
    personality: '雙魚座由海王星守護，是十二星座的最後一個星座，匯聚了十二星座的所有優缺點。你溫柔善良、感情豐富，擁有驚人的想像力與藝術天分。你天生帶有慈悲心，極易被他人的情緒感染，甚至願意為了他人做出自我犧牲。因為熱愛幻想，你經常構築一個完美的夢幻世界，當現實不如意時便躲入其中逃避。學習堅強面對現實，為自己建立清晰的底線，才能守護好你美麗的心靈。',
    love: '雙魚座是無可救藥的浪漫主義者。愛情對你而言是不可或缺的生命養分，你渴望童話般唯美、無私奉獻的親密關係。在愛中你溫柔、體貼且百依百順，但也很容易因為對方的一句話而受傷、流淚。你容易在愛情中迷失自我，需要有智慧、有安全感的伴侶來引領你。與巨蟹、天蠍，或務實沉穩的金牛、摩羯能共築最溫馨的浪漫。',
    career: '你天生充滿藝術底蘊與同理心，非常適合演藝表演、音樂繪畫、小說創作、心理治療、慈善事業、影視策劃或冥想療癒等領域。你強大的直覺與靈性，往往能創作出感人至深的靈魂巨作。',
    health: '雙魚座主導足部、淋巴系統與免疫系統。你容易有腳部浮腫、雞眼、淋巴阻塞或免疫力低下的問題。多進行足部水療與足底按摩，穿著舒適好走的鞋子，並適度宣洩壓抑的情感，避免「心因性」的免疫失調。',
    lucky: {
      number: '11',
      color: '海水綠、薰衣草紫',
      stone: '海藍寶、紫水晶',
      direction: '東南方'
    },
    scores: { love: 94, career: 80, wealth: 82, health: 80 }
  }
};

// ==========================================================================
// 2. HTML5 CANVAS BACKGROUND ANIMATION
// ==========================================================================
class Starfield {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.stars = [];
    this.shootingStars = [];
    this.mouseX = null;
    this.mouseY = null;
    this.sparkles = [];
    
    this.init();
    this.setupEventListeners();
    this.animate();
  }

  init() {
    this.resizeCanvas();
    this.stars = [];
    this.shootingStars = [];
    
    // Create base background stars (150-200 stars depending on screen size)
    const starCount = Math.min(Math.floor((this.canvas.width * this.canvas.height) / 6000), 250);
    for (let i = 0; i < starCount; i++) {
      this.stars.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 1.5 + 0.5,
        baseOpacity: Math.random() * 0.7 + 0.3,
        opacity: Math.random(),
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        color: this.getRandomStarColor()
      });
    }
  }

  getRandomStarColor() {
    const colors = [
      'rgba(255, 255, 255, ',
      'rgba(173, 216, 230, ', // Light Blue
      'rgba(255, 240, 245, ', // Lavender blush
      'rgba(255, 223, 0, '    // Gold
    ];
    return colors[Math.floor(Math.random() * colors.length)];
  }

  resizeCanvas() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  setupEventListeners() {
    window.addEventListener('resize', () => this.init());
    
    // Track mouse coordinates for subtle gravitational sparkle effect
    window.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;
      
      // Spawn mouse sparkles occasionally
      if (Math.random() < 0.2) {
        this.sparkles.push({
          x: this.mouseX,
          y: this.mouseY,
          size: Math.random() * 2 + 1,
          opacity: 1,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          decay: Math.random() * 0.02 + 0.01
        });
      }
    });

    window.addEventListener('mouseleave', () => {
      this.mouseX = null;
      this.mouseY = null;
    });
  }

  animate() {
    requestAnimationFrame(() => this.animate());
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // Draw & update static background stars
    this.stars.forEach(star => {
      star.opacity += star.twinkleSpeed;
      if (star.opacity > 1 || star.opacity < 0) {
        star.twinkleSpeed = -star.twinkleSpeed;
      }
      // Keep opacity within bounds
      const currentOpacity = Math.max(0, Math.min(star.baseOpacity * star.opacity, 1));
      
      // Simple mouse interaction (stars push slightly away from mouse)
      let displayX = star.x;
      let displayY = star.y;
      if (this.mouseX !== null && this.mouseY !== null) {
        const dx = star.x - this.mouseX;
        const dy = star.y - this.mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          const force = (120 - dist) / 120;
          displayX += (dx / dist) * force * 10;
          displayY += (dy / dist) * force * 10;
        }
      }

      this.ctx.beginPath();
      this.ctx.arc(displayX, displayY, star.size, 0, Math.PI * 2);
      this.ctx.fillStyle = star.color + currentOpacity + ')';
      this.ctx.fill();
    });

    // Draw and update mouse sparkles
    this.sparkles.forEach((sparkle, index) => {
      sparkle.x += sparkle.vx;
      sparkle.y += sparkle.vy;
      sparkle.opacity -= sparkle.decay;
      
      if (sparkle.opacity <= 0) {
        this.sparkles.splice(index, 1);
        return;
      }

      this.ctx.beginPath();
      this.ctx.arc(sparkle.x, sparkle.y, sparkle.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(255, 215, 0, ${sparkle.opacity})`;
      this.ctx.fill();
    });

    // Spawn shooting stars randomly
    if (Math.random() < 0.008 && this.shootingStars.length < 3) {
      this.shootingStars.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * (this.canvas.height / 2),
        length: Math.random() * 80 + 40,
        speed: Math.random() * 8 + 4,
        angle: Math.PI / 4 + (Math.random() - 0.5) * 0.1, // around 45 degrees
        opacity: 1
      });
    }

    // Draw and update shooting stars
    this.shootingStars.forEach((sStar, index) => {
      const dx = Math.cos(sStar.angle) * sStar.length;
      const dy = Math.sin(sStar.angle) * sStar.length;
      
      const grad = this.ctx.createLinearGradient(sStar.x, sStar.y, sStar.x - dx, sStar.y - dy);
      grad.addColorStop(0, `rgba(255, 255, 255, ${sStar.opacity})`);
      grad.addColorStop(0.3, `rgba(255, 215, 0, ${sStar.opacity * 0.5})`);
      grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

      this.ctx.beginPath();
      this.ctx.strokeStyle = grad;
      this.ctx.lineWidth = 2;
      this.ctx.lineCap = 'round';
      this.ctx.moveTo(sStar.x, sStar.y);
      this.ctx.lineTo(sStar.x - dx, sStar.y - dy);
      this.ctx.stroke();

      // Update position
      const moveX = Math.cos(sStar.angle) * sStar.speed;
      const moveY = Math.sin(sStar.angle) * sStar.speed;
      sStar.x += moveX;
      sStar.y += moveY;
      sStar.opacity -= 0.02;

      // Remove off-screen or faded shooting stars
      if (sStar.opacity <= 0 || sStar.x > this.canvas.width || sStar.y > this.canvas.height) {
        this.shootingStars.splice(index, 1);
      }
    });
  }
}

// ==========================================================================
// 3. UI HELPER UTILITIES & ELEMENT COLORS MAPPING
// ==========================================================================
const elementStyles = {
  fire: {
    color: '#ff4e50',
    shadow: 'rgba(255, 78, 80, 0.4)',
    glow: 'rgba(255, 78, 80, 0.15)'
  },
  earth: {
    color: '#00b0ff',
    shadow: 'rgba(0, 176, 255, 0.4)',
    glow: 'rgba(0, 176, 255, 0.15)'
  },
  air: {
    color: '#00f2fe',
    shadow: 'rgba(0, 242, 254, 0.4)',
    glow: 'rgba(0, 242, 254, 0.15)'
  },
  water: {
    color: '#e100ff',
    shadow: 'rgba(225, 0, 255, 0.4)',
    glow: 'rgba(225, 0, 255, 0.15)'
  }
};

function getElementTheme(element) {
  return elementStyles[element.toLowerCase()] || { color: '#ffffff', shadow: 'rgba(255,255,255,0.2)', glow: 'rgba(255,255,255,0.05)' };
}

// ==========================================================================
// 4. MAIN WEB APPLICATION MANAGEMENT
// ==========================================================================
class HoroscopeApp {
  constructor() {
    this.activeZodiacId = null;
    this.init();
  }

  init() {
    // 1. Initialize background stars
    new Starfield('space-canvas');

    // 2. Generate Zodiac Signs Cards Grid
    this.renderZodiacGrid();

    // 3. Bind navigation active indicators and simple scroll highlighting
    this.setupNavigation();

    // 4. Bind Modal Events
    this.setupModalEvents();

    // 5. Setup Match Calculator
    this.setupCompatibilityCalculator();

    // 6. Setup Daily Fortune Card System
    this.setupDailyFortuneTeller();
  }

  renderZodiacGrid() {
    const grid = document.querySelector('.zodiac-grid');
    if (!grid) return;

    grid.innerHTML = '';
    Object.keys(zodiacData).forEach(key => {
      const data = zodiacData[key];
      const theme = getElementTheme(data.element);
      
      const card = document.createElement('div');
      card.className = 'zodiac-card';
      card.setAttribute('data-id', key);
      
      // Assign custom properties for CSS hover glow effects
      card.style.setProperty('--element-color', theme.color);
      card.style.setProperty('--element-color-shadow', theme.shadow);
      card.style.setProperty('--element-color-light', theme.glow);

      const iconMarkup = getZodiacSvg(key, 'grid-icon');

      card.innerHTML = `
        <span class="element-badge ${data.element}">${data.elementName}</span>
        <div class="zodiac-icon-wrapper">
          ${iconMarkup}
        </div>
        <h3 class="zodiac-name">${data.name}</h3>
        <p class="zodiac-date">${data.date}</p>
        <span class="zodiac-ruler">守護星: ${data.ruler}</span>
      `;

      card.addEventListener('click', () => this.openZodiacDetails(key));
      grid.appendChild(card);
    });
  }

  setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-menu a');
    const sections = document.querySelectorAll('section');

    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
          window.scrollTo({
            top: targetSection.offsetTop - 75,
            behavior: 'smooth'
          });
        }

        // Update active class immediately
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });

    // Simple scroll highlighting for navigation
    window.addEventListener('scroll', () => {
      let currentSectionId = '';
      const scrollPos = window.scrollY + 150;

      sections.forEach(section => {
        if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
          currentSectionId = '#' + section.getAttribute('id');
        }
      });

      if (currentSectionId) {
        navLinks.forEach(link => {
          if (link.getAttribute('href') === currentSectionId) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }

  setupModalEvents() {
    const overlay = document.getElementById('details-modal');
    const closeBtn = document.querySelector('.modal-close');
    const tabButtons = document.querySelectorAll('.tab-btn');

    if (!overlay) return;

    // Close when clicking X
    closeBtn.addEventListener('click', () => this.closeZodiacDetails());

    // Close when clicking outside content container
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        this.closeZodiacDetails();
      }
    });

    // Close on Escape key press
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && overlay.classList.contains('open')) {
        this.closeZodiacDetails();
      }
    });

    // Setup Tabs switching inside Modal
    tabButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetTab = btn.getAttribute('data-tab');
        
        // Toggle tab button active
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Toggle panel display
        const panels = document.querySelectorAll('.tab-pane');
        panels.forEach(panel => {
          panel.classList.remove('active');
          if (panel.getAttribute('id') === `tab-${targetTab}`) {
            panel.classList.add('active');
          }
        });

        // If traits tab is clicked, rerun animation
        if (targetTab === 'personality') {
          this.animateProgressCircles();
        }
      });
    });
  }

  openZodiacDetails(id) {
    const data = zodiacData[id];
    if (!data) return;
    this.activeZodiacId = id;

    const overlay = document.getElementById('details-modal');
    const modal = document.querySelector('.modal-container');
    const theme = getElementTheme(data.element);

    // Apply color variables directly to modal
    modal.style.setProperty('--element-color', theme.color);
    modal.style.setProperty('--element-color-shadow', theme.shadow);

    // 1. Populate Header info
    document.getElementById('modal-zodiac-name').textContent = data.name;
    document.getElementById('modal-zodiac-english').textContent = data.english;
    document.getElementById('modal-zodiac-date').textContent = data.date;
    document.getElementById('modal-zodiac-ruler').textContent = data.ruler;
    document.getElementById('modal-zodiac-element').textContent = data.elementName;
    document.getElementById('modal-zodiac-element').className = `element-badge ${data.element}`;

    // Populate Icon
    document.getElementById('modal-icon-container').innerHTML = getZodiacSvg(id, 'modal-svg');

    // 2. Populate Tab Contents
    // Personality Tab
    document.getElementById('trait-strengths').textContent = data.strengths;
    document.getElementById('trait-weaknesses').textContent = data.weaknesses;
    document.getElementById('trait-desc-p').textContent = data.personality;
    
    // Love Tab
    document.getElementById('tab-love-content').textContent = data.love;
    // Career Tab
    document.getElementById('tab-career-content').textContent = data.career;
    // Health Tab
    document.getElementById('tab-health-content').textContent = data.health;
    // Lucky Elements Tab
    document.getElementById('lucky-num').textContent = data.lucky.number;
    document.getElementById('lucky-col').textContent = data.lucky.color;
    document.getElementById('lucky-sto').textContent = data.lucky.stone;
    document.getElementById('lucky-dir').textContent = data.lucky.direction;

    // Reset default active tab to personality
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(t => t.classList.remove('active'));
    document.querySelector('.tab-btn[data-tab="personality"]').classList.add('active');

    const panes = document.querySelectorAll('.tab-pane');
    panes.forEach(p => p.classList.remove('active'));
    document.getElementById('tab-personality').classList.add('active');

    // Set dynamic ratings data-value
    document.getElementById('circle-love').setAttribute('data-value', data.scores.love);
    document.getElementById('circle-career').setAttribute('data-value', data.scores.career);
    document.getElementById('circle-wealth').setAttribute('data-value', data.scores.wealth);
    document.getElementById('circle-health').setAttribute('data-value', data.scores.health);

    // 3. Open Modal and trigger circle chart animation
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden'; // Lock background scrolling
    
    setTimeout(() => {
      this.animateProgressCircles();
    }, 100);
  }

  closeZodiacDetails() {
    const overlay = document.getElementById('details-modal');
    if (overlay) {
      overlay.classList.remove('open');
      document.body.style.overflow = ''; // Unlock scrolling
      
      // Reset circle dashoffset
      const circles = document.querySelectorAll('.progress-circle');
      circles.forEach(circle => {
        circle.style.strokeDashoffset = '226';
      });
    }
  }

  animateProgressCircles() {
    const circles = document.querySelectorAll('.progress-circle');
    circles.forEach(circle => {
      const val = parseInt(circle.closest('.radial-progress').getAttribute('data-value')) || 0;
      const radius = 36;
      const circumference = 2 * Math.PI * radius; // Approx 226
      const offset = circumference - (val / 100) * circumference;
      circle.style.strokeDashoffset = offset;
    });
  }

  // ==========================================================================
  // 5. ZODIAC COMPATIBILITY CALCULATOR ENGINE
  // ==========================================================================
  setupCompatibilityCalculator() {
    const signSelectA = document.getElementById('match-sign-a');
    const signSelectB = document.getElementById('match-sign-b');
    const iconDisplayA = document.getElementById('match-icon-a');
    const iconDisplayB = document.getElementById('match-icon-b');
    const matchBtn = document.getElementById('btn-calculate-match');
    const resultContainer = document.querySelector('.match-result-container');

    // Load dropdown options
    const dropdowns = [signSelectA, signSelectB];
    dropdowns.forEach(dropdown => {
      if (!dropdown) return;
      dropdown.innerHTML = '<option value="" disabled selected>請選擇星座</option>';
      Object.keys(zodiacData).forEach(key => {
        const option = document.createElement('option');
        option.value = key;
        option.textContent = zodiacData[key].name;
        dropdown.appendChild(option);
      });
    });

    // Dropdown change handlers
    signSelectA.addEventListener('change', () => {
      const val = signSelectA.value;
      const theme = getElementTheme(zodiacData[val].element);
      iconDisplayA.innerHTML = getZodiacSvg(val, 'match-svg');
      iconDisplayA.className = 'selector-icon-display selected';
      iconDisplayA.style.setProperty('--element-color', theme.color);
      iconDisplayA.style.setProperty('--element-color-shadow', theme.shadow);
    });

    signSelectB.addEventListener('change', () => {
      const val = signSelectB.value;
      const theme = getElementTheme(zodiacData[val].element);
      iconDisplayB.innerHTML = getZodiacSvg(val, 'match-svg');
      iconDisplayB.className = 'selector-icon-display selected';
      iconDisplayB.style.setProperty('--element-color', theme.color);
      iconDisplayB.style.setProperty('--element-color-shadow', theme.shadow);
    });

    // Click trigger for calculation
    matchBtn.addEventListener('click', () => {
      const signA = signSelectA.value;
      const signB = signSelectB.value;

      if (!signA || !signB) {
        alert('請先選擇雙方的星座！');
        return;
      }

      // Hide results first for animation reset
      resultContainer.style.display = 'none';
      
      // Trigger laser pulses in connector lines
      const linePulse = document.querySelector('.connector-pulse');
      if (linePulse) {
        linePulse.style.animation = 'laserSweep 0.8s infinite linear';
      }

      // Calculate compatibility scores after a brief animation delay
      setTimeout(() => {
        this.calculateCompatibility(signA, signB);
      }, 800);
    });
  }

  calculateCompatibility(idA, idB) {
    const dataA = zodiacData[idA];
    const dataB = zodiacData[idB];
    const resultContainer = document.querySelector('.match-result-container');

    // Compatibility matrix based on Elements (Fire, Earth, Air, Water)
    // Same element = 90%
    // Friendly elements: Fire-Air = 85%, Earth-Water = 85%
    // Neutral elements: Fire-Earth = 60%, Air-Water = 60%, Earth-Air = 55%
    // Clashing elements: Fire-Water = 40%
    const elementsMap = {
      fire: { fire: 90, air: 85, earth: 60, water: 45 },
      earth: { earth: 90, water: 85, fire: 60, air: 55 },
      air: { air: 90, fire: 85, water: 60, earth: 55 },
      water: { water: 90, earth: 85, air: 60, fire: 45 }
    };

    let loveScore = elementsMap[dataA.element][dataB.element];
    
    // Add specific golden match rules
    const pairing = [idA, idB].sort().join('-');
    const goldenMatches = {
      // Best matches
      'aries-leo': 98, 'aries-sagittarius': 95, 'aries-gemini': 90, 'aries-libra': 92,
      'taurus-virgo': 98, 'taurus-capricorn': 95, 'taurus-cancer': 92, 'taurus-scorpio': 90,
      'gemini-libra': 98, 'gemini-aquarius': 95, 'gemini-sagittarius': 90, 'gemini-leo': 92,
      'cancer-scorpio': 98, 'cancer-pisces': 95, 'cancer-taurus': 92, 'cancer-capricorn': 90,
      'leo-sagittarius': 98, 'leo-libra': 92, 'leo-aquarius': 90,
      'virgo-capricorn': 98, 'virgo-cancer': 92, 'virgo-pisces': 90,
      'libra-aquarius': 98, 'libra-sagittarius': 92,
      'scorpio-pisces': 98, 'scorpio-taurus': 90,
      'sagittarius-aquarius': 92,
      'capricorn-pisces': 92,
      
      // Challenging matches (slightly adjusted so it is never 0% but astroligically lower)
      'aries-cancer': 45, 'aries-capricorn': 40,
      'taurus-leo': 45, 'taurus-aquarius': 40,
      'gemini-virgo': 45, 'gemini-pisces': 40,
      'cancer-libra': 45,
      'leo-scorpio': 42,
      'virgo-sagittarius': 45,
      'libra-capricorn': 40,
      'scorpio-aquarius': 45,
      'sagittarius-pisces': 48,
    };

    if (goldenMatches[pairing]) {
      loveScore = goldenMatches[pairing];
    } else if (idA === idB) {
      loveScore = 80; // Same sign is highly understanding but lacks contrast
    }

    // Generate friendship & work scores based on love score
    const friendshipScore = Math.min(100, Math.max(30, loveScore + (Math.floor(Math.random() * 15) - 7)));
    const workScore = Math.min(100, Math.max(30, (140 - loveScore) + (Math.floor(Math.random() * 10) - 5))); // Invert slightly to symbolize focus

    // Generate Description text based on score
    let verdictTitle = '';
    let verdictText = '';

    if (loveScore >= 90) {
      verdictTitle = '天作之合・靈魂共鳴 (90% - 100%)';
      verdictText = `【${dataA.name}】與【${dataB.name}】是極具默契的夢幻組合！兩人在性格上或有高度的共鳴，或能完美地互補缺陷。風象與火象的烈火輕風，或是土象與水象的肥沃滋養，讓你們能毫不費力地理解對方的想法。相處時充滿了溫馨與快樂，幾乎不需要太多的磨合，就能攜手度過重重難關，屬於令人稱羨的頂級配對。`;
    } else if (loveScore >= 75) {
      verdictTitle = '相得益彰・和諧穩定 (75% - 89%)';
      verdictText = `【${dataA.name}】與【${dataB.name}】是穩定發展且極具吸引力的組合。你們彼此欣賞對方的優點，也能在日常交往中給予對方足夠的尊重與理解。雖然偶爾會因生活細節或意見不一產生摩擦，但你們都願意靜下心來溝通，並在包容與妥協中讓感情升溫。只要多加珍惜，這段關係能開出非常燦爛長久的花朵。`;
    } else if (loveScore >= 60) {
      verdictTitle = '和而不同・細水長流 (60% - 74%)';
      verdictText = `【${dataA.name}】與【${dataB.name}】的相遇需要一點時間去發酵。你們代表著截然不同的價值觀或思考維度，彼此感到好奇卻又有些摸不著頭腦。這段感情不會有一見鍾情的熱烈，但透過日常工作、朋友圈的相處，能慢慢發現對方的可靠之處。只要雙方各退一步，不要固執己見，也能建立穩定的感情基礎。`;
    } else {
      verdictTitle = '相愛相殺・考驗重重 (40% - 59%)';
      verdictText = `【${dataA.name}】與【${dataB.name}】在一起像是一場心靈的深度修煉。兩人在星座象性上存在著根本性的對立（例如水火不容或風土相克），很容易因為一言不合而爆發衝突，或者陷入冷戰的循環中。然而，越是充滿挑戰，越容易產生宿命般的強烈吸引力。如果能學會包容對方的刺，將棱角磨平，這段感情將會無比深刻。`;
    }

    // Populate compatibility DOM elements
    document.getElementById('score-match-love').setAttribute('data-value', loveScore);
    document.getElementById('score-match-friend').setAttribute('data-value', friendshipScore);
    document.getElementById('score-match-work').setAttribute('data-value', workScore);

    document.getElementById('match-verdict-title').textContent = verdictTitle;
    document.getElementById('match-verdict-text').textContent = verdictText;

    // Display container & run animation
    resultContainer.style.display = 'block';
    
    // Stop fast sweep
    const linePulse = document.querySelector('.connector-pulse');
    if (linePulse) {
      linePulse.style.animation = 'laserSweep 3s infinite linear';
    }

    // Trigger circular progresses animating
    const matchCircles = resultContainer.querySelectorAll('.progress-circle');
    matchCircles.forEach(circle => {
      const val = parseInt(circle.closest('.radial-progress').getAttribute('data-value')) || 0;
      const radius = 50;
      const circumference = 2 * Math.PI * radius; // Approx 314
      circle.style.strokeDasharray = circumference;
      
      // Animate from full dash offset to actual value offset
      circle.style.strokeDashoffset = circumference;
      setTimeout(() => {
        const offset = circumference - (val / 100) * circumference;
        circle.style.strokeDashoffset = offset;
      }, 50);

      // Set text percentage content
      const textElem = circle.nextElementSibling;
      if (textElem) {
        textElem.textContent = `${val}%`;
      }
    });

    // Scroll to results smoothly
    setTimeout(() => {
      resultContainer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 200);
  }

  // ==========================================================================
  // 6. DAILY FORTUNE TELLER / CARD DRAW ENGINE
  // ==========================================================================
  setupDailyFortuneTeller() {
    const zodiacSelect = document.getElementById('fortune-zodiac-select');
    const cardContainer = document.querySelector('.tarot-card-container');
    const fortuneDetails = document.querySelector('.fortune-content-card');

    if (!zodiacSelect || !cardContainer) return;

    // Populate dropdown
    zodiacSelect.innerHTML = '<option value="" disabled selected>請選擇您的星座</option>';
    Object.keys(zodiacData).forEach(key => {
      const option = document.createElement('option');
      option.value = key;
      option.textContent = zodiacData[key].name;
      zodiacSelect.appendChild(option);
    });

    // Reset card state when sign changes
    zodiacSelect.addEventListener('change', () => {
      cardContainer.classList.remove('flipped');
      fortuneDetails.classList.remove('show');
    });

    // Draw card event handler
    cardContainer.addEventListener('click', () => {
      const zodiacKey = zodiacSelect.value;
      if (!zodiacKey) {
        alert('請先在下拉選單選擇您的星座！');
        return;
      }

      // If already flipped, don't reflipped immediately
      if (cardContainer.classList.contains('flipped')) {
        return;
      }

      // 1. Calculate deterministic fortunes based on current date + sign key hash
      const fortune = this.generateDeterministicFortune(zodiacKey);

      // 2. Set card front details
      const signData = zodiacData[zodiacKey];
      const theme = getElementTheme(signData.element);
      
      const cardFront = document.querySelector('.card-front');
      cardFront.style.setProperty('--element-color', theme.color);
      
      document.getElementById('card-zodiac-title').textContent = signData.name;
      document.getElementById('card-zodiac-date').textContent = signData.date;
      document.getElementById('card-icon-container').innerHTML = getZodiacSvg(zodiacKey, 'tarot-front-icon');
      
      document.getElementById('card-overall-txt').textContent = `${fortune.overallText} 星`;
      document.getElementById('card-love-val').textContent = `${fortune.love}%`;
      document.getElementById('card-career-val').textContent = `${fortune.career}%`;
      document.getElementById('card-wealth-val').textContent = `${fortune.wealth}%`;

      // 3. Set sidebar details
      const today = new Date();
      const dateStr = `${today.getFullYear()} 年 ${today.getMonth() + 1} 月 ${today.getDate()} 日`;
      document.getElementById('fortune-title').textContent = `${signData.name} 今日運勢解析`;
      document.getElementById('fortune-date').textContent = dateStr;

      // Update progress bars
      this.updateProgressFill('bar-overall', fortune.overall);
      this.updateProgressFill('bar-love', fortune.love);
      this.updateProgressFill('bar-career', fortune.career);
      this.updateProgressFill('bar-wealth', fortune.wealth);

      // Text descriptions
      document.getElementById('fortune-text-paragraph').innerHTML = `
        <strong>今日星語：</strong>${fortune.prophecy}
        <br><br>
        今日星象引導你展現獨特的個人磁場。整體能量起伏在穩定之中帶有驚喜。${fortune.advice}
      `;

      // Lucky items
      document.getElementById('fortune-lucky-color').textContent = fortune.luckyColor;
      document.getElementById('fortune-lucky-num').textContent = fortune.luckyNum;
      document.getElementById('fortune-lucky-direction').textContent = fortune.luckyDir;
      document.getElementById('fortune-lucky-time').textContent = fortune.luckyTime;

      // 4. Trigger 3D flip card animation
      cardContainer.classList.add('flipped');

      // 5. Fade-in sidebar layout after brief Y-rotation finishes
      setTimeout(() => {
        fortuneDetails.classList.add('show');
      }, 400);
    });
  }

  updateProgressFill(barId, percentage) {
    const fill = document.getElementById(barId);
    if (fill) {
      fill.style.width = '0%';
      setTimeout(() => {
        fill.style.width = `${percentage}%`;
      }, 50);
    }
  }

  generateDeterministicFortune(zodiacKey) {
    const today = new Date();
    const dateSeed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    
    // Hash function to create a pseudo-random seed from dateSeed + zodiacKey string
    let seed = dateSeed;
    for (let i = 0; i < zodiacKey.length; i++) {
      seed += zodiacKey.charCodeAt(i) * (i + 1);
    }

    // LCG pseudo-random generator
    const lcg = (s) => {
      const a = 1664525;
      const c = 1013904223;
      const m = Math.pow(2, 32);
      return (a * s + c) % m;
    };

    let s1 = lcg(seed);
    let s2 = lcg(s1);
    let s3 = lcg(s2);
    let s4 = lcg(s3);
    let s5 = lcg(s4);

    // Calculate ratings (60% - 98%)
    const getVal = (seedVal) => Math.floor((seedVal % 39)) + 60;
    const overall = getVal(s1);
    const love = getVal(s2);
    const career = getVal(s3);
    const wealth = getVal(s4);

    // Star conversion for overall (1 - 5 stars)
    const stars = Math.round((overall - 50) / 10);
    const overallText = '★'.repeat(Math.max(1, Math.min(5, stars))) + '☆'.repeat(Math.max(0, 5 - stars));

    // Lucky numbers (1 - 12)
    const luckyNum = (s5 % 12) + 1;

    // Colors list
    const colors = ['玫瑰紅', '湖水藍', '珊瑚橘', '森林綠', '薰衣草紫', '曜石黑', '珍珠白', '大地金', '夜空藍', '向日葵黃', '香檳粉', '銀灰色'];
    const luckyColor = colors[s1 % colors.length];

    // Directions
    const directions = ['東南方', '正南方', '西北方', '正東方', '東北方', '正北方', '西南方', '正西方'];
    const luckyDir = directions[s2 % directions.length];

    // Lucky hours
    const luckyTime = `${(s3 % 6) + 7}:00 - ${(s3 % 6) + 11}:00`;

    // Prophecies & advice lists based on elements
    const sign = zodiacData[zodiacKey];
    const el = sign.element;

    const elementProphecies = {
      fire: [
        '今天行動力破表，適合去開啟全新的工作項目或主動聯繫重要人士！',
        '星盤能量提示你需要克制脾氣，衝動的言語可能會傷害到周遭在乎你的人。',
        '這是一個收穫回報的日子，你的勇敢表白或提案將獲得積極的響應。',
        '今天適合靜下心來思考未來的理財方向，避免因一時興起過度消費。'
      ],
      earth: [
        '今天你的專業能力將得到主管的高度肯定，默默的耕耘終於被看見。',
        '感情運勢升溫，今日適合與伴侶共進晚餐，享受悠閒浪漫的兩人世界。',
        '財運迎來小驚喜，可能有偏財入帳或抽中獎品的幸運機會。',
        '今天容易感到疲倦，切忌給自己太大工作壓力，夜晚泡熱水澡能補滿能量。'
      ],
      air: [
        '思維異常活躍的一天！非常適合進行腦力激盪、寫作或方案策劃。',
        '人際關係良好，今天可能會結識志同道合的新朋友，並為你帶來商機。',
        '感情上有些捉摸不定，建議多給對方一些耐心的承諾，增強信任感。',
        '注意呼吸系統的保養，多喝溫水，避開粉塵多的環境。'
      ],
      water: [
        '直覺力極強的今天，信任你腦中浮現的第一念頭，它會指引正確方向。',
        '今天情緒較為敏感多愁，適合聽聽音樂或閱讀書籍，享受一個人的療癒時光。',
        '桃花悄悄靠近，多微笑、展現體貼，會吸引身邊默默關注你的人。',
        '理財上切忌盲目跟風，聽從你冷靜分析的判斷，而不是小道消息。'
      ]
    };

    const elementAdvices = {
      fire: [
        '建議今天多喝水、多傾聽，在做決策前多思考三秒鐘，能避開不必要的誤會。',
        '勇敢去表達你的想法吧！今天你的氣場很強，能說服大部分對你有疑慮的人。',
        '工作之餘適度拉伸肩膀，不要把神經繃得太緊，保持微笑是你的今日幸運咒。'
      ],
      earth: [
        '稍微踏出你的舒適圈，接受一些工作小變動，你會發現意想不到的新樂趣。',
        '相信你的經驗與分析，踏實地把每一件事做好，結果自然會讓你滿意。',
        '多接觸綠色植物，去公園散步能迅速淨化你被繁複公事污染的能量場。'
      ],
      air: [
        '多聚焦在重要的事情上，避免多工處理導致每件事都流於表面。',
        '多跟長輩或前輩聊天，他們的隨口一說很可能解開你糾結已久的疑惑。',
        '今天適合換一條回家的路線，路途中的小風景會給你帶來絕佳的新靈感。'
      ],
      water: [
        '別把別人的情緒負擔扛在自己肩上，先愛護好自己，才有餘力照顧他人。',
        '放手讓過去的遺憾隨風而去，新月般的能量正在你的命宮中悄悄發芽。',
        '多留意與你擦身而過的人，命運可能在微小的細節中為你安排了幸運的邂逅。'
      ]
    };

    const prophecies = elementProphecies[el];
    const advices = elementAdvices[el];

    const prophecy = prophecies[s4 % prophecies.length];
    const advice = advices[s5 % advices.length];

    return {
      overall,
      love,
      career,
      wealth,
      overallText,
      luckyNum,
      luckyColor,
      luckyDir,
      luckyTime,
      prophecy,
      advice
    };
  }
}

// ==========================================================================
// 5. BOOTSTRAP INITIALIZATION ON PAGE LOAD
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  window.app = new HoroscopeApp();
  
  // Bind Mobile Menu toggling
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navMenu = document.querySelector('.nav-menu');
  if (menuBtn && navMenu) {
    menuBtn.addEventListener('click', () => {
      if (navMenu.style.display === 'flex') {
        navMenu.style.display = 'none';
      } else {
        navMenu.style.display = 'flex';
        navMenu.style.flexDirection = 'column';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '100%';
        navMenu.style.left = '0';
        navMenu.style.width = '100%';
        navMenu.style.background = 'rgba(6, 7, 19, 0.95)';
        navMenu.style.padding = '1.5rem';
        navMenu.style.gap = '1.2rem';
        navMenu.style.borderBottom = '1px solid var(--border-card)';
      }
    });

    // Close mobile menu on clicking links
    const links = navMenu.querySelectorAll('a');
    links.forEach(l => {
      l.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navMenu.style.display = 'none';
        }
      });
    });
  }
});
