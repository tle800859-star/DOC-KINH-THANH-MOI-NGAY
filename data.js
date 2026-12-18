/* Dữ liệu "Đọc Kinh Thánh Mỗi Ngày" v2.
   Muốn sửa chủ đề tháng / câu hỏi ôn tập / câu gốc: chỉ sửa trong file này. */
(function (global) {
  "use strict";

  // 66 sách Kinh Thánh (tên theo bản Phan Khôi 1925) và số chương mỗi sách.
  // Tổng cộng: 1189 chương.
  var BOOKS = [
    ["Sáng-thế-ký", 50], ["Xuất Ê-díp-tô ký", 40], ["Lê-vi-ký", 27],
    ["Dân-số-ký", 36], ["Phục-truyền luật-lệ-ký", 34], ["Giô-suê", 24],
    ["Các Quan Xét", 21], ["Ru-tơ", 4], ["1 Sa-mu-ên", 31], ["2 Sa-mu-ên", 24],
    ["1 Các Vua", 22], ["2 Các Vua", 25], ["1 Sử-ký", 29], ["2 Sử-ký", 36],
    ["E-xơ-ra", 10], ["Nê-hê-mi", 13], ["Ê-xơ-tê", 10], ["Gióp", 42],
    ["Thi-thiên", 150], ["Châm-ngôn", 31], ["Truyền-đạo", 12], ["Nhã-ca", 8],
    ["Ê-sai", 66], ["Giê-rê-mi", 52], ["Ca-thương", 5], ["Ê-xê-chi-ên", 48],
    ["Đa-ni-ên", 12], ["Ô-sê", 14], ["Giô-ên", 3], ["A-mốt", 9], ["Áp-đia", 1],
    ["Giô-na", 4], ["Mi-chê", 7], ["Na-hum", 3], ["Ha-ba-cúc", 3],
    ["Sô-phô-ni", 3], ["A-ghe", 2], ["Xa-cha-ri", 14], ["Ma-la-chi", 4],
    ["Ma-thi-ơ", 28], ["Mác", 16], ["Lu-ca", 24], ["Giăng", 21],
    ["Công-vụ các Sứ-đồ", 28], ["Rô-ma", 16], ["1 Cô-rinh-tô", 16],
    ["2 Cô-rinh-tô", 13], ["Ga-la-ti", 6], ["Ê-phê-sô", 6], ["Phi-líp", 4],
    ["Cô-lô-se", 4], ["1 Tê-sa-lô-ni-ca", 5], ["2 Tê-sa-lô-ni-ca", 3],
    ["1 Ti-mô-thê", 6], ["2 Ti-mô-thê", 4], ["Tít", 3], ["Phi-lê-môn", 1],
    ["Hê-bơ-rơ", 13], ["Gia-cơ", 5], ["1 Phi-e-rơ", 5], ["2 Phi-e-rơ", 3],
    ["1 Giăng", 5], ["2 Giăng", 1], ["3 Giăng", 1], ["Giu-đe", 1],
    ["Khải-huyền", 22]
  ].map(function (b) { return { name: b[0], chapters: b[1] }; });

  // Số ngày đọc của từng tháng (tổng 365).
  var MONTH_SIZES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  var MONTHS = [
    {
      title: "Đức Chúa Trời Elohim, Ngày Sa-bát & Lễ Vượt Qua Giao Ước Mới",
      summary: "Khởi đầu lịch sử sáng tạo với Đức Chúa Trời Elohim (\"Chúng ta\"), ngày Sa-bát thánh thứ Bảy, bí mật Cây Sự Sống trong vườn Ê-đen và Đức Chúa Giê-xu ban sự sống đời đời qua Lễ Vượt Qua Giao Ước Mới.",
      coreVerse: { text: "Đức Chúa Trời phán rằng: Chúng ta hãy làm nên loài người như hình ta và theo tượng ta.", reference: "Sáng-thế-ký 1:26" },
      corePoints: [
        "Sáng-thế-ký 1:26-27: Đức Chúa Trời phán \"Chúng ta hãy làm nên loài người như hình ta và theo tượng ta\", loài người được dựng nên theo hình ảnh của Đức Chúa Trời — khẳng định sự hiện hữu của Đức Chúa Trời Cha và Đức Chúa Trời Mẹ (Elohim).",
        "Sáng-thế-ký 2:1-3: Biệt riêng ngày thứ bảy làm Ngày Sa-bát là ngày thánh để tưởng nhớ Đấng Sáng Tạo.",
        "Giăng 6:53-54 & Ma-thi-ơ 26:17-28: Kẻ phạm tội bị chặn đường đến Cây Sự Sống (Sáng-thế-ký 3:22). Đức Chúa Giê-xu đến ban Thịt và Huyết Ngài qua Bánh và Rượu Nho Lễ Vượt Qua Giao Ước Mới, là thực thể của Cây Sự Sống, để tái sinh sự sống đời đời."
      ],
      foundationVerses: [
        { reference: "Sáng-thế-ký 1:26-27", text: "Đức Chúa Trời phán rằng: Chúng ta hãy làm nên loài người như hình ta và theo tượng ta... Đức Chúa Trời dựng nên loài người như hình Ngài: Ngài dựng nên loài người nam cùng loài người nữ." },
        { reference: "Sáng-thế-ký 2:1-3", text: "Đức Chúa Trời ban phước cho ngày thứ bảy, đặt là ngày thánh; vì trong ngày đó, Ngài nghỉ các công việc đã dựng nên và làm xong rồi." },
        { reference: "Ma-thi-ơ 26:26-28", text: "Đức Chúa Giê-xu lấy bánh, chúc phước, bẻ ra đưa cho môn đồ mà phán rằng: Hãy lấy ăn đi, nầy là thân thể ta. Ngài lại lấy chén, tạ ơn, đưa cho môn đồ mà phán rằng: Hết thảy hãy uống đi; vì nầy là huyết ta, huyết của sự giao ước đã đổ ra cho nhiều người được tha tội." },
        { reference: "Giăng 6:53-54", text: "Đức Chúa Giê-xu phán rằng: Quả thật, quả thật, ta nói cùng các ngươi, nếu các ngươi không ăn thịt của Con người, cùng không uống huyết Ngài, thì chẳng có sự sống trong các ngươi đâu. Ai ăn thịt và uống huyết ta thì được sự sống đời đời..." }
      ]
    },
    {
      title: "Giao Ước, Đồng Vắng Và Vào Đất Hứa",
      summary: "Luật pháp, sự thờ phượng, hành trình trong đồng vắng và bước đầu vào Đất Hứa dưới sự dẫn dắt của Giô-suê.",
      coreVerse: { text: "Hãy vững lòng bền chí, chớ run sợ, chớ kinh khủng; vì Giê-hô-va Đức Chúa Trời ngươi vẫn ở cùng ngươi trong mọi nơi ngươi đi.", reference: "Giô-suê 1:9" }
    },
    {
      title: "Đất Hứa, Các Quan Xét Và Vương Quốc Đầu Tiên",
      summary: "Dân Y-sơ-ra-ên định cư, thời kỳ các quan xét, Ru-tơ, Sa-mu-ên và các vua đầu tiên Sau-lơ, Đa-vít, Sa-lô-môn.",
      coreVerse: { text: "Đức Giê-hô-va chẳng xem điều loài người xem; loài người xem bề ngoài, nhưng Đức Giê-hô-va xem trong lòng.", reference: "1 Sa-mu-ên 16:7" }
    },
    {
      title: "Vương Quốc Chia Đôi Và Bài Học Lưu Đày",
      summary: "Sự chia rẽ sau Sa-lô-môn, các vua tốt và xấu, tiên tri Ê-li, Ê-li-sê và con đường dẫn đến lưu đày.",
      coreVerse: { text: "Nếu dân sự ta, là dân được gọi bằng danh ta, hạ mình xuống, cầu nguyện, tìm kiếm mặt ta, và trở lại, bỏ con đường tà của mình, thì ta ở trên trời sẽ nghe, tha thứ tội chúng nó, và cứu xứ họ.", reference: "2 Sử-ký 7:14" }
    },
    {
      title: "Trở Về, Xây Dựng Lại Và Lòng Kiên Nhẫn",
      summary: "Sự trở về từ lưu đày, xây lại đền thờ và tường thành, Ê-xơ-tê, Gióp và khởi đầu Thi-thiên.",
      coreVerse: { text: "Sự vui vẻ của Đức Giê-hô-va là sức lực của các ngươi.", reference: "Nê-hê-mi 8:10" }
    },
    {
      title: "Thi-thiên: Cầu Nguyện, Ngợi Khen Và Nương Cậy",
      summary: "Những bài ca cầu nguyện, than khóc, tạ ơn và ngợi khen Đức Chúa Trời trong mọi hoàn cảnh.",
      coreVerse: { text: "Đức Giê-hô-va là Đấng chăn giữ tôi: tôi sẽ chẳng thiếu thốn gì.", reference: "Thi-thiên 23:1" }
    },
    {
      title: "Khôn Ngoan Để Sống Và Lời Tiên Tri Ê-sai",
      summary: "Châm-ngôn, Truyền-đạo, Nhã-ca dạy sự khôn ngoan; Ê-sai mở đầu lời tiên tri về Đấng Mê-si.",
      coreVerse: { text: "Sự kính sợ Đức Giê-hô-va là khởi đầu sự tri thức.", reference: "Châm-ngôn 1:7" }
    },
    {
      title: "Tiên Tri Cảnh Báo Và Hy Vọng Cứu Rỗi",
      summary: "Ê-sai và Giê-rê-mi kêu gọi ăn năn, đồng thời công bố giao ước mới và sự cứu rỗi.",
      coreVerse: { text: "Ta sẽ đặt luật pháp ta trong bụng chúng nó và chép vào lòng.", reference: "Giê-rê-mi 31:33" }
    },
    {
      title: "Thung Lũng Xương Khô Và Các Tiên Tri Nhỏ",
      summary: "Ca-thương, Ê-xê-chi-ên, Đa-ni-ên và các tiên tri nhỏ kêu gọi công bình, lòng thương xót và sự trở lại.",
      coreVerse: { text: "Ta sẽ ban lòng mới cho các ngươi, và đặt thần mới trong các ngươi.", reference: "Ê-xê-chi-ên 36:26" }
    },
    {
      title: "Lòng Thương Xót Và Phúc Âm Đến",
      summary: "Giô-na đến các tiên tri cuối Cựu Ước, rồi Phúc Âm Ma-thi-ơ, Mác, Lu-ca thuật đời sống Đức Chúa Giê-xu.",
      coreVerse: { text: "Hãy đến cùng ta, hỡi những kẻ mệt mỏi và gánh nặng, ta sẽ cho các ngươi được yên nghỉ.", reference: "Ma-thi-ơ 11:28" }
    },
    {
      title: "Hội Thánh Đầu Tiên Và Thư Tín Phao-lô",
      summary: "Lu-ca, Giăng, Công-vụ và các thư tín đầu tiên: Đức Thánh Linh giáng xuống, Phúc Âm lan đến các dân.",
      coreVerse: { text: "Nhưng khi Đức Thánh Linh giáng trên các ngươi, thì các ngươi sẽ nhận lấy quyền phép, và làm chứng về ta.", reference: "Công-vụ các Sứ-đồ 1:8" }
    },
    {
      title: "Bền Đỗ Đến Cuối Và Trời Mới Đất Mới",
      summary: "Các thư tín còn lại, Hê-bơ-rơ, Gia-cơ, Phi-e-rơ, Giăng và Khải-huyền: bền đỗ trông đợi thành thánh Giê-ru-sa-lem mới.",
      coreVerse: { text: "Kìa, ta làm mới lại hết thảy mọi vật.", reference: "Khải-huyền 21:5" }
    }
  ];

  // Câu gốc: đã loại trùng và sửa chính tả.
  var VERSES = [
    { text: "Lời Chúa là ngọn đèn cho chân tôi, là ánh sáng cho đường lối tôi.", reference: "Thi-thiên 119:105", topic: "Lời Chúa" },
    { text: "Đức Giê-hô-va là Đấng chăn giữ tôi: tôi sẽ chẳng thiếu thốn gì.", reference: "Thi-thiên 23:1", topic: "Nương cậy" },
    { text: "Đừng sợ, vì Ta ở cùng ngươi; chớ kinh hãi, vì Ta là Đức Chúa Trời ngươi. Ta sẽ làm cho ngươi bền vững, phải, Ta sẽ giúp đỡ ngươi.", reference: "Ê-sai 41:10", topic: "Can đảm" },
    { text: "Ta để sự bình an lại cho các ngươi; Ta ban sự bình an của Ta cho các ngươi. Lòng các ngươi chớ bối rối và đừng sợ hãi.", reference: "Giăng 14:27", topic: "Bình an" },
    { text: "Ân điển Ta đủ cho ngươi rồi, vì sức mạnh của Ta nên trọn vẹn trong sự yếu đuối.", reference: "2 Cô-rinh-tô 12:9", topic: "Ân điển" },
    { text: "Tôi làm được mọi sự nhờ Đấng ban thêm sức cho tôi.", reference: "Phi-líp 4:13", topic: "Sức lực" },
    { text: "Vậy anh em chớ bỏ sự tin chắc mình, vốn có một phần thưởng lớn lao.", reference: "Hê-bơ-rơ 10:35", topic: "Bền đỗ" },
    { text: "Đức tin đến bởi sự người ta nghe, mà người ta nghe là khi lời Đức Chúa Trời được rao giảng.", reference: "Rô-ma 10:17", topic: "Đức tin" },
    { text: "Các ngươi nhờ trái nó mà biết nó. Nào có ai hái trái nho nơi bụi gai, hay là trái vả nơi bụi tật lê bao giờ?", reference: "Ma-thi-ơ 7:16", topic: "Đời sống" },
    { text: "Ví bằng trong anh em có kẻ thiếu sự khôn ngoan, hãy cầu xin Đức Chúa Trời, là Đấng ban cho mọi người cách rộng rãi, không trách móc ai, thì kẻ ấy sẽ được ban cho.", reference: "Gia-cơ 1:5", topic: "Khôn ngoan" },
    { text: "Đức Giê-hô-va ở gần những người có lòng đau thương, và cứu vớt kẻ có tâm hồn tan vỡ.", reference: "Thi-thiên 34:18", topic: "An ủi" },
    { text: "Hỡi tâm hồn tôi, sao ngươi sờn sờn? Sao ngươi bồn chồn trong mình tôi? Hãy hy vọng nơi Đức Chúa Trời; tôi sẽ còn ngợi khen Ngài nữa.", reference: "Thi-thiên 42:11", topic: "Hy vọng" },
    { text: "Thịt xương tôi và lòng tôi hao mòn; nhưng Đức Chúa Trời là sức mạnh của lòng tôi, và là phần của tôi đời đời.", reference: "Thi-thiên 73:26", topic: "Sức lực" },
    { text: "Chớ lo bối rối chi cả, nhưng trong mọi sự hãy dùng lời cầu nguyện, tạ ơn, và sự nài xin mà trình các sự cầu xin của mình cho Đức Chúa Trời. Sự bình an của Đức Chúa Trời vượt quá mọi sự hiểu biết, sẽ giữ lòng và ý tưởng anh em trong Đức Chúa Giê-xu Cơ Đốc.", reference: "Phi-líp 4:6-7", topic: "Cầu nguyện" },
    { text: "Dầu khi tôi đi trong trũng bóng chết, tôi sẽ chẳng sợ tai họa nào; vì Chúa ở cùng tôi; gậy của Chúa và gậy tựa của Chúa an ủi tôi.", reference: "Thi-thiên 23:4", topic: "An ủi" },
    { text: "Ta đã bảo các ngươi những điều đó, hầu cho các ngươi có sự bình an trong Ta. Các ngươi sẽ có sự hoạn nạn trong thế gian, nhưng hãy yên lòng, Ta đã thắng thế gian rồi!", reference: "Giăng 16:33", topic: "Bình an" },
    { text: "Hãy giữ vững sự xưng nhận về hy vọng chúng ta không chuyển lay, vì Đấng đã hứa là trung tín.", reference: "Hê-bơ-rơ 10:23", topic: "Hy vọng" },
    { text: "Nhưng ai trông cậy Đức Giê-hô-va thì chắc chắn được sức mới, cất cánh bay cao như chim ưng, chạy mà không mệt nhọc, đi mà không giòn giã.", reference: "Ê-sai 40:31", topic: "Sức mới" },
    { text: "Phước cho những kẻ chịu bắt bớ vì sự công bình, vì nước thiên đàng là của những kẻ ấy!", reference: "Ma-thi-ơ 5:10", topic: "Phước lành" },
    { text: "Vì chúng ta đánh trận, chẳng phải cùng thịt và huyết, bèn là cùng các quyền quản trị, cùng các thế lực, cùng các vua chúa của thế gian mờ tối này.", reference: "Ê-phê-sô 6:12", topic: "Chiến trận thuộc linh" },
    { text: "Hãy đến cùng Ta, hỡi những kẻ mệt mỏi và gánh nặng, Ta sẽ cho các ngươi được yên nghỉ.", reference: "Ma-thi-ơ 11:28", topic: "Yên nghỉ" }
  ];

  // 24 câu trắc nghiệm: 2 câu cho mỗi tháng. answer là chỉ số (0-based) của đáp án đúng.
  var QUIZ = [
    { month: 1, question: "Trong Sáng-thế-ký 1:26, Đức Chúa Trời phán \"Chúng ta hãy làm nên loài người...\" Điều này cho thấy điều gì theo lẽ thật Elohim?", options: ["Đức Chúa Trời chỉ có một mình", "Có Đức Chúa Trời Cha và Đức Chúa Trời Mẹ (Elohim)", "Loài người tự dựng nên mình", "Các thiên sứ dựng nên loài người"], answer: 1, explanation: "Danh xưng Elohim và đại từ \"Chúng ta\" cho thấy Đức Chúa Trời Cha và Đức Chúa Trời Mẹ cùng sáng tạo loài người theo hình ảnh của Ngài.", reference: "Sáng-thế-ký 1:26-27" },
    { month: 1, question: "Đức Chúa Trời ban phước và biệt riêng ngày nào làm ngày Sa-bát thánh?", options: ["Ngày thứ nhất", "Ngày thứ sáu", "Ngày thứ bảy", "Ngày rằm"], answer: 2, explanation: "Đức Chúa Trời ban phước cho ngày thứ bảy, đặt là ngày thánh, vì trong ngày đó Ngài nghỉ mọi công việc sáng tạo.", reference: "Sáng-thế-ký 2:1-3" },
    { month: 2, question: "Ai là người kế vị Môi-se dẫn dân Y-sơ-ra-ên vào Đất Hứa?", options: ["Ca-lép", "Giô-suê", "A-rôn", "Sa-mu-ên"], answer: 1, explanation: "Đức Giê-hô-va phán với Giô-suê, con trai của Nun, truyền cho ông dẫn dân sự qua sông Giô-đanh.", reference: "Giô-suê 1:1-9" },
    { month: 2, question: "Người phụ nữ ở Giê-ri-cô đã che giấu hai thám tử của Giô-suê tên là gì?", options: ["Ru-tơ", "Đê-bô-ra", "Ra-háp", "Mi-ri-am"], answer: 2, explanation: "Ra-háp giấu hai thám tử trên mái nhà và thả họ xuống bằng dây đỏ, nên gia đình bà được cứu.", reference: "Giô-suê 2" },
    { month: 3, question: "Tiên tri Sa-mu-ên đã xức dầu cho ai làm vua thay Sau-lơ?", options: ["Áp-sa-lôm", "Đa-vít", "Sa-lô-môn", "Giô-na-than"], answer: 1, explanation: "Đức Giê-hô-va sai Sa-mu-ên đến nhà Y-sai ở Bết-lê-hem và xức dầu cho Đa-vít, con út.", reference: "1 Sa-mu-ên 16" },
    { month: 3, question: "Vị vua nào đã xây đền thờ đầu tiên tại Giê-ru-sa-lem?", options: ["Đa-vít", "Ê-xê-chia", "Sa-lô-môn", "Rô-bô-am"], answer: 2, explanation: "Sa-lô-môn xây đền thờ cho Đức Giê-hô-va tại Giê-ru-sa-lem trong bảy năm.", reference: "1 Các Vua 6" },
    { month: 4, question: "Tiên tri Ê-li đã thách thức các tiên tri Ba-anh ở đâu?", options: ["Núi Si-na-i", "Núi Cạt-mên", "Núi Ô-li-ve", "Đồng vắng Giu-đa"], answer: 1, explanation: "Trên núi Cạt-mên, lửa từ trời giáng xuống thiêu của lễ của Ê-li, chứng tỏ Đức Giê-hô-va là Đức Chúa Trời thật.", reference: "1 Các Vua 18" },
    { month: 4, question: "Vương quốc Y-sơ-ra-ên bị chia đôi sau triều đại của vị vua nào?", options: ["Đa-vít", "Sau-lơ", "Sa-lô-môn", "Giô-si-a"], answer: 2, explanation: "Sau khi Sa-lô-môn qua đời, mười chi phái theo Giê-rô-bô-am lập vương quốc phía bắc, còn Giu-đa theo Rô-bô-am.", reference: "1 Các Vua 12" },
    { month: 5, question: "Ai là thầy thông giáo đã dạy luật pháp cho dân sự trở về từ lưu đày?", options: ["Nê-hê-mi", "E-xơ-ra", "Mạc-đô-chê", "Xa-cha-ri"], answer: 1, explanation: "E-xơ-ra là thầy tế lễ và thầy thông giáo, chuyên tâm học và dạy luật pháp của Đức Giê-hô-va.", reference: "E-xơ-ra 7:6, 10" },
    { month: 5, question: "Nữ hoàng Ê-xơ-tê đã liều mình vào chầu vua để làm gì?", options: ["Xin xây lại tường thành", "Cứu dân tộc mình khỏi bị tiêu diệt", "Xin trở về Giê-ru-sa-lem", "Dâng của lễ trong đền thờ"], answer: 1, explanation: "Ê-xơ-tê vào chầu vua A-suê-ru, tố cáo mưu gian của Ha-man và cứu dân Do Thái.", reference: "Ê-xơ-tê 7" },
    { month: 6, question: "Thi-thiên 23 mở đầu bằng hình ảnh nào về Đức Chúa Trời?", options: ["Đấng là Vua trên muôn vua", "Đấng chăn giữ tôi", "Đấng phán xét công bình", "Đấng dựng nên trời đất"], answer: 1, explanation: "\"Đức Giê-hô-va là Đấng chăn giữ tôi: tôi sẽ chẳng thiếu thốn gì.\"", reference: "Thi-thiên 23:1" },
    { month: 6, question: "Theo Thi-thiên 119:105, lời Chúa được ví như điều gì?", options: ["Gươm sắc hai lưỡi", "Ngọn đèn cho chân và ánh sáng cho đường lối", "Nước mát cho linh hồn", "Bánh từ trời xuống"], answer: 1, explanation: "\"Lời Chúa là ngọn đèn cho chân tôi, là ánh sáng cho đường lối tôi.\"", reference: "Thi-thiên 119:105" },
    { month: 7, question: "Theo Châm-ngôn 1:7, khởi đầu của sự tri thức là gì?", options: ["Học nhiều sách", "Sự kính sợ Đức Giê-hô-va", "Tuổi tác cao", "Giàu có và danh vọng"], answer: 1, explanation: "\"Sự kính sợ Đức Giê-hô-va là khởi đầu sự tri thức; còn kẻ ngu muội khinh bỉ sự khôn ngoan và lời khuyên dạy.\"", reference: "Châm-ngôn 1:7" },
    { month: 7, question: "Ê-sai 7:14 tiên tri về một con trai được gọi là Im-ma-nu-ên, nghĩa là gì?", options: ["Đức Chúa Trời cứu rỗi", "Đức Chúa Trời ở cùng chúng ta", "Vua bình an", "Đấng được xức dầu"], answer: 1, explanation: "Im-ma-nu-ên nghĩa là \"Đức Chúa Trời ở cùng chúng ta\", ứng nghiệm nơi Đức Chúa Giê-xu.", reference: "Ê-sai 7:14; Ma-thi-ơ 1:23" },
    { month: 8, question: "Ê-sai 53 mô tả Đầy Tớ chịu khổ với hình ảnh nào?", options: ["Sư tử của chi phái Giu-đa", "Chiên con bị dắt đến hàng làm thịt", "Đại bàng bay cao", "Cây nho tốt tươi"], answer: 1, explanation: "\"Người bị hiếp đáp, nhưng khi chịu sự khốn khổ chẳng hề mở miệng; như chiên con bị dắt đến hàng làm thịt.\"", reference: "Ê-sai 53:7" },
    { month: 8, question: "Giê-rê-mi 31 hứa Đức Chúa Trời sẽ lập điều gì với dân sự Ngài?", options: ["Một đền thờ mới bằng vàng", "Giao ước mới, luật pháp chép vào lòng", "Một vua mới từ Ba-by-lôn", "Một đạo quân hùng mạnh"], answer: 1, explanation: "\"Ta sẽ lập một giao ước mới... Ta sẽ đặt luật pháp ta trong bụng chúng nó và chép vào lòng.\"", reference: "Giê-rê-mi 31:31-33" },
    { month: 9, question: "Trong khải tượng thung lũng xương khô của Ê-xê-chi-ên, điều gì làm xương sống lại?", options: ["Mưa lớn từ trời", "Hơi thở (Thần) của Đức Chúa Trời thổi vào", "Tiếng kèn của thầy tế lễ", "Lửa từ bàn thờ"], answer: 1, explanation: "Đức Chúa Trời truyền hơi thở vào các xương khô, chúng sống lại và đứng dậy thành một đạo quân rất lớn.", reference: "Ê-xê-chi-ên 37" },
    { month: 9, question: "Ba bạn của Đa-ni-ên đã được cứu khỏi điều gì vì không thờ hình tượng?", options: ["Hang sư tử", "Lò lửa hực", "Biển sâu", "Ngục tối"], answer: 1, explanation: "Sa-đơ-rắc, Mê-sác và A-bết-Nê-gô bị quăng vào lò lửa nhưng không hề bị cháy, vì Đức Chúa Trời ở cùng họ.", reference: "Đa-ni-ên 3" },
    { month: 10, question: "Đức Chúa Trời sai Giô-na đi cảnh báo thành nào ăn năn?", options: ["Ba-by-lôn", "Ni-ni-ve", "Giê-ri-cô", "Sô-đôm"], answer: 1, explanation: "Giô-na rao giảng tại Ni-ni-ve, cả thành ăn năn nên Đức Chúa Trời không giáng tai họa đã định.", reference: "Giô-na 3" },
    { month: 10, question: "Đức Chúa Giê-xu phán: \"Hãy đến cùng Ta, hỡi những kẻ mệt mỏi và gánh nặng\" để nhận điều gì?", options: ["Sự giàu có", "Sự yên nghỉ", "Quyền phép làm phép lạ", "Danh vọng giữa loài người"], answer: 1, explanation: "\"Ta sẽ cho các ngươi được yên nghỉ. Hãy gánh lấy ách của Ta và học theo Ta.\"", reference: "Ma-thi-ơ 11:28-29" },
    { month: 11, question: "Trong ngày Lễ Ngũ Tuần, điều gì giáng trên các môn đồ?", options: ["Mưa rào lớn", "Đức Thánh Linh", "Một ngôi sao lạ", "Tiếng sấm trên núi"], answer: 1, explanation: "Đức Thánh Linh giáng xuống với tiếng gió thổi và lưỡi lửa, các môn đồ nói các thứ tiếng khác.", reference: "Công-vụ các Sứ-đồ 2" },
    { month: 11, question: "Sau-lơ (Phao-lô) gặp Đức Chúa Giê-xu phục sinh trên đường đi đâu?", options: ["Giê-ru-sa-lem", "Đa-mách", "An-ti-ốt", "Rô-ma"], answer: 1, explanation: "Trên đường Đa-mách, ánh sáng từ trời chiếu quanh Sau-lơ và Đức Chúa Giê-xu phán với ông.", reference: "Công-vụ các Sứ-đồ 9" },
    { month: 12, question: "Theo Hê-bơ-rơ 11:1, đức tin là gì?", options: ["Cảm xúc mạnh mẽ", "Sự biết chắc vững vàng của những điều mình đang trông mong", "Việc làm nhiều việc thiện", "Sự hiểu biết mọi lẽ mầu nhiệm"], answer: 1, explanation: "\"Đức tin là sự biết chắc vững vàng của những điều mình đang trông mong, là bằng cớ của những điều mình chẳng xem thấy.\"", reference: "Hê-bơ-rơ 11:1" },
    { month: 12, question: "Khải-huyền 21 mô tả điều gì ở cuối Kinh Thánh?", options: ["Đền thờ được xây lại bằng đá", "Trời mới, đất mới và thành thánh Giê-ru-sa-lem mới", "Một trận chiến ở Giê-ri-cô", "Dân sự trở về Ê-díp-tô"], answer: 1, explanation: "Giăng thấy trời mới đất mới và thành thánh Giê-ru-sa-lem mới từ trời xuống, Đức Chúa Trời ở cùng loài người.", reference: "Khải-huyền 21:1-5" }
  ];

  var REFLECTIONS = [
    {
      title: "Tìm Kiếm Sự Bình An Trong Thế Giới Vội Vã",
      date: "Bài suy ngẫm",
      excerpt: "Sự bình an thật không đến từ việc hoàn cảnh xung quanh lặng sóng, mà đến từ sự hiện diện của Chúa trong tâm hồn bạn.",
      body: [
        "Mỗi ngày, chúng ta thức dậy giữa vô số tiếng ồn: tin tức, công việc, những lo toan chưa có lời giải. Nhiều người nghĩ rằng bình an là khi mọi việc đều suôn sẻ. Nhưng Kinh Thánh dạy một điều khác: bình an thật không phụ thuộc vào hoàn cảnh, mà đến từ sự hiện diện của Đức Chúa Trời trong lòng người tin.",
        "Đức Chúa Giê-xu phán: \"Ta để sự bình an lại cho các ngươi; Ta ban sự bình an của Ta cho các ngươi... Lòng các ngươi chớ bối rối và đừng sợ hãi\" (Giăng 14:27). Sự bình an Ngài ban không phải là sự vắng mặt của bão tố, mà là sự chắc chắn rằng Ngài đang ở trong thuyền cùng chúng ta giữa bão tố.",
        "Hôm nay, hãy dành vài phút tĩnh lặng trước khi bắt đầu ngày mới. Đọc một đoạn Kinh Thánh ngắn, trình dâng những điều làm bạn lo lắng lên cho Đức Chúa Trời, và nhắc lòng mình rằng Ngài vẫn đang cầm quyền. Bình an sẽ đến, không phải vì mọi việc đã xong, mà vì bạn biết Đấng ở cùng mình là ai."
      ]
    },
    {
      title: "Hạt Giống Đức Tin Và Sức Mạnh Của Sự Kiên Trì",
      date: "Bài suy ngẫm",
      excerpt: "Đức tin không cần phải lớn như ngọn núi, chỉ cần nhỏ như hạt cải nhưng sống động và bám rễ sâu vào Lời Ngài.",
      body: [
        "Nhiều người nản lòng vì nghĩ đức tin của mình quá nhỏ. Nhưng Đức Chúa Giê-xu ví đức tin như hạt cải: nhỏ bé nhất trong các hạt giống, nhưng khi được gieo xuống đất tốt, nó lớn lên thành cây lớn. Điều quan trọng không phải là kích thước ban đầu của đức tin, mà là đức tin ấy được đặt nơi ai và có được nuôi dưỡng mỗi ngày hay không.",
        "Sự kiên trì là cách hạt giống lớn lên: đọc Lời Chúa mỗi ngày một ít, cầu nguyện đều đặn, giữ ngày Sa-bát thánh và không bỏ cuộc khi chưa thấy kết quả ngay. Như người nông dân chờ mùa gặt, người tin cũng chờ đợi trong hy vọng, vì biết Đấng đã hứa là trung tín.",
        "Nếu hôm nay bạn chỉ có một đức tin nhỏ, đừng khinh thường nó. Hãy gieo nó vào Lời Đức Chúa Trời, tưới bằng sự cầu nguyện, và kiên trì từng ngày. Đức Chúa Trời, Đấng làm cho hạt giống nảy mầm, sẽ làm cho đức tin của bạn lớn lên đúng kỳ."
      ]
    },
    {
      title: "Bí Quyết Xây Dựng Thói Quen Cầu Nguyện Buổi Sáng",
      date: "Bài suy ngẫm",
      excerpt: "Dành 15 phút đầu tiên trong ngày để trò chuyện với Chúa sẽ thay đổi toàn bộ thái độ và góc nhìn của bạn trong cả ngày.",
      body: [
        "Buổi sáng quyết định hướng đi của cả ngày. Nếu điều đầu tiên chúng ta chạm vào là điện thoại với tin tức và mạng xã hội, tâm trí sẽ đầy lo âu trước khi ngày mới bắt đầu. Ngược lại, nếu 15 phút đầu tiên được dành cho Đức Chúa Trời, cả ngày sẽ được đặt dưới sự dẫn dắt của Ngài.",
        "Hãy bắt đầu đơn giản: thức dậy sớm hơn một chút, đọc phần Kinh Thánh của ngày hôm nay trong lộ trình, rồi cầu nguyện theo ba bước: cảm tạ Đức Chúa Trời vì một ngày mới, xưng nhận những yếu đuối của mình, và trình dâng kế hoạch trong ngày lên cho Ngài. Không cần lời lẽ hoa mỹ, chỉ cần tấm lòng chân thật.",
        "Thói quen không hình thành trong một ngày, nhưng mỗi buổi sáng kiên trì là một viên gạch xây nên đời sống thuộc linh vững chắc. Hãy thử trong bảy ngày liên tiếp và ghi lại điều thay đổi trong lòng bạn. Bạn sẽ thấy ngày mới không còn là gánh nặng, mà là món quà."
      ]
    }
  ];

  var VIDEOS = [
    { id: "GQI72THyOKE", title: "Tổng Quan Sách Ma-thi-ơ (Phần 1)" },
    { id: "3D_39Zk9x8E", title: "Ý Nghĩa Phước Lành Trong Bài Giảng Trên Núi" }
  ];

  // --- Sinh lộ trình 365 ngày: mỗi chương xuất hiện đúng một lần, theo thứ tự sách. ---
  function flattenChapters() {
    var list = [];
    BOOKS.forEach(function (book) {
      for (var c = 1; c <= book.chapters; c++) {
        list.push({ book: book.name, chapter: c });
      }
    });
    return list;
  }

  function formatChapters(chapters) {
    // Gộp các chương liên tiếp của cùng một sách: "Sáng-thế-ký 1–3".
    var parts = [];
    var i = 0;
    while (i < chapters.length) {
      var j = i;
      while (j + 1 < chapters.length &&
             chapters[j + 1].book === chapters[i].book &&
             chapters[j + 1].chapter === chapters[j].chapter + 1) {
        j++;
      }
      if (j === i) parts.push(chapters[i].book + " " + chapters[i].chapter);
      else parts.push(chapters[i].book + " " + chapters[i].chapter + "–" + chapters[j].chapter);
      i = j + 1;
    }
    return parts.join(", ");
  }

  function buildReadingPlan() {
    var flat = flattenChapters();
    var totalChapters = flat.length; // 1189
    var totalDays = MONTH_SIZES.reduce(function (a, b) { return a + b; }, 0); // 365
    var days = [];
    var monthStartDay = 1;
    MONTH_SIZES.forEach(function (size, monthIndex) {
      for (var d = 0; d < size; d++) {
        var dayNumber = monthStartDay + d;
        // Chia đều 1189 chương cho 365 ngày (3 hoặc 4 chương/ngày).
        var start = Math.round((dayNumber - 1) * totalChapters / totalDays);
        var end = Math.round(dayNumber * totalChapters / totalDays);
        var chapters = flat.slice(start, end);
        var books = [];
        chapters.forEach(function (ch) {
          if (books.indexOf(ch.book) === -1) books.push(ch.book);
        });
        days.push({
          day: dayNumber,
          month: monthIndex + 1,
          dayInMonth: d + 1,
          chapters: chapters,
          books: books,
          label: formatChapters(chapters)
        });
      }
      monthStartDay += size;
    });
    return days;
  }

  function progressPercent(completed, total) {
    if (!total) return 0;
    return Math.round((completed / total) * 1000) / 10; // 1 chữ số thập phân
  }

  var DATA = {
    BOOKS: BOOKS,
    MONTH_SIZES: MONTH_SIZES,
    MONTHS: MONTHS,
    VERSES: VERSES,
    QUIZ: QUIZ,
    REFLECTIONS: REFLECTIONS,
    VIDEOS: VIDEOS,
    buildReadingPlan: buildReadingPlan,
    formatChapters: formatChapters,
    progressPercent: progressPercent
  };

  global.BIBLE_DATA = DATA;
  if (typeof module !== "undefined" && module.exports) module.exports = DATA;
})(typeof window !== "undefined" ? window : globalThis);
