// ============================================================================
// TIẾNG ANH 11 - GLOBAL SUCCESS | DỮ LIỆU TRỌN BỘ CHO BÉ NGUYỄN TRÀ MY
// Gồm đầy đủ: 10 Units + 4 Reviews + Glossary (Từ điển lớp 11)
// ============================================================================

window.APP_DATA = {
  studentName: "Nguyễn Trà My",
  bookTitle: "Tiếng Anh 11 - Global Success",
  units: [
    // ========================================================================
    // UNIT 1: A LONG AND HEALTHY LIFE
    // ========================================================================
    {
      id: "unit1",
      type: "unit",
      number: 1,
      shortTitle: "Unit 1",
      title: "A Long and Healthy Life",
      viTitle: "Cuộc sống dài lâu và khỏe mạnh",
      icon: "🥗",
      color: "#10B981",
      grammarFocus: "Past Simple vs. Present Perfect",
      pronunciationFocus: "Strong and weak forms of auxiliary verbs",
      vocabulary: [
        { word: "balanced diet", pos: "n. phr", ipa: "/ˌbælənst ˈdaɪət/", meaning: "chế độ ăn cân bằng", exampleEn: "A balanced diet helps you stay healthy and energetic.", exampleVi: "Một chế độ ăn cân bằng giúp bạn luôn khỏe mạnh và tràn đầy năng lượng." },
        { word: "life expectancy", pos: "n. phr", ipa: "/ˈlaɪf ɪkˌspektənsi/", meaning: "tuổi thọ trung bình", exampleEn: "Life expectancy has increased thanks to better healthcare.", exampleVi: "Tuổi thọ trung bình đã tăng lên nhờ dịch vụ chăm sóc sức khỏe tốt hơn." },
        { word: "regular exercise", pos: "n. phr", ipa: "/ˈreɡjələ(r) ˈeksəsaɪz/", meaning: "tập thể dục đều đặn", exampleEn: "Regular exercise is the key to a strong heart.", exampleVi: "Tập thể dục đều đặn là chìa khóa cho một trái tim khỏe mạnh." },
        { word: "antibiotic", pos: "n", ipa: "/ˌæntibaɪˈɒtɪk/", meaning: "thuốc kháng sinh", exampleEn: "Doctors use antibiotics to treat bacterial infections.", exampleVi: "Bác sĩ dùng thuốc kháng sinh để điều trị các bệnh nhiễm trùng do vi khuẩn." },
        { word: "bacteria", pos: "n (pl)", ipa: "/bækˈtɪəriə/", meaning: "vi khuẩn", exampleEn: "Not all bacteria are harmful to our body.", exampleVi: "Không phải tất cả vi khuẩn đều có hại cho cơ thể chúng ta." },
        { word: "virus", pos: "n", ipa: "/ˈvaɪrəs/", meaning: "vi-rút", exampleEn: "A virus can spread quickly if we do not wash our hands.", exampleVi: "Vi-rút có thể lây lan nhanh nếu chúng ta không rửa tay." },
        { word: "nutrient", pos: "n", ipa: "/ˈnjuːtriənt/", meaning: "chất dinh dưỡng", exampleEn: "Fresh vegetables provide many essential nutrients.", exampleVi: "Rau tươi cung cấp nhiều chất dinh dưỡng thiết yếu." },
        { word: "cut down on", pos: "phr. v", ipa: "/kʌt daʊn ɒn/", meaning: "cắt giảm", exampleEn: "You should cut down on sugary drinks and fast food.", exampleVi: "Bạn nên cắt giảm đồ uống có đường và thức ăn nhanh." },
        { word: "work out", pos: "phr. v", ipa: "/wɜːk aʊt/", meaning: "tập luyện thể chất", exampleEn: "My grandfather works out in the park every morning.", exampleVi: "Ông tôi tập thể dục ở công viên mỗi sáng." },
        { word: "suffer from", pos: "phr. v", ipa: "/ˈsʌfə(r) frəm/", meaning: "chịu đựng, mắc phải (bệnh)", exampleEn: "Many teenagers suffer from lack of sleep.", exampleVi: "Nhiều thanh thiếu niên bị thiếu ngủ." },
        { word: "ingredient", pos: "n", ipa: "/ɪnˈɡriːdiənt/", meaning: "thành phần, nguyên liệu", exampleEn: "Always check the ingredients on food labels.", exampleVi: "Hãy luôn kiểm tra thành phần trên nhãn thực phẩm." },
        { word: "treatment", pos: "n", ipa: "/ˈtriːtmənt/", meaning: "sự điều trị", exampleEn: "Early treatment helps patients recover faster.", exampleVi: "Điều trị sớm giúp bệnh nhân hồi phục nhanh hơn." }
      ],
      grammar: [
        {
          title: "1. Thì Quá khứ đơn (Past Simple)",
          formula: "Khẳng định: S + V2 / V-ed  |  Phủ định: S + didn't + V(nguyên mẫu)  |  Nghi vấn: Did + S + V?",
          signals: "yesterday, last week/month/year, ... ago, in + năm trong quá khứ (in 2020), when I was young.",
          explanationVi: "Dùng để nói về hành động ĐÃ XẢY RA và CHẤM DỨT HẲN trong quá khứ, có thời điểm rõ ràng.",
          examples: [
            { en: "She started jogging two months ago.", vi: "Cô ấy đã bắt đầu chạy bộ cách đây hai tháng." },
            { en: "Did you eat fast food yesterday?", vi: "Hôm qua bạn có ăn thức ăn nhanh không?" }
          ],
          commonMistakes: "Sai: Did you went to the gym? → Đúng: Did you go to the gym? (Sau Did/Didn't động từ luôn về nguyên mẫu!)."
        },
        {
          title: "2. Thì Hiện tại hoàn thành (Present Perfect)",
          formula: "Khẳng định: S + have/has + V3/V-ed  |  Phủ định: S + haven't/hasn't + V3/V-ed  |  Nghi vấn: Have/Has + S + V3/V-ed?",
          signals: "since + mốc thời gian, for + khoảng thời gian, already, yet, just, ever, never, recently, so far, up to now.",
          explanationVi: "Dùng cho hành động bắt đầu trong quá khứ và CÒN KÉO DÀI đến hiện tại, hoặc hành động vừa xảy ra để lại kết quả ở hiện tại (không nêu rõ thời điểm cụ thể).",
          examples: [
            { en: "My dad has done yoga for five years.", vi: "Bố tôi đã tập yoga được năm năm rồi (và nay vẫn tập)." },
            { en: "I have just finished my morning workout.", vi: "Tôi vừa mới hoàn thành buổi tập sáng." }
          ],
          commonMistakes: "Nhớ chia: I/You/We/They + have; He/She/It/Danh từ số ít + has. Không dùng Present Perfect với 'yesterday' hay 'ago'."
        }
      ],
      reading: {
        title: "How to Live a Long and Healthy Life",
        sentences: [
          { en: "Everyone wants to have a long and healthy life, and simple daily habits can make a big difference.", vi: "Ai cũng muốn có một cuộc sống dài lâu và khỏe mạnh, và những thói quen đơn giản hằng ngày có thể tạo nên sự khác biệt lớn." },
          { en: "First, having a **balanced diet** is very important for your body and mind.", vi: "Đầu tiên, có một chế độ ăn cân bằng rất quan trọng cho cơ thể và tinh thần của bạn." },
          { en: "You should eat plenty of fresh fruit and vegetables because they are rich in essential **nutrients**.", vi: "Bạn nên ăn nhiều trái cây và rau củ tươi vì chúng giàu các chất dinh dưỡng thiết yếu." },
          { en: "At the same time, try to **cut down on** sugar, salt, and fast food to protect your heart.", vi: "Đồng thời, hãy cố gắng cắt giảm đường, muối và thức ăn nhanh để bảo vệ trái tim." },
          { en: "Second, **regular exercise** helps you stay fit and feel happier every day.", vi: "Thứ hai, tập thể dục đều đặn giúp bạn giữ dáng và cảm thấy vui vẻ hơn mỗi ngày." },
          { en: "Many people have **worked out** for thirty minutes a day and noticed higher energy levels.", vi: "Nhiều người đã tập luyện 30 phút mỗi ngày và nhận thấy mức năng lượng cao hơn." },
          { en: "Finally, sleeping well and washing your hands help prevent harmful **bacteria** and **viruses**, which increases **life expectancy**.", vi: "Cuối cùng, ngủ ngon và rửa tay giúp ngăn ngừa vi khuẩn và vi-rút có hại, nhờ đó tăng tuổi thọ trung bình." }
        ],
        questions: [
          {
            q: "According to the passage, why should we eat fresh fruit and vegetables?",
            options: ["Because they are cheap", "Because they are rich in essential nutrients", "Because they help us sleep longer", "Because they contain antibiotics"],
            answer: 1,
            evidence: "Sentence 3: 'You should eat plenty of fresh fruit and vegetables because they are rich in essential nutrients.'",
            explainVi: "Câu số 3 nêu rất rõ: trái cây và rau tươi giàu các chất dinh dưỡng thiết yếu (rich in essential nutrients)."
          },
          {
            q: "What should we cut down on to protect our heart?",
            options: ["Water and fruit", "Exercise and sleep", "Sugar, salt, and fast food", "Vegetables and vitamins"],
            answer: 2,
            evidence: "Sentence 4: 'try to cut down on sugar, salt, and fast food to protect your heart.'",
            explainVi: "Câu số 4 khuyên chúng ta cắt giảm đường, muối và thức ăn nhanh để bảo vệ tim mạch."
          },
          {
            q: "How long do many people work out each day to get higher energy?",
            options: ["10 minutes", "15 minutes", "30 minutes", "2 hours"],
            answer: 2,
            evidence: "Sentence 6: 'Many people have worked out for thirty minutes a day and noticed higher energy levels.'",
            explainVi: "Câu số 6 nhắc đến con số 'thirty minutes a day' (30 phút mỗi ngày)."
          },
          {
            q: "What helps prevent harmful bacteria and viruses?",
            options: ["Eating fast food", "Sleeping well and washing hands", "Taking antibiotics every day", "Staying up late"],
            answer: 1,
            evidence: "Sentence 7: 'sleeping well and washing your hands help prevent harmful bacteria and viruses'",
            explainVi: "Câu cuối chỉ ra ngủ ngon và rửa tay giúp ngăn ngừa vi khuẩn và vi-rút có hại."
          }
        ]
      },
      listening: {
        title: "A Talk about Healthy Habits for Teens",
        script: [
          { speaker: "Doctor", en: "Good morning, students. Today let's talk about easy ways to stay healthy.", vi: "Chào buổi sáng các em. Hôm nay chúng ta cùng nói về những cách dễ dàng để sống khỏe nhé." },
          { speaker: "Lan", en: "Doctor, I often feel tired in the morning. What should I do?", vi: "Thưa bác sĩ, em hay thấy mệt vào buổi sáng. Em nên làm gì ạ?" },
          { speaker: "Doctor", en: "First, turn off your phone before bed so you can sleep eight hours.", vi: "Đầu tiên, hãy tắt điện thoại trước khi ngủ để em có thể ngủ đủ tám tiếng." },
          { speaker: "Lan", en: "I see. I also like milk tea very much. Is it okay?", vi: "Em hiểu rồi ạ. Em cũng thích uống trà sữa lắm. Như vậy có ổn không ạ?" },
          { speaker: "Doctor", en: "You should cut down on sweet drinks and drink more clean water.", vi: "Em nên cắt giảm đồ uống ngọt và uống thêm nhiều nước lọc nhé." },
          { speaker: "Lan", en: "Thank you! I have already started walking to school this week.", vi: "Cảm ơn bác sĩ ạ! Tuần này em cũng đã bắt đầu đi bộ tới trường rồi ạ." }
        ],
        fillBlanks: [
          { sentence: "Turn off your phone before bed so you can sleep ___ hours.", answer: "eight", hint: "e", vi: "Tắt điện thoại trước khi ngủ để em ngủ đủ 8 tiếng." },
          { sentence: "You should cut down on ___ drinks and drink more clean water.", answer: "sweet", hint: "s", vi: "Em nên cắt giảm đồ uống ngọt và uống nhiều nước sạch hơn." },
          { sentence: "I have already started ___ to school this week.", answer: "walking", hint: "w", vi: "Tuần này em đã bắt đầu đi bộ tới trường." }
        ],
        questions: [
          {
            q: "What problem does Lan often have in the morning?",
            options: ["She has a headache", "She often feels tired", "She is late for school", "She has a fever"],
            answer: 1,
            explainVi: "Lan nói: 'I often feel tired in the morning' (Em thường cảm thấy mệt vào buổi sáng)."
          },
          {
            q: "What healthy habit has Lan already started this week?",
            options: ["Swimming", "Doing yoga", "Walking to school", "Cooking dinner"],
            answer: 2,
            explainVi: "Ở câu cuối, Lan chia sẻ: 'I have already started walking to school this week'."
          }
        ]
      },
      pronunciation: {
        ruleTitle: "Dạng mạnh và dạng yếu của trợ động từ (Strong and weak forms of auxiliary verbs)",
        explanationVi: "Các trợ động từ như can, do, does, have, has thường đọc NHẸ và NHANH (dạng yếu) ở giữa câu nói bình thường. Khi nhấn mạnh, phủ định, hoặc đứng ở cuối câu trả lời ngắn, ta đọc RÕ và MẠNH hơn (dạng mạnh).",
        mouthTip: "Mẹo cho Trà My: Dạng yếu đọc lướt âm /ə/ (giống chữ 'ơ' nhẹ, miệng thả lỏng). Dạng mạnh mở miệng rõ hơn: can /kæn/, have /hæv/, do /duː/.",
        words: [
          { word: "can (weak)", ipa: "/kən/", vi: "có thể (đọc lướt nhẹ giữa câu)" },
          { word: "can (strong)", ipa: "/kæn/", vi: "có thể (nhấn mạnh cuối câu: Yes, I can!)" },
          { word: "have (weak)", ipa: "/həv/", vi: "đã (đọc nhẹ: I have eaten)" },
          { word: "have (strong)", ipa: "/hæv/", vi: "đã (nhấn mạnh: Yes, I have!)" },
          { word: "do (weak)", ipa: "/də/", vi: "trợ động từ (Do you exercise?)" },
          { word: "do (strong)", ipa: "/duː/", vi: "nhấn mạnh (Yes, I do!)" }
        ],
        sentences: [
          { en: "Do you work out every day? Yes, I do.", ipa: "/də juː wɜːk aʊt ˈevri deɪ? jes, aɪ duː./", vi: "Bạn có tập thể dục mỗi ngày không? Có, mình có." },
          { en: "Have you eaten vegetables today? Yes, I have.", ipa: "/həv juː ˈiːtn ˈvedʒtəblz təˈdeɪ? jes, aɪ hæv./", vi: "Hôm nay bạn đã ăn rau chưa? Rồi, mình ăn rồi." },
          { en: "Can we live longer? Yes, we can.", ipa: "/kən wiː lɪv ˈlɒŋɡə? jes, wiː kæn./", vi: "Chúng ta có thể sống lâu hơn không? Có, chúng ta có thể." },
          { en: "She has started a balanced diet.", ipa: "/ʃiː həz ˈstɑːtɪd ə ˈbælənst ˈdaɪət./", vi: "Cô ấy đã bắt đầu một chế độ ăn cân bằng." }
        ]
      },
      speaking: {
        scenarioTitle: "Trò chuyện cùng Gia sư về thói quen sống khỏe",
        turns: [
          {
            tutorEn: "Hi Tra My! What do you usually do to stay healthy?",
            tutorVi: "Chào Trà My! Em thường làm gì để giữ gìn sức khỏe?",
            level1Frame: "I usually ___ (eat vegetables / drink water / walk) every day to stay healthy.",
            level2ModelEn: "I usually eat fresh vegetables and walk in the afternoon to stay healthy.",
            level2ModelVi: "Em thường ăn rau tươi và đi bộ vào buổi chiều để giữ gìn sức khỏe.",
            keywords: ["usually", "healthy", "eat", "walk", "exercise", "water", "sleep", "vegetables", "sport"]
          },
          {
            tutorEn: "That sounds great! What unhealthy habit do you want to cut down on?",
            tutorVi: "Nghe tuyệt quá! Em muốn cắt giảm thói quen chưa tốt nào?",
            level1Frame: "I want to cut down on ___ (fast food / sweet drinks / staying up late).",
            level2ModelEn: "I want to cut down on sweet drinks and stop staying up late.",
            level2ModelVi: "Em muốn cắt giảm đồ uống ngọt và không thức khuya nữa.",
            keywords: ["cut down", "sweet", "fast food", "sugar", "phone", "late", "drink"]
          },
          {
            tutorEn: "Have you done any exercise this week?",
            tutorVi: "Tuần này em đã tập bài thể dục nào chưa?",
            level1Frame: "Yes, I have ___ (walked / jogged / played badminton) this week.",
            level2ModelEn: "Yes, I have walked for twenty minutes every afternoon this week.",
            level2ModelVi: "Dạ có, tuần này em đã đi bộ hai mươi phút mỗi buổi chiều ạ.",
            keywords: ["have", "yes", "walked", "played", "exercise", "week", "minutes"]
          },
          {
            tutorEn: "Awesome job, Tra My! Give one tip for your friends to live happily.",
            tutorVi: "Trà My giỏi quá! Hãy chia sẻ 1 lời khuyên cho bạn bè để sống vui khỏe nhé.",
            level1Frame: "My friends should ___ (sleep early / eat a balanced diet) every day.",
            level2ModelEn: "My friends should eat a balanced diet and sleep eight hours every night.",
            level2ModelVi: "Các bạn nên ăn uống cân bằng và ngủ đủ tám tiếng mỗi đêm.",
            keywords: ["should", "diet", "sleep", "healthy", "exercise", "water", "friends"]
          }
        ]
      },
      exercises: [
        {
          id: "u1_e1", type: "mcq",
          question: "My grandmother ___ yoga for ten years, and she still looks very young.",
          options: ["did", "has done", "does", "was doing"],
          answer: 1,
          tip: "Có 'for + khoảng thời gian' và hành động còn kéo dài đến hiện tại → dùng Hiện tại hoàn thành (has done).",
          mistakeNote: "Bé dễ nhầm sang Quá khứ đơn (did) hoặc Hiện tại đơn (does).",
          signal: "'for ten years' (được 10 năm) và vế sau 'still looks' (vẫn còn trẻ).",
          formula: "S (số ít) + has + V3/V-ed (do → done).",
          translation: "Bà của tôi đã tập yoga được mười năm và bà trông vẫn rất trẻ."
        },
        {
          id: "u1_e2", type: "mcq",
          question: "Last weekend, I ___ fast food with my friends, so I had a stomachache.",
          options: ["eat", "have eaten", "ate", "am eating"],
          answer: 2,
          tip: "Thấy 'Last weekend' là quá khứ đã xong hẳn → chia V2 (ate).",
          mistakeNote: "Nhầm sang 'have eaten' hoặc quên biến đổi động từ bất quy tắc eat → ate.",
          signal: "'Last weekend' (cuối tuần trước) - mốc quá khứ xác định.",
          formula: "S + V2/V-ed (eat → ate).",
          translation: "Cuối tuần trước, tôi đã ăn thức ăn nhanh với bạn nên bị đau bụng."
        },
        {
          id: "u1_e3", type: "mcq",
          question: "You should ___ on sugary drinks if you want to stay healthy.",
          options: ["cut down", "work out", "suffer from", "give up"],
          answer: 0,
          tip: "Cụm 'cut down on' nghĩa là cắt giảm (đi với giới từ on ở sau chỗ trống).",
          mistakeNote: "Chọn nhầm cụm động từ không đi với giới từ 'on' phía sau.",
          signal: "Phía sau chỗ trống có giới từ 'on' và 'sugary drinks' (đồ uống nhiều đường).",
          formula: "cut down on + N/V-ing (cắt giảm cái gì).",
          translation: "Bạn nên cắt giảm đồ uống có đường nếu muốn sống khỏe mạnh."
        },
        {
          id: "u1_e4", type: "mcq",
          question: "Doctors prescribe ___ to treat infections caused by bacteria.",
          options: ["nutrients", "antibiotics", "ingredients", "exercises"],
          answer: 1,
          tip: "Bacteria (vi khuẩn) được điều trị bằng antibiotics (thuốc kháng sinh).",
          mistakeNote: "Nhầm nghĩa giữa nutrients (chất dinh dưỡng) và antibiotics (kháng sinh).",
          signal: "'Doctors prescribe...' (Bác sĩ kê đơn) và 'bacterial infections' (nhiễm vi khuẩn).",
          formula: "Từ vựng Unit 1: antibiotic (thuốc kháng sinh).",
          translation: "Bác sĩ kê đơn thuốc kháng sinh để điều trị các bệnh nhiễm trùng do vi khuẩn."
        },
        {
          id: "u1_e5", type: "fill",
          question: "Chia đúng dạng động từ trong ngoặc: She (not / eat) ___ any junk food since last month.",
          answer: "has not eaten|hasn't eaten",
          placeholder: "Ví dụ: hasn't eaten",
          tip: "Có 'since last month' → dùng Hiện tại hoàn thành phủ định: hasn't eaten.",
          mistakeNote: "Quên dùng 'hasn't' cho chủ ngữ She, hoặc quên V3 của eat là eaten.",
          signal: "'since last month' (từ tháng trước đến nay).",
          formula: "S (She) + hasn't / has not + V3 (eat → eaten).",
          translation: "Cô ấy đã không ăn chút đồ ăn vặt nào kể từ tháng trước."
        },
        {
          id: "u1_e6", type: "fill",
          question: "Chia đúng dạng động từ trong ngoặc: My father (buy) ___ a new bicycle two days ago.",
          answer: "bought",
          placeholder: "Nhập động từ đã chia",
          tip: "Có 'two days ago' → Quá khứ đơn, V2 của buy là bought.",
          mistakeNote: "Thêm -ed thành 'buyed' là sai vì 'buy' là động từ bất quy tắc.",
          signal: "'two days ago' (cách đây 2 ngày).",
          formula: "Past Simple: S + V2 (buy → bought).",
          translation: "Bố tôi đã mua một chiếc xe đạp mới cách đây hai ngày."
        },
        {
          id: "u1_e7", type: "error_find",
          question: "Tìm lỗi sai trong câu: [A] Have you [B] saw the doctor [C] about your cough [D] yet?",
          options: ["A. Have you", "B. saw", "C. about your cough", "D. yet"],
          answer: 1,
          tip: "Trong Hiện tại hoàn thành phải dùng V3 (seen), không dùng V2 (saw).",
          mistakeNote: "Nhầm lẫn giữa V2 (saw) và V3 (seen) sau trợ động từ Have.",
          signal: "Câu bắt đầu bằng 'Have you...' và cuối câu có 'yet'.",
          formula: "Have/Has + S + V3 (see → saw → seen). Sửa: saw → seen.",
          translation: "Bạn đã đi khám bác sĩ về cơn ho của mình chưa?"
        },
        {
          id: "u1_e8", type: "error_find",
          question: "Tìm lỗi sai trong câu: [A] I have [B] started going to [C] the gym [D] yesterday.",
          options: ["A. I have", "B. started going", "C. the gym", "D. yesterday"],
          answer: 0,
          tip: "Có 'yesterday' thì không được dùng 'have' (Hiện tại hoàn thành), chỉ dùng 'I started'.",
          mistakeNote: "Dùng Hiện tại hoàn thành với thời gian quá khứ rõ ràng 'yesterday'.",
          signal: "Cuối câu có 'yesterday' (hôm qua).",
          formula: "Quá khứ đơn: S + V-ed (bỏ 'have', sửa thành 'I started').",
          translation: "Hôm qua tôi đã bắt đầu đi tập gym."
        },
        {
          id: "u1_e9", type: "reorder",
          question: "Sắp xếp các cụm từ sau thành câu đúng:",
          words: ["for", "worked out", "He", "has", "three years."],
          answer: "He has worked out for three years.",
          tip: "Trật tự chuẩn: Chủ ngữ (He) + trợ động từ (has) + động từ (worked out) + thời gian (for three years).",
          mistakeNote: "Đặt sai vị trí 'has' hoặc 'for three years'.",
          signal: "Có 'has' + 'worked out' + 'for three years' (Hiện tại hoàn thành).",
          formula: "S + has + V3/V-ed + for + khoảng thời gian.",
          translation: "Anh ấy đã tập thể dục được ba năm rồi."
        },
        {
          id: "u1_e10", type: "rewrite",
          question: "Viết lại câu dùng Hiện tại hoàn thành (bắt đầu bằng 'I have'): I started learning English five years ago.",
          answer: "I have learned English for five years.|I have learnt English for five years.",
          placeholder: "I have ...",
          tip: "Chuyển 'started + V-ing + ... ago' → 'have + V3 + for + khoảng thời gian'.",
          mistakeNote: "Quên bỏ 'started' và 'ago', hoặc quên đổi thành 'for five years'.",
          signal: "'started ... five years ago' đổi sang Present Perfect.",
          formula: "S + started + V-ing + time + ago  ⇔  S + have/has + V3/V-ed + for + time.",
          translation: "Tôi đã học tiếng Anh được năm năm rồi."
        }
      ]
    },

    // ========================================================================
    // UNIT 2: THE GENERATION GAP
    // ========================================================================
    {
      id: "unit2",
      type: "unit",
      number: 2,
      shortTitle: "Unit 2",
      title: "The Generation Gap",
      viTitle: "Khoảng cách thế hệ",
      icon: "👨‍👩‍👧‍👦",
      color: "#6366F1",
      grammarFocus: "Modal verbs: must, have to, should",
      pronunciationFocus: "Contracted forms (Dạng rút gọn)",
      vocabulary: [
        { word: "generation gap", pos: "n. phr", ipa: "/ˌdʒenəˈreɪʃn ɡæp/", meaning: "khoảng cách thế hệ", exampleEn: "Open talks help reduce the generation gap in families.", exampleVi: "Trò chuyện cởi mở giúp giảm khoảng cách thế hệ trong gia đình." },
        { word: "nuclear family", pos: "n. phr", ipa: "/ˌnjuːkliə(r) ˈfæməli/", meaning: "gia đình hạt nhân (chỉ có bố mẹ và con cái)", exampleEn: "She lives in a nuclear family with her parents and brother.", exampleVi: "Cô ấy sống trong một gia đình hạt nhân gồm bố mẹ và anh trai." },
        { word: "extended family", pos: "n. phr", ipa: "/ɪkˌstendɪd ˈfæməli/", meaning: "gia đình đa thế hệ (có ông bà, cô chú...)", exampleEn: "Living in an extended family is warm and supportive.", exampleVi: "Sống trong gia đình đa thế hệ rất ấm áp và gắn kết." },
        { word: "conflict", pos: "n", ipa: "/ˈkɒnflɪkt/", meaning: "xung đột, mâu thuẫn", exampleEn: "Listening patiently can solve family conflicts.", exampleVi: "Lắng nghe kiên nhẫn có thể giải quyết các mâu thuẫn gia đình." },
        { word: "characteristic", pos: "n", ipa: "/ˌkærəktəˈrɪstɪk/", meaning: "đặc điểm, nét đặc trưng", exampleEn: "Each generation has its own special characteristics.", exampleVi: "Mỗi thế hệ đều có những đặc điểm riêng biệt." },
        { word: "curious", pos: "adj", ipa: "/ˈkjʊəriəs/", meaning: "tò mò, ham học hỏi", exampleEn: "Young people are often curious about new technology.", exampleVi: "Người trẻ thường tò mò về công nghệ mới." },
        { word: "digital native", pos: "n. phr", ipa: "/ˌdɪdʒɪtl ˈneɪtɪv/", meaning: "người sinh ra trong thời đại số", exampleEn: "Gen Z students are digital natives who use smartphones easily.", exampleVi: "Học sinh Gen Z là những người sinh ra trong thời đại số, dùng điện thoại rất thành thạo." },
        { word: "screen time", pos: "n. phr", ipa: "/ˈskriːn taɪm/", meaning: "thời gian sử dụng màn hình điện tử", exampleEn: "Parents often limit their children's screen time.", exampleVi: "Cha mẹ thường giới hạn thời gian dùng màn hình của con cái." },
        { word: "traditional view", pos: "n. phr", ipa: "/trəˈdɪʃənl vjuː/", meaning: "quan điểm truyền thống", exampleEn: "Grandparents sometimes hold traditional views about careers.", exampleVi: "Ông bà đôi khi giữ những quan điểm truyền thống về nghề nghiệp." },
        { word: "respect", pos: "v/n", ipa: "/rɪˈspekt/", meaning: "tôn trọng / sự tôn trọng", exampleEn: "Children should respect their parents and grandparents.", exampleVi: "Con cái nên tôn trọng cha mẹ và ông bà." },
        { word: "argue", pos: "v", ipa: "/ˈɑːɡjuː/", meaning: "tranh cãi", exampleEn: "Try not to argue angrily when you disagree.", exampleVi: "Cố gắng đừng tranh cãi nóng giận khi bạn bất đồng ý kiến." },
        { word: "follow in one's footsteps", pos: "idiom", ipa: "/ˈfɒləʊ ɪn wʌnz ˈfʊtsteps/", meaning: "nối nghiệp ai đó", exampleEn: "His dad wants him to follow in his footsteps as a doctor.", exampleVi: "Bố anh ấy muốn anh nối nghiệp làm bác sĩ." }
      ],
      grammar: [
        {
          title: "1. Must vs. Have to (Sự bắt buộc)",
          formula: "S + must / mustn't + V(nguyên mẫu)  |  S + have to / has to / don't have to + V(nguyên mẫu)",
          signals: "rules, school regulations, personal decision, prohibition (cấm đoán).",
          explanationVi: "• MUST: Bắt buộc xuất phát từ ý muốn, cảm nhận của người nói (Tôi thấy mình phải làm). MUSTN'T = CẤM (tuyệt đối không được làm).\n• HAVE TO: Bắt buộc do nội quy, luật lệ bên ngoài. DON'T/DOESN'T HAVE TO = KHÔNG CẦN THIẾT (làm hay không cũng được).",
          examples: [
            { en: "Students have to wear uniforms on Mondays.", vi: "Học sinh phải mặc đồng phục vào thứ Hai (nội quy trường)." },
            { en: "You mustn't be rude to your grandparents.", vi: "Bạn tuyệt đối không được hỗn láo với ông bà." },
            { en: "You don't have to wash the dishes today; I will do it.", vi: "Hôm nay con không cần rửa bát đâu; mẹ sẽ làm." }
          ],
          commonMistakes: "Rất dễ nhầm: 'mustn't' (CẤM) khác hoàn toàn với 'don't have to' (KHÔNG CẦN)."
        },
        {
          title: "2. Should / Shouldn't (Lời khuyên)",
          formula: "S + should / shouldn't + V(nguyên mẫu)",
          signals: "advice, better, good idea, ought to.",
          explanationVi: "Dùng để đưa ra lời khuyên nhẹ nhàng (nên / không nên làm gì). Động từ sau should luôn là nguyên mẫu không 'to'.",
          examples: [
            { en: "Teenagers should talk openly with their parents.", vi: "Thanh thiếu niên nên trò chuyện cởi mở với bố mẹ." },
            { en: "You shouldn't spend too much screen time at night.", vi: "Bạn không nên dành quá nhiều thời gian xem màn hình vào ban đêm." }
          ],
          commonMistakes: "Sai: You should to listen. → Đúng: You should listen. (Không thêm 'to' sau should/must!)."
        }
      ],
      reading: {
        title: "Bridging the Generation Gap at Home",
        sentences: [
          { en: "In many Vietnamese homes, grandparents, parents, and children live together in an **extended family**.", vi: "Ở nhiều gia đình Việt Nam, ông bà, cha mẹ và con cái sống chung trong một gia đình đa thế hệ." },
          { en: "Because each age group grew up in different times, a **generation gap** can sometimes appear.", vi: "Vì mỗi nhóm tuổi lớn lên ở những thời kỳ khác nhau, khoảng cách thế hệ đôi khi có thể xuất hiện." },
          { en: "Older members often hold **traditional views** about clothes, study habits, and family meals.", vi: "Các thành viên lớn tuổi thường giữ quan điểm truyền thống về quần áo, thói quen học tập và bữa cơm gia đình." },
          { en: "Meanwhile, teenagers today are **digital natives** who love using smartphones and learning online.", vi: "Trong khi đó, thanh thiếu niên ngày nay là thế hệ thời đại số, thích dùng điện thoại thông minh và học trực tuyến." },
          { en: "Sometimes **conflicts** happen when parents worry about too much **screen time**.", vi: "Đôi khi mâu thuẫn xảy ra khi bố mẹ lo lắng về việc con dùng màn hình quá nhiều." },
          { en: "However, we do not need to **argue**; both sides should listen calmly and **respect** each other.", vi: "Tuy nhiên, chúng ta không cần phải tranh cãi; cả hai bên nên bình tĩnh lắng nghe và tôn trọng nhau." }
        ],
        questions: [
          {
            q: "Who lives together in an extended family?",
            options: ["Only parents and one child", "Grandparents, parents, and children", "Friends from school", "Only brothers and sisters"],
            answer: 1,
            evidence: "Sentence 1: 'grandparents, parents, and children live together in an extended family.'",
            explainVi: "Câu 1 nêu rõ gia đình đa thế hệ có ông bà, cha mẹ và con cái sống chung."
          },
          {
            q: "What are teenagers today called in the passage?",
            options: ["Traditional thinkers", "Digital natives", "Nuclear members", "Strict parents"],
            answer: 1,
            evidence: "Sentence 4: 'teenagers today are digital natives who love using smartphones'",
            explainVi: "Câu 4 gọi thanh thiếu niên ngày nay là 'digital natives' (người sinh ra trong thời đại số)."
          },
          {
            q: "What should both sides do to avoid arguments?",
            options: ["Stop talking", "Use phones more", "Listen calmly and respect each other", "Move out immediately"],
            answer: 2,
            evidence: "Sentence 6: 'both sides should listen calmly and respect each other.'",
            explainVi: "Câu cuối khuyên cả hai bên nên lắng nghe bình tĩnh và tôn trọng lẫn nhau."
          }
        ]
      },
      listening: {
        title: "Talking About Family Rules",
        script: [
          { speaker: "Nam", en: "Mai, do you have to follow many rules in your family?", vi: "Mai ơi, cậu có phải tuân theo nhiều quy định trong gia đình không?" },
          { speaker: "Mai", en: "Not too many. I have to finish my homework before watching TV.", vi: "Không quá nhiều đâu. Tớ phải làm xong bài tập trước khi xem ti vi." },
          { speaker: "Nam", en: "What about smartphones? Can you use your phone at dinner?", vi: "Thế còn điện thoại thì sao? Cậu có được dùng điện thoại lúc ăn tối không?" },
          { speaker: "Mai", en: "No, we mustn't use phones at the dinner table. My parents want us to talk.", vi: "Không, nhà tớ cấm dùng điện thoại ở bàn ăn. Bố mẹ muốn cả nhà trò chuyện với nhau." },
          { speaker: "Nam", en: "That's a nice rule! You don't have to cook dinner, right?", vi: "Quy định đó hay đấy! Cậu không phải nấu bữa tối đúng không?" },
          { speaker: "Mai", en: "Right, I only help wash the vegetables on weekends.", vi: "Đúng rồi, tớ chỉ phụ rửa rau vào cuối tuần thôi." }
        ],
        fillBlanks: [
          { sentence: "I have to finish my ___ before watching TV.", answer: "homework", hint: "h", vi: "Tớ phải làm xong bài tập về nhà trước khi xem TV." },
          { sentence: "We mustn't use ___ at the dinner table.", answer: "phones", hint: "p", vi: "Chúng tớ không được dùng điện thoại ở bàn ăn." },
          { sentence: "I only help wash the ___ on weekends.", answer: "vegetables", hint: "v", vi: "Tớ chỉ phụ rửa rau vào cuối tuần." }
        ],
        questions: [
          {
            q: "Why does Mai's family ban phones at the dinner table?",
            options: ["Because the Wi-Fi is slow", "Because her parents want the family to talk", "Because phones are expensive", "Because Mai has no phone"],
            answer: 1,
            explainVi: "Mai nói: 'My parents want us to talk' (Bố mẹ muốn cả nhà trò chuyện)."
          },
          {
            q: "What chore does Mai do on weekends?",
            options: ["Cooks the whole dinner", "Washes the vegetables", "Cleans the car", "Buys groceries"],
            answer: 1,
            explainVi: "Câu cuối Mai nói: 'I only help wash the vegetables on weekends'."
          }
        ]
      },
      pronunciation: {
        ruleTitle: "Dạng rút gọn trong giao tiếp (Contracted forms)",
        explanationVi: "Khi nói tiếng Anh tự nhiên, người bản xứ thường ghép chủ ngữ với trợ động từ hoặc ghép trợ động từ với 'not' lại cho gọn: I'm, don't, mustn't, shouldn't, haven't.",
        mouthTip: "Mẹo cho Trà My: Chú ý chữ 'mustn't' /ˈmʌsnt/ — chữ 't' đầu tiên BỊ CÂM (không đọc 'mớt-từn', hãy đọc là 'mớt-sừnt' thật nhẹ!).",
        words: [
          { word: "mustn't", ipa: "/ˈmʌsnt/", vi: "không được phép (chữ t đầu bị câm)" },
          { word: "shouldn't", ipa: "/ˈʃʊdnt/", vi: "không nên" },
          { word: "don't", ipa: "/dəʊnt/", vi: "không" },
          { word: "doesn't", ipa: "/ˈdʌznt/", vi: "không (ngôi thứ 3 số ít)" },
          { word: "I've", ipa: "/aɪv/", vi: "tôi đã (I have)" },
          { word: "they're", ipa: "/ðeə(r)/", vi: "họ là (they are)" }
        ],
        sentences: [
          { en: "You mustn't use your phone at dinner.", ipa: "/juː ˈmʌsnt juːz jɔː fəʊn æt ˈdɪnə/", vi: "Bạn không được dùng điện thoại lúc ăn tối." },
          { en: "We shouldn't argue with our parents.", ipa: "/wiː ˈʃʊdnt ˈɑːɡjuː wɪð ˈaʊə ˈpeərənts/", vi: "Chúng ta không nên cãi nhau với bố mẹ." },
          { en: "She doesn't have to stay up late.", ipa: "/ʃiː ˈdʌznt hæv tə steɪ ʌp leɪt/", vi: "Cô ấy không cần phải thức khuya." },
          { en: "They're very close in their extended family.", ipa: "/ðeə ˈveri kləʊs ɪn ðeər ɪkˈstendɪd ˈfæməli/", vi: "Họ rất gắn bó trong gia đình đa thế hệ." }
        ]
      },
      speaking: {
        scenarioTitle: "Chia sẻ về gia đình và nội quy ở nhà",
        turns: [
          {
            tutorEn: "Hi Tra My! Do you live in a nuclear family or an extended family?",
            tutorVi: "Chào Trà My! Em sống trong gia đình hạt nhân hay gia đình đa thế hệ?",
            level1Frame: "I live in a(n) ___ (nuclear / extended) family with my ___.",
            level2ModelEn: "I live in a nuclear family with my parents and my younger sister.",
            level2ModelVi: "Em sống trong gia đình hạt nhân cùng bố mẹ và em gái.",
            keywords: ["live", "family", "nuclear", "extended", "parents", "grandparents", "mother", "father"]
          },
          {
            tutorEn: "What rule do you have to follow at home?",
            tutorVi: "Ở nhà em phải tuân theo quy định nào?",
            level1Frame: "At home, I have to ___ (do my homework / come home early / help with housework).",
            level2ModelEn: "At home, I have to finish my homework before using my phone.",
            level2ModelVi: "Ở nhà, em phải làm xong bài tập trước khi dùng điện thoại.",
            keywords: ["have to", "homework", "phone", "home", "help", "early", "rule"]
          },
          {
            tutorEn: "What should teenagers do to understand their parents better?",
            tutorVi: "Thanh thiếu niên nên làm gì để hiểu bố mẹ hơn?",
            level1Frame: "Teenagers should ___ (talk openly / listen / respect) their parents.",
            level2ModelEn: "Teenagers should talk openly and listen to their parents with respect.",
            level2ModelVi: "Thanh thiếu niên nên trò chuyện cởi mở và lắng nghe bố mẹ một cách tôn trọng.",
            keywords: ["should", "talk", "listen", "respect", "parents", "share"]
          }
        ]
      },
      exercises: [
        {
          id: "u2_e1", type: "mcq",
          question: "According to the school rules, all students ___ wear uniforms.",
          options: ["should", "have to", "mustn't", "don't have to"],
          answer: 1,
          tip: "Nội quy nhà trường (school rules) là quy định bên ngoài → dùng 'have to'.",
          mistakeNote: "Nhầm giữa 'should' (chỉ là lời khuyên) và 'have to' (bắt buộc theo nội quy).",
          signal: "'According to the school rules' (Theo nội quy trường).",
          formula: "S + have to / has to + V(nguyên mẫu).",
          translation: "Theo nội quy nhà trường, tất cả học sinh phải mặc đồng phục."
        },
        {
          id: "u2_e2", type: "mcq",
          question: "Tomorrow is Sunday, so I ___ get up early for school.",
          options: ["mustn't", "should", "don't have to", "must"],
          answer: 2,
          tip: "Chủ nhật không cần dậy sớm → dùng 'don't have to' (không cần thiết), không dùng 'mustn't' (cấm).",
          mistakeNote: "Dùng nhầm 'mustn't' (cấm đoán) thay vì 'don't have to' (không cần thiết).",
          signal: "'Tomorrow is Sunday' (Ngày mai là Chủ nhật).",
          formula: "S + don't/doesn't have to + V(nguyên mẫu) = không cần phải làm gì.",
          translation: "Ngày mai là Chủ nhật nên tôi không cần phải dậy sớm đi học."
        },
        {
          id: "u2_e3", type: "mcq",
          question: "You ___ shout at your grandparents; it is very impolite.",
          options: ["don't have to", "mustn't", "have to", "should"],
          answer: 1,
          tip: "Quát mắng ông bà là điều tuyệt đối không được làm → dùng 'mustn't'.",
          mistakeNote: "Nhầm 'don't have to' với 'mustn't'.",
          signal: "'very impolite' (rất bất lịch sự) → mang tính cấm đoán.",
          formula: "S + mustn't + V(nguyên mẫu) = tuyệt đối không được làm.",
          translation: "Bạn tuyệt đối không được quát mắng ông bà; điều đó rất bất lịch sự."
        },
        {
          id: "u2_e4", type: "mcq",
          question: "A family with only parents and children is called a ___.",
          options: ["extended family", "nuclear family", "generation gap", "digital native"],
          answer: 1,
          tip: "Nuclear family = gia đình hạt nhân (chỉ gồm bố mẹ và con cái).",
          mistakeNote: "Nhầm giữa 'nuclear family' (2 thế hệ) và 'extended family' (nhiều thế hệ).",
          signal: "'only parents and children' (chỉ có bố mẹ và con cái).",
          formula: "Từ vựng Unit 2: nuclear family.",
          translation: "Một gia đình chỉ có cha mẹ và con cái được gọi là gia đình hạt nhân."
        },
        {
          id: "u2_e5", type: "fill",
          question: "Điền 'should' hoặc 'shouldn't': You ___ spend too much time on video games before exams.",
          answer: "shouldn't|should not",
          placeholder: "should hoặc shouldn't",
          tip: "Chơi game quá nhiều trước kỳ thi là không nên → điền 'shouldn't'.",
          mistakeNote: "Đọc lướt không thấy cụm 'too much time' (quá nhiều thời gian) nên điền nhầm should.",
          signal: "'too much time on video games before exams'.",
          formula: "S + shouldn't + V(nguyên mẫu) = không nên.",
          translation: "Bạn không nên dành quá nhiều thời gian chơi trò chơi điện tử trước kỳ thi."
        },
        {
          id: "u2_e6", type: "fill",
          question: "Chia 'have to' cho đúng chủ ngữ: My sister ___ help Mom cook dinner every evening.",
          answer: "has to",
          placeholder: "have to hoặc has to",
          tip: "'My sister' là ngôi thứ 3 số ít → phải chia thành 'has to'.",
          mistakeNote: "Quên đổi 'have to' thành 'has to' khi chủ ngữ số ít.",
          signal: "Chủ ngữ 'My sister' (số ít) và 'every evening' (hiện tại đơn).",
          formula: "He/She/It/Danh từ số ít + has to + V.",
          translation: "Chị gái tôi phải phụ mẹ nấu bữa tối mỗi buổi tối."
        },
        {
          id: "u2_e7", type: "error_find",
          question: "Tìm lỗi sai: [A] You should [B] to talk [C] politely to [D] your parents.",
          options: ["A. You should", "B. to talk", "C. politely to", "D. your parents"],
          answer: 1,
          tip: "Sau động từ khuyết thiếu 'should' luôn là V nguyên mẫu KHÔNG 'to' → bỏ 'to'.",
          mistakeNote: "Thêm 'to' sau động từ khuyết thiếu should/must.",
          signal: "Đứng ngay sau 'should' là 'to talk'.",
          formula: "should + V(bare). Sửa: to talk → talk.",
          translation: "Bạn nên nói chuyện lễ phép với cha mẹ."
        },
        {
          id: "u2_e8", type: "error_find",
          question: "Tìm lỗi sai: [A] He don't [B] have to [C] wear a suit [D] at home.",
          options: ["A. He don't", "B. have to", "C. wear a suit", "D. at home"],
          answer: 0,
          tip: "Chủ ngữ 'He' là số ít phải đi với 'doesn't', không dùng 'don't'.",
          mistakeNote: "Chia sai trợ động từ phủ định của ngôi He/She/It.",
          signal: "Chủ ngữ 'He' ở đầu câu.",
          formula: "He/She/It + doesn't have to + V. Sửa: He don't → He doesn't.",
          translation: "Anh ấy không cần phải mặc com-lê ở nhà."
        },
        {
          id: "u2_e9", type: "reorder",
          question: "Sắp xếp thành câu hoàn chỉnh:",
          words: ["respect", "Children", "their", "should", "grandparents."],
          answer: "Children should respect their grandparents.",
          tip: "Chủ ngữ (Children) + should + V (respect) + Tân ngữ (their grandparents).",
          mistakeNote: "Đặt 'should' sau động từ 'respect'.",
          signal: "Cấu trúc câu lời khuyên với 'should'.",
          formula: "S + should + V(nguyên mẫu) + O.",
          translation: "Con cháu nên tôn trọng ông bà của mình."
        },
        {
          id: "u2_e10", type: "rewrite",
          question: "Viết lại câu dùng 'mustn't': It is forbidden to use mobile phones in the exam room. → You ___.",
          answer: "You mustn't use mobile phones in the exam room.|You must not use mobile phones in the exam room.",
          placeholder: "You mustn't ...",
          tip: "'It is forbidden to + V' (Bị cấm làm gì) viết lại bằng 'You mustn't + V'.",
          mistakeNote: "Giữ lại 'to' sau mustn't là sai.",
          signal: "'It is forbidden to...' = cấm làm gì.",
          formula: "It is forbidden to V  ⇔  S + mustn't + V(bare).",
          translation: "Bạn không được phép sử dụng điện thoại di động trong phòng thi."
        }
      ]
    },

    // ========================================================================
    // UNIT 3: CITIES OF THE FUTURE
    // ========================================================================
    {
      id: "unit3",
      type: "unit",
      number: 3,
      shortTitle: "Unit 3",
      title: "Cities of the Future",
      viTitle: "Thành phố của tương lai",
      icon: "🏙️",
      color: "#0EA5E9",
      grammarFocus: "Stative verbs in continuous form & Linking verbs",
      pronunciationFocus: "Linking final consonants to initial vowels",
      vocabulary: [
        { word: "smart city", pos: "n. phr", ipa: "/smɑːt ˈsɪti/", meaning: "thành phố thông minh", exampleEn: "A smart city uses modern technology to help citizens.", exampleVi: "Một thành phố thông minh dùng công nghệ hiện đại để hỗ trợ người dân." },
        { word: "skyscraper", pos: "n", ipa: "/ˈskaɪskreɪpə(r)/", meaning: "tòa nhà chọc trời", exampleEn: "There are many tall skyscrapers in the city centre.", exampleVi: "Có rất nhiều tòa nhà chọc trời cao lớn ở trung tâm thành phố." },
        { word: "roof garden", pos: "n. phr", ipa: "/ruːf ˈɡɑːdn/", meaning: "vườn trên mái nhà", exampleEn: "Roof gardens make big cities cooler and greener.", exampleVi: "Vườn trên mái nhà làm các thành phố lớn mát mẻ và xanh hơn." },
        { word: "pedestrian zone", pos: "n. phr", ipa: "/pəˈdestriən zəʊn/", meaning: "khu vực dành cho người đi bộ", exampleEn: "Cars are not allowed in the pedestrian zone.", exampleVi: "Ô tô không được phép vào khu vực dành cho người đi bộ." },
        { word: "sustainable", pos: "adj", ipa: "/səˈsteɪnəbl/", meaning: "bền vững, thân thiện lâu dài", exampleEn: "Future cities will be cleaner and more sustainable.", exampleVi: "Các thành phố tương lai sẽ sạch hơn và bền vững hơn." },
        { word: "infrastructure", pos: "n", ipa: "/ˈɪnfrəstrʌktʃə(r)/", meaning: "cơ sở hạ tầng", exampleEn: "The government is improving transport infrastructure.", exampleVi: "Chính phủ đang cải thiện cơ sở hạ tầng giao thông." },
        { word: "carbon footprint", pos: "n. phr", ipa: "/ˌkɑːbən ˈfʊtprɪnt/", meaning: "lượng khí thải các-bon", exampleEn: "Using public transport reduces our carbon footprint.", exampleVi: "Sử dụng phương tiện công cộng giúp giảm lượng khí thải các-bon." },
        { word: "public transport", pos: "n. phr", ipa: "/ˌpʌblɪk ˈtrænspɔːt/", meaning: "giao thông công cộng", exampleEn: "Electric buses are a clean kind of public transport.", exampleVi: "Xe buýt điện là một loại giao thông công cộng sạch." },
        { word: "sensor", pos: "n", ipa: "/ˈsensə(r)/", meaning: "cảm biến", exampleEn: "Smart sensors control street lights automatically.", exampleVi: "Cảm biến thông minh tự động điều khiển đèn đường." },
        { word: "privacy", pos: "n", ipa: "/ˈprɪvəsi/", meaning: "sự riêng tư", exampleEn: "Some people worry about privacy because of too many cameras.", exampleVi: "Một số người lo lắng về sự riêng tư vì có quá nhiều camera." },
        { word: "liveable", pos: "adj", ipa: "/ˈlɪvəbl/", meaning: "đáng sống", exampleEn: "More trees and parks make a city more liveable.", exampleVi: "Nhiều cây xanh và công viên làm thành phố đáng sống hơn." },
        { word: "traffic jam", pos: "n. phr", ipa: "/ˈtræfɪk dʒæm/", meaning: "tắc đường, kẹt xe", exampleEn: "Smart traffic lights will help solve traffic jams.", exampleVi: "Đèn giao thông thông minh sẽ giúp giải quyết tắc đường." }
      ],
      grammar: [
        {
          title: "1. Động từ chỉ trạng thái (Stative verbs)",
          formula: "Trạng thái (cảm xúc, suy nghĩ, sở hữu) → KHÔNG chia tiếp diễn (-ing)  |  Hành động cụ thể → ĐƯỢC chia tiếp diễn",
          signals: "think, feel, smell, taste, look, see, have, know, believe, love, want.",
          explanationVi: "• Khi chỉ TRẠNG THÁI/QUAN ĐIỂM: I think smart cities are great. (Tôi nghĩ rằng... → Không dùng 'am thinking').\n• Khi chỉ HÀNH ĐỘNG ĐANG LÀM: I am thinking about moving to a green city. (Tôi đang cân nhắc về việc... → Dùng được -ing).",
          examples: [
            { en: "I think this roof garden is beautiful. (Quan điểm - không dùng -ing)", vi: "Tôi nghĩ khu vườn trên mái này rất đẹp." },
            { en: "She is tasting the fresh soup right now. (Hành động nếm thử - dùng -ing)", vi: "Cô ấy đang nếm thử món súp ngay lúc này." }
          ],
          commonMistakes: "Sai: I am knowing the answer. → Đúng: I know the answer. (know luôn là trạng thái)."
        },
        {
          title: "2. Động từ nối (Linking verbs)",
          formula: "S + Linking Verb (be, seem, look, sound, feel, smell, taste, become, get) + TÍNH TỪ (Adjective)",
          signals: "look, sound, seem, become, feel, smell, taste + Adj (KHÔNG dùng Trạng từ -ly!).",
          explanationVi: "Động từ nối dùng để miêu tả trạng thái của chủ ngữ, nên phía sau nó PHẢI LÀ TÍNH TỪ (beautiful, happy, great), không dùng trạng từ (beautifully, happily).",
          examples: [
            { en: "The smart city looks modern and clean.", vi: "Thành phố thông minh trông hiện đại và sạch sẽ." },
            { en: "Your idea sounds wonderful!", vi: "Ý tưởng của bạn nghe thật tuyệt vời!" }
          ],
          commonMistakes: "Sai: The city looks beautifully. → Đúng: The city looks beautiful."
        }
      ],
      reading: {
        title: "Welcome to Green Smart Cities",
        sentences: [
          { en: "What will a **smart city** look like in the year 2050?", vi: "Một thành phố thông minh sẽ trông như thế nào vào năm 2050?" },
          { en: "First, cities will become much greener and more **sustainable** than they are today.", vi: "Đầu tiên, các thành phố sẽ trở nên xanh hơn và bền vững hơn nhiều so với hôm nay." },
          { en: "Tall **skyscrapers** will have **roof gardens** full of green plants and fresh flowers.", vi: "Những tòa nhà chọc trời cao sẽ có vườn trên mái đầy cây xanh và hoa tươi." },
          { en: "People will travel mainly by electric **public transport**, which reduces our **carbon footprint**.", vi: "Mọi người sẽ di chuyển chủ yếu bằng giao thông công cộng chạy điện, giúp giảm lượng khí thải các-bon." },
          { en: "In the city centre, there will be wide **pedestrian zones** where families can walk safely.", vi: "Ở trung tâm thành phố sẽ có các phố đi bộ rộng rãi nơi các gia đình có thể đi bộ an toàn." },
          { en: "Smart **sensors** will also control street lights and reduce **traffic jams**, making life very **liveable**.", vi: "Cảm biến thông minh cũng sẽ điều khiển đèn đường và giảm kẹt xe, khiến cuộc sống trở nên rất đáng sống." }
        ],
        questions: [
          {
            q: "What will tall skyscrapers have in future cities?",
            options: ["Parking lots on the roof", "Roof gardens with green plants", "Old factories", "No windows"],
            answer: 1,
            evidence: "Sentence 3: 'Tall skyscrapers will have roof gardens full of green plants and fresh flowers.'",
            explainVi: "Câu 3 nói các tòa nhà chọc trời sẽ có vườn trên mái (roof gardens) đầy cây xanh."
          },
          {
            q: "How does electric public transport help the environment?",
            options: ["It makes streets noisy", "It reduces our carbon footprint", "It uses more oil", "It causes traffic jams"],
            answer: 1,
            evidence: "Sentence 4: 'electric public transport, which reduces our carbon footprint.'",
            explainVi: "Câu 4 chỉ rõ giao thông công cộng chạy điện giúp giảm lượng khí thải các-bon."
          },
          {
            q: "What do smart sensors help control?",
            options: ["School grades", "Street lights and traffic jams", "Food prices", "Weather"],
            answer: 1,
            evidence: "Sentence 6: 'Smart sensors will also control street lights and reduce traffic jams'",
            explainVi: "Câu 6 nêu cảm biến thông minh điều khiển đèn đường và giảm tắc đường."
          }
        ]
      },
      listening: {
        title: "Discussing Life in a Future City",
        script: [
          { speaker: "Minh", en: "Look at this picture of a future city! It looks amazing.", vi: "Nhìn bức tranh thành phố tương lai này đi! Trông tuyệt quá." },
          { speaker: "Hoa", en: "Yes! I love the green parks and clean electric buses.", vi: "Ừ! Tớ thích những công viên xanh và xe buýt điện sạch sẽ." },
          { speaker: "Minh", en: "Do you think there will be any traffic jams in the future?", vi: "Cậu có nghĩ sẽ còn tắc đường trong tương lai không?" },
          { speaker: "Hoa", en: "Maybe fewer, because smart sensors will guide the cars.", vi: "Có lẽ sẽ ít hơn vì cảm biến thông minh sẽ điều phối xe cộ." },
          { speaker: "Minh", en: "That sounds great! However, I worry a bit about privacy with cameras everywhere.", vi: "Nghe hay quá! Tuy nhiên tớ hơi lo về sự riêng tư khi có camera khắp nơi." }
        ],
        fillBlanks: [
          { sentence: "I love the green parks and clean ___ buses.", answer: "electric", hint: "e", vi: "Tớ thích các công viên xanh và xe buýt điện sạch." },
          { sentence: "Smart ___ will guide the cars.", answer: "sensors", hint: "s", vi: "Cảm biến thông minh sẽ điều hướng xe cộ." },
          { sentence: "I worry a bit about ___ with cameras everywhere.", answer: "privacy", hint: "p", vi: "Tớ hơi lo lắng về sự riêng tư khi có camera khắp nơi." }
        ],
        questions: [
          {
            q: "What does Hoa love about the future city?",
            options: ["Big shopping malls", "Green parks and electric buses", "Fast motorbikes", "High buildings only"],
            answer: 1,
            explainVi: "Hoa nói: 'I love the green parks and clean electric buses'."
          },
          {
            q: "What does Minh worry about?",
            options: ["Air pollution", "Ticket prices", "Privacy with cameras everywhere", "Lack of trees"],
            answer: 2,
            explainVi: "Minh nói ở câu cuối: 'I worry a bit about privacy with cameras everywhere'."
          }
        ]
      },
      pronunciation: {
        ruleTitle: "Nối phụ âm cuối với nguyên âm đầu (Linking final consonants to initial vowels)",
        explanationVi: "Khi một từ kết thúc bằng PHỤ ÂM (k, t, n, s, d...) và từ ngay sau bắt đầu bằng NGUYÊN ÂM (a, e, i, o, u), người bản xứ đọc nối liền hai âm lại với nhau để câu trôi chảy.",
        mouthTip: "Mẹo cho Trà My: Hãy đọc nối nhẹ như 'look at' → đọc giống 'lu-kẹt', 'turn on' → 'tơ-non', 'live in' → 'li-vin'.",
        words: [
          { word: "look at", ipa: "/lʊk‿æt/", vi: "nhìn vào (nối k + a → lu-kẹt)" },
          { word: "live in", ipa: "/lɪv‿ɪn/", vi: "sống ở (nối v + i → li-vin)" },
          { word: "turn off", ipa: "/tɜːn‿ɒf/", vi: "tắt đi (nối n + o → tơ-nọp)" },
          { word: "green area", ipa: "/ɡriːn‿ˈeəriə/", vi: "khu vực xanh (nối n + e)" },
          { word: "smart energy", ipa: "/smɑːt‿ˈenədʒi/", vi: "năng lượng thông minh (nối t + e)" },
          { word: "think about", ipa: "/θɪŋk‿əˈbaʊt/", vi: "nghĩ về (nối k + ə)" }
        ],
        sentences: [
          { en: "Look at the roof garden on that building.", ipa: "/lʊk‿æt ðə ruːf ˈɡɑːdn ɒn ðæt ˈbɪldɪŋ/", vi: "Hãy nhìn khu vườn trên mái của tòa nhà kia." },
          { en: "I want to live in a smart city.", ipa: "/aɪ wɒnt tə lɪv‿ɪn‿ə smɑːt ˈsɪti/", vi: "Tôi muốn sống trong một thành phố thông minh." },
          { en: "Turn off the lights when you go out.", ipa: "/tɜːn‿ɒf ðə laɪts wen juː ɡəʊ aʊt/", vi: "Hãy tắt đèn khi bạn đi ra ngoài." }
        ]
      },
      speaking: {
        scenarioTitle: "Mô tả thành phố tương lai mơ ước của Trà My",
        turns: [
          {
            tutorEn: "Hi Tra My! Would you like to live in a smart city in the future?",
            tutorVi: "Chào Trà My! Em có muốn sống trong một thành phố thông minh ở tương lai không?",
            level1Frame: "Yes, I would love to live in a smart city because it is ___ (clean / green / modern).",
            level2ModelEn: "Yes, I would love to live in a smart city because it is clean and very modern.",
            level2ModelVi: "Dạ có, em rất thích sống ở thành phố thông minh vì nó sạch sẽ và rất hiện đại.",
            keywords: ["yes", "smart city", "clean", "green", "modern", "liveable", "safe"]
          },
          {
            tutorEn: "What kind of transport do you think people will use?",
            tutorVi: "Em nghĩ mọi người sẽ dùng phương tiện giao thông nào?",
            level1Frame: "I think people will use ___ (electric buses / bicycles / public transport).",
            level2ModelEn: "I think people will use electric buses and ride bicycles to protect the air.",
            level2ModelVi: "Em nghĩ mọi người sẽ dùng xe buýt điện và đi xe đạp để bảo vệ không khí.",
            keywords: ["think", "electric", "bus", "public transport", "bicycle", "walk", "train"]
          },
          {
            tutorEn: "How will the city look with roof gardens and parks?",
            tutorVi: "Thành phố sẽ trông thế nào khi có vườn trên mái và công viên?",
            level1Frame: "The city will look ___ (fresh / cool / peaceful / beautiful).",
            level2ModelEn: "The city will look fresh, green, and very peaceful for everyone.",
            level2ModelVi: "Thành phố sẽ trông trong lành, xanh mát và rất yên bình cho mọi người.",
            keywords: ["look", "fresh", "green", "cool", "beautiful", "peaceful", "clean"]
          }
        ]
      },
      exercises: [
        {
          id: "u3_e1", type: "mcq",
          question: "The new green park in our city looks very ___.",
          options: ["peacefully", "peaceful", "peace", "peacefulness"],
          answer: 1,
          tip: "'look' là động từ nối (linking verb) → phía sau cần TÍNH TỪ (peaceful).",
          mistakeNote: "Chọn nhầm trạng từ đuôi -ly (peacefully).",
          signal: "Động từ nối 'looks' + 'very'.",
          formula: "S + linking verb (look/seem/sound/feel/become) + Adjective.",
          translation: "Công viên xanh mới ở thành phố chúng tôi trông rất yên bình."
        },
        {
          id: "u3_e2", type: "mcq",
          question: "I ___ that future cities will be more sustainable.",
          options: ["am thinking", "think", "thinking", "was thinking"],
          answer: 1,
          tip: "'think that...' mang nghĩa 'cho rằng / nghĩ rằng' (quan điểm) → động từ trạng thái, KHÔNG chia -ing.",
          mistakeNote: "Chia sai thành 'am thinking' cho động từ chỉ quan điểm.",
          signal: "Cấu trúc 'I ___ that...' nêu ý kiến cá nhân.",
          formula: "Stative verb 'think' (quan điểm) dùng ở thì Hiện tại đơn.",
          translation: "Tôi nghĩ rằng các thành phố tương lai sẽ bền vững hơn."
        },
        {
          id: "u3_e3", type: "mcq",
          question: "A ___ is a special area in a city where cars cannot drive.",
          options: ["skyscraper", "pedestrian zone", "traffic jam", "sensor"],
          answer: 1,
          tip: "Pedestrian zone = khu phố đi bộ, cấm xe ô tô.",
          mistakeNote: "Nhầm với skyscraper (nhà chọc trời) hoặc traffic jam (tắc đường).",
          signal: "'area where cars cannot drive' (khu vực xe ô tô không được chạy).",
          formula: "Từ vựng Unit 3: pedestrian zone.",
          translation: "Khu phố đi bộ là một khu vực đặc biệt trong thành phố nơi ô tô không được lái vào."
        },
        {
          id: "u3_e4", type: "mcq",
          question: "Your plan to plant trees on the roof ___ wonderful!",
          options: ["sounds", "is sounding", "sound", "sounded nicely"],
          answer: 0,
          tip: "'sound' là động từ nối mang nghĩa 'nghe có vẻ' → không chia tiếp diễn và chia số ít với 'Your plan'.",
          mistakeNote: "Dùng 'is sounding' (sai vì sound là linking/stative verb) hoặc quên thêm -s.",
          signal: "Chủ ngữ số ít 'Your plan' + tính từ 'wonderful'.",
          formula: "S (số ít) + sounds + Adj.",
          translation: "Kế hoạch trồng cây trên mái nhà của bạn nghe thật tuyệt vời!"
        },
        {
          id: "u3_e5", type: "fill",
          question: "Chia đúng dạng động từ: Wait a minute! I (think) ___ about my design for the smart house.",
          answer: "am thinking|'m thinking",
          placeholder: "Ví dụ: am thinking",
          tip: "Có 'Wait a minute!' và 'think about' (đang suy nghĩ/cân nhắc) → hành động đang diễn ra nên chia Hiện tại tiếp diễn!",
          mistakeNote: "Nhầm sang 'think' đơn giản vì tưởng 'think' không bao giờ thêm -ing.",
          signal: "'Wait a minute!' (Chờ một chút!) + 'think about' (đang cân nhắc).",
          formula: "S + am/is/are + thinking about + N/V-ing.",
          translation: "Chờ một chút nhé! Tôi đang suy nghĩ về bản thiết kế ngôi nhà thông minh."
        },
        {
          id: "u3_e6", type: "fill",
          question: "Chọn tính từ đúng của 'clean' / 'cleanly': With electric buses, the city air becomes ___.",
          answer: "clean|cleaner",
          placeholder: "Nhập tính từ",
          tip: "Sau động từ nối 'becomes' luôn dùng TÍNH TỪ (clean hoặc cleaner), không dùng 'cleanly'.",
          mistakeNote: "Điền trạng từ 'cleanly' sau 'becomes'.",
          signal: "Động từ nối 'becomes' (trở nên).",
          formula: "become + Adjective.",
          translation: "Với xe buýt điện, không khí thành phố trở nên sạch sẽ (hơn)."
        },
        {
          id: "u3_e7", type: "error_find",
          question: "Tìm lỗi sai: [A] The fresh flowers [B] in the roof garden [C] smell [D] sweetly.",
          options: ["A. The fresh flowers", "B. in the roof garden", "C. smell", "D. sweetly"],
          answer: 3,
          tip: "Sau động từ nối 'smell' (có mùi...) phải dùng TÍNH TỪ 'sweet', không dùng trạng từ 'sweetly'.",
          mistakeNote: "Thấy động từ 'smell' nên chọn trạng từ 'sweetly' như động từ thường.",
          signal: "Động từ nối 'smell' + 'sweetly'.",
          formula: "smell + Adjective. Sửa: sweetly → sweet.",
          translation: "Những bông hoa tươi trong khu vườn trên mái có mùi thơm ngọt ngào."
        },
        {
          id: "u3_e8", type: "error_find",
          question: "Tìm lỗi sai: [A] She is [B] knowing a lot [C] about smart [D] sensors.",
          options: ["A. She is", "B. knowing", "C. about smart", "D. sensors"],
          answer: 1,
          tip: "'know' là động từ trạng thái (stative verb), KHÔNG BAO GIỜ chia tiếp diễn → sửa thành 'She knows'.",
          mistakeNote: "Chia thì tiếp diễn cho động từ chỉ nhận thức 'know'.",
          signal: "'is knowing'.",
          formula: "know → Hiện tại đơn: She knows.",
          translation: "Cô ấy biết rất nhiều về các cảm biến thông minh."
        },
        {
          id: "u3_e9", type: "reorder",
          question: "Sắp xếp thành câu đúng:",
          words: ["more", "will", "Future cities", "become", "sustainable."],
          answer: "Future cities will become more sustainable.",
          tip: "Chủ ngữ (Future cities) + will + become + more sustainable.",
          mistakeNote: "Đặt sai vị trí 'will' và 'become'.",
          signal: "Câu tương lai với động từ nối 'become'.",
          formula: "S + will + become + Adj.",
          translation: "Các thành phố tương lai sẽ trở nên bền vững hơn."
        },
        {
          id: "u3_e10", type: "rewrite",
          question: "Sửa câu sau cho đúng ngữ pháp (dùng linking verb): The air in this park feels freshly. → ___",
          answer: "The air in this park feels fresh.",
          placeholder: "Viết lại cả câu đúng",
          tip: "Đổi trạng từ 'freshly' thành tính từ 'fresh' sau động từ nối 'feels'.",
          mistakeNote: "Giữ nguyên đuôi -ly sau động từ nối 'feels'.",
          signal: "Động từ nối 'feels' + 'freshly'.",
          formula: "feel + Adjective (freshly → fresh).",
          translation: "Không khí trong công viên này mang lại cảm giác trong lành."
        }
      ]
    },

    // ========================================================================
    // REVIEW 1 (UNITS 1 - 2 - 3)
    // ========================================================================
    {
      id: "review1",
      type: "review",
      number: 1,
      shortTitle: "Review 1",
      title: "Review 1 (Units 1 - 2 - 3)",
      viTitle: "Ôn tập tổng hợp Unit 1, 2, 3",
      icon: "⭐",
      color: "#F59E0B",
      grammarFocus: "Past Simple vs Present Perfect • Must/Have to/Should • Stative & Linking Verbs",
      pronunciationFocus: "Auxiliary verbs • Contracted forms • Consonant-Vowel Linking",
      vocabulary: [
        { word: "balanced diet", pos: "n. phr", ipa: "/ˌbælənst ˈdaɪət/", meaning: "chế độ ăn cân bằng (Unit 1)", exampleEn: "Keep a balanced diet every day.", exampleVi: "Hãy duy trì chế độ ăn cân bằng mỗi ngày." },
        { word: "generation gap", pos: "n. phr", ipa: "/ˌdʒenəˈreɪʃn ɡæp/", meaning: "khoảng cách thế hệ (Unit 2)", exampleEn: "Respect reduces the generation gap.", exampleVi: "Sự tôn trọng giúp thu hẹp khoảng cách thế hệ." },
        { word: "sustainable", pos: "adj", ipa: "/səˈsteɪnəbl/", meaning: "bền vững (Unit 3)", exampleEn: "We need sustainable cities.", exampleVi: "Chúng ta cần những thành phố bền vững." },
        { word: "cut down on", pos: "phr. v", ipa: "/kʌt daʊn ɒn/", meaning: "cắt giảm (Unit 1)", exampleEn: "Cut down on sugary snacks.", exampleVi: "Hãy cắt giảm đồ ăn vặt nhiều đường." },
        { word: "extended family", pos: "n. phr", ipa: "/ɪkˌstendɪd ˈfæməli/", meaning: "gia đình đa thế hệ (Unit 2)", exampleEn: "She enjoys living in an extended family.", exampleVi: "Cô ấy thích sống trong gia đình đa thế hệ." },
        { word: "carbon footprint", pos: "n. phr", ipa: "/ˌkɑːbən ˈfʊtprɪnt/", meaning: "lượng khí thải các-bon (Unit 3)", exampleEn: "Walking lowers your carbon footprint.", exampleVi: "Đi bộ giúp giảm lượng khí thải các-bon." }
      ],
      grammar: [
        {
          title: "Tổng hợp Ngữ pháp Review 1 (Unit 1 - 2 - 3)",
          formula: "1) Past Simple (V2/ed) vs Present Perfect (have/has V3) | 2) Must/Have to/Should + V(bare) | 3) Linking Verb + Adj",
          signals: "ago/last/yesterday ↔ since/for/yet | rules/prohibition/advice | look/seem/sound/feel/become + Adj.",
          explanationVi: "Chào Trà My! Trước khi làm đề ôn tập Review 1, em nhớ 3 chìa khóa vàng này nhé:\n1. Có thời gian quá khứ cụ thể (yesterday, ago) → Quá khứ đơn. Có since/for/already/yet → Hiện tại hoàn thành.\n2. Mustn't = Cấm; Don't have to = Không cần; Should = Nên.\n3. Sau look/seem/sound/feel/smell/taste/become luôn dùng TÍNH TỪ (không thêm -ly).",
          examples: [
            { en: "I have lived here for 5 years, and this city looks wonderful.", vi: "Tôi đã sống ở đây 5 năm, và thành phố này trông thật tuyệt vời." }
          ],
          commonMistakes: "Đừng quên sau modal verbs (must, should, have to) động từ luôn giữ nguyên mẫu không chia!"
        }
      ],
      reading: {
        title: "Healthy Families in Green Cities",
        sentences: [
          { en: "Modern families want to live in a **sustainable** city where children can grow up safely.", vi: "Các gia đình hiện đại muốn sống ở một thành phố bền vững nơi trẻ em có thể lớn lên an toàn." },
          { en: "Since 2020, many cities have built wide **pedestrian zones** and green parks.", vi: "Từ năm 2020, nhiều thành phố đã xây dựng các khu phố đi bộ rộng rãi và công viên xanh." },
          { en: "In these parks, grandparents and teenagers from an **extended family** can walk together.", vi: "Trong những công viên này, ông bà và các cháu trong gia đình đa thế hệ có thể cùng nhau đi bộ." },
          { en: "Walking together not only improves health but also bridges the **generation gap**.", vi: "Đi bộ cùng nhau không chỉ cải thiện sức khỏe mà còn thu hẹp khoảng cách thế hệ." }
        ],
        questions: [
          {
            q: "What have many cities built since 2020?",
            options: ["More factories", "Pedestrian zones and green parks", "Bigger roads for trucks", "More shopping malls"],
            answer: 1,
            evidence: "Sentence 2: 'Since 2020, many cities have built wide pedestrian zones and green parks.'",
            explainVi: "Câu 2 nói rõ từ năm 2020 nhiều thành phố đã xây khu đi bộ và công viên xanh."
          },
          {
            q: "What are two benefits of grandparents and teenagers walking together?",
            options: ["Saving money and time", "Improving health and bridging the generation gap", "Learning English and maths", "Buying food and clothes"],
            answer: 1,
            evidence: "Sentence 4: 'improves health but also bridges the generation gap.'",
            explainVi: "Câu 4 nêu 2 lợi ích: cải thiện sức khỏe và thu hẹp khoảng cách thế hệ."
          }
        ]
      },
      listening: {
        title: "Quick Review Listening (Units 1 - 3)",
        script: [
          { speaker: "Host", en: "Welcome back! Today we have three quick tips for a happy life.", vi: "Chào mừng trở lại! Hôm nay chúng ta có ba mẹo nhỏ cho cuộc sống hạnh phúc." },
          { speaker: "Host", en: "Tip one: eat a balanced diet and work out regularly.", vi: "Mẹo một: ăn uống cân bằng và tập thể dục đều đặn." },
          { speaker: "Host", en: "Tip two: talk kindly to bridge the generation gap at home.", vi: "Mẹo hai: trò chuyện dịu dàng để thu hẹp khoảng cách thế hệ ở nhà." },
          { speaker: "Host", en: "Tip three: use public transport to keep our city green and liveable.", vi: "Mẹo ba: dùng phương tiện công cộng để giữ thành phố xanh và đáng sống." }
        ],
        fillBlanks: [
          { sentence: "Tip one: eat a ___ diet and work out regularly.", answer: "balanced", hint: "b", vi: "Mẹo 1: ăn một chế độ ăn cân bằng." },
          { sentence: "Tip three: use ___ transport to keep our city green.", answer: "public", hint: "p", vi: "Mẹo 3: dùng giao thông công cộng." }
        ],
        questions: [
          {
            q: "How many tips does the host give?",
            options: ["Two", "Three", "Four", "Five"],
            answer: 1,
            explainVi: "Người dẫn chương trình nói: 'Today we have three quick tips'."
          }
        ]
      },
      pronunciation: {
        ruleTitle: "Ôn tập Phát âm Review 1",
        explanationVi: "Ôn lại 3 kỹ năng phát âm: dạng mạnh/yếu trợ động từ, dạng rút gọn (mustn't, shouldn't) và nối phụ âm-nguyên âm (look at, live in).",
        mouthTip: "Hãy đọc chậm ở tốc độ 0.75x trước rồi tăng dần lên 0.90x nhé Trà My!",
        words: [
          { word: "mustn't", ipa: "/ˈmʌsnt/", vi: "không được phép (Unit 2)" },
          { word: "look at", ipa: "/lʊk‿æt/", vi: "nhìn vào (Unit 3)" },
          { word: "Yes, I have", ipa: "/jes, aɪ hæv/", vi: "dạng mạnh have (Unit 1)" }
        ],
        sentences: [
          { en: "Have you walked in the green park? Yes, I have.", ipa: "/həv juː wɔːkt ɪn ðə ɡriːn pɑːk? jes, aɪ hæv/", vi: "Bạn đã đi bộ trong công viên xanh chưa? Rồi." },
          { en: "We shouldn't argue; we should look at the bright side.", ipa: "/wiː ˈʃʊdnt ˈɑːɡjuː; wiː ʃʊd lʊk‿æt ðə braɪt saɪd/", vi: "Chúng ta không nên cãi nhau; hãy nhìn vào mặt tích cực." }
        ]
      },
      speaking: {
        scenarioTitle: "Ôn tập giao tiếp tổng hợp Units 1 - 3",
        turns: [
          {
            tutorEn: "Hi Tra My! Let's review! What healthy habit have you practised recently?",
            tutorVi: "Chào Trà My! Mình cùng ôn tập nhé! Gần đây em đã rèn thói quen lành mạnh nào?",
            level1Frame: "Recently, I have ___ (eaten more fruit / walked every day / slept early).",
            level2ModelEn: "Recently, I have eaten more fruit and drunk plenty of water.",
            level2ModelVi: "Gần đây em đã ăn nhiều trái cây hơn và uống nhiều nước.",
            keywords: ["have", "fruit", "water", "walked", "slept", "vegetables", "exercise"]
          },
          {
            tutorEn: "Great! What rule do you think every family should have?",
            tutorVi: "Tuyệt lắm! Em nghĩ mỗi gia đình nên có quy định nào?",
            level1Frame: "I think families should ___ (have dinner together / respect each other).",
            level2ModelEn: "I think families should have dinner together without using phones.",
            level2ModelVi: "Em nghĩ các gia đình nên ăn tối cùng nhau mà không dùng điện thoại.",
            keywords: ["think", "should", "dinner", "together", "phones", "respect", "talk"]
          }
        ]
      },
      exercises: [
        { id: "r1_1", type: "mcq", question: "My uncle ___ smoking five years ago.", options: ["has stopped", "stopped", "stops", "is stopping"], answer: 1, tip: "'five years ago' → Quá khứ đơn (stopped).", mistakeNote: "Nhầm sang Hiện tại hoàn thành.", signal: "'five years ago'.", formula: "S + V2/V-ed.", translation: "Chú tôi đã bỏ thuốc lá cách đây năm năm." },
        { id: "r1_2", type: "mcq", question: "We ___ each other since we were in grade 6.", options: ["knew", "know", "have known", "are knowing"], answer: 2, tip: "Có 'since' → Hiện tại hoàn thành (have known).", mistakeNote: "Dùng 'knew' hoặc 'are knowing'.", signal: "'since we were in grade 6'.", formula: "S + have/has + V3 (know → known).", translation: "Chúng tôi đã quen biết nhau từ hồi lớp 6." },
        { id: "r1_3", type: "mcq", question: "You ___ wear a helmet when riding a motorbike. It's the law.", options: ["should", "have to", "don't have to", "mustn't"], answer: 1, tip: "Luật giao thông là quy định bắt buộc bên ngoài → 'have to'.", mistakeNote: "Nhầm với 'should' (chỉ là lời khuyên).", signal: "'It's the law' (Đó là luật).", formula: "S + have to + V(bare).", translation: "Bạn phải đội mũ bảo hiểm khi đi xe máy. Đó là luật." },
        { id: "r1_4", type: "mcq", question: "You ___ touch that hot pan! You will burn your hand.", options: ["don't have to", "mustn't", "have to", "should"], answer: 1, tip: "Cảnh báo nguy hiểm, tuyệt đối cấm chạm vào → 'mustn't'.", mistakeNote: "Nhầm 'don't have to' với 'mustn't'.", signal: "'You will burn your hand' (bỏng tay).", formula: "S + mustn't + V(bare).", translation: "Bạn tuyệt đối không được chạm vào chiếc chảo nóng đó! Bạn sẽ bị bỏng tay đấy." },
        { id: "r1_5", type: "mcq", question: "The soup in this restaurant tastes really ___.", options: ["deliciously", "delicious", "delight", "deliciousness"], answer: 1, tip: "Sau linking verb 'taste' dùng TÍNH TỪ (delicious).", mistakeNote: "Chọn nhầm trạng từ đuôi -ly.", signal: "Linking verb 'tastes'.", formula: "taste + Adjective.", translation: "Món súp ở nhà hàng này có vị thật ngon." },
        { id: "r1_6", type: "mcq", question: "I ___ we should plant more trees in our neighbourhood.", options: ["am believing", "believe", "believing", "was believing"], answer: 1, tip: "'believe' là động từ trạng thái → không chia tiếp diễn.", mistakeNote: "Chia -ing cho stative verb 'believe'.", signal: "Động từ 'believe' (tin rằng).", formula: "Stative verb → Hiện tại đơn (believe).", translation: "Tôi tin rằng chúng ta nên trồng thêm cây ở khu phố." },
        { id: "r1_7", type: "mcq", question: "Eating too much fast food can reduce your ___.", options: ["life expectancy", "skyscraper", "digital native", "pedestrian zone"], answer: 0, tip: "Fast food ảnh hưởng đến tuổi thọ (life expectancy).", mistakeNote: "Nhầm từ vựng sang Unit 2 hoặc 3.", signal: "'Eating too much fast food'.", formula: "Từ vựng Unit 1: life expectancy (tuổi thọ).", translation: "Ăn quá nhiều đồ ăn nhanh có thể làm giảm tuổi thọ của bạn." },
        { id: "r1_8", type: "mcq", question: "In an ___, three or four generations live under the same roof.", options: ["nuclear family", "extended family", "roof garden", "smart city"], answer: 1, tip: "3-4 thế hệ sống chung là gia đình đa thế hệ (extended family).", mistakeNote: "Nhầm với nuclear family.", signal: "'three or four generations'.", formula: "Từ vựng Unit 2: extended family.", translation: "Trong một gia đình đa thế hệ, ba hoặc bốn thế hệ sống dưới cùng một mái nhà." },
        { id: "r1_9", type: "mcq", question: "Using electric buses helps reduce our ___.", options: ["screen time", "carbon footprint", "antibiotic", "generation gap"], answer: 1, tip: "Xe buýt điện giúp giảm khí thải các-bon (carbon footprint).", mistakeNote: "Nhầm nghĩa từ vựng.", signal: "'electric buses'.", formula: "Từ vựng Unit 3: carbon footprint.", translation: "Sử dụng xe buýt điện giúp giảm lượng khí thải các-bon." },
        { id: "r1_10", type: "fill", question: "Chia động từ: My brother (not / finish) ___ his homework yet.", answer: "hasn't finished|has not finished", placeholder: "hasn't finished", tip: "Có 'yet' ở cuối câu → Hiện tại hoàn thành phủ định.", mistakeNote: "Dùng 'didn't finish' hoặc quên 'hasn't' cho chủ ngữ số ít.", signal: "'yet' (vẫn chưa).", formula: "S (số ít) + hasn't + V3/V-ed.", translation: "Em trai tôi vẫn chưa làm xong bài tập về nhà." },
        { id: "r1_11", type: "fill", question: "Chia động từ: Look! The chef (taste) ___ the new dish right now.", answer: "is tasting", placeholder: "is tasting", tip: "Có 'Look!' và 'right now' → hành động đang nếm thử → chia Hiện tại tiếp diễn!", mistakeNote: "Nhầm 'taste' ở đây là trạng thái.", signal: "'Look!' và 'right now' (hành động chủ động nếm).", formula: "S + is + V-ing.", translation: "Nhìn kìa! Đầu bếp đang nếm thử món ăn mới ngay lúc này." },
        { id: "r1_12", type: "error_find", question: "Tìm lỗi sai: [A] Students [B] mustn't [C] to run in [D] the school hallway.", options: ["A. Students", "B. mustn't", "C. to run", "D. the school hallway"], answer: 2, tip: "Sau 'mustn't' là V nguyên mẫu không 'to' → bỏ 'to'.", mistakeNote: "Thêm 'to' sau động từ khuyết thiếu.", signal: "'mustn't to run'.", formula: "mustn't + V(bare). Sửa: to run → run.", translation: "Học sinh không được phép chạy trong hành lang trường học." },
        { id: "r1_13", type: "error_find", question: "Tìm lỗi sai: [A] She has [B] visited Ha Noi [C] two years [D] ago.", options: ["A. She has", "B. visited", "C. two years", "D. ago"], answer: 0, tip: "Có 'two years ago' → chỉ dùng Quá khứ đơn 'She visited', bỏ 'has'.", mistakeNote: "Dùng Hiện tại hoàn thành với 'ago'.", signal: "'two years ago'.", formula: "Past Simple: S + V-ed. Sửa: She has visited → She visited.", translation: "Cô ấy đã đến thăm Hà Nội cách đây hai năm." },
        { id: "r1_14", type: "reorder", question: "Sắp xếp thành câu đúng:", words: ["sounds", "Your", "really", "idea", "exciting."], answer: "Your idea sounds really exciting.", tip: "Chủ ngữ (Your idea) + linking verb (sounds) + trạng từ mức độ (really) + tính từ (exciting).", mistakeNote: "Đặt sai vị trí 'really' và 'exciting'.", signal: "Linking verb 'sounds' + tính từ.", formula: "S + sounds + really + Adj.", translation: "Ý tưởng của bạn nghe thật thú vị." },
        { id: "r1_15", type: "rewrite", question: "Viết lại câu dùng 'don't have to': It isn't necessary for you to bring lunch. → You ___.", answer: "You don't have to bring lunch.|You do not have to bring lunch.", placeholder: "You don't have to ...", tip: "'It isn't necessary for you to V' = 'You don't have to + V'.", mistakeNote: "Dùng nhầm 'mustn't' (cấm) thay vì 'don't have to' (không cần).", signal: "'It isn't necessary' (không cần thiết).", formula: "It isn't necessary to V ⇔ S + don't have to + V.", translation: "Bạn không cần phải mang theo bữa trưa đâu." },
        { id: "r1_16", type: "rewrite", question: "Viết lại dùng Present Perfect: She started doing yoga in 2022. → She has ___.", answer: "She has done yoga since 2022.", placeholder: "She has ...", tip: "Đổi 'started doing ... in 2022' thành 'has done ... since 2022'.", mistakeNote: "Quên đổi 'in 2022' thành 'since 2022'.", signal: "'started ... in + năm'.", formula: "S + has/have + V3 + since + mốc thời gian.", translation: "Cô ấy đã tập yoga kể từ năm 2022." }
      ]
    },

    // ========================================================================
    // UNIT 4: ASEAN AND VIET NAM
    // ========================================================================
    {
      id: "unit4",
      type: "unit",
      number: 4,
      shortTitle: "Unit 4",
      title: "ASEAN and Viet Nam",
      viTitle: "ASEAN và Việt Nam",
      icon: "🌏",
      color: "#0284C7",
      grammarFocus: "Gerunds as subjects and objects (Danh động từ V-ing)",
      pronunciationFocus: "Elision of vowels (Nuốt nguyên âm)",
      vocabulary: [
        { word: "cultural exchange", pos: "n. phr", ipa: "/ˈkʌltʃərəl ɪksˈtʃeɪndʒ/", meaning: "giao lưu văn hóa", exampleEn: "Youth camps promote cultural exchange among ASEAN countries.", exampleVi: "Các trại thanh niên thúc đẩy giao lưu văn hóa giữa các nước ASEAN." },
        { word: "volunteer", pos: "n/v", ipa: "/ˌvɒlənˈtɪə(r)/", meaning: "tình nguyện viên / tình nguyện", exampleEn: "She works as a volunteer at the ASEAN youth festival.", exampleVi: "Cô ấy làm tình nguyện viên tại lễ hội thanh niên ASEAN." },
        { word: "community", pos: "n", ipa: "/kəˈmjuːnəti/", meaning: "cộng đồng", exampleEn: "Helping the local community brings us a lot of joy.", exampleVi: "Giúp đỡ cộng đồng địa phương mang lại cho chúng ta nhiều niềm vui." },
        { word: "leadership skill", pos: "n. phr", ipa: "/ˈliːdəʃɪp skɪl/", meaning: "kỹ năng lãnh đạo", exampleEn: "Joining clubs helps students develop leadership skills.", exampleVi: "Tham gia câu lạc bộ giúp học sinh phát triển kỹ năng lãnh đạo." },
        { word: "qualified", pos: "adj", ipa: "/ˈkwɒlɪfaɪd/", meaning: "đủ trình độ, đủ tiêu chuẩn", exampleEn: "She is well qualified for the scholarship programme.", exampleVi: "Cô ấy hoàn toàn đủ tiêu chuẩn cho chương trình học bổng." },
        { word: "contribution", pos: "n", ipa: "/ˌkɒntrɪˈbjuːʃn/", meaning: "sự đóng góp", exampleEn: "Viet Nam has made many positive contributions to ASEAN.", exampleVi: "Việt Nam đã có nhiều đóng góp tích cực cho ASEAN." },
        { word: "current issue", pos: "n. phr", ipa: "/ˈkʌrənt ˈɪʃuː/", meaning: "vấn đề thời sự hiện nay", exampleEn: "Students discussed current issues such as climate change.", exampleVi: "Học sinh đã thảo luận các vấn đề hiện nay như biến đổi khí hậu." },
        { word: "eye-opening", pos: "adj", ipa: "/ˈaɪ əʊpnɪŋ/", meaning: "mở mang tầm mắt", exampleEn: "The trip to Singapore was a truly eye-opening experience.", exampleVi: "Chuyến đi tới Singapore là một trải nghiệm thực sự mở mang tầm mắt." },
        { word: "represent", pos: "v", ipa: "/ˌreprɪˈzent/", meaning: "đại diện cho", exampleEn: "Two students will represent our school in the contest.", exampleVi: "Hai học sinh sẽ đại diện trường chúng tôi tham gia cuộc thi." },
        { word: "support", pos: "v/n", ipa: "/səˈpɔːt/", meaning: "ủng hộ, hỗ trợ", exampleEn: "ASEAN members always support each other in difficult times.", exampleVi: "Các nước thành viên ASEAN luôn hỗ trợ nhau lúc khó khăn." },
        { word: "promote", pos: "v", ipa: "/prəˈməʊt/", meaning: "thúc đẩy, quảng bá", exampleEn: "Traditional festivals help promote peace and friendship.", exampleVi: "Các lễ hội truyền thống giúp thúc đẩy hòa bình và tình hữu nghị." },
        { word: "apply for", pos: "phr. v", ipa: "/əˈplaɪ fɔː(r)/", meaning: "nộp đơn xin (học bổng, việc làm)", exampleEn: "He wants to apply for the ASEAN Youth Volunteer Programme.", exampleVi: "Anh ấy muốn nộp đơn tham gia Chương trình Tình nguyện Thanh niên ASEAN." }
      ],
      grammar: [
        {
          title: "1. Danh động từ (Gerund = V-ing) làm CHỦ NGỮ",
          formula: "V-ing + (O) + Động từ chia SỐ ÍT (is / helps / makes / brings...)",
          signals: "Chỗ trống đứng đầu câu trước động từ chính (___ is / helps / makes...).",
          explanationVi: "Khi lấy một hành động làm chủ ngữ (Việc làm gì đó...), ta thêm -ing vào động từ. CỰC KỲ LƯU Ý: Danh động từ làm chủ ngữ luôn đi với động từ chia SỐ ÍT!",
          examples: [
            { en: "Learning about ASEAN cultures is very interesting.", vi: "Việc tìm hiểu về các nền văn hóa ASEAN rất thú vị." },
            { en: "Volunteering helps young people gain confidence.", vi: "Làm tình nguyện giúp người trẻ tự tin hơn." }
          ],
          commonMistakes: "Sai: Joining clubs are fun. → Đúng: Joining clubs is fun. (Chủ ngữ là 'Joining' - số ít, không phải 'clubs'!)."
        },
        {
          title: "2. Danh động từ (V-ing) làm TÂN NGỮ",
          formula: "• Sau một số động từ: enjoy, avoid, mind, suggest, finish, practise, keep, consider + V-ing\n• Sau TẤT CẢ các giới từ: interested in, keen on, look forward to, good at, thank for, dream of + V-ing",
          signals: "enjoy, mind, suggest, avoid, finish, in/on/at/of/for/about/to (trong look forward to) + V-ing.",
          explanationVi: "Cứ thấy giới từ (in, on, at, of, for, about, without...) hoặc các động từ enjoy, suggest, mind, avoid thì động từ đứng ngay sau CHẮC CHẮN là V-ing.",
          examples: [
            { en: "She enjoys meeting friends from other ASEAN countries.", vi: "Cô ấy thích gặp gỡ bạn bè từ các nước ASEAN khác." },
            { en: "We look forward to joining the cultural exchange camp.", vi: "Chúng tôi mong chờ được tham gia trại giao lưu văn hóa." }
          ],
          commonMistakes: "Cẩn thận bẫy 'look forward to': chữ 'to' ở đây là giới từ, nên sau nó PHẢI là V-ing (look forward to hearing), KHÔNG dùng V nguyên mẫu!"
        }
      ],
      reading: {
        title: "Viet Nam and the ASEAN Youth Community",
        sentences: [
          { en: "Viet Nam joined ASEAN in 1995 and has made many important **contributions** to the region.", vi: "Việt Nam gia nhập ASEAN năm 1995 và đã có nhiều đóng góp quan trọng cho khu vực." },
          { en: "Today, **cultural exchange** programmes bring thousands of young people together every year.", vi: "Ngày nay, các chương trình giao lưu văn hóa kết nối hàng nghìn bạn trẻ mỗi năm." },
          { en: "Joining these events is an **eye-opening** experience for high school students.", vi: "Tham gia những sự kiện này là một trải nghiệm mở mang tầm mắt cho học sinh trung học." },
          { en: "Students enjoy working as **volunteers** to help the local **community** and protect nature.", vi: "Học sinh rất thích làm tình nguyện viên để giúp đỡ cộng đồng địa phương và bảo vệ thiên nhiên." },
          { en: "Through teamwork, they practise speaking English and improve their **leadership skills**.", vi: "Thông qua làm việc nhóm, các bạn luyện nói tiếng Anh và nâng cao kỹ năng lãnh đạo." },
          { en: "Many Vietnamese teenagers look forward to **representing** our country and **promoting** peace in ASEAN.", vi: "Nhiều bạn trẻ Việt Nam mong chờ được đại diện cho đất nước mình và thúc đẩy hòa bình trong ASEAN." }
        ],
        questions: [
          {
            q: "When did Viet Nam join ASEAN?",
            options: ["In 1985", "In 1995", "In 2005", "In 2015"],
            answer: 1,
            evidence: "Sentence 1: 'Viet Nam joined ASEAN in 1995'",
            explainVi: "Câu 1 ghi rõ năm Việt Nam gia nhập ASEAN là 1995."
          },
          {
            q: "What skills do students improve through teamwork?",
            options: ["Cooking skills", "Driving skills", "Leadership skills and speaking English", "Painting skills"],
            answer: 2,
            evidence: "Sentence 5: 'they practise speaking English and improve their leadership skills.'",
            explainVi: "Câu 5 nói học sinh luyện nói tiếng Anh và cải thiện kỹ năng lãnh đạo."
          },
          {
            q: "What do many Vietnamese teenagers look forward to doing?",
            options: ["Staying at home", "Representing Viet Nam and promoting peace", "Stopping school early", "Building skyscrapers"],
            answer: 1,
            evidence: "Sentence 6: 'look forward to representing our country and promoting peace in ASEAN.'",
            explainVi: "Câu 6 chỉ rõ các bạn mong chờ được đại diện đất nước và thúc đẩy hòa bình."
          }
        ]
      },
      listening: {
        title: "Applying for the ASEAN Youth Camp",
        script: [
          { speaker: "Linh", en: "Hi Huy! Are you interested in joining the ASEAN Youth Camp this summer?", vi: "Chào Huy! Cậu có hứng thú tham gia Trại Thanh niên ASEAN hè này không?" },
          { speaker: "Huy", en: "Yes! I really enjoy learning about different cultures in Southeast Asia.", vi: "Có chứ! Tớ rất thích tìm hiểu về các nền văn hóa khác nhau ở Đông Nam Á." },
          { speaker: "Linh", en: "Working as a volunteer there also helps us build leadership skills.", vi: "Làm tình nguyện viên ở đó cũng giúp chúng ta xây dựng kỹ năng lãnh đạo." },
          { speaker: "Huy", en: "What do we need to apply for the programme?", vi: "Chúng ta cần gì để nộp đơn cho chương trình vậy?" },
          { speaker: "Linh", en: "You need good English communication and a love for community work.", vi: "Cậu cần khả năng giao tiếp tiếng Anh tốt và tình yêu với công tác cộng đồng." }
        ],
        fillBlanks: [
          { sentence: "I really enjoy ___ about different cultures in Southeast Asia.", answer: "learning", hint: "l", vi: "Tớ rất thích tìm hiểu về các nền văn hóa khác nhau." },
          { sentence: "Working as a ___ helps us build leadership skills.", answer: "volunteer", hint: "v", vi: "Làm tình nguyện viên giúp xây dựng kỹ năng lãnh đạo." },
          { sentence: "You need good English communication and a love for ___ work.", answer: "community", hint: "c", vi: "Cậu cần tình yêu với công việc cộng đồng." }
        ],
        questions: [
          {
            q: "When will the ASEAN Youth Camp take place?",
            options: ["This spring", "This summer", "Next winter", "Last autumn"],
            answer: 1,
            explainVi: "Linh hỏi: 'joining the ASEAN Youth Camp this summer?'."
          },
          {
            q: "What does Huy enjoy doing?",
            options: ["Playing football", "Learning about different cultures", "Drawing maps", "Cooking ASEAN dishes"],
            answer: 1,
            explainVi: "Huy trả lời: 'I really enjoy learning about different cultures in Southeast Asia'."
          }
        ]
      },
      pronunciation: {
        ruleTitle: "Nuốt nguyên âm yếu (Elision of vowels)",
        explanationVi: "Khi nói tự nhiên, một số nguyên âm yếu /ə/ hoặc /ɪ/ nằm ở âm tiết không nhấn thường bị đọc lướt hoặc bỏ qua cho nhanh và gọn: different (/ˈdɪfrənt/), library (/ˈlaɪbri/), history (/ˈhɪstri/).",
        mouthTip: "Mẹo cho Trà My: Đừng đọc tách rời 'đíp-phơ-rần' (3 âm), hãy nuốt âm giữa thành 2 âm gọn gàng: 'đíp-rần' /ˈdɪfrənt/!",
        words: [
          { word: "different", ipa: "/ˈdɪfrənt/", vi: "khác nhau (nuốt âm 'e' giữa)" },
          { word: "history", ipa: "/ˈhɪstri/", vi: "lịch sử (nuốt âm 'o' giữa)" },
          { word: "family", ipa: "/ˈfæmli/", vi: "gia đình (nuốt âm 'i' giữa)" },
          { word: "camera", ipa: "/ˈkæmrə/", vi: "máy ảnh (nuốt âm 'e' giữa)" },
          { word: "chocolate", ipa: "/ˈtʃɒklət/", vi: "sô-cô-la (nuốt âm 'o' giữa)" },
          { word: "evening", ipa: "/ˈiːvnɪŋ/", vi: "buổi tối (nuốt âm 'e' giữa)" }
        ],
        sentences: [
          { en: "We enjoy learning about different cultures.", ipa: "/wiː ɪnˈdʒɔɪ ˈlɜːnɪŋ əˈbaʊt ˈdɪfrənt ˈkʌltʃəz/", vi: "Chúng tôi thích tìm hiểu về các nền văn hóa khác nhau." },
          { en: "ASEAN countries share a rich history.", ipa: "/ˈæsiæn ˈkʌntriz ʃeər ə rɪtʃ ˈhɪstri/", vi: "Các nước ASEAN có chung một lịch sử phong phú." },
          { en: "Take a photo with your camera this evening.", ipa: "/teɪk ə ˈfəʊtəʊ wɪð jɔː ˈkæmrə ðɪs ˈiːvnɪŋ/", vi: "Hãy chụp một bức ảnh bằng máy ảnh vào tối nay." }
        ]
      },
      speaking: {
        scenarioTitle: "Trò chuyện về ASEAN và hoạt động tình nguyện",
        turns: [
          {
            tutorEn: "Hi Tra My! Which ASEAN country would you like to visit most?",
            tutorVi: "Chào Trà My! Em muốn đến thăm đất nước ASEAN nào nhất?",
            level1Frame: "I would like to visit ___ (Singapore / Thailand / Malaysia) because ___.",
            level2ModelEn: "I would like to visit Singapore because it is very green and modern.",
            level2ModelVi: "Em muốn đến thăm Singapore vì đất nước ấy rất xanh và hiện đại.",
            keywords: ["visit", "Singapore", "Thailand", "Malaysia", "Indonesia", "Laos", "Cambodia", "because"]
          },
          {
            tutorEn: "What activity do you enjoy doing to help your community?",
            tutorVi: "Em thích làm hoạt động gì để giúp đỡ cộng đồng?",
            level1Frame: "I enjoy ___ (planting trees / cleaning the park / helping children).",
            level2ModelEn: "I enjoy planting trees and collecting old books for children.",
            level2ModelVi: "Em thích trồng cây và quyên góp sách cũ cho các em nhỏ.",
            keywords: ["enjoy", "planting", "helping", "cleaning", "volunteering", "books", "trees", "community"]
          },
          {
            tutorEn: "Why is learning English important for ASEAN students?",
            tutorVi: "Vì sao việc học tiếng Anh lại quan trọng với học sinh ASEAN?",
            level1Frame: "Learning English helps us ___ (make friends / communicate / share our culture).",
            level2ModelEn: "Learning English helps us communicate easily and make friends in ASEAN.",
            level2ModelVi: "Học tiếng Anh giúp chúng em giao tiếp dễ dàng và kết bạn trong khối ASEAN.",
            keywords: ["learning", "helps", "communicate", "friends", "culture", "English", "ASEAN"]
          }
        ]
      },
      exercises: [
        { id: "u4_e1", type: "mcq", question: "___ in volunteer activities helps students become more confident.", options: ["Participate", "Participating", "Participated", "Participates"], answer: 1, tip: "Đứng đầu câu làm chủ ngữ → dùng Danh động từ (V-ing: Participating).", mistakeNote: "Chọn nhầm V nguyên mẫu 'Participate'.", signal: "Chỗ trống đứng đầu câu trước động từ chính 'helps'.", formula: "V-ing (làm chủ ngữ) + V(số ít).", translation: "Việc tham gia các hoạt động tình nguyện giúp học sinh tự tin hơn." },
        { id: "u4_e2", type: "mcq", question: "We are looking forward to ___ the ASEAN cultural festival next week.", options: ["join", "joining", "joined", "joins"], answer: 1, tip: "Cụm cố định 'look forward to + V-ing' (mong chờ làm gì).", mistakeNote: "Thấy chữ 'to' nên chọn nhầm 'join' (nguyên mẫu).", signal: "Cụm từ 'looking forward to'.", formula: "look forward to + V-ing.", translation: "Chúng tôi đang mong chờ được tham gia lễ hội văn hóa ASEAN tuần tới." },
        { id: "u4_e3", type: "mcq", question: "My sister is very interested in ___ traditional Vietnamese songs to foreign friends.", options: ["sing", "to sing", "singing", "sang"], answer: 2, tip: "Sau giới từ 'in' luôn dùng V-ing (singing).", mistakeNote: "Chọn 'to sing' hoặc 'sing'.", signal: "Cụm tính từ + giới từ 'interested in'.", formula: "be interested in + V-ing.", translation: "Chị tôi rất thích hát những bài dân ca Việt Nam cho bạn bè nước ngoài." },
        { id: "u4_e4", type: "mcq", question: "Do you mind ___ me prepare the presentation about Viet Nam?", options: ["help", "to help", "helping", "helped"], answer: 2, tip: "Sau động từ 'mind' (phiền) luôn cộng V-ing.", mistakeNote: "Chọn 'to help' sau 'mind'.", signal: "Động từ 'mind' trong câu hỏi lịch sự 'Do you mind...'.", formula: "mind + V-ing.", translation: "Bạn có phiền giúp mình chuẩn bị bài thuyết trình về Việt Nam không?" },
        { id: "u4_e5", type: "fill", question: "Chia dạng đúng của động từ: (Learn) ___ about other ASEAN countries is very exciting.", answer: "Learning", placeholder: "Learning", tip: "Động từ đứng đầu câu làm chủ ngữ → dùng V-ing viết hoa chữ đầu: Learning.", mistakeNote: "Giữ nguyên 'Learn' hoặc quên viết hoa chữ cái đầu câu.", signal: "Đầu câu, theo sau là động từ 'is'.", formula: "V-ing + is + Adj.", translation: "Việc tìm hiểu về các nước ASEAN khác thật thú vị." },
        { id: "u4_e6", type: "fill", question: "Chia dạng đúng: She suggested (organize) ___ a cultural exchange day at school.", answer: "organizing|organising", placeholder: "organizing", tip: "Sau 'suggest' (đề xuất) luôn là V-ing (bỏ 'e' thêm 'ing').", mistakeNote: "Điền 'to organize' thay vì V-ing.", signal: "Động từ 'suggested'.", formula: "suggest + V-ing.", translation: "Cô ấy đã đề xuất tổ chức một ngày giao lưu văn hóa ở trường." },
        { id: "u4_e7", type: "error_find", question: "Tìm lỗi sai: [A] Making new [B] friends from ASEAN [C] countries are [D] wonderful.", options: ["A. Making new", "B. friends from ASEAN", "C. countries are", "D. wonderful"], answer: 2, tip: "Chủ ngữ là danh động từ 'Making new friends...' (số ít) → động từ phải là 'is', không phải 'are'.", mistakeNote: "Nhìn nhầm chữ 'countries' số nhiều nên tưởng 'are' đúng.", signal: "Chủ ngữ bắt đầu bằng V-ing 'Making...'.", formula: "V-ing + ... + V(số ít). Sửa: are → is.", translation: "Việc kết bạn mới từ các nước ASEAN thật tuyệt vời." },
        { id: "u4_e8", type: "error_find", question: "Tìm lỗi sai: [A] He dreams [B] of become [C] a volunteer [D] for ASEAN.", options: ["A. He dreams", "B. of become", "C. a volunteer", "D. for ASEAN"], answer: 1, tip: "Sau giới từ 'of' phải dùng V-ing → 'becoming'.", mistakeNote: "Dùng động từ nguyên mẫu sau giới từ 'of'.", signal: "Giới từ 'of' trước 'become'.", formula: "dream of + V-ing. Sửa: become → becoming.", translation: "Anh ấy mơ ước trở thành tình nguyện viên cho ASEAN." },
        { id: "u4_e9", type: "reorder", question: "Sắp xếp thành câu hoàn chỉnh:", words: ["enjoys", "books", "about", "She", "reading", "ASEAN."], answer: "She enjoys reading books about ASEAN.", tip: "Chủ ngữ (She) + enjoys + V-ing (reading) + books about ASEAN.", mistakeNote: "Đặt sai vị trí 'enjoys' và 'reading'.", signal: "Cấu trúc enjoy + V-ing.", formula: "S + enjoy + V-ing + O.", translation: "Cô ấy thích đọc sách về ASEAN." },
        { id: "u4_e10", type: "rewrite", question: "Viết lại dùng Gerund làm chủ ngữ: It is meaningful to help the community. → Helping ___.", answer: "Helping the community is meaningful.", placeholder: "Helping ...", tip: "Đưa 'Helping the community' lên đầu làm chủ ngữ + 'is meaningful'.", mistakeNote: "Quên động từ 'is' hoặc giữ thừa chữ 'It'.", signal: "'It is + Adj + to V' đổi thành 'V-ing + is + Adj'.", formula: "It is Adj to V  ⇔  V-ing + is + Adj.", translation: "Việc giúp đỡ cộng đồng thật ý nghĩa." }
      ]
    },

    // ========================================================================
    // UNIT 5: GLOBAL WARMING
    // ========================================================================
    {
      id: "unit5",
      type: "unit",
      number: 5,
      shortTitle: "Unit 5",
      title: "Global Warming",
      viTitle: "Sự nóng lên toàn cầu",
      icon: "🌍",
      color: "#EA580C",
      grammarFocus: "Present participle (V-ing) & Past participle (V3/ed) clauses",
      pronunciationFocus: "Sentence stress and rhythm (Trọng âm câu và nhịp điệu)",
      vocabulary: [
        { word: "global warming", pos: "n. phr", ipa: "/ˌɡləʊbl ˈwɔːmɪŋ/", meaning: "sự nóng lên toàn cầu", exampleEn: "Global warming is causing ice at the poles to melt.", exampleVi: "Sự nóng lên toàn cầu đang khiến băng ở hai cực tan chảy." },
        { word: "greenhouse gas", pos: "n. phr", ipa: "/ˌɡriːnhaʊs ˈɡæs/", meaning: "khí nhà kính", exampleEn: "Burning coal releases a lot of greenhouse gases.", exampleVi: "Đốt than thải ra rất nhiều khí nhà kính." },
        { word: "fossil fuel", pos: "n. phr", ipa: "/ˈfɒsl fjuːəl/", meaning: "nhiên liệu hóa thạch (than, dầu, khí đốt)", exampleEn: "We should use less fossil fuel and more solar power.", exampleVi: "Chúng ta nên dùng ít nhiên liệu hóa thạch và nhiều năng lượng mặt trời hơn." },
        { word: "renewable energy", pos: "n. phr", ipa: "/rɪˌnjuːəbl ˈenədʒi/", meaning: "năng lượng tái tạo (gió, mặt trời)", exampleEn: "Wind and solar power are clean renewable energy sources.", exampleVi: "Điện gió và điện mặt trời là những nguồn năng lượng tái tạo sạch." },
        { word: "deforestation", pos: "n", ipa: "/ˌdiːˌfɒrɪˈsteɪʃn/", meaning: "nạn phá rừng", exampleEn: "Deforestation destroys the homes of wild animals.", exampleVi: "Nạn phá rừng phá hủy nơi ở của động vật hoang dã." },
        { word: "emission", pos: "n", ipa: "/ɪˈmɪʃn/", meaning: "khí thải, sự thải khí", exampleEn: "Electric cars produce zero carbon emissions.", exampleVi: "Ô tô điện không tạo ra khí thải các-bon." },
        { word: "heat-trapping", pos: "adj", ipa: "/ˈhiːt træpɪŋ/", meaning: "giữ nhiệt", exampleEn: "Carbon dioxide is a heat-trapping gas in the atmosphere.", exampleVi: "Khí CO2 là một loại khí giữ nhiệt trong bầu khí quyển." },
        { word: "atmosphere", pos: "n", ipa: "/ˈætməsfɪə(r)/", meaning: "bầu khí quyển", exampleEn: "Too much CO2 in the atmosphere makes the Earth hotter.", exampleVi: "Quá nhiều khí CO2 trong khí quyển làm Trái Đất nóng hơn." },
        { word: "sea level", pos: "n. phr", ipa: "/ˈsiː levl/", meaning: "mực nước biển", exampleEn: "Rising sea levels threaten many coastal cities.", exampleVi: "Mực nước biển dâng cao đe dọa nhiều thành phố ven biển." },
        { word: "farmland", pos: "n", ipa: "/ˈfɑːmlænd/", meaning: "đất canh tác, đất nông nghiệp", exampleEn: "People cut down trees to make room for farmland.", exampleVi: "Con người chặt cây để lấy diện tích làm đất canh tác." },
        { word: "release", pos: "v", ipa: "/rɪˈliːs/", meaning: "thải ra, giải phóng", exampleEn: "Factories release smoke into the air.", exampleVi: "Các nhà máy thải khói ra không khí." },
        { word: "consequence", pos: "n", ipa: "/ˈkɒnsɪkwəns/", meaning: "hậu quả", exampleEn: "Extreme weather is a serious consequence of climate change.", exampleVi: "Thời tiết cực đoan là một hậu quả nghiêm trọng của biến đổi khí hậu." }
      ],
      grammar: [
        {
          title: "1. Mệnh đề phân từ hiện tại (Present Participle Clause = V-ing)",
          formula: "V-ing + ..., S + V (CÙNG CHỦ NGỮ, mang nghĩa CHỦ ĐỘNG)",
          signals: "Hai vế có cùng chủ ngữ và chủ ngữ TỰ LÀM hành động đó (chủ động).",
          explanationVi: "Dùng V-ing ở đầu câu để rút gọn mệnh đề khi chủ ngữ là người/vật CHỦ ĐỘNG thực hiện hành động (diễn tả nguyên nhân hoặc 2 việc xảy ra đồng thời).",
          examples: [
            { en: "Seeing the plastic waste, students decided to clean the beach.", vi: "Nhìn thấy rác thải nhựa, các học sinh quyết định dọn sạch bãi biển." },
            { en: "Using public transport, we can reduce air pollution.", vi: "Sử dụng giao thông công cộng, chúng ta có thể giảm ô nhiễm không khí." }
          ],
          commonMistakes: "Kiểm tra chủ ngữ vế sau: nếu chủ ngữ TỰ LÀM được hành động vế đầu → dùng V-ing!"
        },
        {
          title: "2. Mệnh đề phân từ quá khứ (Past Participle Clause = V3/V-ed)",
          formula: "V3/V-ed + ..., S + V (CÙNG CHỦ NGỮ, mang nghĩa BỊ ĐỘNG)",
          signals: "Chủ ngữ ở vế sau BỊ / ĐƯỢC tác động (thường thấy từ 'by' hoặc vật không tự làm được).",
          explanationVi: "Dùng V3/V-ed ở đầu câu khi chủ ngữ vế sau mang nghĩa BỊ ĐỘNG (được làm, bị đốt, bị chặt phá...).",
          examples: [
            { en: "Burned for energy, fossil fuels release greenhouse gases.", vi: "Khi bị đốt để tạo năng lượng, nhiên liệu hóa thạch thải ra khí nhà kính." },
            { en: "Worried about global warming, she started planting trees.", vi: "Lo lắng về sự nóng lên toàn cầu, cô ấy bắt đầu trồng cây." }
          ],
          commonMistakes: "Mẹo cực dễ cho Trà My: Đọc chủ ngữ sau dấu phẩy (ví dụ: 'fossil fuels' - nhiên liệu). Nhiên liệu KHÔNG TỰ ĐỐT mình mà BỊ ĐỐT → chọn V3/ed (Burned)!"
        }
      ],
      reading: {
        title: "Fighting Global Warming Together",
        sentences: [
          { en: "**Global warming** is the gradual increase in the Earth's average temperature.", vi: "Sự nóng lên toàn cầu là sự gia tăng dần nhiệt độ trung bình của Trái Đất." },
          { en: "Burned in power plants and cars, **fossil fuels** **release** huge amounts of **greenhouse gases**.", vi: "Khi bị đốt trong nhà máy điện và ô tô, nhiên liệu hóa thạch thải ra lượng lớn khí nhà kính." },
          { en: "These **heat-trapping** gases stay in the **atmosphere** and warm up our planet.", vi: "Những khí giữ nhiệt này ở lại trong bầu khí quyển và làm hành tinh của chúng ta nóng lên." },
          { en: "In addition, **deforestation** reduces the number of trees that absorb carbon dioxide.", vi: "Ngoài ra, nạn phá rừng làm giảm số lượng cây xanh hấp thụ khí các-bon đi-ô-xít." },
          { en: "As a **consequence**, ice melts faster and **sea levels** continue to rise.", vi: "Hậu quả là băng tan nhanh hơn và mực nước biển tiếp tục dâng cao." },
          { en: "Switching to **renewable energy** and planting trees, every citizen can help protect the Earth.", vi: "Chuyển sang năng lượng tái tạo và trồng cây xanh, mỗi người dân đều có thể góp phần bảo vệ Trái Đất." }
        ],
        questions: [
          {
            q: "What releases huge amounts of greenhouse gases when burned?",
            options: ["Clean water", "Fossil fuels", "Solar panels", "Wind turbines"],
            answer: 1,
            evidence: "Sentence 2: 'Burned in power plants and cars, fossil fuels release huge amounts of greenhouse gases.'",
            explainVi: "Câu 2 chỉ rõ nhiên liệu hóa thạch (fossil fuels) thải ra lượng lớn khí nhà kính."
          },
          {
            q: "Why does deforestation make global warming worse?",
            options: ["It creates more wind", "It reduces trees that absorb CO2", "It cools the ocean", "It increases rain"],
            answer: 1,
            evidence: "Sentence 4: 'deforestation reduces the number of trees that absorb carbon dioxide.'",
            explainVi: "Câu 4 giải thích phá rừng làm giảm số cây hấp thụ khí CO2."
          },
          {
            q: "What can citizens do to help protect the Earth?",
            options: ["Burn more coal", "Switch to renewable energy and plant trees", "Cut down forests", "Use more plastic"],
            answer: 1,
            evidence: "Sentence 6: 'Switching to renewable energy and planting trees, every citizen can help protect the Earth.'",
            explainVi: "Câu 6 kêu gọi chuyển sang năng lượng tái tạo và trồng cây."
          }
        ]
      },
      listening: {
        title: "Simple Actions to Stop Global Warming",
        script: [
          { speaker: "Teacher", en: "Class, what can students do to fight global warming every day?", vi: "Cả lớp ơi, học sinh có thể làm gì mỗi ngày để chống nóng lên toàn cầu?" },
          { speaker: "An", en: "Turning off lights when leaving a room saves a lot of electricity.", vi: "Tắt đèn khi rời khỏi phòng giúp tiết kiệm rất nhiều điện ạ." },
          { speaker: "Binh", en: "Walking or cycling to school reduces carbon emissions from motorbikes.", vi: "Đi bộ hoặc đạp xe tới trường giúp giảm khí thải các-bon từ xe máy ạ." },
          { speaker: "Teacher", en: "Wonderful! Also, planting trees helps absorb carbon dioxide from the atmosphere.", vi: "Tuyệt vời! Ngoài ra, trồng cây giúp hấp thụ khí CO2 khỏi bầu khí quyển." }
        ],
        fillBlanks: [
          { sentence: "Turning off ___ when leaving a room saves electricity.", answer: "lights", hint: "l", vi: "Tắt đèn khi rời phòng giúp tiết kiệm điện." },
          { sentence: "Walking or cycling reduces carbon ___ from motorbikes.", answer: "emissions", hint: "e", vi: "Đi bộ hoặc đạp xe giúp giảm khí thải các-bon." },
          { sentence: "Planting trees helps absorb carbon dioxide from the ___.", answer: "atmosphere", hint: "a", vi: "Trồng cây giúp hấp thụ CO2 khỏi bầu khí quyển." }
        ],
        questions: [
          {
            q: "How does An suggest saving electricity?",
            options: ["Buying a new fan", "Turning off lights when leaving a room", "Using air conditioners all day", "Studying in the dark"],
            answer: 1,
            explainVi: "An nói: 'Turning off lights when leaving a room saves a lot of electricity'."
          }
        ]
      },
      pronunciation: {
        ruleTitle: "Trọng âm câu và nhịp điệu (Sentence stress and rhythm)",
        explanationVi: "Trong một câu tiếng Anh, ta nhấn MẠNH vào các TỪ MANG NGHĨA CHÍNH (danh từ, động từ chính, tính từ, trạng từ) và đọc NHẸ lướt qua các từ chức năng (a, the, in, on, to, is, of).",
        mouthTip: "Mẹo cho Trà My: Hãy đọc to rõ các chữ IN ĐẬM như đánh nhịp trống: 'BURNING COAL re-LEASES GREENHOUSE GASES.'",
        words: [
          { word: "GLOBAL WARMING", ipa: "/ˈɡləʊbl ˈwɔːmɪŋ/", vi: "nhấn cả 2 từ mang nghĩa chính" },
          { word: "FOSSIL FUELS", ipa: "/ˈfɒsl fjuːəlz/", vi: "nhiên liệu hóa thạch" },
          { word: "RENEWABLE ENERGY", ipa: "/rɪˈnjuːəbl ˈenədʒi/", vi: "năng lượng tái tạo" },
          { word: "PLANT MORE TREES", ipa: "/plɑːnt mɔː triːz/", vi: "trồng thêm nhiều cây" }
        ],
        sentences: [
          { en: "BURNING fossil FUELS warms our PLANET.", ipa: "/ˈbɜːnɪŋ ˈfɒsl fjuːəlz wɔːmz ˈaʊə ˈplænɪt/", vi: "Đốt nhiên liệu hóa thạch làm nóng hành tinh của chúng ta." },
          { en: "WE should PLANT more TREES to SAVE the EARTH.", ipa: "/wiː ʃʊd plɑːnt mɔː triːz tə seɪv ði ɜːθ/", vi: "Chúng ta nên trồng thêm cây để cứu Trái Đất." },
          { en: "SOLAR power is CLEAN and SAFE.", ipa: "/ˈsəʊlə ˈpaʊər ɪz kliːn ænd seɪf/", vi: "Năng lượng mặt trời sạch và an toàn." }
        ]
      },
      speaking: {
        scenarioTitle: "Thảo luận cách bảo vệ Trái Đất",
        turns: [
          {
            tutorEn: "Hi Tra My! What do you think is the main cause of global warming?",
            tutorVi: "Chào Trà My! Em nghĩ nguyên nhân chính của sự nóng lên toàn cầu là gì?",
            level1Frame: "I think the main cause is ___ (burning fossil fuels / cutting down trees / greenhouse gases).",
            level2ModelEn: "I think the main cause is burning fossil fuels and cutting down too many trees.",
            level2ModelVi: "Em nghĩ nguyên nhân chính là đốt nhiên liệu hóa thạch và chặt phá quá nhiều cây xanh.",
            keywords: ["fossil", "coal", "trees", "deforestation", "gases", "cars", "pollution", "burning"]
          },
          {
            tutorEn: "What small habit can you do at home to save energy?",
            tutorVi: "Ở nhà em có thể làm thói quen nhỏ nào để tiết kiệm năng lượng?",
            level1Frame: "At home, I can ___ (turn off lights / unplug chargers / save water).",
            level2ModelEn: "At home, I can turn off the lights and fans when I leave my room.",
            level2ModelVi: "Ở nhà, em có thể tắt đèn và quạt mỗi khi rời khỏi phòng.",
            keywords: ["turn off", "lights", "fans", "save", "energy", "water", "electricity", "unplug"]
          }
        ]
      },
      exercises: [
        { id: "u5_e1", type: "mcq", question: "___ for energy, coal releases a large amount of carbon dioxide.", options: ["Burning", "Burned", "To burn", "Burns"], answer: 1, tip: "Chủ ngữ 'coal' (than đá) KHÔNG TỰ ĐỐT mà BỊ ĐỐT → dùng Past Participle 'Burned'.", mistakeNote: "Chọn nhầm 'Burning' (chủ động) cho vật vô tri 'coal'.", signal: "Chủ ngữ sau dấu phẩy là 'coal' (vật bị đốt).", formula: "V3/V-ed (bị động) + ..., S + V.", translation: "Khi bị đốt để tạo năng lượng, than đá thải ra lượng lớn khí CO2." },
        { id: "u5_e2", type: "mcq", question: "___ the danger of climate change, young people joined the tree-planting campaign.", options: ["Realized", "Realizing", "Realize", "To realizing"], answer: 1, tip: "'young people' TỰ NHẬN THỨC được (chủ động) → dùng Present Participle 'Realizing'.", mistakeNote: "Chọn nhầm bị động 'Realized'.", signal: "Chủ ngữ sau dấu phẩy là 'young people' (người chủ động nhận ra).", formula: "V-ing (chủ động) + ..., S + V.", translation: "Nhận ra sự nguy hiểm của biến đổi khí hậu, các bạn trẻ đã tham gia chiến dịch trồng cây." },
        { id: "u5_e3", type: "mcq", question: "___ by human activities, the forests are shrinking quickly.", options: ["Destroying", "Destroyed", "Destroy", "To destroy"], answer: 1, tip: "Có 'by human activities' và 'forests' BỊ phá hủy → dùng V3/ed 'Destroyed'.", mistakeNote: "Nhầm sang 'Destroying'.", signal: "Có 'by human activities' (dấu hiệu bị động rõ rệt).", formula: "V3/V-ed + by..., S + V.", translation: "Bị phá hủy bởi các hoạt động của con người, những khu rừng đang thu hẹp nhanh chóng." },
        { id: "u5_e4", type: "mcq", question: "Solar power and wind power are examples of ___.", options: ["fossil fuels", "renewable energy", "deforestation", "greenhouse gases"], answer: 1, tip: "Năng lượng mặt trời và gió là năng lượng tái tạo (renewable energy).", mistakeNote: "Nhầm với fossil fuels (nhiên liệu hóa thạch).", signal: "'Solar power and wind power'.", formula: "Từ vựng Unit 5: renewable energy.", translation: "Năng lượng mặt trời và năng lượng gió là những ví dụ về năng lượng tái tạo." },
        { id: "u5_e5", type: "fill", question: "Chia phân từ (V-ing hay V3/ed): (Walk) ___ to school every day, Minh helps reduce carbon emissions.", answer: "Walking", placeholder: "Walking hoặc Walked", tip: "Minh CHỦ ĐỘNG đi bộ → dùng V-ing: Walking.", mistakeNote: "Điền sai thành 'Walked'.", signal: "Chủ ngữ 'Minh' tự thực hiện hành động đi bộ.", formula: "V-ing + ..., S + V.", translation: "Đi bộ đến trường mỗi ngày, Minh góp phần giảm khí thải các-bon." },
        { id: "u5_e6", type: "fill", question: "Chia phân từ (V-ing hay V3/ed): (Trap) ___ in the atmosphere, greenhouse gases heat up the Earth.", answer: "Trapped", placeholder: "Trapping hoặc Trapped", tip: "Khí nhà kính BỊ GIỮ LẠI trong khí quyển → dùng V3/ed: Trapped (gấp đôi chữ p).", mistakeNote: "Quên gấp đôi chữ 'p' (viết Traped là sai chính tả) hoặc chọn Trapping.", signal: "Chủ ngữ 'greenhouse gases' bị giữ lại trong bầu khí quyển.", formula: "V3/V-ed (trap → trapped) + ..., S + V.", translation: "Bị giữ lại trong bầu khí quyển, khí nhà kính làm Trái Đất nóng lên." },
        { id: "u5_e7", type: "error_find", question: "Tìm lỗi sai: [A] Cutting down [B] for farmland, [C] the trees can no longer [D] absorb CO2.", options: ["A. Cutting down", "B. for farmland", "C. the trees", "D. absorb CO2"], answer: 0, tip: "'the trees' (cây cối) BỊ CHẶT HẠ (bị động) → phải dùng V3 'Cut down', không dùng 'Cutting down'.", mistakeNote: "Dùng V-ing chủ động cho 'the trees'.", signal: "Chủ ngữ sau dấu phẩy là 'the trees' (bị chặt).", formula: "V3 (cut → cut → cut). Sửa: Cutting down → Cut down.", translation: "Bị chặt hạ để lấy đất canh tác, cây cối không còn có thể hấp thụ CO2." },
        { id: "u5_e8", type: "error_find", question: "Tìm lỗi sai: [A] Used bicycles [B] instead of cars, [C] we can keep [D] the air clean.", options: ["A. Used bicycles", "B. instead of cars", "C. we can keep", "D. the air clean"], answer: 0, tip: "Chủ ngữ 'we' (chúng ta) CHỦ ĐỘNG dùng xe đạp → phải là 'Using bicycles'.", mistakeNote: "Dùng V-ed bị động khi chủ ngữ 'we' là người làm.", signal: "Chủ ngữ vế sau là 'we'.", formula: "V-ing (Using) + ..., we + V. Sửa: Used → Using.", translation: "Sử dụng xe đạp thay vì ô tô, chúng ta có thể giữ không khí trong lành." },
        { id: "u5_e9", type: "reorder", question: "Sắp xếp thành câu đúng:", words: ["trees,", "we", "Planting", "protect", "the Earth."], answer: "Planting trees, we protect the Earth.", tip: "Mệnh đề phân từ hiện tại đứng đầu: Planting trees, we protect the Earth.", mistakeNote: "Đặt sai vị trí dấu phẩy hoặc chủ ngữ 'we'.", signal: "Mệnh đề phân từ V-ing đứng đầu câu.", formula: "V-ing + O, S + V + O.", translation: "Trồng cây xanh, chúng ta bảo vệ Trái Đất." },
        { id: "u5_e10", type: "rewrite", question: "Rút gọn mệnh đề đầu bằng phân từ: Because she was worried about pollution, she joined the green club. → Worried ___.", answer: "Worried about pollution, she joined the green club.", placeholder: "Worried ...", tip: "Bỏ 'Because she was', giữ lại phân từ quá khứ 'Worried about pollution,' + vế sau.", mistakeNote: "Quên dấu phẩy ngăn cách hai mệnh đề.", signal: "Cụm 'Because she was worried...'.", formula: "V3/ed (Worried) + ..., S + V.", translation: "Lo lắng về ô nhiễm, cô ấy đã tham gia câu lạc bộ xanh." }
      ]
    },

    // ========================================================================
    // REVIEW 2 (UNITS 4 - 5)
    // ========================================================================
    {
      id: "review2",
      type: "review",
      number: 2,
      shortTitle: "Review 2",
      title: "Review 2 (Units 4 - 5)",
      viTitle: "Ôn tập tổng hợp Unit 4 & 5",
      icon: "🌟",
      color: "#F59E0B",
      grammarFocus: "Gerunds (V-ing) • Present & Past Participle Clauses (V-ing / V3-ed)",
      pronunciationFocus: "Elision of vowels • Sentence stress and rhythm",
      vocabulary: [
        { word: "cultural exchange", pos: "n. phr", ipa: "/ˈkʌltʃərəl ɪksˈtʃeɪndʒ/", meaning: "giao lưu văn hóa (Unit 4)", exampleEn: "Cultural exchange strengthens friendship.", exampleVi: "Giao lưu văn hóa thắt chặt tình hữu nghị." },
        { word: "renewable energy", pos: "n. phr", ipa: "/rɪˌnjuːəbl ˈenədʒi/", meaning: "năng lượng tái tạo (Unit 5)", exampleEn: "ASEAN countries are investing in renewable energy.", exampleVi: "Các nước ASEAN đang đầu tư vào năng lượng tái tạo." },
        { word: "deforestation", pos: "n", ipa: "/ˌdiːˌfɒrɪˈsteɪʃn/", meaning: "nạn phá rừng (Unit 5)", exampleEn: "Stopping deforestation saves wildlife.", exampleVi: "Ngăn chặn phá rừng cứu sống động vật hoang dã." },
        { word: "contribution", pos: "n", ipa: "/ˌkɒntrɪˈbjuːʃn/", meaning: "sự đóng góp (Unit 4)", exampleEn: "Every small contribution matters.", exampleVi: "Mỗi đóng góp nhỏ đều có giá trị." }
      ],
      grammar: [
        {
          title: "Tổng hợp Ngữ pháp Review 2 (Unit 4 - 5)",
          formula: "1) Gerund (V-ing) làm chủ ngữ (chia V số ít) & tân ngữ (sau enjoy, suggest, mind, giới từ)\n2) Mệnh đề phân từ: V-ing (Chủ động) vs V3/ed (Bị động)",
          signals: "look forward to + V-ing | Chủ ngữ sau dấu phẩy TỰ LÀM → V-ing; BỊ LÀM → V3/ed.",
          explanationVi: "Trà My ơi, Unit 4 và Unit 5 đều rất thích dùng V-ing! Em nhớ phân biệt:\n• Unit 4: V-ing đứng đầu làm chủ ngữ (không có dấu phẩy: 'Planting trees IS good').\n• Unit 5: V-ing / V3-ed đứng đầu CÓ DẤU PHẨY rút gọn mệnh đề ('Planting trees, WE help the Earth' / 'Burned for fuel, COAL pollutes air').",
          examples: [
            { en: "Protecting the environment is every ASEAN citizen's duty.", vi: "Bảo vệ môi trường là trách nhiệm của mọi công dân ASEAN." },
            { en: "Supported by ASEAN, many green projects succeed.", vi: "Được ASEAN hỗ trợ, nhiều dự án xanh đã thành công." }
          ],
          commonMistakes: "Nhớ kỹ dấu hiệu 'by...' → 99% là bị động (V3/ed)!"
        }
      ],
      reading: {
        title: "ASEAN Youth for a Cooler Planet",
        sentences: [
          { en: "Working together in **cultural exchange** camps, ASEAN teenagers also discuss **global warming**.", vi: "Làm việc cùng nhau trong các trại giao lưu văn hóa, thanh thiếu niên ASEAN cũng thảo luận về sự nóng lên toàn cầu." },
          { en: "Reducing **greenhouse gases** is one of their biggest goals for the future.", vi: "Giảm khí nhà kính là một trong những mục tiêu lớn nhất của các bạn cho tương lai." },
          { en: "Inspired by green projects in Singapore and Viet Nam, students started planting trees at school.", vi: "Được truyền cảm hứng từ các dự án xanh ở Singapore và Việt Nam, học sinh đã bắt đầu trồng cây ở trường." },
          { en: "They look forward to building a clean and peaceful ASEAN **community**.", vi: "Các bạn mong chờ xây dựng một cộng đồng ASEAN sạch và hòa bình." }
        ],
        questions: [
          { q: "What environmental issue do ASEAN teenagers discuss at camps?", options: ["Space travel", "Global warming", "Old movies", "Fashion"], answer: 1, evidence: "Sentence 1: 'ASEAN teenagers also discuss global warming.'", explainVi: "Câu 1 nêu rõ các bạn thảo luận về sự nóng lên toàn cầu (global warming)." },
          { q: "What inspired the students to plant trees at school?", options: ["Video games", "Green projects in Singapore and Viet Nam", "TV ads", "Storms"], answer: 1, evidence: "Sentence 3: 'Inspired by green projects in Singapore and Viet Nam'", explainVi: "Câu 3 nói các bạn được truyền cảm hứng bởi các dự án xanh ở Singapore và Việt Nam." }
        ]
      },
      listening: {
        title: "ASEAN Green Day Announcement",
        script: [
          { speaker: "Host", en: "Good morning! Our school is organizing ASEAN Green Day this Saturday.", vi: "Chào buổi sáng! Trường chúng ta sẽ tổ chức Ngày Xanh ASEAN vào thứ Bảy này." },
          { speaker: "Host", en: "Joining the event is free, and everyone will plant young trees together.", vi: "Tham gia sự kiện hoàn toàn miễn phí và mọi người sẽ cùng trồng cây non." },
          { speaker: "Host", en: "We look forward to seeing all grade 11 students at the school yard!", vi: "Chúng tôi rất mong chờ gặp tất cả học sinh lớp 11 tại sân trường!" }
        ],
        fillBlanks: [
          { sentence: "Our school is organizing ASEAN ___ Day this Saturday.", answer: "Green", hint: "G", vi: "Trường tổ chức Ngày Xanh ASEAN." },
          { sentence: "We look forward to ___ all grade 11 students.", answer: "seeing", hint: "s", vi: "Chúng tôi mong chờ gặp tất cả học sinh lớp 11." }
        ],
        questions: [
          { q: "When is ASEAN Green Day?", options: ["Friday", "Saturday", "Sunday", "Monday"], answer: 1, explainVi: "Người thông báo nói: 'this Saturday'." }
        ]
      },
      pronunciation: {
        ruleTitle: "Ôn tập Phát âm Review 2",
        explanationVi: "Luyện nuốt nguyên âm yếu (different, history, family) và nhấn trọng âm đúng vào từ mang nghĩa chính trong câu.",
        mouthTip: "Đọc chậm rõ từng từ khóa, đừng quên hạ giọng nhẹ ở các từ nhỏ như 'in, of, the, to'.",
        words: [
          { word: "different", ipa: "/ˈdɪfrənt/", vi: "khác nhau" },
          { word: "history", ipa: "/ˈhɪstri/", vi: "lịch sử" },
          { word: "global warming", ipa: "/ˌɡləʊbl ˈwɔːmɪŋ/", vi: "sự nóng lên toàn cầu" }
        ],
        sentences: [
          { en: "STUDENTS from DIFFERENT countries WORK together to STOP global WARMING.", ipa: "/ˈstjuːdnts frəm ˈdɪfrənt ˈkʌntriz wɜːk təˈɡeðə tə stɒp ˈɡləʊbl ˈwɔːmɪŋ/", vi: "Học sinh từ các nước khác nhau cùng làm việc để ngăn sự nóng lên toàn cầu." }
        ]
      },
      speaking: {
        scenarioTitle: "Ôn tập giao tiếp Units 4 - 5",
        turns: [
          {
            tutorEn: "Hi Tra My! Why do you enjoy joining green volunteer activities?",
            tutorVi: "Chào Trà My! Vì sao em thích tham gia các hoạt động tình nguyện xanh?",
            level1Frame: "I enjoy joining green activities because ___ (helping nature is meaningful / I can make friends).",
            level2ModelEn: "I enjoy joining green activities because helping nature is meaningful and fun.",
            level2ModelVi: "Em thích tham gia các hoạt động xanh vì bảo vệ thiên nhiên rất ý nghĩa và vui.",
            keywords: ["enjoy", "nature", "meaningful", "friends", "trees", "clean", "Earth"]
          }
        ]
      },
      exercises: [
        { id: "r2_1", type: "mcq", question: "___ English well opens many doors for ASEAN students.", options: ["Speak", "Speaking", "Spoke", "Spoken"], answer: 1, tip: "Làm chủ ngữ đầu câu → dùng Gerund (Speaking).", mistakeNote: "Chọn V nguyên mẫu 'Speak'.", signal: "Đầu câu, trước động từ chính 'opens'.", formula: "V-ing + V(số ít).", translation: "Nói tiếng Anh tốt mở ra nhiều cơ hội cho học sinh ASEAN." },
        { id: "r2_2", type: "mcq", question: "She is keen on ___ about the history of Viet Nam.", options: ["learn", "to learn", "learning", "learned"], answer: 2, tip: "Sau giới từ 'on' dùng V-ing.", mistakeNote: "Chọn 'to learn'.", signal: "'keen on' + giới từ 'on'.", formula: "be keen on + V-ing.", translation: "Cô ấy rất hứng thú tìm hiểu về lịch sử Việt Nam." },
        { id: "r2_3", type: "mcq", question: "___ in 1967, ASEAN now has ten member states.", options: ["Founding", "Founded", "Found", "To found"], answer: 1, tip: "ASEAN ĐƯỢC thành lập (bị động) → dùng V3/ed 'Founded'.", mistakeNote: "Chọn nhầm 'Founding' (chủ động).", signal: "Chủ ngữ 'ASEAN' không tự thành lập mà được thành lập năm 1967.", formula: "V3/ed (Founded) + ..., S + V.", translation: "Được thành lập vào năm 1967, ASEAN hiện có mười quốc gia thành viên." },
        { id: "r2_4", type: "mcq", question: "___ too much fossil fuel, humans are warming the planet.", options: ["Burned", "Burning", "Burn", "To burning"], answer: 1, tip: "'humans' (con người) CHỦ ĐỘNG đốt nhiên liệu → dùng V-ing 'Burning'.", mistakeNote: "Nhầm với câu chủ ngữ là 'fossil fuel' (bị động).", signal: "Chủ ngữ sau dấu phẩy là 'humans' (người đốt).", formula: "V-ing (Burning) + ..., S + V.", translation: "Đốt quá nhiều nhiên liệu hóa thạch, con người đang làm hành tinh nóng lên." },
        { id: "r2_5", type: "mcq", question: "My teacher suggested ___ plastic bottles instead of throwing them away.", options: ["reuse", "to reuse", "reusing", "reused"], answer: 2, tip: "Sau 'suggest' luôn là V-ing.", mistakeNote: "Chọn 'to reuse'.", signal: "Động từ 'suggested'.", formula: "suggest + V-ing.", translation: "Cô giáo tôi đề xuất tái sử dụng chai nhựa thay vì vứt đi." },
        { id: "r2_6", type: "mcq", question: "Cutting down large areas of forests is called ___.", options: ["renewable energy", "deforestation", "cultural exchange", "sea level"], answer: 1, tip: "Phá rừng diện rộng là 'deforestation'.", mistakeNote: "Nhầm nghĩa từ vựng.", signal: "'Cutting down large areas of forests'.", formula: "Từ vựng Unit 5: deforestation.", translation: "Việc chặt phá diện tích rừng lớn được gọi là nạn phá rừng." },
        { id: "r2_7", type: "mcq", question: "Thank you for ___ me with the ASEAN poster.", options: ["help", "to help", "helping", "helped"], answer: 2, tip: "Sau giới từ 'for' dùng V-ing.", mistakeNote: "Chọn 'help'.", signal: "Giới từ 'for'.", formula: "Thank sb for + V-ing.", translation: "Cảm ơn bạn đã giúp mình làm áp phích về ASEAN." },
        { id: "r2_8", type: "mcq", question: "___ by the loud thunder, the little dog hid under the bed.", options: ["Frightening", "Frightened", "Frighten", "To frighten"], answer: 1, tip: "Có 'by the loud thunder' (bị làm cho hoảng sợ) → V-ed 'Frightened'.", mistakeNote: "Nhầm sang 'Frightening' (gây sợ).", signal: "'by the loud thunder'.", formula: "V3/ed + by ..., S + V.", translation: "Bị hoảng sợ bởi tiếng sấm lớn, chú chó nhỏ trốn dưới gầm giường." },
        { id: "r2_9", type: "mcq", question: "We look forward to ___ from you soon.", options: ["hear", "hearing", "heard", "to hear"], answer: 1, tip: "'look forward to' + V-ing (hearing).", mistakeNote: "Thấy 'to' nên chọn 'hear'.", signal: "'look forward to'.", formula: "look forward to + V-ing.", translation: "Chúng tôi mong sớm nhận được hồi âm từ bạn." },
        { id: "r2_10", type: "mcq", question: "He avoided ___ late for the volunteer meeting.", options: ["be", "to be", "being", "been"], answer: 2, tip: "Sau 'avoid' (tránh) luôn là V-ing (being).", mistakeNote: "Chọn 'to be'.", signal: "Động từ 'avoided'.", formula: "avoid + V-ing.", translation: "Anh ấy đã tránh bị trễ buổi họp tình nguyện." },
        { id: "r2_11", type: "fill", question: "Chia dạng đúng: (Use) ___ solar panels, families can save money on electricity.", answer: "Using", placeholder: "Using hoặc Used", tip: "'families' CHỦ ĐỘNG dùng tấm pin mặt trời → Using.", mistakeNote: "Điền 'Used'.", signal: "Chủ ngữ 'families' (chủ động).", formula: "V-ing + ..., S + V.", translation: "Sử dụng tấm pin mặt trời, các gia đình có thể tiết kiệm tiền điện." },
        { id: "r2_12", type: "fill", question: "Chia dạng đúng: (Build) ___ near the coast, the village is threatened by rising sea levels.", answer: "Built", placeholder: "Building hoặc Built", tip: "'the village' (ngôi làng) ĐƯỢC xây dựng → V3 của build là 'Built'.", mistakeNote: "Viết 'Builded' (sai bất quy tắc) hoặc 'Building'.", signal: "Chủ ngữ 'the village' (bị động).", formula: "V3 (build → built) + ..., S + V.", translation: "Được xây gần bờ biển, ngôi làng bị đe dọa bởi mực nước biển dâng." },
        { id: "r2_13", type: "error_find", question: "Tìm lỗi sai: [A] Planting more [B] trees around [C] schools are [D] very useful.", options: ["A. Planting more", "B. trees around", "C. schools are", "D. very useful"], answer: 2, tip: "Chủ ngữ là Gerund 'Planting more trees...' → chia động từ số ít 'is'.", mistakeNote: "Chia 'are' theo chữ 'schools' gần đó.", signal: "Chủ ngữ V-ing 'Planting...'.", formula: "V-ing + ... + is. Sửa: are → is.", translation: "Trồng thêm cây quanh trường học rất hữu ích." },
        { id: "r2_14", type: "error_find", question: "Tìm lỗi sai: [A] Releasing into [B] the air, [C] smoke harms [D] our lungs.", options: ["A. Releasing into", "B. the air", "C. smoke harms", "D. our lungs"], answer: 0, tip: "'smoke' (khói) BỊ THẢI ra không khí (bị động) → phải là 'Released into'.", mistakeNote: "Dùng chủ động 'Releasing' cho 'smoke'.", signal: "Chủ ngữ 'smoke' (vật bị thải).", formula: "V3/ed (Released) + ..., S + V.", translation: "Khi bị thải ra không khí, khói gây hại cho phổi của chúng ta." },
        { id: "r2_15", type: "reorder", question: "Sắp xếp thành câu hoàn chỉnh:", words: ["trees", "helps", "global", "Planting", "warming.", "slow"], answer: "Planting trees helps slow global warming.", tip: "Chủ ngữ Gerund (Planting trees) + động từ số ít (helps) + slow global warming.", mistakeNote: "Đặt sai vị trí 'helps' và 'slow'.", signal: "Gerund làm chủ ngữ.", formula: "V-ing + O + helps + V + O.", translation: "Trồng cây giúp làm chậm sự nóng lên toàn cầu." },
        { id: "r2_16", type: "rewrite", question: "Viết lại dùng Gerund: I really like taking part in youth exchanges. → I enjoy ___.", answer: "I enjoy taking part in youth exchanges.", placeholder: "I enjoy ...", tip: "Đổi 'really like' thành 'enjoy' và giữ nguyên V-ing 'taking part in...'.", mistakeNote: "Đổi nhầm thành 'to take'.", signal: "enjoy + V-ing.", formula: "S + enjoy + V-ing.", translation: "Tôi thích tham gia các chương trình giao lưu thanh niên." }
      ]
    },

    // ========================================================================
    // UNIT 6: PRESERVING OUR HERITAGE
    // ========================================================================
    {
      id: "unit6",
      type: "unit",
      number: 6,
      shortTitle: "Unit 6",
      title: "Preserving Our Heritage",
      viTitle: "Bảo tồn di sản của chúng ta",
      icon: "🏛️",
      color: "#D97706",
      grammarFocus: "To-infinitive clauses (Mệnh đề nguyên mẫu có 'to')",
      pronunciationFocus: "Intonation in statements, commands and lists",
      vocabulary: [
        { word: "heritage", pos: "n", ipa: "/ˈherɪtɪdʒ/", meaning: "di sản", exampleEn: "Ha Long Bay is a famous world natural heritage site.", exampleVi: "Vịnh Hạ Long là một di sản thiên nhiên thế giới nổi tiếng." },
        { word: "preserve", pos: "v", ipa: "/prɪˈzɜːv/", meaning: "bảo tồn, gìn giữ", exampleEn: "We must preserve ancient buildings for future generations.", exampleVi: "Chúng ta phải bảo tồn các công trình cổ cho thế hệ tương lai." },
        { word: "monument", pos: "n", ipa: "/ˈmɒnjumənt/", meaning: "di tích, tượng đài", exampleEn: "Tourists love taking photos of historic monuments.", exampleVi: "Du khách thích chụp ảnh tại các di tích lịch sử." },
        { word: "restore", pos: "v", ipa: "/rɪˈstɔː(r)/", meaning: "trùng tu, khôi phục", exampleEn: "Workers are restoring the old wooden bridge in Hoi An.", exampleVi: "Công nhân đang trùng tu cây cầu gỗ cổ ở Hội An." },
        { word: "ancient", pos: "adj", ipa: "/ˈeɪnʃənt/", meaning: "cổ xưa, lâu đời", exampleEn: "Hoi An is famous for its ancient streets and lanterns.", exampleVi: "Hội An nổi tiếng với những con phố cổ và đèn lồng." },
        { word: "folk song", pos: "n. phr", ipa: "/ˈfəʊk sɒŋ/", meaning: "dân ca", exampleEn: "Quan ho is a traditional Vietnamese folk song.", exampleVi: "Quan họ là một làn điệu dân ca truyền thống của Việt Nam." },
        { word: "landscape", pos: "n", ipa: "/ˈlændskeɪp/", meaning: "phong cảnh, danh lam thắng cảnh", exampleEn: "Trang An has a breathtaking limestone landscape.", exampleVi: "Tràng An có phong cảnh núi đá vôi đẹp ngoạn mục." },
        { word: "appreciate", pos: "v", ipa: "/əˈpriːʃieɪt/", meaning: "trân trọng, đánh giá cao", exampleEn: "Field trips help students appreciate our cultural roots.", exampleVi: "Các chuyến đi thực tế giúp học sinh trân trọng cội nguồn văn hóa." },
        { word: "imperial", pos: "adj", ipa: "/ɪmˈpɪəriəl/", meaning: "thuộc hoàng gia, kinh thành", exampleEn: "We visited the Imperial City of Hue last summer.", exampleVi: "Hè năm ngoái chúng tôi đã thăm Kinh thành Huế." },
        { word: "crowdfunding", pos: "n", ipa: "/ˈkraʊdfʌndɪŋ/", meaning: "gây quỹ cộng đồng", exampleEn: "Young people used crowdfunding to restore a local temple.", exampleVi: "Các bạn trẻ dùng gây quỹ cộng đồng để trùng tu một ngôi chùa địa phương." },
        { word: "fine", pos: "n", ipa: "/faɪn/", meaning: "tiền phạt", exampleEn: "Visitors who litter at heritage sites have to pay a fine.", exampleVi: "Du khách xả rác tại khu di sản phải nộp tiền phạt." },
        { word: "promote", pos: "v", ipa: "/prəˈməʊt/", meaning: "quảng bá", exampleEn: "Social media helps promote Vietnamese heritage to the world.", exampleVi: "Mạng xã hội giúp quảng bá di sản Việt Nam ra thế giới." }
      ],
      grammar: [
        {
          title: "1. To-infinitive chỉ MỤC ĐÍCH (Để làm gì)",
          formula: "S + V + ... + to / in order to + V(nguyên mẫu)",
          signals: "Trả lời câu hỏi 'Để làm gì?' (Why?).",
          explanationVi: "Dùng 'to + V nguyên mẫu' để giải thích mục đích của hành động.",
          examples: [
            { en: "She went to Hue to visit the ancient citadel.", vi: "Cô ấy đã đến Huế để thăm cố đô cổ kính." },
            { en: "We created a website to promote local folk songs.", vi: "Chúng tôi lập một trang web để quảng bá dân ca địa phương." }
          ],
          commonMistakes: "Sai: to visiting / for visit → Đúng: to visit (sau 'to' chỉ mục đích là V nguyên mẫu!)."
        },
        {
          title: "2. To-infinitive đứng sau số thứ tự & so sánh nhất",
          formula: "the first / the second / the last / the only / the best / the oldest + (N) + to + V(nguyên mẫu)",
          signals: "the first, the second, the last, the only, the best, the most famous + N.",
          explanationVi: "Để rút gọn mệnh đề quan hệ sau 'the first, the last, the only, so sánh nhất', ta dùng ngay 'to + V' (chủ động) hoặc 'to be + V3/ed' (bị động).",
          examples: [
            { en: "Phong Nha Cave was the first place to welcome our group.", vi: "Động Phong Nha là nơi đầu tiên đón đoàn chúng tôi." },
            { en: "Trang An is the only site in Southeast Asia to be recognized as a mixed heritage site.", vi: "Tràng An là địa điểm duy nhất ở Đông Nam Á được công nhận là di sản hỗn hợp." }
          ],
          commonMistakes: "Thấy 'the first / the last / the only' → ĐỪNG dùng V-ing mà hãy chọn 'to + V' (hoặc 'to be + V3')!"
        }
      ],
      reading: {
        title: "Protecting Viet Nam's Priceless Heritage",
        sentences: [
          { en: "Viet Nam is proud to have many beautiful world **heritage** sites such as Ha Long Bay, Hoi An, and Trang An.", vi: "Việt Nam tự hào có nhiều di sản thế giới tuyệt đẹp như Vịnh Hạ Long, Hội An và Tràng An." },
          { en: "Every year, millions of tourists travel to these places to admire the **ancient** architecture and natural **landscape**.", vi: "Mỗi năm, hàng triệu du khách đến những nơi này để chiêm ngưỡng kiến trúc cổ kính và phong cảnh thiên nhiên." },
          { en: "However, mass tourism and extreme weather can damage old **monuments**.", vi: "Tuy nhiên, du lịch ồ ạt và thời tiết khắc nghiệt có thể làm hư hại các di tích cổ." },
          { en: "To **preserve** these treasures, local communities are raising money through **crowdfunding** to **restore** historic sites.", vi: "Để bảo tồn những kho báu này, cộng đồng địa phương đang gây quỹ cộng đồng để trùng tu các di tích lịch sử." },
          { en: "Students are often the first people to join clean-up days and share videos about **folk songs** online.", vi: "Học sinh thường là những người đầu tiên tham gia ngày dọn vệ sinh và chia sẻ video về dân ca trên mạng." },
          { en: "Learning about our past helps young generations **appreciate** and protect our national identity.", vi: "Tìm hiểu về quá khứ giúp thế hệ trẻ trân trọng và bảo vệ bản sắc dân tộc." }
        ],
        questions: [
          { q: "Why do millions of tourists travel to Viet Nam's heritage sites?", options: ["To build new factories", "To admire ancient architecture and natural landscape", "To pay fines", "To cut down trees"], answer: 1, evidence: "Sentence 2: 'to admire the ancient architecture and natural landscape.'", explainVi: "Câu 2 nêu rõ mục đích: chiêm ngưỡng kiến trúc cổ và phong cảnh thiên nhiên." },
          { q: "How are local communities raising money to restore historic sites?", options: ["Through crowdfunding", "By closing schools", "By selling monuments", "By banning tourists"], answer: 0, evidence: "Sentence 4: 'raising money through crowdfunding to restore historic sites.'", explainVi: "Câu 4 nói họ gây quỹ thông qua 'crowdfunding' (gây quỹ cộng đồng)." }
        ]
      },
      listening: {
        title: "A Field Trip to Trang An",
        script: [
          { speaker: "Guide", en: "Welcome to Trang An Scenic Landscape Complex in Ninh Binh!", vi: "Chào mừng các bạn đến với Quần thể Danh thắng Tràng An ở Ninh Bình!" },
          { speaker: "My", en: "Wow, the mountains and rivers look like a painting! Why is Trang An so special?", vi: "Ôi, núi non và sông nước trông như tranh vẽ vậy! Vì sao Tràng An lại đặc biệt thế ạ?" },
          { speaker: "Guide", en: "It is the only site in Southeast Asia to be recognized for both natural and cultural values.", vi: "Đây là địa điểm duy nhất ở Đông Nam Á được công nhận cả giá trị thiên nhiên lẫn văn hóa." },
          { speaker: "My", en: "What should visitors do to preserve this beautiful place?", vi: "Du khách nên làm gì để bảo tồn nơi tuyệt đẹp này ạ?" },
          { speaker: "Guide", en: "Please do not litter, stay on the boat safely, and respect the ancient temples.", vi: "Xin đừng xả rác, ngồi an toàn trên thuyền và tôn trọng các ngôi đền cổ nhé." }
        ],
        fillBlanks: [
          { sentence: "Trang An is a famous scenic ___ complex in Ninh Binh.", answer: "landscape", hint: "l", vi: "Tràng An là quần thể danh thắng nổi tiếng ở Ninh Bình." },
          { sentence: "Please do not ___ and respect the ancient temples.", answer: "litter", hint: "l", vi: "Xin đừng xả rác và hãy tôn trọng các ngôi đền cổ." }
        ],
        questions: [
          { q: "Where is Trang An located?", options: ["In Hue", "In Ninh Binh", "In Hoi An", "In Da Nang"], answer: 1, explainVi: "Hướng dẫn viên nói: 'Welcome to Trang An Scenic Landscape Complex in Ninh Binh!'." }
        ]
      },
      pronunciation: {
        ruleTitle: "Ngữ điệu trong câu kể, câu mệnh lệnh và liệt kê (Intonation in statements, commands and lists)",
        explanationVi: "• Câu kể và câu mệnh lệnh: XUỐNG giọng ở cuối câu (↘).\n• Câu liệt kê (A, B, and C): LÊN giọng ở các mục trước (↗, ↗) và XUỐNG giọng ở mục cuối cùng (↘).",
        mouthTip: "Mẹo cho Trà My: Khi liệt kê 3 di sản: 'Ha Long Bay (↗), Hoi An (↗), and Trang An (↘)' — giọng lên nhẹ ở 2 tên đầu rồi hạ thấp dứt khoát ở tên cuối!",
        words: [
          { word: "Preserve our heritage (↘)", ipa: "/prɪˈzɜːv ˈaʊə ˈherɪtɪdʒ/", vi: "Câu mệnh lệnh: xuống giọng cuối câu" },
          { word: "Ha Long (↗), Hue (↗), and Hoi An (↘)", ipa: "Lên - Lên - Xuống", vi: "Ngữ điệu liệt kê chuẩn" }
        ],
        sentences: [
          { en: "We visited Ha Long Bay, Trang An, and Hoi An.", ipa: "(↗) (↗) (↘)", vi: "Chúng tôi đã thăm Vịnh Hạ Long, Tràng An và Hội An." },
          { en: "Keep our heritage sites clean and green.", ipa: "(↘)", vi: "Hãy giữ các khu di sản sạch sẽ và xanh mát." },
          { en: "My class wants to learn folk songs.", ipa: "(↘)", vi: "Lớp tôi muốn học các bài dân ca." }
        ]
      },
      speaking: {
        scenarioTitle: "Giới thiệu một di sản Việt Nam em yêu thích",
        turns: [
          {
            tutorEn: "Hi Tra My! Which heritage site in Viet Nam would you like to visit?",
            tutorVi: "Chào Trà My! Em muốn đến thăm di sản nào ở Việt Nam?",
            level1Frame: "I would like to visit ___ (Ha Long Bay / Hoi An / Hue / Trang An) to see ___.",
            level2ModelEn: "I would like to visit Hoi An Ancient Town to see the beautiful lanterns and old houses.",
            level2ModelVi: "Em muốn đến thăm Phố cổ Hội An để ngắm đèn lồng đẹp và những ngôi nhà cổ.",
            keywords: ["visit", "Ha Long", "Hoi An", "Hue", "Trang An", "Phong Nha", "to"]
          },
          {
            tutorEn: "What can students do to preserve our cultural heritage?",
            tutorVi: "Học sinh có thể làm gì để bảo tồn di sản văn hóa của chúng ta?",
            level1Frame: "Students can ___ (not litter / share videos online / learn folk songs) to preserve our heritage.",
            level2ModelEn: "Students can avoid littering and share short videos online to promote Vietnamese heritage.",
            level2ModelVi: "Học sinh có thể không xả rác và chia sẻ các video ngắn trên mạng để quảng bá di sản Việt Nam.",
            keywords: ["preserve", "promote", "litter", "videos", "folk", "clean", "protect"]
          }
        ]
      },
      exercises: [
        { id: "u6_e1", type: "mcq", question: "My sister went to Ninh Binh ___ the beautiful limestone mountains of Trang An.", options: ["seeing", "to see", "saw", "seen"], answer: 1, tip: "Chỉ mục đích (để ngắm) → dùng 'to + V nguyên mẫu' (to see).", mistakeNote: "Chọn nhầm 'seeing'.", signal: "Trả lời câu hỏi 'Đến Ninh Bình để làm gì?'.", formula: "S + V + to + V(bare) (chỉ mục đích).", translation: "Chị tôi đã đến Ninh Bình để ngắm những ngọn núi đá vôi tuyệt đẹp của Tràng An." },
        { id: "u6_e2", type: "mcq", question: "Nam was the first student in our class ___ the essay about Hoi An.", options: ["finish", "finishing", "to finish", "finished"], answer: 2, tip: "Sau 'the first + N' → rút gọn bằng 'to + V' (to finish).", mistakeNote: "Chọn nhầm 'finishing'.", signal: "Cụm 'the first student'.", formula: "the first/last/only + N + to V.", translation: "Nam là học sinh đầu tiên trong lớp hoàn thành bài luận về Hội An." },
        { id: "u6_e3", type: "mcq", question: "Trang An is the only site in Southeast Asia ___ as a mixed heritage site.", options: ["recognizing", "to recognize", "to be recognized", "recognize"], answer: 2, tip: "Sau 'the only site' + nghĩa BỊ ĐỘNG (được công nhận) → dùng 'to be + V3/ed' (to be recognized).", mistakeNote: "Chọn nhầm chủ động 'to recognize'.", signal: "'the only site' + nghĩa được UNESCO công nhận.", formula: "the only + N + to be + V3/ed.", translation: "Tràng An là địa điểm duy nhất ở Đông Nam Á được công nhận là di sản hỗn hợp." },
        { id: "u6_e4", type: "mcq", question: "We should raise money to ___ the ancient temple after the storm.", options: ["litter", "restore", "fine", "argue"], answer: 1, tip: "Restore = trùng tu, khôi phục di tích cổ bị hư hại.", mistakeNote: "Nhầm nghĩa các động từ.", signal: "'ancient temple after the storm'.", formula: "Từ vựng Unit 6: restore (trùng tu).", translation: "Chúng ta nên quyên góp tiền để trùng tu ngôi đền cổ sau cơn bão." },
        { id: "u6_e5", type: "fill", question: "Chia dạng đúng với 'to-infinitive': They made a short film (promote) ___ Quan ho folk songs.", answer: "to promote", placeholder: "to promote", tip: "Chỉ mục đích (để quảng bá) → điền 'to promote'.", mistakeNote: "Quên chữ 'to' hoặc chia 'promoting'.", signal: "Mục đích làm phim ngắn.", formula: "to + V(bare).", translation: "Họ đã làm một bộ phim ngắn để quảng bá dân ca Quan họ." },
        { id: "u6_e6", type: "fill", question: "Chia dạng đúng: She is always the last person (leave) ___ the classroom.", answer: "to leave", placeholder: "to leave", tip: "Sau 'the last person' luôn là 'to + V' (to leave).", mistakeNote: "Điền 'leaving'.", signal: "'the last person'.", formula: "the last + N + to + V.", translation: "Cô ấy luôn là người cuối cùng rời khỏi lớp học." },
        { id: "u6_e7", type: "error_find", question: "Tìm lỗi sai: [A] He was [B] the only tourist [C] visiting the cave [D] that morning.", options: ["A. He was", "B. the only tourist", "C. visiting", "D. that morning"], answer: 2, tip: "Sau 'the only tourist' phải dùng 'to visit', không dùng 'visiting'.", mistakeNote: "Dùng V-ing thay vì to-V sau 'the only'.", signal: "'the only tourist'.", formula: "the only + N + to V. Sửa: visiting → to visit.", translation: "Anh ấy là du khách duy nhất đến thăm hang động sáng hôm đó." },
        { id: "u6_e8", type: "error_find", question: "Tìm lỗi sai: [A] We joined [B] the club [C] for learn more [D] about heritage.", options: ["A. We joined", "B. the club", "C. for learn", "D. about heritage"], answer: 2, tip: "Chỉ mục đích với động từ phải dùng 'to learn' (hoặc 'in order to learn'), không viết 'for learn'.", mistakeNote: "Dịch từng chữ từ tiếng Việt 'để học' thành 'for learn'.", signal: "'for learn' sai cấu trúc.", formula: "to + V(bare). Sửa: for learn → to learn.", translation: "Chúng tôi tham gia câu lạc bộ để tìm hiểu thêm về di sản." },
        { id: "u6_e9", type: "reorder", question: "Sắp xếp thành câu đúng:", words: ["our", "work", "preserve", "together", "We", "to", "heritage."], answer: "We work together to preserve our heritage.", tip: "We work together + to preserve our heritage (chỉ mục đích).", mistakeNote: "Đặt sai vị trí 'to preserve'.", signal: "Mệnh đề to-V chỉ mục đích.", formula: "S + V + to + V(bare) + O.", translation: "Chúng ta cùng nhau làm việc để bảo tồn di sản của mình." },
        { id: "u6_e10", type: "rewrite", question: "Rút gọn bằng to-infinitive: Mai was the first student who arrived at the museum. → Mai was the first student ___.", answer: "Mai was the first student to arrive at the museum.", placeholder: "Mai was the first student ...", tip: "Thay 'who arrived' bằng 'to arrive'.", mistakeNote: "Giữ lại chữ 'who' hoặc chia 'to arrived' (sai vì sau to là V nguyên mẫu).", signal: "'the first student who arrived'.", formula: "the first + N + who V  ⇔  the first + N + to V.", translation: "Mai là học sinh đầu tiên đến bảo tàng." }
      ]
    },

    // ========================================================================
    // UNIT 7: EDUCATION OPTIONS FOR SCHOOL-LEAVERS
    // ========================================================================
    {
      id: "unit7",
      type: "unit",
      number: 7,
      shortTitle: "Unit 7",
      title: "Education Options for School-Leavers",
      viTitle: "Lựa chọn học tập sau khi tốt nghiệp THPT",
      icon: "🎓",
      color: "#7C3AED",
      grammarFocus: "Perfect gerunds (having V3) & Perfect participle clauses",
      pronunciationFocus: "Intonation in Wh-questions and Yes/No questions",
      vocabulary: [
        { word: "school-leaver", pos: "n", ipa: "/ˈskuːl liːvə(r)/", meaning: "học sinh vừa tốt nghiệp THPT", exampleEn: "School-leavers can choose university or vocational school.", exampleVi: "Học sinh tốt nghiệp THPT có thể chọn đại học hoặc trường nghề." },
        { word: "higher education", pos: "n. phr", ipa: "/ˌhaɪər edʒuˈkeɪʃn/", meaning: "giáo dục đại học", exampleEn: "Higher education focuses more on academic research.", exampleVi: "Giáo dục đại học tập trung nhiều hơn vào nghiên cứu học thuật." },
        { word: "vocational education", pos: "n. phr", ipa: "/vəʊˈkeɪʃənl edʒuˈkeɪʃn/", meaning: "giáo dục nghề nghiệp, học nghề", exampleEn: "Vocational education gives students practical job skills.", exampleVi: "Giáo dục nghề nghiệp mang lại cho học sinh kỹ năng nghề thực tế." },
        { word: "qualification", pos: "n", ipa: "/ˌkwɒlɪfɪˈkeɪʃn/", meaning: "bằng cấp, chứng chỉ", exampleEn: "You need good qualifications to apply for that job.", exampleVi: "Bạn cần bằng cấp tốt để ứng tuyển công việc đó." },
        { word: "apprenticeship", pos: "n", ipa: "/əˈprentɪʃɪp/", meaning: "thời gian học việc, thực tập nghề", exampleEn: "He did a one-year apprenticeship at a car repair shop.", exampleVi: "Anh ấy đã thực tập nghề một năm tại một xưởng sửa ô tô." },
        { word: "graduation", pos: "n", ipa: "/ˌɡrædʒuˈeɪʃn/", meaning: "lễ / sự tốt nghiệp", exampleEn: "After graduation, she plans to become a baker.", exampleVi: "Sau khi tốt nghiệp, cô ấy dự định trở thành thợ làm bánh." },
        { word: "academic", pos: "adj", ipa: "/ˌækəˈdemɪk/", meaning: "thuộc học thuật, lý thuyết", exampleEn: "University courses require strong academic skills.", exampleVi: "Các khóa đại học đòi hỏi kỹ năng học thuật vững vàng." },
        { word: "hands-on", pos: "adj", ipa: "/ˌhændz ˈɒn/", meaning: "thực hành trực tiếp", exampleEn: "Vocational students gain a lot of hands-on experience.", exampleVi: "Học viên trường nghề tích lũy được nhiều kinh nghiệm thực hành." },
        { word: "mechanic", pos: "n", ipa: "/məˈkænɪk/", meaning: "thợ máy, thợ sửa xe", exampleEn: "Her brother trained to be a skilled mechanic.", exampleVi: "Anh trai cô ấy đã học nghề để trở thành thợ máy lành nghề." },
        { word: "entrance exam", pos: "n. phr", ipa: "/ˈentrəns ɪɡˈzæm/", meaning: "kỳ thi tuyển sinh đầu vào", exampleEn: "Grade 12 students study hard for the university entrance exam.", exampleVi: "Học sinh lớp 12 học chăm chỉ cho kỳ thi tuyển sinh đại học." },
        { word: "brochure", pos: "n", ipa: "/ˈbrəʊʃə(r)/", meaning: "tờ gấp thông tin, sách giới thiệu", exampleEn: "Read this brochure to learn about our cooking courses.", exampleVi: "Hãy đọc tờ giới thiệu này để biết về các khóa học nấu ăn của chúng tôi." },
        { word: "degree", pos: "n", ipa: "/dɪˈɡriː/", meaning: "bằng đại học", exampleEn: "It usually takes four years to earn a bachelor's degree.", exampleVi: "Thường mất bốn năm để lấy bằng cử nhân đại học." }
      ],
      grammar: [
        {
          title: "1. Danh động từ hoàn thành (Perfect Gerund = having + V3/V-ed)",
          formula: "S + V (regret / admit / deny / remember / forget / thank for / apologize for) + having + V3/V-ed",
          signals: "Nhấn mạnh hành động ĐÃ XẢY RA TRƯỚC động từ chính trong câu.",
          explanationVi: "Thay vì dùng V-ing bình thường, ta dùng 'having + V3/ed' khi muốn nhấn mạnh việc đó đã làm XONG TRƯỚC RỒI (ví dụ: hối hận vì ĐÃ bỏ lỡ, tự hào vì ĐÃ đỗ đại học).",
          examples: [
            { en: "He regretted not having studied harder for the exam.", vi: "Anh ấy hối hận vì đã không học chăm hơn cho kỳ thi." },
            { en: "She was proud of having won a university scholarship.", vi: "Cô ấy tự hào vì đã giành được học bổng đại học." }
          ],
          commonMistakes: "Phủ định đặt 'not' TRƯỚC 'having': not having + V3 (KHÔNG viết 'having not')."
        },
        {
          title: "2. Mệnh đề phân từ hoàn thành (Perfect Participle = Having + V3/V-ed)",
          formula: "Having + V3/V-ed + ..., S + V (Hành động 1 XONG HẲN rồi mới tới Hành động 2)",
          signals: "After S had V3..., S + V2  ⇔  Having + V3..., S + V2.",
          explanationVi: "Đặt 'Having + V3/ed' ở đầu câu để diễn tả: Sau khi đã làm xong việc thứ nhất (hoặc vì đã làm việc đó), chủ ngữ tiếp tục làm việc thứ hai.",
          examples: [
            { en: "Having finished high school, Nam applied to a vocational college.", vi: "Sau khi đã học xong cấp 3, Nam nộp đơn vào trường cao đẳng nghề." },
            { en: "Having gained hands-on skills, she found a job quickly.", vi: "Vì đã có kỹ năng thực hành, cô ấy tìm được việc rất nhanh." }
          ],
          commonMistakes: "Nhớ chia V3 (finished, graduated, studied, taken) ngay sau 'Having', KHÔNG dùng V nguyên mẫu!"
        }
      ],
      reading: {
        title: "University or Vocational School?",
        sentences: [
          { en: "After **graduation** from high school, **school-leavers** have two main paths to choose from.", vi: "Sau khi tốt nghiệp trung học phổ thông, học sinh có hai con đường chính để lựa chọn." },
          { en: "Many students choose **higher education** at a university to study **academic** subjects and earn a **degree**.", vi: "Nhiều học sinh chọn giáo dục đại học để học các môn học thuật và lấy bằng cử nhân." },
          { en: "However, university is not the only road to success in life.", vi: "Tuy nhiên, đại học không phải là con đường duy nhất dẫn đến thành công trong cuộc sống." },
          { en: "More young people today are choosing **vocational education** to learn practical, **hands-on** skills.", vi: "Ngày nay ngày càng nhiều bạn trẻ chọn giáo dục nghề nghiệp để học các kỹ năng thực tế, thực hành trực tiếp." },
          { en: "Courses for chefs, tour guides, designers, and **mechanics** are shorter and often cost less.", vi: "Các khóa học cho đầu bếp, hướng dẫn viên, nhà thiết kế và thợ máy ngắn hơn và thường tốn ít chi phí hơn." },
          { en: "Having completed an **apprenticeship**, many vocational students find well-paid jobs right away.", vi: "Sau khi đã hoàn thành kỳ thực tập nghề, nhiều học viên nghề tìm được việc làm lương tốt ngay lập tức." }
        ],
        questions: [
          { q: "What are the two main paths for school-leavers?", options: ["Higher education and vocational education", "Primary school and kindergarten", "Sports and music only", "Travelling and gaming"], answer: 0, evidence: "Sentences 2 & 4: higher education ... vocational education.", explainVi: "Bài đọc nêu 2 hướng chính: giáo dục đại học (higher education) và giáo dục nghề nghiệp (vocational education)." },
          { q: "What is an advantage of vocational courses mentioned in the passage?", options: ["They take 10 years", "They are shorter, cost less, and give hands-on skills", "They have no teachers", "They are only online"], answer: 1, evidence: "Sentences 4 & 5: 'hands-on skills', 'shorter and often cost less'.", explainVi: "Câu 4 và 5 nêu ưu điểm: học kỹ năng thực hành, thời gian ngắn hơn và chi phí thấp hơn." }
        ]
      },
      listening: {
        title: "At the Education Fair",
        script: [
          { speaker: "Advisor", en: "Hello! Are you looking for information about universities or vocational schools?", vi: "Chào em! Em đang tìm thông tin về trường đại học hay trường nghề?" },
          { speaker: "Trang", en: "I love cooking and baking. What course should I take after graduation?", vi: "Em thích nấu ăn và làm bánh ạ. Sau khi tốt nghiệp em nên học khóa nào ạ?" },
          { speaker: "Advisor", en: "A vocational cooking school is a great choice! You will get lots of hands-on practice.", vi: "Trường nghề nấu ăn là lựa chọn tuyệt vời! Em sẽ được thực hành trực tiếp rất nhiều." },
          { speaker: "Trang", en: "How long does the course take?", vi: "Khóa học kéo dài bao lâu ạ?" },
          { speaker: "Advisor", en: "Only one to two years, including a paid apprenticeship at a hotel!", vi: "Chỉ một đến hai năm, bao gồm cả thời gian thực tập có lương tại khách sạn!" }
        ],
        fillBlanks: [
          { sentence: "I love cooking and ___.", answer: "baking", hint: "b", vi: "Em thích nấu ăn và làm bánh." },
          { sentence: "You will get lots of ___ practice.", answer: "hands-on", hint: "h", vi: "Em sẽ có nhiều buổi thực hành trực tiếp." }
        ],
        questions: [
          { q: "How long does the vocational cooking course take?", options: ["Six months", "One to two years", "Four years", "Five years"], answer: 1, explainVi: "Cố vấn nói: 'Only one to two years'." }
        ]
      },
      pronunciation: {
        ruleTitle: "Ngữ điệu câu hỏi Wh- và câu hỏi Yes/No (Intonation in Wh-questions and Yes/No questions)",
        explanationVi: "• Câu hỏi Wh- (What, Where, When, Why, How...): XUỐNG giọng ở cuối câu (↘).\n• Câu hỏi Yes/No (Do you..., Are you..., Have you...): LÊN giọng ở cuối câu (↗).",
        mouthTip: "Mẹo cực dễ nhớ cho Trà My: Hỏi 'Có phải không?' (Yes/No) thì ĐẨY giọng LÊN ở cuối; hỏi 'Cái gì/Ở đâu?' (Wh-) thì HẠ giọng XUỐNG ở cuối!",
        words: [
          { word: "What will you study? (↘)", ipa: "Wh-question: xuống giọng", vi: "Bạn sẽ học ngành gì?" },
          { word: "Do you like cooking? (↗)", ipa: "Yes/No question: lên giọng", vi: "Bạn có thích nấu ăn không?" }
        ],
        sentences: [
          { en: "Are you going to university after graduation? (↗)", ipa: "Lên giọng cuối câu", vi: "Bạn có định học đại học sau khi tốt nghiệp không?" },
          { en: "Which vocational course do you want to join? (↘)", ipa: "Xuống giọng cuối câu", vi: "Bạn muốn tham gia khóa học nghề nào?" },
          { en: "Have you read this education brochure? (↗)", ipa: "Lên giọng cuối câu", vi: "Bạn đã đọc tờ giới thiệu giáo dục này chưa?" }
        ]
      },
      speaking: {
        scenarioTitle: "Chia sẻ dự định tương lai sau lớp 12 của Trà My",
        turns: [
          {
            tutorEn: "Hi Tra My! What do you want to do after finishing high school?",
            tutorVi: "Chào Trà My! Sau khi học xong cấp 3 em muốn làm gì?",
            level1Frame: "After finishing high school, I want to ___ (go to university / attend a vocational school / learn a skill).",
            level2ModelEn: "After finishing high school, I want to go to university to study something I love.",
            level2ModelVi: "Sau khi học xong cấp 3, em muốn học đại học ngành mà em yêu thích.",
            keywords: ["university", "vocational", "study", "college", "job", "want", "after"]
          },
          {
            tutorEn: "What job or career do you find most interesting?",
            tutorVi: "Em thấy công việc hay nghề nghiệp nào thú vị nhất?",
            level1Frame: "I find being a ___ (teacher / designer / chef / tour guide / doctor) very interesting.",
            level2ModelEn: "I find being a designer very interesting because I enjoy creating beautiful things.",
            level2ModelVi: "Em thấy làm nhà thiết kế rất thú vị vì em thích sáng tạo những thứ đẹp đẽ.",
            keywords: ["interesting", "teacher", "designer", "chef", "guide", "doctor", "business", "because"]
          }
        ]
      },
      exercises: [
        { id: "u7_e1", type: "mcq", question: "___ high school, Minh decided to attend a vocational school to become a chef.", options: ["Finish", "Having finished", "To finish", "Finished"], answer: 1, tip: "Hành động học xong cấp 3 XẢY RA TRƯỚC việc chọn trường nghề → dùng Perfect Participle 'Having finished'.", mistakeNote: "Chọn nhầm 'Finish' hoặc 'Finished'.", signal: "Hành động hoàn tất trước một hành động quá khứ khác.", formula: "Having + V3/ed + ..., S + V2.", translation: "Sau khi đã học xong cấp 3, Minh quyết định học trường nghề để trở thành đầu bếp." },
        { id: "u7_e2", type: "mcq", question: "She regretted ___ harder for the university entrance exam.", options: ["not having studied", "having not studied", "not study", "to not study"], answer: 0, tip: "Phủ định của Perfect Gerund đặt 'not' đứng TRƯỚC 'having': not having studied.", mistakeNote: "Đặt sai vị trí chữ 'not' thành 'having not studied'.", signal: "'regretted' (hối hận về việc đã làm/không làm trong quá khứ).", formula: "regret + not having + V3/ed.", translation: "Cô ấy hối hận vì đã không học chăm chỉ hơn cho kỳ thi đại học." },
        { id: "u7_e3", type: "mcq", question: "___ the brochure carefully, Lan chose a course in graphic design.", options: ["Having read", "Have read", "Read", "To reading"], answer: 0, tip: "Sau khi đã đọc kỹ tờ giới thiệu → dùng 'Having + V3' (Having read).", mistakeNote: "Quên thêm -ing thành 'Have read'.", signal: "Đọc kỹ trước rồi mới chọn khóa học.", formula: "Having + V3 (read → read) + ..., S + V2.", translation: "Sau khi đã đọc kỹ tờ giới thiệu, Lan đã chọn một khóa thiết kế đồ họa." },
        { id: "u7_e4", type: "mcq", question: "___ gives students practical, hands-on skills for a specific job.", options: ["Vocational education", "Entrance exam", "Carbon footprint", "Generation gap"], answer: 0, tip: "Giáo dục nghề nghiệp (Vocational education) dạy kỹ năng thực hành trực tiếp.", mistakeNote: "Nhầm từ vựng.", signal: "'practical, hands-on skills for a specific job'.", formula: "Từ vựng Unit 7: vocational education.", translation: "Giáo dục nghề nghiệp mang lại cho học sinh các kỹ năng thực tế, thực hành cho một công việc cụ thể." },
        { id: "u7_e5", type: "fill", question: "Chia Perfect Participle: (Graduate) ___ from college, he immediately found a job as a mechanic.", answer: "Having graduated", placeholder: "Having graduated", tip: "Sau khi đã tốt nghiệp → dùng 'Having + V3/ed' (Having graduated).", mistakeNote: "Quên từ 'Having' hoặc viết sai chính tả 'graduateed'.", signal: "Hành động tốt nghiệp xảy ra trước hành động tìm việc.", formula: "Having + V3/ed.", translation: "Sau khi đã tốt nghiệp cao đẳng, anh ấy lập tức tìm được việc làm thợ máy." },
        { id: "u7_e6", type: "fill", question: "Chia Perfect Gerund: He thanked his teacher for (help) ___ him pass the exam.", answer: "having helped|helping", placeholder: "having helped", tip: "Nhấn mạnh việc đã giúp đỡ trước đó sau giới từ 'for' → 'having helped'.", mistakeNote: "Điền 'having help' (quên chia V3/ed).", signal: "'thanked ... for' (cảm ơn vì đã làm gì).", formula: "thank sb for + having + V3/ed.", translation: "Anh ấy cảm ơn cô giáo vì đã giúp anh vượt qua kỳ thi." },
        { id: "u7_e7", type: "error_find", question: "Tìm lỗi sai: [A] Having [B] complete the course, [C] she received [D] her qualification.", options: ["A. Having", "B. complete", "C. she received", "D. her qualification"], answer: 1, tip: "Sau 'Having' PHẢI là V3/V-ed → sửa 'complete' thành 'completed'.", mistakeNote: "Quên thêm -ed sau 'Having'.", signal: "'Having complete'.", formula: "Having + V3/ed. Sửa: complete → completed.", translation: "Sau khi đã hoàn thành khóa học, cô ấy nhận được chứng chỉ của mình." },
        { id: "u7_e8", type: "error_find", question: "Tìm lỗi sai: [A] He admitted [B] having not [C] prepared well [D] for the interview.", options: ["A. He admitted", "B. having not", "C. prepared well", "D. for the interview"], answer: 1, tip: "Chữ 'not' phải đứng TRƯỚC 'having' → sửa thành 'not having'.", mistakeNote: "Đảo vị trí 'not' ra sau 'having'.", signal: "'having not'.", formula: "admit + not having + V3/ed. Sửa: having not → not having.", translation: "Anh ấy thừa nhận đã không chuẩn bị tốt cho buổi phỏng vấn." },
        { id: "u7_e9", type: "reorder", question: "Sắp xếp thành câu đúng:", words: ["a", "finished", "Having", "she", "job.", "found", "school,"], answer: "Having finished school, she found a job.", tip: "Having finished school, + she found a job.", mistakeNote: "Đặt sai vị trí dấu phẩy hoặc 'Having finished'.", signal: "Mệnh đề phân từ hoàn thành đứng đầu câu.", formula: "Having + V3 + O, S + V2 + O.", translation: "Sau khi đã học xong, cô ấy đã tìm được một công việc." },
        { id: "u7_e10", type: "rewrite", question: "Viết lại dùng Perfect Participle: After he had saved enough money, he opened a small bakery. → Having ___.", answer: "Having saved enough money, he opened a small bakery.", placeholder: "Having ...", tip: "Đổi 'After he had saved' thành 'Having saved', giữ nguyên phần còn lại.", mistakeNote: "Viết thừa chữ 'After' hoặc 'had'.", signal: "'After S had + V3...'.", formula: "After S had V3, S V2  ⇔  Having V3, S V2.", translation: "Sau khi đã tiết kiệm đủ tiền, anh ấy mở một tiệm bánh nhỏ." }
      ]
    },

    // ========================================================================
    // UNIT 8: BECOMING INDEPENDENT
    // ========================================================================
    {
      id: "unit8",
      type: "unit",
      number: 8,
      shortTitle: "Unit 8",
      title: "Becoming Independent",
      viTitle: "Trở nên tự lập",
      icon: "🚀",
      color: "#EC4899",
      grammarFocus: "Cleft sentences with It is/was ... that/who ...",
      pronunciationFocus: "Fall-rise intonation in invitations, suggestions and polite requests",
      vocabulary: [
        { word: "independent", pos: "adj", ipa: "/ˌɪndɪˈpendənt/", meaning: "tự lập, độc lập", exampleEn: "Learning to cook helps teenagers become more independent.", exampleVi: "Học nấu ăn giúp thanh thiếu niên trở nên tự lập hơn." },
        { word: "self-motivated", pos: "adj", ipa: "/ˌself ˈməʊtɪveɪtɪd/", meaning: "tự tạo động lực cho bản thân", exampleEn: "Self-motivated students study well without being told.", exampleVi: "Học sinh tự tạo động lực học tốt mà không cần ai nhắc nhở." },
        { word: "time-management", pos: "n", ipa: "/ˈtaɪm mænɪdʒmənt/", meaning: "quản lý thời gian", exampleEn: "Good time-management skills reduce exam stress.", exampleVi: "Kỹ năng quản lý thời gian tốt giúp giảm căng thẳng thi cử." },
        { word: "decision-making", pos: "n", ipa: "/dɪˈsɪʒn meɪkɪŋ/", meaning: "ra quyết định", exampleEn: "Parents should teach teens decision-making skills early.", exampleVi: "Cha mẹ nên dạy con kỹ năng ra quyết định từ sớm." },
        { word: "responsible", pos: "adj", ipa: "/rɪˈspɒnsəbl/", meaning: "có trách nhiệm", exampleEn: "She is responsible for keeping her bedroom tidy.", exampleVi: "Cô ấy có trách nhiệm giữ phòng ngủ gọn gàng." },
        { word: "confident", pos: "adj", ipa: "/ˈkɒnfɪdənt/", meaning: "tự tin", exampleEn: "Practising every day makes you feel more confident.", exampleVi: "Luyện tập mỗi ngày giúp bạn cảm thấy tự tin hơn." },
        { word: "manage money", pos: "v. phr", ipa: "/ˈmænɪdʒ ˈmʌni/", meaning: "quản lý tiền bạc", exampleEn: "Teenagers should learn how to save and manage money.", exampleVi: "Thanh thiếu niên nên học cách tiết kiệm và quản lý tiền bạc." },
        { word: "life skill", pos: "n. phr", ipa: "/ˈlaɪf skɪl/", meaning: "kỹ năng sống", exampleEn: "Cooking and washing clothes are basic life skills.", exampleVi: "Nấu ăn và giặt quần áo là những kỹ năng sống cơ bản." },
        { word: "schedule", pos: "n", ipa: "/ˈʃedjuːl/", meaning: "lịch trình, thời khóa biểu", exampleEn: "Write a weekly study schedule to finish tasks on time.", exampleVi: "Hãy viết lịch học theo tuần để hoàn thành bài đúng hạn." },
        { word: "rely on", pos: "phr. v", ipa: "/rɪˈlaɪ ɒn/", meaning: "dựa dẫm vào, phụ thuộc vào", exampleEn: "Try to solve small problems yourself instead of relying on others.", exampleVi: "Hãy tự giải quyết các vấn đề nhỏ thay vì phụ thuộc vào người khác." },
        { word: "trust", pos: "n/v", ipa: "/trʌst/", meaning: "niềm tin / tin tưởng", exampleEn: "Keeping your promises builds your parents' trust.", exampleVi: "Giữ lời hứa giúp xây dựng niềm tin của cha mẹ." },
        { word: "get into the habit of", pos: "phr", ipa: "/ɡet ˈɪntə ðə ˈhæbɪt əv/", meaning: "tạo thói quen làm gì", exampleEn: "Get into the habit of reviewing lessons for 15 minutes a day.", exampleVi: "Hãy tạo thói quen ôn bài 15 phút mỗi ngày." }
      ],
      grammar: [
        {
          title: "Câu chẻ nhấn mạnh (Cleft Sentences: It is/was ... that/who ...)",
          formula: "• Hiện tại: It is + [Thành phần cần nhấn mạnh] + that/who + ...\n• Quá khứ: It was + [Thành phần cần nhấn mạnh] + that/who + ...",
          signals: "It is ... that / It was ... that/who (Dịch là: 'Chính là ...').",
          explanationVi: "Câu chẻ dùng để NHẤN MẠNH vào 1 thành phần trong câu (Chủ ngữ, Tân ngữ, hoặc Trạng ngữ thời gian/nơi chốn).\n• Dùng 'It is' nếu câu gốc ở Hiện tại; dùng 'It was' nếu câu gốc ở Quá khứ.\n• Nhấn mạnh NGƯỜI: dùng được cả 'who' hoặc 'that'. Nhấn mạnh VẬT/THỜI GIAN/NƠI CHỐN: luôn dùng 'that'!",
          examples: [
            { en: "It was my mother who taught me how to cook. (Nhấn mạnh chủ ngữ người)", vi: "Chính mẹ tôi là người đã dạy tôi nấu ăn." },
            { en: "It is time-management skills that help me study better. (Nhấn mạnh vật)", vi: "Chính kỹ năng quản lý thời gian giúp tôi học tốt hơn." },
            { en: "It was last summer that I learned to ride a bike. (Nhấn mạnh thời gian)", vi: "Chính vào mùa hè năm ngoái tôi đã học đi xe đạp." }
          ],
          commonMistakes: "Cực chú ý thì của câu gốc: câu gốc có 'yesterday/taught/learned' (quá khứ) thì PHẢI dùng 'It WAS', không dùng 'It is'!"
        }
      ],
      reading: {
        title: "Steps to Becoming an Independent Teenager",
        sentences: [
          { en: "Becoming **independent** is an important step as teenagers prepare for adult life.", vi: "Trở nên tự lập là một bước quan trọng khi thanh thiếu niên chuẩn bị cho cuộc sống trưởng thành." },
          { en: "First, it is basic **life skills** such as cooking, cleaning, and doing laundry that help you take care of yourself.", vi: "Đầu tiên, chính các kỹ năng sống cơ bản như nấu ăn, dọn dẹp và giặt giũ giúp bạn tự chăm sóc bản thân." },
          { en: "Second, good **time-management** skills help you balance schoolwork and rest.", vi: "Thứ hai, kỹ năng quản lý thời gian tốt giúp bạn cân bằng giữa việc học và nghỉ ngơi." },
          { en: "You can create a daily **schedule** and **get into the habit of** finishing homework early.", vi: "Bạn có thể lập thời gian biểu hằng ngày và tạo thói quen làm xong bài tập sớm." },
          { en: "Third, learning how to **manage money** teaches you to save for useful things instead of wasting it.", vi: "Thứ ba, học cách quản lý tiền bạc dạy bạn tiết kiệm cho những thứ hữu ích thay vì lãng phí." },
          { en: "Finally, when you are **responsible** and keep your promises, you earn your parents' **trust** and feel more **confident**.", vi: "Cuối cùng, khi bạn có trách nhiệm và giữ lời hứa, bạn có được sự tin tưởng của cha mẹ và cảm thấy tự tin hơn." }
        ],
        questions: [
          { q: "What are examples of basic life skills mentioned in the passage?", options: ["Playing games and shopping", "Cooking, cleaning, and doing laundry", "Driving racing cars", "Travelling abroad"], answer: 1, evidence: "Sentence 2: 'basic life skills such as cooking, cleaning, and doing laundry'", explainVi: "Câu 2 liệt kê: nấu ăn, dọn dẹp và giặt giũ." },
          { q: "How can teenagers earn their parents' trust?", options: ["By asking for more money", "By being responsible and keeping promises", "By staying up late", "By relying on friends"], answer: 1, evidence: "Sentence 6: 'when you are responsible and keep your promises, you earn your parents' trust'", explainVi: "Câu cuối chỉ ra sự có trách nhiệm và giữ lời hứa giúp tạo niềm tin với bố mẹ." }
        ]
      },
      listening: {
        title: "Learning How to Manage Time",
        script: [
          { speaker: "Khoa", en: "Vy, you always finish your homework on time! What is your secret?", vi: "Vy ơi, cậu lúc nào cũng làm xong bài tập đúng hạn! Bí quyết của cậu là gì thế?" },
          { speaker: "Vy", en: "It is a simple weekly schedule that helps me stay organized.", vi: "Chính một thời khóa biểu tuần đơn giản giúp tớ sắp xếp gọn gàng đấy." },
          { speaker: "Khoa", en: "Do you study for many hours without a break?", vi: "Cậu có học nhiều tiếng liền không nghỉ không?" },
          { speaker: "Vy", en: "No! I study for 25 minutes and then rest for 5 minutes. Would you like to try it?", vi: "Không! Tớ học 25 phút rồi nghỉ 5 phút. Cậu có muốn thử không?" },
          { speaker: "Khoa", en: "Yes, please! Could you help me make my schedule today?", vi: "Có chứ! Cậu giúp tớ lập thời gian biểu hôm nay được không?" }
        ],
        fillBlanks: [
          { sentence: "It is a simple weekly ___ that helps me stay organized.", answer: "schedule", hint: "s", vi: "Chính một thời khóa biểu tuần đơn giản giúp tớ ngăn nắp." },
          { sentence: "I study for 25 minutes and then ___ for 5 minutes.", answer: "rest", hint: "r", vi: "Tớ học 25 phút rồi nghỉ 5 phút." }
        ],
        questions: [
          { q: "How long does Vy rest after 25 minutes of studying?", options: ["2 minutes", "5 minutes", "15 minutes", "30 minutes"], answer: 1, explainVi: "Vy nói: 'I study for 25 minutes and then rest for 5 minutes'." }
        ]
      },
      pronunciation: {
        ruleTitle: "Ngữ điệu xuống-lên (Fall-rise intonation ↘↗) trong lời mời, gợi ý, yêu cầu lịch sự",
        explanationVi: "Để lời mời, lời gợi ý hoặc lời nhờ vả nghe thật DỊU DÀNG, LỊCH SỰ và THÂN THIỆN, ta hạ giọng xuống một chút rồi nhấc nhẹ lên ở từ khóa cuối câu (↘↗).",
        mouthTip: "Mẹo cho Trà My: Đọc câu 'Would you like some tea? (↘↗)' nhẹ nhàng như đang mời bạn thân, cuối từ 'tea' hơi ngân nhẹ đi lên!",
        words: [
          { word: "Would you like some water? (↘↗)", ipa: "Lời mời lịch sự", vi: "Bạn có muốn uống chút nước không?" },
          { word: "Could you help me? (↘↗)", ipa: "Lời nhờ vả dịu dàng", vi: "Bạn có thể giúp mình không?" }
        ],
        sentences: [
          { en: "Would you like to join our study group? (↘↗)", ipa: "Fall-rise", vi: "Bạn có muốn tham gia nhóm học của chúng mình không?" },
          { en: "Why don't we make a study schedule together? (↘↗)", ipa: "Fall-rise", vi: "Sao chúng mình không cùng lập thời gian biểu học nhỉ?" },
          { en: "Could you show me how to cook this dish? (↘↗)", ipa: "Fall-rise", vi: "Bạn chỉ mình cách nấu món này được không?" }
        ]
      },
      speaking: {
        scenarioTitle: "Trò chuyện về các kỹ năng tự lập của Trà My",
        turns: [
          {
            tutorEn: "Hi Tra My! What life skills can you do by yourself now?",
            tutorVi: "Chào Trà My! Hiện tại em đã tự làm được những kỹ năng sống nào rồi?",
            level1Frame: "Now I can ___ (cook simple meals / clean my room / wash my clothes / manage my study time) by myself.",
            level2ModelEn: "Now I can cook simple meals, clean my room, and plan my study schedule by myself.",
            level2ModelVi: "Hiện tại em có thể tự nấu các bữa ăn đơn giản, dọn phòng và lên lịch học của mình.",
            keywords: ["cook", "clean", "wash", "schedule", "time", "myself", "money", "room"]
          },
          {
            tutorEn: "Who taught you the most useful life skill? Try using 'It was ... who ...'!",
            tutorVi: "Ai là người đã dạy em kỹ năng sống hữu ích nhất? Thử dùng câu chẻ 'It was ... who ...' nhé!",
            level1Frame: "It was my ___ (mother / father / grandmother) who taught me how to ___.",
            level2ModelEn: "It was my mother who taught me how to cook and take care of myself.",
            level2ModelVi: "Chính mẹ em là người đã dạy em cách nấu ăn và tự chăm sóc bản thân.",
            keywords: ["it was", "who", "that", "mother", "mom", "father", "dad", "taught"]
          }
        ]
      },
      exercises: [
        { id: "u8_e1", type: "mcq", question: "It ___ my grandmother who taught me how to cook traditional meals last year.", options: ["is", "was", "were", "are"], answer: 1, tip: "Có 'taught' và 'last year' (quá khứ) → câu chẻ phải dùng 'It was'.", mistakeNote: "Dùng nhầm 'It is' cho sự việc đã xảy ra trong quá khứ.", signal: "'taught' và 'last year' (Quá khứ đơn).", formula: "It was + S + who/that + V2.", translation: "Chính bà tôi là người đã dạy tôi nấu các món ăn truyền thống vào năm ngoái." },
        { id: "u8_e2", type: "mcq", question: "It is good time-management skills ___ help students feel less stressed.", options: ["who", "whom", "that", "where"], answer: 2, tip: "Thành phần nhấn mạnh là VẬT ('time-management skills') → luôn dùng 'that', không dùng 'who'.", mistakeNote: "Chọn nhầm 'who' hoặc 'where'.", signal: "Câu chẻ nhấn mạnh vật: 'It is good time-management skills ___'.", formula: "It is + Vật + that + V.", translation: "Chính kỹ năng quản lý thời gian tốt giúp học sinh bớt căng thẳng hơn." },
        { id: "u8_e3", type: "mcq", question: "It was in this library ___ we prepared for our English presentation.", options: ["where", "that", "which", "who"], answer: 1, tip: "Trong câu chẻ (It is/was ... THAT), kể cả nhấn mạnh nơi chốn ('in this library') vẫn luôn dùng 'that'!", mistakeNote: "Thấy 'in this library' nên rất dễ chọn bẫy 'where'!", signal: "Cấu trúc câu chẻ 'It was + nơi chốn + THAT'.", formula: "It is/was + Trạng ngữ nơi chốn/thời gian + THAT + S + V.", translation: "Chính tại thư viện này chúng tôi đã chuẩn bị cho bài thuyết trình tiếng Anh." },
        { id: "u8_e4", type: "mcq", question: "An ___ teenager knows how to make decisions without always relying on parents.", options: ["independent", "ancient", "fossil", "harmful"], answer: 0, tip: "Independent = tự lập (tự ra quyết định không phụ thuộc).", mistakeNote: "Nhầm nghĩa từ vựng.", signal: "'make decisions without always relying on parents'.", formula: "Từ vựng Unit 8: independent.", translation: "Một bạn trẻ tự lập biết cách tự ra quyết định mà không luôn dựa dẫm vào bố mẹ." },
        { id: "u8_e5", type: "fill", question: "Điền 'is' hoặc 'was': It ___ Linh who won the first prize in yesterday's contest.", answer: "was", placeholder: "is hoặc was", tip: "Có 'won' và 'yesterday' (quá khứ) → điền 'was'.", mistakeNote: "Điền 'is'.", signal: "'won' và 'yesterday's contest'.", formula: "It was + N + who/that + V2.", translation: "Chính Linh là người đã giành giải nhất trong cuộc thi hôm qua." },
        { id: "u8_e6", type: "fill", question: "Điền 'that' hoặc 'where': It is on Sunday mornings ___ my sister learns to bake cakes.", answer: "that", placeholder: "that", tip: "Câu chẻ nhấn mạnh thời gian 'on Sunday mornings' luôn dùng 'that'!", mistakeNote: "Điền nhầm 'when' hoặc 'where'.", signal: "Cấu trúc câu chẻ 'It is + thời gian + that'.", formula: "It is + thời gian + that + S + V.", translation: "Chính vào các sáng Chủ nhật chị tôi học làm bánh." },
        { id: "u8_e7", type: "error_find", question: "Tìm lỗi sai: [A] It was [B] in 2023 [C] when I learned [D] to manage my money.", options: ["A. It was", "B. in 2023", "C. when", "D. to manage my money"], answer: 2, tip: "Trong câu chẻ không dùng 'when', phải dùng 'that'!", mistakeNote: "Thấy năm 'in 2023' nên tưởng 'when' đúng.", signal: "Cấu trúc câu chẻ 'It was in 2023 ...'.", formula: "It was + thời gian + THAT. Sửa: when → that.", translation: "Chính vào năm 2023 tôi đã học cách quản lý tiền bạc." },
        { id: "u8_e8", type: "error_find", question: "Tìm lỗi sai: [A] It are [B] basic life skills [C] that make [D] teens confident.", options: ["A. It are", "B. basic life skills", "C. that make", "D. teens confident"], answer: 0, tip: "Chủ ngữ giả luôn là 'It' (số ít) → PHẢI dùng 'It is', KHÔNG BAO GIỜ viết 'It are'!", mistakeNote: "Nhìn sang 'skills' số nhiều rồi chia nhầm thành 'It are'.", signal: "'It are' ở đầu câu.", formula: "It IS (luôn số ít) + ... + that. Sửa: It are → It is.", translation: "Chính những kỹ năng sống cơ bản giúp thanh thiếu niên tự tin." },
        { id: "u8_e9", type: "reorder", question: "Sắp xếp thành câu chẻ đúng:", words: ["who", "me", "It", "helped", "was", "cook.", "Mom"], answer: "It was Mom who helped me cook.", tip: "It was + Mom + who + helped me cook.", mistakeNote: "Đặt sai vị trí 'Mom' và 'who'.", signal: "Câu chẻ nhấn mạnh người (Mom).", formula: "It was + Người + who + V + O.", translation: "Chính mẹ là người đã giúp tôi nấu ăn." },
        { id: "u8_e10", type: "rewrite", question: "Viết câu chẻ nhấn mạnh phần trong ngoặc: [My teacher] inspired me to love English. → It was ___.", answer: "It was my teacher who inspired me to love English.|It was my teacher that inspired me to love English.", placeholder: "It was my teacher ...", tip: "Động từ 'inspired' là quá khứ → dùng 'It was my teacher who/that inspired me to love English.'", mistakeNote: "Dùng 'It is' hoặc thiếu 'who/that'.", signal: "'inspired' (quá khứ), nhấn mạnh 'My teacher'.", formula: "It was + My teacher + who/that + inspired...", translation: "Chính cô giáo của tôi đã truyền cảm hứng để tôi yêu thích tiếng Anh." }
      ]
    },

    // ========================================================================
    // REVIEW 3 (UNITS 6 - 7 - 8)
    // ========================================================================
    {
      id: "review3",
      type: "review",
      number: 3,
      shortTitle: "Review 3",
      title: "Review 3 (Units 6 - 7 - 8)",
      viTitle: "Ôn tập tổng hợp Unit 6, 7, 8",
      icon: "🏆",
      color: "#F59E0B",
      grammarFocus: "To-infinitive Clauses • Perfect Gerunds & Participles • Cleft Sentences",
      pronunciationFocus: "Intonation in lists, Wh/Yes-No questions & Fall-rise intonation",
      vocabulary: [
        { word: "preserve", pos: "v", ipa: "/prɪˈzɜːv/", meaning: "bảo tồn (Unit 6)", exampleEn: "We work together to preserve heritage.", exampleVi: "Chúng ta cùng nhau bảo tồn di sản." },
        { word: "vocational education", pos: "n. phr", ipa: "/vəʊˈkeɪʃənl edʒuˈkeɪʃn/", meaning: "giáo dục nghề nghiệp (Unit 7)", exampleEn: "Vocational education offers hands-on training.", exampleVi: "Giáo dục nghề nghiệp cung cấp đào tạo thực hành." },
        { word: "independent", pos: "adj", ipa: "/ˌɪndɪˈpendənt/", meaning: "tự lập (Unit 8)", exampleEn: "Life skills help teens become independent.", exampleVi: "Kỹ năng sống giúp thanh thiếu niên tự lập." },
        { word: "time-management", pos: "n", ipa: "/ˈtaɪm mænɪdʒmənt/", meaning: "quản lý thời gian (Unit 8)", exampleEn: "Time-management helps you finish homework on time.", exampleVi: "Quản lý thời gian giúp bạn làm bài đúng hạn." }
      ],
      grammar: [
        {
          title: "Tổng hợp Ngữ pháp Review 3 (Unit 6 - 7 - 8)",
          formula: "1) Unit 6: To + V (mục đích & sau the first/last/only/so sánh nhất)\n2) Unit 7: Having + V3/ed (hành động xảy ra TRƯỚC)\n3) Unit 8: It is/was + [nhấn mạnh] + that/who + ...",
          signals: "the first/last/only → to V | After S had V3 → Having V3 | It is/was ... that (không dùng when/where!).",
          explanationVi: "Bộ 3 cấu trúc cực hay xuất hiện trong đề thi Học kỳ 2 lớp 11 đó Trà My ơi! Em nhớ:\n• Thấy 'the first/only/last' → chọn 'to V' (chủ động) hoặc 'to be V3' (bị động).\n• Thấy 2 hành động trước - sau → chọn 'Having + V3'.\n• Thấy 'It is/was ...' → luôn đi với 'that' (hoặc 'who' nếu là người), KHÔNG dùng 'It are'!",
          examples: [
            { en: "Having finished his vocational course, it was Minh who became the first student to open a shop.", vi: "Sau khi học xong khóa nghề, chính Minh là học sinh đầu tiên mở cửa hàng." }
          ],
          commonMistakes: "Cẩn thận bẫy 'It is/was + nơi chốn/thời gian + THAT' (nhiều bạn hay chọn nhầm where/when!)."
        }
      ],
      reading: {
        title: "A Young Tour Guide's Story",
        sentences: [
          { en: "Having finished high school in Hue, Tuan decided to attend a **vocational** tourism school.", vi: "Sau khi học xong cấp 3 ở Huế, Tuấn quyết định theo học một trường nghề du lịch." },
          { en: "It was his love for **ancient** monuments that inspired him to become a tour guide.", vi: "Chính tình yêu với các di tích cổ đã truyền cảm hứng cho anh trở thành hướng dẫn viên du lịch." },
          { en: "Living far from home taught him to be **independent** and manage his own money.", vi: "Sống xa nhà đã dạy anh cách tự lập và tự quản lý tiền bạc của mình." },
          { en: "Today, Tuan is proud to introduce Hue's **heritage** to international visitors.", vi: "Ngày nay, Tuấn tự hào giới thiệu di sản Huế tới du khách quốc tế." }
        ],
        questions: [
          { q: "What inspired Tuan to become a tour guide?", options: ["His love for ancient monuments", "His friend's advice", "A movie", "High salary only"], answer: 0, evidence: "Sentence 2: 'It was his love for ancient monuments that inspired him'", explainVi: "Câu 2 nêu rõ: chính tình yêu với các di tích cổ đã truyền cảm hứng cho anh." }
        ]
      },
      listening: {
        title: "Review 3 Quick Listening",
        script: [
          { speaker: "Host", en: "Welcome to Teen Talk! Today we celebrate three great qualities of grade 11 students.", vi: "Chào mừng đến với Teen Talk! Hôm nay chúng ta tôn vinh ba phẩm chất tuyệt vời của học sinh lớp 11." },
          { speaker: "Host", en: "First, loving and preserving our national heritage. Second, choosing the right education path. Third, becoming independent every day!", vi: "Thứ nhất, yêu và bảo tồn di sản dân tộc. Thứ hai, chọn đúng hướng học tập. Thứ ba, trở nên tự lập mỗi ngày!" }
        ],
        fillBlanks: [
          { sentence: "First, loving and ___ our national heritage.", answer: "preserving", hint: "p", vi: "Thứ nhất, yêu và bảo tồn di sản dân tộc." },
          { sentence: "Third, becoming ___ every day!", answer: "independent", hint: "i", vi: "Thứ ba, trở nên tự lập mỗi ngày!" }
        ],
        questions: [
          { q: "How many qualities are mentioned?", options: ["Two", "Three", "Four", "Five"], answer: 1, explainVi: "Người dẫn chương trình nói: 'three great qualities'." }
        ]
      },
      pronunciation: {
        ruleTitle: "Ôn tập Ngữ điệu Review 3",
        explanationVi: "Luyện phân biệt: Xuống giọng (câu kể, Wh-), Lên giọng (Yes/No), và Xuống-Lên (lời mời/nhờ vả lịch sự).",
        mouthTip: "Đọc từng câu theo giọng mẫu 0.75x và để ý mũi tên lên/xuống nhé Trà My!",
        words: [
          { word: "Where is Hoi An? (↘)", ipa: "Wh-question", vi: "Xuống giọng" },
          { word: "Are you independent? (↗)", ipa: "Yes/No question", vi: "Lên giọng" }
        ],
        sentences: [
          { en: "Would you like to visit Hue this summer? (↘↗)", ipa: "Fall-rise", vi: "Bạn có muốn thăm Huế hè này không?" },
          { en: "What education option do you prefer? (↘)", ipa: "Wh-question", vi: "Bạn thích lựa chọn học tập nào hơn?" }
        ]
      },
      speaking: {
        scenarioTitle: "Ôn tập giao tiếp Units 6 - 8",
        turns: [
          {
            tutorEn: "Hi Tra My! What is one life skill you want to improve before graduating from high school?",
            tutorVi: "Chào Trà My! Em muốn cải thiện kỹ năng sống nào trước khi tốt nghiệp cấp 3?",
            level1Frame: "Before graduating, I want to improve my ___ (time-management / English speaking / cooking) skills.",
            level2ModelEn: "Before graduating, I want to improve my time-management and English speaking skills.",
            level2ModelVi: "Trước khi tốt nghiệp, em muốn cải thiện kỹ năng quản lý thời gian và nói tiếng Anh.",
            keywords: ["improve", "time", "English", "cooking", "money", "speaking", "skills"]
          }
        ]
      },
      exercises: [
        { id: "r3_1", type: "mcq", question: "She was the last person ___ the heritage museum.", options: ["leave", "leaving", "to leave", "left"], answer: 2, tip: "Sau 'the last person' → dùng 'to + V' (to leave).", mistakeNote: "Chọn 'leaving'.", signal: "'the last person'.", formula: "the last + N + to V.", translation: "Cô ấy là người cuối cùng rời khỏi bảo tàng di sản." },
        { id: "r3_2", type: "mcq", question: "We organized a music show ___ money for restoring the old temple.", options: ["raise", "to raise", "raising", "raised"], answer: 1, tip: "Chỉ mục đích (để gây quỹ) → dùng 'to raise'.", mistakeNote: "Chọn 'raising'.", signal: "Mục đích tổ chức buổi diễn ca nhạc.", formula: "S + V + to + V(bare).", translation: "Chúng tôi tổ chức buổi diễn ca nhạc để gây quỹ trùng tu ngôi đền cổ." },
        { id: "r3_3", type: "mcq", question: "___ his vocational training, he started working at a five-star hotel.", options: ["Having completed", "Complete", "To complete", "Completing"], answer: 0, tip: "Hoàn thành đào tạo XONG TRƯỚC rồi mới bắt đầu đi làm → 'Having completed'.", mistakeNote: "Nhầm với V-ing đồng thời.", signal: "Trình tự trước - sau rõ ràng.", formula: "Having + V3/ed + ..., S + V2.", translation: "Sau khi đã hoàn thành khóa đào tạo nghề, anh ấy bắt đầu làm việc tại khách sạn 5 sao." },
        { id: "r3_4", type: "mcq", question: "It ___ my father who encouraged me to learn vocational skills last year.", options: ["is", "was", "were", "are"], answer: 1, tip: "'encouraged' và 'last year' là quá khứ → dùng 'It was'.", mistakeNote: "Chọn 'is'.", signal: "'encouraged', 'last year'.", formula: "It was + Người + who + V2.", translation: "Chính bố tôi là người đã khuyến khích tôi học kỹ năng nghề vào năm ngoái." },
        { id: "r3_5", type: "mcq", question: "It is in Hoi An ___ tourists can see hundreds of colorful lanterns.", options: ["where", "that", "which", "who"], answer: 1, tip: "Câu chẻ 'It is + nơi chốn + THAT' (KHÔNG dùng where!).", mistakeNote: "Thấy 'in Hoi An' nên chọn nhầm 'where'.", signal: "Câu chẻ 'It is in Hoi An ___'.", formula: "It is + nơi chốn + THAT + S + V.", translation: "Chính tại Hội An du khách có thể ngắm hàng trăm chiếc đèn lồng rực rỡ." },
        { id: "r3_6", type: "mcq", question: "Mai regretted ___ the school trip to Phong Nha Cave.", options: ["not having joined", "having not joined", "not join", "to not join"], answer: 0, tip: "Phủ định Perfect Gerund: 'not having + V3/ed'.", mistakeNote: "Đặt 'not' sau 'having'.", signal: "'regretted' (hối tiếc việc đã không làm).", formula: "regret + not having + V3/ed.", translation: "Mai hối tiếc vì đã không tham gia chuyến đi của trường tới Động Phong Nha." },
        { id: "r3_7", type: "mcq", question: "Ha Long Bay is one of the most famous natural ___ sites in Viet Nam.", options: ["heritage", "mechanic", "schedule", "brochure"], answer: 0, tip: "Natural heritage site = di sản thiên nhiên.", mistakeNote: "Nhầm từ vựng.", signal: "'Ha Long Bay', 'natural ___ sites'.", formula: "Từ vựng Unit 6: heritage.", translation: "Vịnh Hạ Long là một trong những di sản thiên nhiên nổi tiếng nhất ở Việt Nam." },
        { id: "r3_8", type: "mcq", question: "Students who want practical job skills often choose ___.", options: ["vocational education", "folk songs", "crowdfunding", "imperial cities"], answer: 0, tip: "Kỹ năng nghề thực tế → vocational education.", mistakeNote: "Nhầm từ vựng.", signal: "'practical job skills'.", formula: "Từ vựng Unit 7: vocational education.", translation: "Học sinh muốn có kỹ năng nghề thực tế thường chọn giáo dục nghề nghiệp." },
        { id: "r3_9", type: "mcq", question: "Making a weekly ___ helps you manage your study time well.", options: ["fine", "schedule", "monument", "degree"], answer: 1, tip: "Schedule = thời khóa biểu, lịch trình.", mistakeNote: "Nhầm từ vựng.", signal: "'manage your study time well'.", formula: "Từ vựng Unit 8: schedule.", translation: "Lập thời khóa biểu hằng tuần giúp bạn quản lý thời gian học tốt." },
        { id: "r3_10", type: "mcq", question: "Hue Imperial City is the best place ___ about Vietnamese royal history.", options: ["learn", "to learn", "learning", "learned"], answer: 1, tip: "Sau so sánh nhất 'the best place' → dùng 'to + V' (to learn).", mistakeNote: "Chọn 'learning'.", signal: "'the best place'.", formula: "So sánh nhất + N + to V.", translation: "Kinh thành Huế là nơi tuyệt nhất để tìm hiểu về lịch sử hoàng gia Việt Nam." },
        { id: "r3_11", type: "fill", question: "Chia Perfect Participle: (Save) ___ enough money, she bought a new laptop for university.", answer: "Having saved", placeholder: "Having saved", tip: "Sau khi đã tiết kiệm đủ tiền → 'Having saved'.", mistakeNote: "Quên 'Having'.", signal: "Hành động tiết kiệm xảy ra trước hành động mua máy.", formula: "Having + V3/ed.", translation: "Sau khi đã tiết kiệm đủ tiền, cô ấy mua một chiếc laptop mới cho đại học." },
        { id: "r3_12", type: "fill", question: "Điền 'who' hoặc 'that': It is self-motivation ___ helps independent learners succeed.", answer: "that", placeholder: "that", tip: "'self-motivation' là VẬT/khái niệm → luôn dùng 'that'.", mistakeNote: "Điền 'who'.", signal: "Chủ ngữ nhấn mạnh là vật (self-motivation).", formula: "It is + Vật + that + V.", translation: "Chính khả năng tự tạo động lực giúp người học tự lập thành công." },
        { id: "r3_13", type: "error_find", question: "Tìm lỗi sai: [A] It was [B] last Monday [C] when she passed [D] her driving test.", options: ["A. It was", "B. last Monday", "C. when", "D. her driving test"], answer: 2, tip: "Câu chẻ luôn dùng 'that', KHÔNG dùng 'when'!", mistakeNote: "Nhầm 'when' vì thấy 'last Monday'.", signal: "Câu chẻ 'It was last Monday...'.", formula: "It was + thời gian + THAT. Sửa: when → that.", translation: "Chính vào thứ Hai tuần trước cô ấy đã đỗ kỳ thi lái xe." },
        { id: "r3_14", type: "error_find", question: "Tìm lỗi sai: [A] Having [B] pass the entrance [C] exam, he felt [D] very happy.", options: ["A. Having", "B. pass", "C. exam, he felt", "D. very happy"], answer: 1, tip: "Sau 'Having' phải là V3/ed → sửa 'pass' thành 'passed'.", mistakeNote: "Quên thêm -ed.", signal: "'Having pass'.", formula: "Having + V3/ed. Sửa: pass → passed.", translation: "Sau khi đã đỗ kỳ thi tuyển sinh, cậu ấy cảm thấy rất vui." },
        { id: "r3_15", type: "reorder", question: "Sắp xếp thành câu đúng:", words: ["my", "who", "me.", "is", "It", "mother", "supports"], answer: "It is my mother who supports me.", tip: "It is + my mother + who + supports me.", mistakeNote: "Đặt sai vị trí 'is' và 'who'.", signal: "Câu chẻ ở hiện tại.", formula: "It is + Người + who + V.", translation: "Chính mẹ tôi là người luôn ủng hộ tôi." },
        { id: "r3_16", type: "rewrite", question: "Viết lại bằng Perfect Participle: After she had visited Hoi An, she wrote a blog post. → Having ___.", answer: "Having visited Hoi An, she wrote a blog post.", placeholder: "Having ...", tip: "Đổi 'After she had visited' thành 'Having visited'.", mistakeNote: "Giữ thừa 'After' hoặc 'had'.", signal: "'After S had + V3...'.", formula: "Having + V3/ed + ..., S + V2.", translation: "Sau khi đã thăm Hội An, cô ấy đã viết một bài blog." }
      ]
    },

    // ========================================================================
    // UNIT 9: SOCIAL ISSUES
    // ========================================================================
    {
      id: "unit9",
      type: "unit",
      number: 9,
      shortTitle: "Unit 9",
      title: "Social Issues",
      viTitle: "Các vấn đề xã hội",
      icon: "🤝",
      color: "#E11D48",
      grammarFocus: "Linking words and phrases (Từ nối câu và mệnh đề)",
      pronunciationFocus: "Intonation in choice questions (Ngữ điệu câu hỏi lựa chọn)",
      vocabulary: [
        { word: "social issue", pos: "n. phr", ipa: "/ˈsəʊʃl ˈɪʃuː/", meaning: "vấn đề xã hội", exampleEn: "Bullying and poverty are serious social issues.", exampleVi: "Bắt nạt và nghèo đói là những vấn đề xã hội nghiêm trọng." },
        { word: "bullying", pos: "n", ipa: "/ˈbʊliɪŋ/", meaning: "hành vi bắt nạt", exampleEn: "Schools should work hard to stop bullying.", exampleVi: "Nhà trường cần nỗ lực để ngăn chặn nạn bắt nạt." },
        { word: "cyberbullying", pos: "n", ipa: "/ˈsaɪbəbʊliɪŋ/", meaning: "bắt nạt qua mạng", exampleEn: "Posting mean comments online is a form of cyberbullying.", exampleVi: "Đăng bình luận ác ý trên mạng là một dạng bắt nạt qua mạng." },
        { word: "peer pressure", pos: "n. phr", ipa: "/ˈpɪə preʃə(r)/", meaning: "áp lực đồng trang lứa", exampleEn: "Teenagers sometimes face peer pressure from their friends.", exampleVi: "Thanh thiếu niên đôi khi đối mặt với áp lực đồng trang lứa từ bạn bè." },
        { word: "body shaming", pos: "n. phr", ipa: "/ˈbɒdi ʃeɪmɪŋ/", meaning: "miệt thị ngoại hình", exampleEn: "We must say no to body shaming and be kind to everyone.", exampleVi: "Chúng ta phải nói không với miệt thị ngoại hình và tử tế với mọi người." },
        { word: "awareness", pos: "n", ipa: "/əˈweənəs/", meaning: "nhận thức, sự hiểu biết", exampleEn: "Our club launched a campaign to raise awareness of kindness.", exampleVi: "Câu lạc bộ chúng tôi phát động chiến dịch nâng cao nhận thức về lòng tử tế." },
        { word: "campaign", pos: "n", ipa: "/kæmˈpeɪn/", meaning: "chiến dịch", exampleEn: "Students joined an anti-bullying campaign at school.", exampleVi: "Học sinh đã tham gia chiến dịch chống bắt nạt tại trường." },
        { word: "victim", pos: "n", ipa: "/ˈvɪktɪm/", meaning: "nạn nhân", exampleEn: "Teachers and friends should support victims of bullying.", exampleVi: "Thầy cô và bạn bè nên hỗ trợ các nạn nhân của nạn bắt nạt." },
        { word: "anxiety", pos: "n", ipa: "/æŋˈzaɪəti/", meaning: "sự lo âu, lo lắng", exampleEn: "Talking to a trusted adult helps reduce anxiety.", exampleVi: "Trò chuyện với người lớn đáng tin cậy giúp giảm sự lo âu." },
        { word: "depression", pos: "n", ipa: "/dɪˈpreʃn/", meaning: "chứng trầm cảm", exampleEn: "Cyberbullying can lead to stress and depression.", exampleVi: "Bắt nạt qua mạng có thể dẫn tới căng thẳng và trầm cảm." },
        { word: "stand up to", pos: "phr. v", ipa: "/stænd ʌp tuː/", meaning: "dũng cảm đứng lên chống lại", exampleEn: "Let's stand up to bullying together.", exampleVi: "Hãy cùng nhau dũng cảm đứng lên chống lại nạn bắt nạt." },
        { word: "sympathy", pos: "n", ipa: "/ˈsɪmpəθi/", meaning: "sự cảm thông, đồng cảm", exampleEn: "Showing sympathy makes a sad friend feel much better.", exampleVi: "Thể hiện sự đồng cảm giúp một người bạn đang buồn cảm thấy tốt hơn nhiều." }
      ],
      grammar: [
        {
          title: "1. Từ nối chỉ NGUYÊN NHÂN & KẾT QUẢ",
          formula: "• Nguyên nhân: Because / Since + MỆNH ĐỀ (S + V)  |  Because of + CỤM DANH TỪ / V-ing\n• Kết quả: Therefore, / As a result, / So (vì vậy, kết quả là)",
          signals: "Nhìn ngay phía sau chỗ trống: nếu có (S + V) chọn Because; nếu chỉ có Cụm danh từ/V-ing chọn Because of!",
          explanationVi: "Mẹo cực dễ phân biệt cho Trà My:\n• Because + S + V (có chủ ngữ và động từ chia thì): Because it rained...\n• Because of + N / V-ing (không có động từ chia thì): Because of the rain...",
          examples: [
            { en: "She felt stressed because she faced peer pressure.", vi: "Cô ấy thấy căng thẳng vì cô ấy đối mặt với áp lực đồng trang lứa." },
            { en: "She felt stressed because of peer pressure.", vi: "Cô ấy thấy căng thẳng vì áp lực đồng trang lứa." },
            { en: "He was kind to everyone; therefore, he had many good friends.", vi: "Cậu ấy tử tế với mọi người; vì vậy cậu có nhiều bạn tốt." }
          ],
          commonMistakes: "Sai: Because of she was sad. → Đúng: Because she was sad (có 'she was' là mệnh đề → bỏ 'of')."
        },
        {
          title: "2. Từ nối chỉ TƯƠNG PHẢN & BỔ SUNG",
          formula: "• Tương phản: Although / Though + MỆNH ĐỀ (S + V)  |  In spite of / Despite + CỤM DANH TỪ / V-ing  |  However, (Tuy nhiên)\n• Bổ sung: Besides, / Moreover, / In addition, (Ngoài ra, hơn nữa)",
          signals: "Although + S + V ↔ Despite / In spite of + N/V-ing.",
          explanationVi: "Giống hệt cặp Because / Because of:\n• Although + S + V (mặc dù...).\n• Despite / In spite of + Danh từ / V-ing (mặc dù...). Chú ý: KHÔNG có 'Despite of' (chỉ có 'Despite' hoặc 'In spite of')!",
          examples: [
            { en: "Although the topic was difficult, our group gave a great talk.", vi: "Mặc dù chủ đề khó, nhóm chúng tôi đã thuyết trình rất hay." },
            { en: "Despite the peer pressure, Nam said no to smoking.", vi: "Mặc dù chịu áp lực từ bạn bè, Nam vẫn nói không với thuốc lá." }
          ],
          commonMistakes: "Tuyệt đối KHÔNG viết 'Despite of'! Chỉ dùng 'Despite' (1 từ) hoặc 'In spite of' (3 từ)."
        }
      ],
      reading: {
        title: "Saying No to Bullying and Peer Pressure",
        sentences: [
          { en: "Among many **social issues**, **bullying** and **peer pressure** affect high school students the most.", vi: "Trong số nhiều vấn đề xã hội, bắt nạt và áp lực đồng trang lứa ảnh hưởng đến học sinh cấp 3 nhiều nhất." },
          { en: "Nowadays, **cyberbullying** happens on social media when people post unkind words or practise **body shaming**.", vi: "Ngày nay, bắt nạt qua mạng xảy ra trên mạng xã hội khi có người đăng lời ác ý hoặc miệt thị ngoại hình." },
          { en: "Because of these hurtful actions, many **victims** suffer from **anxiety** and feel afraid to go to school.", vi: "Vì những hành động gây tổn thương này, nhiều nạn nhân bị lo âu và sợ đến trường." },
          { en: "However, we can build a safe and friendly school if everyone shows **sympathy** and kindness.", vi: "Tuy nhiên, chúng ta có thể xây dựng ngôi trường an toàn, thân thiện nếu mọi người thể hiện sự đồng cảm và tử tế." },
          { en: "In addition, students should join anti-bullying **campaigns** to raise **awareness** and **stand up to** bad behaviour.", vi: "Ngoài ra, học sinh nên tham gia các chiến dịch chống bắt nạt để nâng cao nhận thức và đứng lên chống lại hành vi xấu." },
          { en: "Despite facing peer pressure, always stay true to yourself and talk to teachers or parents when you need help.", vi: "Dù đối mặt với áp lực bạn bè, hãy luôn là chính mình và chia sẻ với thầy cô hoặc bố mẹ khi cần giúp đỡ." }
        ],
        questions: [
          { q: "What can victims of cyberbullying suffer from?", options: ["Better grades", "Anxiety and fear of going to school", "More pocket money", "Stronger muscles"], answer: 1, evidence: "Sentence 3: 'many victims suffer from anxiety and feel afraid to go to school.'", explainVi: "Câu 3 nói nhiều nạn nhân bị lo âu (anxiety) và sợ đi học." },
          { q: "Who should students talk to when they need help?", options: ["Strangers online", "Teachers or parents", "Nobody", "Bullies"], answer: 1, evidence: "Sentence 6: 'talk to teachers or parents when you need help.'", explainVi: "Câu cuối khuyên học sinh hãy trò chuyện với thầy cô hoặc bố mẹ khi cần hỗ trợ." }
        ]
      },
      listening: {
        title: "How to Handle Peer Pressure",
        script: [
          { speaker: "Counselor", en: "Welcome! Today let's talk about peer pressure. Is peer pressure always bad?", vi: "Chào các em! Hôm nay ta nói về áp lực đồng trang lứa. Áp lực bạn bè có phải lúc nào cũng xấu không?" },
          { speaker: "Ngoc", en: "No! Sometimes positive peer pressure encourages us to study harder or play sports.", vi: "Không ạ! Đôi khi áp lực tích cực khuyến khích chúng em học chăm hơn hoặc chơi thể thao." },
          { speaker: "Counselor", en: "Exactly! However, what if friends ask you to skip class or stay up too late?", vi: "Chính xác! Tuy nhiên, nếu bạn rủ em trốn học hoặc thức quá khuya thì sao?" },
          { speaker: "Ngoc", en: "We should politely say no and explain our reason clearly.", vi: "Chúng em nên lịch sự nói không và giải thích rõ lý do ạ." }
        ],
        fillBlanks: [
          { sentence: "Sometimes positive peer pressure encourages us to study ___.", answer: "harder", hint: "h", vi: "Đôi khi áp lực tích cực khuyến khích ta học chăm hơn." },
          { sentence: "We should politely say ___ and explain our reason.", answer: "no", hint: "n", vi: "Chúng ta nên lịch sự nói không và giải thích lý do." }
        ],
        questions: [
          { q: "According to Ngoc, how can peer pressure be positive?", options: ["It makes us skip class", "It encourages us to study harder or play sports", "It causes body shaming", "It wastes time"], answer: 1, explainVi: "Ngọc nói: 'positive peer pressure encourages us to study harder or play sports'." }
        ]
      },
      pronunciation: {
        ruleTitle: "Ngữ điệu trong câu hỏi lựa chọn (Intonation in choice questions với 'or')",
        explanationVi: "Trong câu hỏi lựa chọn có chữ 'or' (A hay B?): ta LÊN giọng ở lựa chọn đầu tiên (↗) và XUỐNG giọng ở lựa chọn cuối cùng (↘).",
        mouthTip: "Mẹo cho Trà My: 'Do you prefer studying ALONE (↗) or in a GROUP (↘)?' — Nhớ lên trước 'or', xuống sau 'or' nhé!",
        words: [
          { word: "coffee (↗) or tea (↘)?", ipa: "Lên trước 'or', xuống sau 'or'", vi: "cà phê hay trà?" },
          { word: "online (↗) or in person (↘)?", ipa: "Lên trước 'or', xuống sau 'or'", vi: "trực tuyến hay trực tiếp?" }
        ],
        sentences: [
          { en: "Should we discuss bullying (↗) or peer pressure (↘)?", ipa: "↗ ... or ... ↘", vi: "Chúng ta nên thảo luận về bắt nạt hay áp lực đồng trang lứa?" },
          { en: "Do you want to make a poster (↗) or a short video (↘)?", ipa: "↗ ... or ... ↘", vi: "Bạn muốn làm áp phích hay một video ngắn?" },
          { en: "Is this problem easy (↗) or difficult to solve (↘)?", ipa: "↗ ... or ... ↘", vi: "Vấn đề này dễ hay khó giải quyết?" }
        ]
      },
      speaking: {
        scenarioTitle: "Trao đổi cách xây dựng trường học thân thiện",
        turns: [
          {
            tutorEn: "Hi Tra My! What should we do if we see a classmate feeling sad or lonely?",
            tutorVi: "Chào Trà My! Chúng ta nên làm gì nếu thấy một bạn cùng lớp buồn hoặc cô đơn?",
            level1Frame: "We should ___ (talk kindly to them / listen to them / show sympathy) so they feel better.",
            level2ModelEn: "We should talk kindly to them, show sympathy, and invite them to join our group.",
            level2ModelVi: "Chúng em nên nói chuyện dịu dàng, thể hiện sự đồng cảm và mời bạn tham gia nhóm.",
            keywords: ["kind", "sympathy", "talk", "listen", "help", "friend", "invite"]
          },
          {
            tutorEn: "How can we use social media safely to avoid cyberbullying?",
            tutorVi: "Chúng ta có thể dùng mạng xã hội an toàn thế nào để tránh bắt nạt qua mạng?",
            level1Frame: "We should ___ (post kind comments / protect our privacy / tell parents if someone is mean).",
            level2ModelEn: "We should always post kind comments and tell our parents or teachers if someone is unkind online.",
            level2ModelVi: "Chúng em nên luôn bình luận tử tế và báo cho bố mẹ hoặc thầy cô nếu có ai đó ác ý trên mạng.",
            keywords: ["kind", "safe", "privacy", "parents", "teachers", "block", "comments"]
          }
        ]
      },
      exercises: [
        { id: "u9_e1", type: "mcq", question: "___ cyberbullying is very harmful, many schools are teaching students online safety.", options: ["Because of", "Because", "Despite", "However"], answer: 1, tip: "Sau chỗ trống là một MỆNH ĐỀ ('cyberbullying is very harmful' có S + V) chỉ nguyên nhân → chọn 'Because'.", mistakeNote: "Chọn nhầm 'Because of' (chỉ đi với cụm danh từ).", signal: "'cyberbullying is very harmful' là mệnh đề (S + V).", formula: "Because + S + V, S + V.", translation: "Vì bắt nạt qua mạng rất có hại, nhiều trường học đang dạy học sinh an toàn trực tuyến." },
        { id: "u9_e2", type: "mcq", question: "___ the heavy rain, hundreds of students still joined the anti-bullying walk.", options: ["Although", "Because", "Despite", "However"], answer: 2, tip: "'the heavy rain' là CỤM DANH TỪ + nghĩa tương phản (dù mưa to vẫn tham gia) → chọn 'Despite'.", mistakeNote: "Chọn nhầm 'Although' (phải cộng S + V).", signal: "'the heavy rain' (cụm danh từ) + vế sau tương phản ('still joined').", formula: "Despite / In spite of + Cụm danh từ.", translation: "Mặc dù trời mưa to, hàng trăm học sinh vẫn tham gia buổi đi bộ chống bắt nạt." },
        { id: "u9_e3", type: "mcq", question: "She faced strong peer pressure; ___, she refused to copy her friend's homework.", options: ["however", "because", "although", "despite"], answer: 0, tip: "Đứng giữa dấu chấm phẩy (;) và dấu phẩy (,), mang nghĩa tương phản 'tuy nhiên' → chọn 'however'.", mistakeNote: "Nhầm với 'although' (không đứng trước dấu phẩy kiểu '; although,').", signal: "Dấu chấm phẩy + chỗ trống + dấu phẩy ('; ___,').", formula: "S + V; however, S + V.", translation: "Cô ấy đối mặt với áp lực bạn bè lớn; tuy nhiên, cô ấy từ chối chép bài của bạn." },
        { id: "u9_e4", type: "mcq", question: "Making fun of someone's weight or height is called ___.", options: ["body shaming", "vocational training", "renewable energy", "roof garden"], answer: 0, tip: "Chế giễu cân nặng/chiều cao là 'body shaming' (miệt thị ngoại hình).", mistakeNote: "Nhầm từ vựng.", signal: "'Making fun of someone's weight or height'.", formula: "Từ vựng Unit 9: body shaming.", translation: "Chế giễu cân nặng hay chiều cao của ai đó được gọi là miệt thị ngoại hình." },
        { id: "u9_e5", type: "fill", question: "Điền 'Because' hoặc 'Because of': Many students love this club ___ its friendly atmosphere.", answer: "because of", placeholder: "because hoặc because of", tip: "'its friendly atmosphere' là CỤM DANH TỪ (không có động từ chia thì) → điền 'because of'.", mistakeNote: "Điền 'because'.", signal: "'its friendly atmosphere' (cụm danh từ).", formula: "because of + Noun phrase.", translation: "Nhiều học sinh yêu thích câu lạc bộ này vì bầu không khí thân thiện của nó." },
        { id: "u9_e6", type: "fill", question: "Điền 'Although' hoặc 'Despite': ___ he was shy, he stood up to help the new student.", answer: "Although", placeholder: "Although hoặc Despite", tip: "'he was shy' là MỆNH ĐỀ (S + V) → điền 'Although'.", mistakeNote: "Điền 'Despite'.", signal: "'he was shy' (có chủ ngữ 'he' + động từ 'was').", formula: "Although + S + V, S + V.", translation: "Mặc dù cậu ấy nhút nhát, cậu đã đứng ra giúp đỡ bạn học sinh mới." },
        { id: "u9_e7", type: "error_find", question: "Tìm lỗi sai: [A] Despite of [B] her anxiety, [C] she gave a clear [D] presentation.", options: ["A. Despite of", "B. her anxiety", "C. she gave a clear", "D. presentation"], answer: 0, tip: "KHÔNG BAO GIỜ có 'Despite of'! Chỉ dùng 'Despite' hoặc 'In spite of'.", mistakeNote: "Nhầm lẫn gộp 'Despite' và 'In spite of' thành 'Despite of'.", signal: "'Despite of' ở đầu câu.", formula: "Despite + N  HOẶC  In spite of + N. Sửa: Despite of → Despite.", translation: "Mặc dù lo lắng, cô ấy đã có một bài thuyết trình rõ ràng." },
        { id: "u9_e8", type: "error_find", question: "Tìm lỗi sai: [A] Because of [B] it was raining, [C] we moved the [D] campaign indoors.", options: ["A. Because of", "B. it was raining", "C. we moved the", "D. campaign indoors"], answer: 0, tip: "'it was raining' là một MỆNH ĐỀ (S + V) → phải dùng 'Because', bỏ 'of'.", mistakeNote: "Dùng 'Because of' trước mệnh đề.", signal: "'Because of it was raining'.", formula: "Because + S + V. Sửa: Because of → Because.", translation: "Vì trời đang mưa, chúng tôi chuyển chiến dịch vào trong nhà." },
        { id: "u9_e9", type: "reorder", question: "Sắp xếp thành câu đúng:", words: ["we", "bullying", "stand up to", "should", "Together,", "at school."], answer: "Together, we should stand up to bullying at school.", tip: "Together, + we should + stand up to + bullying at school.", mistakeNote: "Đặt sai vị trí 'stand up to'.", signal: "Cụm động từ 'stand up to bullying'.", formula: "S + should + stand up to + N.", translation: "Cùng nhau, chúng ta nên đứng lên chống lại nạn bắt nạt ở trường học." },
        { id: "u9_e10", type: "rewrite", question: "Viết lại dùng 'Despite': Although she felt tired, she joined the charity campaign. → Despite feeling ___.", answer: "Despite feeling tired, she joined the charity campaign.", placeholder: "Despite feeling ...", tip: "Đổi 'Although she felt tired' thành 'Despite feeling tired' (V-ing).", mistakeNote: "Giữ lại chữ 'she' sau Despite.", signal: "Cùng chủ ngữ 'she' → chuyển sang Despite + V-ing.", formula: "Although S + V  ⇔  Despite + V-ing.", translation: "Mặc dù cảm thấy mệt, cô ấy vẫn tham gia chiến dịch từ thiện." }
      ]
    },

    // ========================================================================
    // UNIT 10: THE ECOSYSTEM
    // ========================================================================
    {
      id: "unit10",
      type: "unit",
      number: 10,
      shortTitle: "Unit 10",
      title: "The Ecosystem",
      viTitle: "Hệ sinh thái",
      icon: "🌿",
      color: "#059669",
      grammarFocus: "Compound nouns (Danh từ ghép)",
      pronunciationFocus: "Intonation in question tags (Ngữ điệu câu hỏi đuôi)",
      vocabulary: [
        { word: "ecosystem", pos: "n", ipa: "/ˈiːkəʊsɪstəm/", meaning: "hệ sinh thái", exampleEn: "Every animal and plant plays a role in the ecosystem.", exampleVi: "Mỗi loài động vật và thực vật đều có vai trò trong hệ sinh thái." },
        { word: "biodiversity", pos: "n", ipa: "/ˌbaɪəʊdaɪˈvɜːsəti/", meaning: "sự đa dạng sinh học", exampleEn: "Tropical forests are famous for their rich biodiversity.", exampleVi: "Rừng nhiệt đới nổi tiếng với sự đa dạng sinh học phong phú." },
        { word: "national park", pos: "n. phr", ipa: "/ˌnæʃnəl ˈpɑːk/", meaning: "vườn quốc gia", exampleEn: "Cuc Phuong is the oldest national park in Viet Nam.", exampleVi: "Cúc Phương là vườn quốc gia lâu đời nhất ở Việt Nam." },
        { word: "habitat", pos: "n", ipa: "/ˈhæbɪtæt/", meaning: "môi trường sống tự nhiên", exampleEn: "We must protect the natural habitat of rare birds.", exampleVi: "Chúng ta phải bảo vệ môi trường sống tự nhiên của các loài chim quý hiếm." },
        { word: "food chain", pos: "n. phr", ipa: "/ˈfuːd tʃeɪn/", meaning: "chuỗi thức ăn", exampleEn: "Losing one species can break the whole food chain.", exampleVi: "Mất đi một loài có thể làm đứt gãy cả chuỗi thức ăn." },
        { word: "wildlife", pos: "n", ipa: "/ˈwaɪldlaɪf/", meaning: "động vật hoang dã", exampleEn: "Illegal hunting threatens wildlife around the world.", exampleVi: "Săn bắn trái phép đe dọa động vật hoang dã trên khắp thế giới." },
        { word: "coral reef", pos: "n. phr", ipa: "/ˈkɒrəl riːf/", meaning: "rạn san hô", exampleEn: "Coral reefs provide shelter for thousands of sea creatures.", exampleVi: "Rạn san hô cung cấp nơi trú ẩn cho hàng nghìn sinh vật biển." },
        { word: "tropical forest", pos: "n. phr", ipa: "/ˈtrɒpɪkl ˈfɒrɪst/", meaning: "rừng nhiệt đới", exampleEn: "Tropical forests are often called the lungs of the Earth.", exampleVi: "Rừng nhiệt đới thường được gọi là lá phổi của Trái Đất." },
        { word: "flora and fauna", pos: "n. phr", ipa: "/ˈflɔːrə ænd ˈfɔːnə/", meaning: "hệ thực vật và động vật", exampleEn: "U Minh Thuong is home to diverse flora and fauna.", exampleVi: "U Minh Thượng là ngôi nhà của hệ thực vật và động vật đa dạng." },
        { word: "endangered species", pos: "n. phr", ipa: "/ɪnˈdeɪndʒəd ˈspiːʃiːz/", meaning: "các loài có nguy cơ tuyệt chủng", exampleEn: "Saving endangered species is everyone's responsibility.", exampleVi: "Cứu các loài có nguy cơ tuyệt chủng là trách nhiệm của mọi người." },
        { word: "native", pos: "adj", ipa: "/ˈneɪtɪv/", meaning: "bản địa, tự nhiên vốn có", exampleEn: "Planting native trees helps restore local forests.", exampleVi: "Trồng cây bản địa giúp phục hồi các khu rừng địa phương." },
        { word: "conservation", pos: "n", ipa: "/ˌkɒnsəˈveɪʃn/", meaning: "sự bảo tồn thiên nhiên", exampleEn: "Wildlife conservation parks help protect rare animals.", exampleVi: "Các khu bảo tồn động vật hoang dã giúp bảo vệ thú quý hiếm." }
      ],
      grammar: [
        {
          title: "Danh từ ghép (Compound Nouns)",
          formula: "• Viết liền 1 từ (closed): wildlife, rainfall, sunlight, ecosystem, rainforest, footprint\n• Có dấu gạch nối (hyphenated): eco-tourism, mother-in-law, check-in\n• Viết tách 2 từ (open): national park, food chain, coral reef, sea level, nature reserve, climate change",
          signals: "Ghép 2 từ (N + N, Adj + N, V-ing + N...) để tạo một khái niệm mới cụ thể hơn.",
          explanationVi: "Danh từ ghép rất phổ biến trong chủ đề Hệ sinh thái!\n• Cách dịch: dịch từ ĐỨNG SAU trước rồi mới tới từ ĐỨNG TRƯỚC! Ví dụ: 'food chain' = chuỗi (chain) thức ăn (food); 'national park' = công viên/vườn (park) quốc gia (national).\n• Khi đổi sang SỐ NHIỀU: thường thêm -s/-es vào DANH TỪ CHÍNH (thường là từ sau): national parks, food chains, coral reefs.",
          examples: [
            { en: "Viet Nam has over thirty national parks to protect wildlife.", vi: "Việt Nam có hơn ba mươi vườn quốc gia để bảo vệ động vật hoang dã." },
            { en: "Healthy coral reefs support the ocean food chain.", vi: "Những rạn san hô khỏe mạnh nuôi dưỡng chuỗi thức ăn đại dương." }
          ],
          commonMistakes: "Sai: nationals parks → Đúng: national parks (chỉ thêm 's' vào danh từ chính ở sau!)."
        }
      ],
      reading: {
        title: "Discovering Viet Nam's Amazing Ecosystems",
        sentences: [
          { en: "Viet Nam has rich **biodiversity** with many unique **ecosystems**, from high mountains to blue oceans.", vi: "Việt Nam có sự đa dạng sinh học phong phú với nhiều hệ sinh thái độc đáo, từ núi cao đến đại dương xanh." },
          { en: "In the north, Cuc Phuong **National Park** protects ancient **tropical forests** and rare **wildlife**.", vi: "Ở miền Bắc, Vườn Quốc gia Cúc Phương bảo vệ những khu rừng nhiệt đới cổ xưa và động vật hoang dã quý hiếm." },
          { en: "In the south, wetland parks like U Minh Thuong are home to hundreds of species of **flora and fauna**.", vi: "Ở miền Nam, các vườn đất ngập nước như U Minh Thượng là nơi sinh sống của hàng trăm loài thực vật và động vật." },
          { en: "Along the coast, colourful **coral reefs** provide a safe **habitat** for small fish and sea turtles.", vi: "Dọc bờ biển, những rạn san hô rực rỡ cung cấp môi trường sống an toàn cho cá nhỏ và rùa biển." },
          { en: "Every living thing is connected in a **food chain**, so losing **endangered species** hurts the whole balance.", vi: "Mọi sinh vật đều kết nối trong một chuỗi thức ăn, vì vậy mất đi các loài nguy cấp sẽ phá vỡ cả sự cân bằng." },
          { en: "By supporting nature **conservation** and avoiding plastic waste, we keep our ecosystems alive and beautiful.", vi: "Bằng cách ủng hộ bảo tồn thiên nhiên và tránh rác thải nhựa, chúng ta giữ cho hệ sinh thái luôn sống động và tươi đẹp." }
        ],
        questions: [
          { q: "Where is Cuc Phuong National Park located?", options: ["In the south of Viet Nam", "In the north of Viet Nam", "Under the ocean", "In Europe"], answer: 1, evidence: "Sentence 2: 'In the north, Cuc Phuong National Park protects ancient tropical forests'", explainVi: "Câu 2 nêu rõ: 'In the north' (ở miền Bắc)." },
          { q: "Why does losing endangered species hurt the whole ecosystem?", options: ["Because every living thing is connected in a food chain", "Because fish cannot swim", "Because trees grow too fast", "Because the weather gets cold"], answer: 0, evidence: "Sentence 5: 'Every living thing is connected in a food chain'", explainVi: "Câu 5 giải thích mọi sinh vật đều liên kết trong một chuỗi thức ăn." }
        ]
      },
      listening: {
        title: "Visiting a National Park",
        script: [
          { speaker: "Ranger", en: "Welcome to our national park! It is a beautiful day for nature watching, isn't it?", vi: "Chào mừng đến vườn quốc gia! Hôm nay là một ngày đẹp để ngắm thiên nhiên, đúng không nào?" },
          { speaker: "Tuan", en: "Yes! Look at those colourful birds in the tall trees. Are they native species?", vi: "Vâng ạ! Nhìn những chú chim rực rỡ trên cây cao kìa. Chúng là loài bản địa phải không chú?" },
          { speaker: "Ranger", en: "Yes, they are! Remember not to feed wild animals or leave plastic trash on the trail, okay?", vi: "Đúng rồi cháu! Nhớ đừng cho động vật hoang dã ăn hay để lại rác nhựa trên đường mòn nhé?" },
          { speaker: "Tuan", en: "We promise! Protecting their natural habitat is very important, isn't it?", vi: "Cháu hứa ạ! Bảo vệ môi trường sống tự nhiên của chúng rất quan trọng, đúng không chú?" }
        ],
        fillBlanks: [
          { sentence: "Welcome to our ___ park!", answer: "national", hint: "n", vi: "Chào mừng đến vườn quốc gia của chúng tôi!" },
          { sentence: "Protecting their natural ___ is very important.", answer: "habitat", hint: "h", vi: "Bảo vệ môi trường sống tự nhiên của chúng rất quan trọng." }
        ],
        questions: [
          { q: "What does the ranger ask visitors NOT to do?", options: ["Take photos", "Feed wild animals or leave plastic trash", "Walk on the trail", "Watch birds"], answer: 1, explainVi: "Kiểm lâm dặn: 'not to feed wild animals or leave plastic trash on the trail'." }
        ]
      },
      pronunciation: {
        ruleTitle: "Ngữ điệu trong câu hỏi đuôi (Intonation in question tags)",
        explanationVi: "• XUỐNG giọng ở đuôi (↘): Khi bạn ĐÃ CHẮC CHẮN và chỉ muốn người nghe ĐỒNG Ý cùng mình (Ví dụ: 'Today is warm, isn't it? ↘').\n• LÊN giọng ở đuôi (↗): Khi bạn CHƯA CHẮC và muốn HỎI THẬT để xác nhận thông tin (Ví dụ: 'You visited Cuc Phuong, didn't you? ↗').",
        mouthTip: "Mẹo cho Trà My: Chắc chắn muốn đồng tình → hạ giọng cuối (↘). Thật sự thắc mắc muốn hỏi → nâng giọng cuối (↗)!",
        words: [
          { word: "isn't it? (↘)", ipa: "Chắc chắn, mong đồng ý", vi: "đúng không nào?" },
          { word: "didn't you? (↗)", ipa: "Chưa chắc, hỏi thật", vi: "có đúng bạn đã làm không?" }
        ],
        sentences: [
          { en: "Cuc Phuong National Park is amazing, isn't it? (↘)", ipa: "Xuống giọng: mong đồng ý", vi: "Vườn quốc gia Cúc Phương thật tuyệt, đúng không?" },
          { en: "We must protect endangered species, mustn't we? (↘)", ipa: "Xuống giọng: khẳng định", vi: "Chúng ta phải bảo vệ các loài nguy cấp, phải không?" },
          { en: "You have seen a coral reef before, haven't you? (↗)", ipa: "Lên giọng: hỏi thật", vi: "Bạn từng thấy rạn san hô rồi phải không?" }
        ]
      },
      speaking: {
        scenarioTitle: "Bảo vệ hệ sinh thái và động vật hoang dã",
        turns: [
          {
            tutorEn: "Hi Tra My! Why do you think national parks are important for wildlife?",
            tutorVi: "Chào Trà My! Em nghĩ vì sao các vườn quốc gia lại quan trọng với động vật hoang dã?",
            level1Frame: "National parks are important because they protect ___ (wild animals / natural habitats / endangered species).",
            level2ModelEn: "National parks are important because they protect natural habitats and save endangered species.",
            level2ModelVi: "Vườn quốc gia rất quan trọng vì chúng bảo vệ môi trường sống tự nhiên và cứu các loài nguy cấp.",
            keywords: ["protect", "habitat", "animals", "wildlife", "endangered", "nature", "forests"]
          },
          {
            tutorEn: "What can we do during a trip to a forest or beach to protect the ecosystem?",
            tutorVi: "Khi đi du lịch rừng hoặc biển, chúng ta có thể làm gì để bảo vệ hệ sinh thái?",
            level1Frame: "We should ___ (not throw plastic trash / bring reusable bottles / respect plants and animals).",
            level2ModelEn: "We should bring reusable bottles, never throw plastic trash, and respect all plants and animals.",
            level2ModelVi: "Chúng em nên mang bình nước tái sử dụng, không bao giờ vứt rác nhựa và tôn trọng mọi cây cỏ, động vật.",
            keywords: ["plastic", "trash", "litter", "bottles", "respect", "animals", "clean"]
          }
        ]
      },
      exercises: [
        { id: "u10_e1", type: "mcq", question: "Cuc Phuong is the first ___ in Viet Nam, established in 1962.", options: ["food chain", "national park", "coral reef", "peer pressure"], answer: 1, tip: "Cúc Phương là vườn quốc gia (national park) đầu tiên của Việt Nam.", mistakeNote: "Nhầm danh từ ghép.", signal: "'Cuc Phuong', 'established in 1962'.", formula: "Compound noun: national + park.", translation: "Cúc Phương là vườn quốc gia đầu tiên ở Việt Nam, thành lập năm 1962." },
        { id: "u10_e2", type: "mcq", question: "Warm ocean water is damaging colourful ___ where many sea creatures live.", options: ["coral reefs", "rainfalls", "greenhouses", "footsteps"], answer: 0, tip: "Nơi sinh sống của nhiều sinh vật biển dưới đại dương là 'coral reefs' (rạn san hô).", mistakeNote: "Nhầm từ vựng.", signal: "'ocean water', 'sea creatures live'.", formula: "Compound noun số nhiều: coral reefs.", translation: "Nước biển ấm lên đang làm hư hại các rạn san hô rực rỡ nơi nhiều sinh vật biển sinh sống." },
        { id: "u10_e3", type: "mcq", question: "Every plant and animal plays an important role in the ___.", options: ["food chain", "screen time", "school-leaver", "entrance exam"], answer: 0, tip: "Thực vật và động vật liên kết trong chuỗi thức ăn (food chain).", mistakeNote: "Nhầm danh từ ghép của các Unit trước.", signal: "'plant and animal plays a role'.", formula: "Compound noun: food + chain.", translation: "Mỗi loài thực vật và động vật đều đóng vai trò quan trọng trong chuỗi thức ăn." },
        { id: "u10_e4", type: "mcq", question: "Which of the following is a correctly spelled plural compound noun?", options: ["nationals parks", "national parks", "nationals park", "national parkes"], answer: 1, tip: "Khi đổi danh từ ghép sang số nhiều, chỉ thêm -s vào danh từ chính ở sau: 'national parks'.", mistakeNote: "Thêm 's' vào cả hai từ thành 'nationals parks'.", signal: "Hỏi dạng số nhiều đúng của 'national park'.", formula: "Adj + Noun(s): national parks.", translation: "Danh từ ghép số nhiều nào sau đây viết đúng chính tả? → national parks." },
        { id: "u10_e5", type: "fill", question: "Ghép 2 từ 'wild' + 'life' thành 1 danh từ ghép viết liền: Protecting ___ helps keep nature balanced.", answer: "wildlife", placeholder: "wildlife", tip: "'wild' + 'life' ghép viết liền thành 'wildlife' (động vật hoang dã).", mistakeNote: "Viết tách rời 'wild life' hoặc thêm 's' (wildlife là danh từ không đếm được).", signal: "Ghép 'wild' + 'life'.", formula: "Closed compound noun: wildlife.", translation: "Bảo vệ động vật hoang dã giúp giữ thiên nhiên cân bằng." },
        { id: "u10_e6", type: "fill", question: "Điền từ ghép còn thiếu (nature ___ = khu bảo tồn thiên nhiên): U Minh Thuong is a famous nature ___.", answer: "reserve", placeholder: "reserve", tip: "'nature reserve' = khu bảo tồn thiên nhiên.", mistakeNote: "Nhầm với 'preserve' (động từ).", signal: "'nature ___' (khu bảo tồn thiên nhiên).", formula: "Compound noun: nature reserve.", translation: "U Minh Thượng là một khu bảo tồn thiên nhiên nổi tiếng." },
        { id: "u10_e7", type: "error_find", question: "Tìm lỗi sai: [A] Viet Nam [B] has many [C] beautiful nationals [D] parks.", options: ["A. Viet Nam", "B. has many", "C. beautiful nationals", "D. parks"], answer: 2, tip: "Tính từ 'national' trong danh từ ghép KHÔNG thêm 's' → sửa 'nationals' thành 'national'.", mistakeNote: "Thêm 's' cho cả từ đứng trước trong danh từ ghép.", signal: "'nationals parks'.", formula: "national parks. Sửa: nationals → national.", translation: "Việt Nam có nhiều vườn quốc gia tuyệt đẹp." },
        { id: "u10_e8", type: "error_find", question: "Tìm lỗi sai: [A] Plants and [B] animals need [C] clean natural [D] habitats, aren't they?", options: ["A. Plants and", "B. animals need", "C. clean natural", "D. aren't they"], answer: 3, tip: "Động từ chính là động từ thường 'need' (thì Hiện tại đơn) → câu hỏi đuôi phải mượn trợ động từ 'don't they?', không dùng 'aren't they?'.", mistakeNote: "Dùng nhầm to-be 'aren't' cho động từ thường 'need'.", signal: "Động từ 'need' + đuôi 'aren't they?'.", formula: "S + V(thường)..., don't/doesn't + S? Sửa: aren't they → don't they.", translation: "Thực vật và động vật cần môi trường sống tự nhiên sạch, đúng không?" },
        { id: "u10_e9", type: "reorder", question: "Sắp xếp thành câu đúng:", words: ["protect", "must", "coral reefs", "We", "the ocean.", "in"], answer: "We must protect coral reefs in the ocean.", tip: "We must protect + coral reefs + in the ocean.", mistakeNote: "Đặt sai vị trí danh từ ghép 'coral reefs'.", signal: "Câu với động từ khuyết thiếu 'must' và danh từ ghép 'coral reefs'.", formula: "S + must + V + Compound Noun + nơi chốn.", translation: "Chúng ta phải bảo vệ các rạn san hô dưới đại dương." },
        { id: "u10_e10", type: "rewrite", question: "Hoàn thành câu hỏi đuôi: Protecting our ecosystem is very important, ___?", answer: "isn't it|isn't it?", placeholder: "isn't it", tip: "Chủ ngữ là Gerund 'Protecting our ecosystem' (số ít → đại từ 'it'), động từ 'is' (khẳng định) → đuôi phủ định 'isn't it'.", mistakeNote: "Dùng 'aren't they' hoặc quên phủ định 'is it'.", signal: "Vế trước khẳng định 'is', chủ ngữ V-ing → 'it'.", formula: "V-ing + is ..., isn't it?", translation: "Bảo vệ hệ sinh thái của chúng ta rất quan trọng, đúng không?" }
      ]
    },

    // ========================================================================
    // REVIEW 4 (UNITS 9 - 10)
    // ========================================================================
    {
      id: "review4",
      type: "review",
      number: 4,
      shortTitle: "Review 4",
      title: "Review 4 (Units 9 - 10)",
      viTitle: "Ôn tập tổng hợp Unit 9 & 10 (Cuối năm)",
      icon: "👑",
      color: "#F59E0B",
      grammarFocus: "Linking Words & Phrases (Unit 9) • Compound Nouns & Question Tags (Unit 10)",
      pronunciationFocus: "Choice questions (↗ or ↘) • Question tags (↘ vs ↗)",
      vocabulary: [
        { word: "cyberbullying", pos: "n", ipa: "/ˈsaɪbəbʊliɪŋ/", meaning: "bắt nạt qua mạng (Unit 9)", exampleEn: "Kindness helps stop cyberbullying.", exampleVi: "Lòng tử tế giúp ngăn chặn bắt nạt qua mạng." },
        { word: "peer pressure", pos: "n. phr", ipa: "/ˈpɪə preʃə(r)/", meaning: "áp lực đồng trang lứa (Unit 9)", exampleEn: "Good friends give positive peer pressure.", exampleVi: "Bạn tốt mang lại áp lực tích cực." },
        { word: "biodiversity", pos: "n", ipa: "/ˌbaɪəʊdaɪˈvɜːsəti/", meaning: "đa dạng sinh học (Unit 10)", exampleEn: "National parks protect biodiversity.", exampleVi: "Vườn quốc gia bảo vệ đa dạng sinh học." },
        { word: "ecosystem", pos: "n", ipa: "/ˈiːkəʊsɪstəm/", meaning: "hệ sinh thái (Unit 10)", exampleEn: "We all depend on a healthy ecosystem.", exampleVi: "Tất cả chúng ta đều phụ thuộc vào hệ sinh thái khỏe mạnh." }
      ],
      grammar: [
        {
          title: "Tổng hợp Ngữ pháp Review 4 (Unit 9 - 10) — Về đích lớp 11!",
          formula: "1) Because / Although + Mệnh đề (S + V)  ↔  Because of / Despite / In spite of + Cụm N / V-ing\n2) Danh từ ghép: national parks, coral reefs, food chains, wildlife (KHÔNG thêm -s ở từ đứng trước!)\n3) Câu hỏi đuôi: Vế trước khẳng định → đuôi phủ định (và ngược lại).",
          signals: "Nhìn sau chỗ trống có S+V hay chỉ là Cụm N | Không bao giờ viết 'Despite of'!",
          explanationVi: "Chúc mừng Trà My đã đi tới Review 4 — chặng cuối cùng của Tiếng Anh 11 rồi! Em chỉ cần nhớ chắc 2 mẹo này là làm bài cuối kỳ cực tự tin:\n• Có S + V → Because / Although. Chỉ có Cụm N / V-ing → Because of / Despite / In spite of.\n• Danh từ ghép khi chuyển số nhiều chỉ thêm -s vào danh từ chính phía sau!",
          examples: [
            { en: "Although protecting ecosystems is challenging, we can make a difference, can't we?", vi: "Mặc dù bảo vệ hệ sinh thái đầy thử thách, chúng ta vẫn có thể tạo nên khác biệt, đúng không?" }
          ],
          commonMistakes: "Nhớ tránh bẫy 'Despite of' và nhớ không thêm -s vào tính từ trong 'national parks'!"
        }
      ],
      reading: {
        title: "Kindness to People and Nature",
        sentences: [
          { en: "A happy world needs both kind human communities and healthy natural **ecosystems**.", vi: "Một thế giới hạnh phúc cần cả cộng đồng con người tử tế và các hệ sinh thái tự nhiên khỏe mạnh." },
          { en: "At school, students join **campaigns** to stop **bullying** and support friends with **sympathy**.", vi: "Ở trường, học sinh tham gia các chiến dịch ngăn chặn bắt nạt và hỗ trợ bạn bè bằng sự đồng cảm." },
          { en: "In nature, young volunteers visit **national parks** to plant **native** trees and protect **wildlife**.", vi: "Trong thiên nhiên, các tình nguyện viên trẻ đến thăm vườn quốc gia để trồng cây bản địa và bảo vệ động vật hoang dã." },
          { en: "Although each student is just one person, small kind actions every day can change the world.", vi: "Mặc dù mỗi học sinh chỉ là một cá nhân, những hành động tử tế nhỏ mỗi ngày có thể thay đổi thế giới." }
        ],
        questions: [
          { q: "What two things does a happy world need?", options: ["Fast cars and big phones", "Kind human communities and healthy natural ecosystems", "More homework and tests", "Tall buildings only"], answer: 1, evidence: "Sentence 1: 'both kind human communities and healthy natural ecosystems.'", explainVi: "Câu 1 nêu rõ 2 điều: cộng đồng con người tử tế và hệ sinh thái tự nhiên khỏe mạnh." }
        ]
      },
      listening: {
        title: "Final Celebration Message for Grade 11",
        script: [
          { speaker: "Teacher", en: "Congratulations, Tra My! You have studied all ten units of English 11, haven't you?", vi: "Chúc mừng Trà My! Em đã học qua cả mười bài học Tiếng Anh 11 rồi, đúng không nào?" },
          { speaker: "Teacher", en: "Because of your daily effort, your vocabulary and grammar are getting stronger every day.", vi: "Nhờ sự cố gắng mỗi ngày của em, từ vựng và ngữ pháp của em đang vững vàng hơn từng ngày." },
          { speaker: "Teacher", en: "Keep practising slowly and confidently, and you will shine in your exams!", vi: "Hãy tiếp tục luyện tập chậm rãi và tự tin, em chắc chắn sẽ tỏa sáng trong các kỳ thi!" }
        ],
        fillBlanks: [
          { sentence: "Because of your daily ___, your English is getting stronger.", answer: "effort", hint: "e", vi: "Nhờ sự nỗ lực hằng ngày, tiếng Anh của em đang tốt hơn." },
          { sentence: "Keep practising slowly and ___!", answer: "confidently", hint: "c", vi: "Hãy tiếp tục luyện tập chậm rãi và tự tin nhé!" }
        ],
        questions: [
          { q: "Why is Tra My's English getting stronger?", options: ["Because of magic", "Because of her daily effort", "Because she skipped class", "Because she never practises"], answer: 1, explainVi: "Cô giáo khen: 'Because of your daily effort' (Nhờ nỗ lực mỗi ngày của em)." }
        ]
      },
      pronunciation: {
        ruleTitle: "Ôn tập Ngữ điệu Review 4",
        explanationVi: "Ôn ngữ điệu câu hỏi lựa chọn (↗ or ↘) và câu hỏi đuôi (↘ đồng tình / ↗ hỏi thật).",
        mouthTip: "Đọc tự tin, chậm rãi và rõ âm cuối nhé Trà My!",
        words: [
          { word: "forests (↗) or oceans (↘)?", ipa: "Câu hỏi lựa chọn", vi: "rừng hay đại dương?" },
          { word: "isn't it? (↘)", ipa: "Câu hỏi đuôi mong đồng ý", vi: "đúng không nào?" }
        ],
        sentences: [
          { en: "Would you like to visit a national park (↗) or a coral reef (↘)?", ipa: "↗ ... or ... ↘", vi: "Bạn muốn thăm vườn quốc gia hay rạn san hô?" },
          { en: "Kindness makes our school better, doesn't it? (↘)", ipa: "Xuống giọng cuối câu", vi: "Lòng tử tế làm trường ta tốt đẹp hơn, đúng không?" }
        ]
      },
      speaking: {
        scenarioTitle: "Tổng kết hành trình Tiếng Anh 11 của Trà My",
        turns: [
          {
            tutorEn: "Congratulations, Tra My! Which unit in English 11 did you like best, and why?",
            tutorVi: "Chúc mừng Trà My! Em thích Unit nào nhất trong Tiếng Anh 11, và vì sao?",
            level1Frame: "I liked ___ (Unit 1 / Unit 6 / Unit 10...) best because ___.",
            level2ModelEn: "I liked Unit 10 about the ecosystem best because I love nature and animals.",
            level2ModelVi: "Em thích nhất Unit 10 về hệ sinh thái vì em yêu thiên nhiên và động vật.",
            keywords: ["unit", "liked", "best", "because", "love", "interesting", "nature", "healthy", "heritage"]
          }
        ]
      },
      exercises: [
        { id: "r4_1", type: "mcq", question: "___ the anti-bullying campaign, students became kinder to one another.", options: ["Because", "Because of", "Although", "However"], answer: 1, tip: "'the anti-bullying campaign' là CỤM DANH TỪ chỉ nguyên nhân → chọn 'Because of'.", mistakeNote: "Chọn 'Because' (chỉ dùng trước S + V).", signal: "'the anti-bullying campaign' (cụm danh từ).", formula: "Because of + Noun phrase.", translation: "Nhờ chiến dịch chống bắt nạt, học sinh đã trở nên tử tế hơn với nhau." },
        { id: "r4_2", type: "mcq", question: "___ the coral reef was damaged, scientists are working to restore it.", options: ["Despite", "In spite of", "Although", "Because of"], answer: 2, tip: "'the coral reef was damaged' là MỆNH ĐỀ (S + V) tương phản → chọn 'Although'.", mistakeNote: "Chọn 'Despite'.", signal: "'the coral reef was damaged' (có S + V).", formula: "Although + S + V, S + V.", translation: "Mặc dù rạn san hô bị hư hại, các nhà khoa học đang nỗ lực phục hồi nó." },
        { id: "r4_3", type: "mcq", question: "Illegal hunting threatens rare animals; ___, we must protect national parks.", options: ["therefore", "although", "because of", "despite"], answer: 0, tip: "Chỉ kết quả ('vì vậy') nằm giữa ';' và ',' → chọn 'therefore'.", mistakeNote: "Nhầm với 'however' (tương phản).", signal: "Quan hệ nguyên nhân → kết quả + dấu '; ___,'.", formula: "S + V; therefore, S + V.", translation: "Săn bắn trái phép đe dọa thú quý hiếm; vì vậy chúng ta phải bảo vệ vườn quốc gia." },
        { id: "r4_4", type: "mcq", question: "___ her shyness, Mai volunteered to speak at the eco-club meeting.", options: ["Although", "Because", "In spite of", "Therefore"], answer: 2, tip: "'her shyness' là CỤM DANH TỪ + nghĩa tương phản → 'In spite of'.", mistakeNote: "Chọn 'Although'.", signal: "'her shyness' (cụm danh từ).", formula: "In spite of + Noun phrase.", translation: "Mặc dù nhút nhát, Mai vẫn xung phong phát biểu ở buổi họp câu lạc bộ sinh thái." },
        { id: "r4_5", type: "mcq", question: "Sending hurtful messages online is known as ___.", options: ["cyberbullying", "biodiversity", "food chain", "nature reserve"], answer: 0, tip: "Gửi tin nhắn gây tổn thương trên mạng là 'cyberbullying'.", mistakeNote: "Nhầm từ vựng.", signal: "'hurtful messages online'.", formula: "Từ vựng Unit 9: cyberbullying.", translation: "Gửi tin nhắn gây tổn thương trên mạng được gọi là bắt nạt qua mạng." },
        { id: "r4_6", type: "mcq", question: "Tropical forests have rich ___, with thousands of plant and animal species.", options: ["body shaming", "biodiversity", "peer pressure", "anxiety"], answer: 1, tip: "Hàng nghìn loài động thực vật là 'biodiversity' (đa dạng sinh học).", mistakeNote: "Nhầm từ vựng.", signal: "'thousands of plant and animal species'.", formula: "Từ vựng Unit 10: biodiversity.", translation: "Rừng nhiệt đới có sự đa dạng sinh học phong phú, với hàng nghìn loài động thực vật." },
        { id: "r4_7", type: "mcq", question: "Viet Nam has many beautiful ___ to protect endangered wildlife.", options: ["natures reserves", "nature reserves", "nature reserve", "natures reserve"], answer: 1, tip: "'many' + danh từ ghép số nhiều (chỉ thêm -s ở từ sau: 'nature reserves').", mistakeNote: "Thêm -s vào từ đầu 'natures' hoặc quên thêm -s.", signal: "'many beautiful ___'.", formula: "many + nature reserves.", translation: "Việt Nam có nhiều khu bảo tồn thiên nhiên tuyệt đẹp để bảo vệ động vật hoang dã nguy cấp." },
        { id: "r4_8", type: "mcq", question: "She felt stressed; ___, she talked to her mom and felt much better.", options: ["however", "in addition", "because", "despite"], answer: 0, tip: "Hai vế tương phản (căng thẳng ↔ nói với mẹ xong thấy tốt hơn) + '; ___,' → 'however'.", mistakeNote: "Nhầm với 'in addition'.", signal: "'; ___,' + nghĩa đối lập.", formula: "S + V; however, S + V.", translation: "Cô ấy thấy căng thẳng; tuy nhiên, cô ấy đã trò chuyện với mẹ và thấy khỏe khoắn hơn nhiều." },
        { id: "r4_9", type: "mcq", question: "U Minh Thuong National Park is home to diverse flora and fauna, ___?", options: ["is it", "isn't it", "doesn't it", "aren't they"], answer: 1, tip: "Chủ ngữ số ít 'U Minh Thuong National Park' → 'it', vế trước khẳng định 'is' → đuôi 'isn't it?'.", mistakeNote: "Chọn 'doesn't it' hoặc 'is it'.", signal: "Câu hỏi đuôi với động từ to-be 'is'.", formula: "S + is ..., isn't it?", translation: "Vườn quốc gia U Minh Thượng là ngôi nhà của hệ động thực vật đa dạng, đúng không?" },
        { id: "r4_10", type: "mcq", question: "We can protect the ecosystem; ___, planting native trees makes our town cooler.", options: ["in addition", "although", "because of", "despite"], answer: 0, tip: "Bổ sung thêm ý thứ hai tích cực → 'in addition' (ngoài ra).", mistakeNote: "Chọn từ tương phản.", signal: "Bổ sung thêm lợi ích + '; ___,' .", formula: "S + V; in addition, S + V.", translation: "Chúng ta có thể bảo vệ hệ sinh thái; ngoài ra, trồng cây bản địa còn làm thị trấn mát hơn." },
        { id: "r4_11", type: "fill", question: "Điền 'Because' hoặc 'Because of': Wildlife is in danger ___ habitat loss.", answer: "because of", placeholder: "because hoặc because of", tip: "'habitat loss' (sự mất môi trường sống) là CỤM DANH TỪ → điền 'because of'.", mistakeNote: "Điền 'because'.", signal: "'habitat loss' là cụm danh từ.", formula: "because of + Noun phrase.", translation: "Động vật hoang dã đang gặp nguy hiểm vì mất môi trường sống." },
        { id: "r4_12", type: "fill", question: "Hoàn thành câu hỏi đuôi: You love protecting wild animals, ___?", answer: "don't you|don't you?", placeholder: "don't you", tip: "Động từ thường 'love' ở hiện tại khẳng định, chủ ngữ 'You' → đuôi 'don't you'.", mistakeNote: "Điền 'aren't you'.", signal: "'You love...'", formula: "You + V(thường)..., don't you?", translation: "Bạn thích bảo vệ động vật hoang dã, đúng không?" },
        { id: "r4_13", type: "error_find", question: "Tìm lỗi sai: [A] Despite of [B] the peer pressure, [C] Nam kept [D] studying hard.", options: ["A. Despite of", "B. the peer pressure", "C. Nam kept", "D. studying hard"], answer: 0, tip: "Không có 'Despite of', chỉ viết 'Despite' hoặc 'In spite of'.", mistakeNote: "Viết thừa chữ 'of' sau Despite.", signal: "'Despite of'.", formula: "Despite + N. Sửa: Despite of → Despite.", translation: "Mặc dù chịu áp lực bạn bè, Nam vẫn tiếp tục học chăm chỉ." },
        { id: "r4_14", type: "error_find", question: "Tìm lỗi sai: [A] Although [B] the pollution, [C] volunteers cleaned [D] the river quickly.", options: ["A. Although", "B. the pollution", "C. volunteers cleaned", "D. the river quickly"], answer: 0, tip: "'the pollution' là cụm danh từ → phải dùng 'Despite' hoặc 'In spite of', không dùng 'Although'.", mistakeNote: "Dùng 'Although' trước cụm danh từ.", signal: "'Although the pollution'.", formula: "Despite + N. Sửa: Although → Despite.", translation: "Mặc dù bị ô nhiễm, các tình nguyện viên đã dọn sạch dòng sông nhanh chóng." },
        { id: "r4_15", type: "reorder", question: "Sắp xếp thành câu đúng:", words: ["protect", "we", "biodiversity", "Because", "nature,", "love", "together."], answer: "Because we love nature, we protect biodiversity together.", tip: "Wait - chỉ dùng đúng các từ cho sẵn! Chú ý kiểm tra từng từ.", mistakeNote: "Đặt sai trật tự mệnh đề Because.", signal: "Mệnh đề 'Because we love nature,'.", formula: "Because + S + V, S + V.", translation: "Vì chúng ta yêu thiên nhiên, ta bảo vệ đa dạng sinh học cùng nhau." },
        { id: "r4_16", type: "rewrite", question: "Viết lại dùng 'Because of': Because it rained heavily, we cancelled the trip to the national park. → Because of the heavy ___.", answer: "Because of the heavy rain, we cancelled the trip to the national park.|Because of the heavy rain, we canceled the trip to the national park.", placeholder: "Because of the heavy ...", tip: "Đổi mệnh đề 'it rained heavily' thành cụm danh từ 'the heavy rain'.", mistakeNote: "Giữ lại động từ 'rained' sau 'Because of'.", signal: "'Because it rained heavily' → 'Because of the heavy rain'.", formula: "Because + S + V  ⇔  Because of + Cụm danh từ.", translation: "Vì trời mưa to, chúng tôi đã hủy chuyến đi tới vườn quốc gia." }
      ]
    }
  ],

  // Extra essential Glossary words from English 11 Global Success (auto-merged with all Unit vocabularies below)
  extraGlossary: [
    { word: "expectancy", pos: "n", ipa: "/ɪkˈspektənsi/", meaning: "sự kỳ vọng, tuổi thọ dự kiến", exampleEn: "Healthy living improves life expectancy.", exampleVi: "Sống khỏe giúp nâng cao tuổi thọ.", unitId: "unit1", unitLabel: "Unit 1" },
    { word: "fit", pos: "adj", ipa: "/fɪt/", meaning: "cân đối, khỏe mạnh", exampleEn: "Jogging keeps you fit and strong.", exampleVi: "Chạy bộ giúp bạn cân đối và khỏe mạnh.", unitId: "unit1", unitLabel: "Unit 1" },
    { word: "curfew", pos: "n", ipa: "/ˈkɜːfjuː/", meaning: "giờ giới nghiêm (giờ phải về nhà)", exampleEn: "My parents set a 9 p.m. curfew on school nights.", exampleVi: "Bố mẹ tôi đặt giờ về nhà là 9 giờ tối vào các ngày đi học.", unitId: "unit2", unitLabel: "Unit 2" },
    { word: "honest", pos: "adj", ipa: "/ˈɒnɪst/", meaning: "trung thực, thật thà", exampleEn: "Being honest builds strong family trust.", exampleVi: "Sống trung thực giúp xây dựng niềm tin gia đình vững chắc.", unitId: "unit2", unitLabel: "Unit 2" },
    { word: "urban", pos: "adj", ipa: "/ˈɜːbən/", meaning: "thuộc đô thị, thành thị", exampleEn: "Urban areas need more green parks.", exampleVi: "Các khu đô thị cần thêm nhiều công viên xanh.", unitId: "unit3", unitLabel: "Unit 3" },
    { word: "dweller", pos: "n", ipa: "/ˈdwelə(r)/", meaning: "cư dân", exampleEn: "City dwellers enjoy clean public transport.", exampleVi: "Cư dân thành phố thích giao thông công cộng sạch.", unitId: "unit3", unitLabel: "Unit 3" },
    { word: "scholarship", pos: "n", ipa: "/ˈskɒləʃɪp/", meaning: "học bổng", exampleEn: "She won a scholarship to study in Singapore.", exampleVi: "Cô ấy đã giành học bổng du học tại Singapore.", unitId: "unit4", unitLabel: "Unit 4" },
    { word: "methane", pos: "n", ipa: "/ˈmiːθeɪn/", meaning: "khí mê-tan", exampleEn: "Methane is a powerful greenhouse gas.", exampleVi: "Mê-tan là một loại khí nhà kính mạnh.", unitId: "unit5", unitLabel: "Unit 5" },
    { word: "citadel", pos: "n", ipa: "/ˈsɪtədəl/", meaning: "thành cổ, kinh thành", exampleEn: "The Imperial Citadel of Thang Long is in Ha Noi.", exampleVi: "Hoàng thành Thăng Long nằm ở Hà Nội.", unitId: "unit6", unitLabel: "Unit 6" },
    { word: "bachelor", pos: "n", ipa: "/ˈbætʃələ(r)/", meaning: "cử nhân (bằng đại học)", exampleEn: "He earned a bachelor's degree in IT.", exampleVi: "Anh ấy lấy bằng cử nhân ngành Công nghệ thông tin.", unitId: "unit7", unitLabel: "Unit 7" },
    { word: "self-study", pos: "n", ipa: "/ˌself ˈstʌdi/", meaning: "tự học", exampleEn: "Self-study is a key skill for high school students.", exampleVi: "Tự học là kỹ năng then chốt cho học sinh cấp 3.", unitId: "unit8", unitLabel: "Unit 8" },
    { word: "overpopulation", pos: "n", ipa: "/ˌəʊvəˌpɒpjuˈleɪʃn/", meaning: "bùng nổ dân số, quá tải dân số", exampleEn: "Overpopulation puts pressure on schools and hospitals.", exampleVi: "Quá tải dân số gây áp lực lên trường học và bệnh viện.", unitId: "unit9", unitLabel: "Unit 9" },
    { word: "wetland", pos: "n", ipa: "/ˈwetlənd/", meaning: "vùng đất ngập nước", exampleEn: "Wetlands are important habitats for water birds.", exampleVi: "Vùng đất ngập nước là môi trường sống quan trọng của chim nước.", unitId: "unit10", unitLabel: "Unit 10" }
  ]
};

// Fix minor reorder word count in r4_15 so every word matches 1-1 cleanly
(function () {
  const rev4 = window.APP_DATA.units.find(u => u.id === "review4");
  if (rev4) {
    const q15 = rev4.exercises.find(e => e.id === "r4_15");
    if (q15) {
      q15.words = ["nature,", "love", "we", "Because", "protect", "we", "it."];
      q15.answer = "Because we love nature, we protect it.";
      q15.tip = "Mệnh đề nguyên nhân (Because we love nature,) + Mệnh đề chính (we protect it.).";
      q15.translation = "Vì chúng ta yêu thiên nhiên, chúng ta bảo vệ nó.";
    }
  }

  // Build complete sorted Glossary from all 10 Units + extraGlossary (deduplicated)
  const seen = new Set();
  const glossary = [];
  window.APP_DATA.units.forEach(u => {
    if (u.type !== "unit") return;
    (u.vocabulary || []).forEach(v => {
      const key = v.word.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        glossary.push({ ...v, unitId: u.id, unitLabel: u.shortTitle });
      }
    });
  });
  (window.APP_DATA.extraGlossary || []).forEach(v => {
    const key = v.word.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      glossary.push(v);
    }
  });
  glossary.sort((a, b) => a.word.localeCompare(b.word));
  window.APP_DATA.glossary = glossary;
})();
