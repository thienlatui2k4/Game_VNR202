// Bộ câu hỏi trắc nghiệm chuyên sâu VNR202 (1982 - 1996)
// Biên soạn trực tiếp từ:
// 1. Giáo trình Lịch sử Đảng Cộng sản Việt Nam (Hội đồng biên soạn theo QĐ 5001/QĐ-BGDĐT, 2019)
// 2. Số liệu thống kê chính thống: Tổng cục Thống kê (GSO) & Hiệp hội Lương thực Việt Nam (VFA)

const QUIZ_QUESTIONS = [
  // =========================================================================
  // PHẦN 1.1: LÝ LUẬN (1982 - 1996) - KHÓ THƯỜNG (8 câu)
  // =========================================================================
  {
    id: 1,
    stage: 1,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Tại Đại hội đại biểu toàn quốc lần thứ V (3/1982), Đảng ta đã bổ sung quan điểm mới nào về thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam so với Đại hội IV?",
    options: [
      "Xác định nước ta đã hoàn thành chặng đường đầu tiên và chuẩn bị bước vào thời kỳ đẩy mạnh công nghiệp hóa, hiện đại hóa",
      "Khẳng định nước ta đang ở chặng đường đầu tiên của thời kỳ quá độ lên CNXH với những khó khăn phức tạp, kéo dài từ 1981–1985 đến những năm 1990",
      "Chính thức thừa nhận nền kinh tế hàng hóa nhiều thành phần vận động theo cơ chế thị trường có sự quản lý của Nhà nước",
      "Xác định lấy công nghiệp nặng làm mặt trận hàng đầu để tạo nền tảng vật chất – kỹ thuật trong 10 năm đầu"
    ],
    correct: 1,
    hint: "Xem lại nhận thức mới của Đại hội V (3/1982) về phân kỳ thời kỳ quá độ và nhiệm vụ chặng đường trước mắt.",
    explanation:
      "Đại hội V (3/1982) bổ sung nhận thức mới: nước ta đang ở chặng đường đầu tiên của thời kỳ quá độ lên CNXH (bao gồm thời kỳ 5 năm 1981–1985 và kéo dài đến những năm 1990). Tuy nhiên, Đại hội V vẫn chưa thấy hết sự cần thiết duy trì nền kinh tế nhiều thành phần và chưa kết hợp kế hoạch với thị trường.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 125–126"
  },
  {
    id: 2,
    stage: 1,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Trong nội dung công nghiệp hóa xã hội chủ nghĩa chặng đường đầu tiên tại Đại hội V (3/1982), ngành nào được xác định là 'mặt trận hàng đầu'?",
    options: [
      "Công nghiệp nặng và khai khoáng",
      "Thương nghiệp và phân phối lưu thông",
      "Nông nghiệp",
      "Công nghiệp sản xuất hàng xuất khẩu"
    ],
    correct: 2,
    hint: "Đại hội V điều chỉnh trọng tâm từ ưu tiên công nghiệp nặng (ĐH IV) sang lĩnh vực thiết yếu nhất cho đời sống nhân dân.",
    explanation:
      "Đại hội V xác định nội dung, bước đi CNH trong chặng đường đầu tiên là: tập trung sức phát triển mạnh nông nghiệp, coi nông nghiệp là mặt trận hàng đầu, đưa nông nghiệp một bước lên sản xuất lớn XHCN, ra sức đẩy mạnh sản xuất hàng tiêu dùng và tiếp tục xây dựng một số ngành công nghiệp nặng quan trọng.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 126"
  },
  {
    id: 3,
    stage: 1,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Hội nghị Trung ương 8 khóa V (6/1985) được giáo trình đánh giá là 'bước đột phá thứ hai' trong quá trình tìm tòi đổi mới kinh tế với chủ trương cốt lõi nào?",
    options: [
      "Ban hành Chỉ thị 100-CT/TW về khoán sản phẩm đến nhóm và người lao động trong hợp tác xã",
      "Xóa bỏ cơ chế tập trung quan liêu hành chính bao cấp, lấy giá – lương – tiền là khâu đột phá để chuyển sang hạch toán, kinh doanh XHCN",
      "Thừa nhận sự tồn tại lâu dài của nền kinh tế có cơ cấu nhiều thành phần và quyền tự chủ của cơ sở",
      "Thực hiện 'bốn giảm' cấp bách về phân phối lưu thông và giải thể các trạm kiểm soát hàng hóa"
    ],
    correct: 1,
    hint: "Phân biệt 3 bước đột phá: 8/1979 (thứ nhất), 6/1985 (thứ hai), 8/1986 (thứ ba).",
    explanation:
      "Hội nghị Trung ương 8 khóa V (6/1985) là bước đột phá thứ hai: chủ trương xóa bỏ cơ chế tập trung quan liêu hành chính bao cấp, lấy giá – lương – tiền là khâu đột phá để chuyển sang cơ chế hạch toán, kinh doanh XHCN; thực hiện cơ chế một giá, trả lương bằng tiền có hàng hóa bảo đảm.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 127"
  },
  {
    id: 4,
    stage: 1,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Vì sao chủ trương đúng đắn của Hội nghị Trung ương 8 khóa V (6/1985) khi triển khai thực tế lại làm khủng hoảng kinh tế – xã hội trầm trọng hơn?",
    options: [
      "Do không thực hiện xóa bỏ chế độ tem phiếu và vẫn duy trì cơ chế hai giá",
      "Do vội vàng đổi tiền và tổng điều chỉnh giá, lương trong tình hình chưa chuẩn bị đủ mọi mặt",
      "Do các địa phương đồng loạt phản đối cơ chế hạch toán kinh doanh",
      "Do Hoa Kỳ tăng cường bao vây cấm vận ngay sau tháng 6/1985"
    ],
    correct: 1,
    hint: "Sai lầm nằm ở khâu tổ chức thực hiện các biện pháp tiền tệ – giá cả khi chưa đủ điều kiện dự trữ hàng hóa và ngân sách.",
    explanation:
      "Thực chất các chủ trương của HNTW 8 khóa V đã thừa nhận sản xuất hàng hóa và quy luật sản xuất hàng hóa. Tuy nhiên, trong quá trình tổ chức thực hiện lại mắc sai lầm như vội vàng đổi tiền và tổng điều chỉnh giá, lương trong tình hình chưa chuẩn bị đủ mọi mặt, khiến khủng hoảng kinh tế – xã hội trầm trọng sâu sắc hơn.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 127"
  },
  {
    id: 5,
    stage: 2,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Tại Đại hội VI (12/1986), Đảng xác định khuynh hướng tư tưởng chủ yếu gây ra những sai lầm, khuyết điểm nghiêm trọng trong thời kỳ 1975–1986 (đặc biệt trên lĩnh vực kinh tế) là gì?",
    options: [
      "Tư tưởng bảo thủ, giáo điều tuyệt đối hóa kinh tế thị trường tự do",
      "Bệnh chủ quan duy ý chí, lối suy nghĩ và hành động giản đơn, nóng vội, chạy theo nguyện vọng chủ quan",
      "Tư tưởng sùng ngoại, phụ thuộc hoàn toàn vào viện trợ phương Tây",
      "Bệnh cục bộ địa phương, buông lỏng hoàn toàn vai trò của kinh tế quốc doanh"
    ],
    correct: 1,
    hint: "Đại hội VI nêu rõ 'nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật' và chỉ ra căn bệnh tư tưởng cốt lõi.",
    explanation:
      "Đại hội VI chỉ rõ khuynh hướng tư tưởng chủ yếu của những sai lầm, khuyết điểm thời kỳ 1975–1986, đặc biệt trên lĩnh vực kinh tế, là bệnh chủ quan duy ý chí, lối suy nghĩ và hành động giản đơn, nóng vội, chạy theo nguyện vọng chủ quan; đó là tư tưởng tiểu sản, vừa 'tả' khuynh vừa hữu khuynh.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 130"
  },
  {
    id: 6,
    stage: 2,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Ba chương trình kinh tế lớn được Đại hội VI (12/1986) xác định là sự cụ thể hóa nội dung công nghiệp hóa trong chặng đường đầu tiên gồm:",
    options: [
      "Công nghiệp nặng, giao thông vận tải và giáo dục đào tạo",
      "Lương thực – thực phẩm, hàng tiêu dùng và hàng xuất khẩu",
      "Nông nghiệp sinh thái, công nghiệp chế biến và du lịch dịch vụ",
      "Thủy điện, dầu khí và xuất khẩu nông sản"
    ],
    correct: 1,
    hint: "Ba chương trình này đã được định hình từ Hội nghị Bộ Chính trị tháng 8/1986.",
    explanation:
      "Đại hội VI xác định mục tiêu tổng quát trong những năm còn lại của chặng đường đầu tiên là sản xuất đủ tiêu dùng và có tích lũy; bước đầu tạo ra cơ cấu kinh tế hợp lý, đặc biệt chú trọng ba chương trình kinh tế lớn: lương thực – thực phẩm, hàng tiêu dùng và hàng xuất khẩu.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 130"
  },
  {
    id: 7,
    stage: 3,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Văn kiện nào tại Đại hội VII (6/1991) lần đầu tiên khẳng định Đảng Cộng sản Việt Nam lấy chủ nghĩa Mác–Lênin và tư tưởng Hồ Chí Minh làm nền tảng tư tưởng, kim chỉ nam cho hành động?",
    options: [
      "Nghị quyết Hội nghị Trung ương 6 khóa VI (3/1989)",
      "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội (Cương lĩnh năm 1991)",
      "Nghị quyết Hội nghị đại biểu toàn quốc giữa nhiệm kỳ khóa VII (1/1994)",
      "Báo cáo chính trị tại Đại hội đại biểu toàn quốc lần thứ VI (12/1986)"
    ],
    correct: 1,
    hint: "Đại hội VII được gọi là 'Đại hội của trí tuệ – đổi mới, dân chủ – kỷ cương – đoàn kết'.",
    explanation:
      "Tại Đại hội VII (6/1991), lần đầu tiên Đảng giương cao ngọn cờ tư tưởng Hồ Chí Minh và khẳng định trong Cương lĩnh năm 1991: Đảng Cộng sản Việt Nam lấy chủ nghĩa Mác–Lênin và tư tưởng Hồ Chí Minh là nền tảng tư tưởng và kim chỉ nam cho hành động.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 137–138"
  },
  {
    id: 8,
    stage: 3,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Hội nghị đại biểu toàn quốc giữa nhiệm kỳ khóa VII (1/1994) đã chỉ ra bốn nguy cơ lớn nào đối với cách mạng nước ta?",
    options: [
      "Chiến tranh biên giới; thiên tai mất mùa; suy thoái kinh tế thế giới; bùng nổ dân số",
      "Nguy cơ tụt hậu xa hơn về kinh tế; nguy cơ chệch hướng XHCN; nguy cơ tham nhũng và tệ quan liêu; nguy cơ 'diễn biến hòa bình' của các thế lực thù địch",
      "Nguy cơ siêu lạm phát quay trở lại; khủng hoảng năng lượng; mất an ninh lương thực; chia rẽ dân tộc",
      "Nguy cơ lệ thuộc vốn FDI; chảy máu chất xám; ô nhiễm môi trường; già hóa dân số"
    ],
    correct: 1,
    hint: "Bốn nguy cơ này có liên quan mật thiết với nhau, tác động lẫn nhau trong bối cảnh đổi mới và mở cửa.",
    explanation:
      "Hội nghị giữa nhiệm kỳ khóa VII (1/1994) nhận định trước mắt nhân dân ta là những thách thức lớn và cơ hội lớn, chỉ rõ 4 nguy cơ: (1) Tụt hậu xa hơn về kinh tế so với nhiều nước trong khu vực và thế giới; (2) Chệch hướng XHCN; (3) Nạn tham nhũng và tệ quan liêu; (4) 'Diễn biến hòa bình' của các thế lực thù địch.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 141"
  },

  // =========================================================================
  // PHẦN 1.1: LÝ LUẬN (1982 - 1996) - SIÊU KHÓ (7 câu)
  // =========================================================================
  {
    id: 9,
    stage: 1,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Vì sao Hội nghị Bộ Chính trị khóa V (8/1986) với 'Kết luận đối với một số vấn đề thuộc về quan điểm kinh tế' được xem là bước đột phá thứ ba VÀ là bước quyết định cho sự ra đời đường lối đổi mới của Đảng?",
    options: [
      "Vì đã chính thức thay thế hoàn toàn chức danh Tổng Bí thư và bầu Ban Chấp hành Trung ương khóa mới ngay tại Hội nghị",
      "Vì đã tổng hợp quá trình tìm tòi, khắc phục quan điểm cũ trong dự thảo Báo cáo chính trị chuẩn bị trước đó, định hướng lại toàn diện về cơ cấu sản xuất, cải tạo XHCN và cơ chế quản lý để trình Đại hội VI",
      "Vì đã thông qua Luật Đầu tư nước ngoài và Nghị quyết 10 về Khoán 10 ngay trước thềm Đại hội VI",
      "Vì đã tuyên bố chấm dứt hoàn toàn vai trò chủ đạo của kinh tế quốc doanh, chuyển sang tư nhân hóa toàn bộ xí nghiệp"
    ],
    correct: 1,
    hint: "Chú ý chi tiết trong giáo trình về số phận của bản Dự thảo Báo cáo chính trị chuẩn bị trước đó cho Đại hội VI.",
    explanation:
      "Kết luận của Hội nghị Bộ Chính trị khóa V (8/1986) đột phá trên cả 3 trụ cột (cơ cấu sản xuất, cải tạo XHCN nhiều thành phần, cơ chế quản lý kinh tế). Đặc biệt, những quan điểm mới này đã định hướng cho việc soạn thảo Báo cáo chính trị trình Đại hội VI, thay cho bản Dự thảo Báo cáo chính trị được chuẩn bị trước đó vẫn còn giữ lại nhiều quan điểm cũ không phù hợp.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 127–128"
  },
  {
    id: 10,
    stage: 1,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Điểm khác biệt căn bản trong nhận thức về 'cải tạo xã hội chủ nghĩa' giữa Đại hội V (3/1982) và Kết luận Bộ Chính trị khóa V (8/1986) – Đại hội VI (12/1986) là gì?",
    options: [
      "Đại hội V chủ trương xóa bỏ cải tạo XHCN ở miền Bắc, còn Đại hội VI mở rộng cải tạo XHCN ra cả nước trong 5 năm",
      "Đại hội V vẫn chủ trương hoàn thành về cơ bản cải tạo XHCN ở miền Nam trong 5 năm và chưa thấy hết sự cần thiết duy trì kinh tế nhiều thành phần; còn từ 8/1986 và Đại hội VI khẳng định cải tạo XHCN là nhiệm vụ thường xuyên, liên tục gắn với phát triển lực lượng sản xuất và thừa nhận nền kinh tế nhiều thành phần",
      "Đại hội V cho phép tư nhân sở hữu ruộng đất, còn Đại hội VI thu hồi toàn bộ ruộng đất về hợp tác xã cấp cao",
      "Không có sự khác biệt về cải tạo XHCN, chỉ khác nhau về tỷ trọng đầu tư giữa công nghiệp nặng và nông nghiệp"
    ],
    correct: 1,
    hint: "So sánh hạn chế của Đại hội V (tr. 126) với quan điểm mới về cải tạo XHCN tại Kết luận 8/1986 (tr. 128) và Đại hội VI (tr. 130).",
    explanation:
      "Đại hội V (1982) vẫn chủ trương hoàn thành về cơ bản cải tạo XHCN ở miền Nam trong vòng 5 năm và chưa thấy hết sự cần thiết duy trì nền kinh tế nhiều thành phần. Ngược lại, Kết luận BCT (8/1986) và Đại hội VI (12/1986) nhận thức lại: nước ta có cơ cấu kinh tế nhiều thành phần là tất yếu khách quan, cải tạo XHCN không chỉ là thay đổi chế độ sở hữu mà cả chế độ quản lý, phân phối, phải qua bước trung gian và làm thường xuyên với hình thức, bước đi thích hợp.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 126, 128, 130"
  },
  {
    id: 11,
    stage: 2,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Vì sao nói Đại hội VI (12/1986) là Đại hội khởi xướng đường lối đổi mới TOÀN DIỆN, nhưng bản thân Đại hội VI vẫn còn một hạn chế lịch sử được giáo trình chỉ rõ?",
    options: [
      "Khởi xướng đổi mới toàn diện trên kinh tế, xã hội, quốc phòng-an ninh, đối ngoại và đổi mới tư duy/lãnh đạo của Đảng; nhưng hạn chế là chưa đề ra chủ trương phát triển kinh tế nhiều thành phần",
      "Khởi xướng đổi mới toàn diện trên mọi lĩnh vực trọng yếu; nhưng hạn chế của Đại hội VI là chưa tìm ra những giải pháp hiệu quả tháo gỡ tình trạng rối ren trong phân phối lưu thông",
      "Chỉ đổi mới về nông nghiệp mà bỏ qua công nghiệp; hạn chế là chưa xác định được ba chương trình kinh tế lớn",
      "Đã đổi mới hoàn toàn hệ thống chính trị theo mô hình đa nguyên; hạn chế là chưa bình thường hóa quan hệ với Trung Quốc"
    ],
    correct: 1,
    hint: "Xem đánh giá tổng kết về Đại hội VI ở cuối mục Đại hội VI (tr. 131) và bối cảnh dẫn đến Hội nghị Trung ương 2 (4/1987).",
    explanation:
      "Đại hội VI khởi xướng đường lối đổi mới toàn diện (kinh tế, chính sách xã hội, quốc phòng – an ninh, đối ngoại, đổi mới tư duy và sự lãnh đạo của Đảng với phương châm 'dân biết, dân bàn, dân làm, dân kiểm tra'). Tuy nhiên, giáo trình chỉ rõ hạn chế của Đại hội VI là 'chưa tìm ra những giải pháp hiệu quả tháo gỡ tình trạng rối ren trong phân phối lưu thông' — vấn đề mà sau đó Hội nghị TW 2 (4/1987) phải tập trung giải quyết bằng 'bốn giảm'.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 130–132"
  },
  {
    id: 12,
    stage: 2,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Trong tiến trình bổ sung đường lối đổi mới (1986–1996), bước chuyển khái niệm từ 'hệ thống chuyên chính vô sản' sang khái niệm 'hệ thống chính trị' và xác định 6 nguyên tắc chỉ đạo công cuộc đổi mới được chính thức đưa ra tại hội nghị nào?",
    options: [
      "Hội nghị Trung ương 2 khóa VI (4/1987)",
      "Hội nghị Trung ương 6 khóa VI (3/1989)",
      "Hội nghị Trung ương 8 khóa VI (3/1990)",
      "Hội nghị Trung ương 3 khóa VII (6/1992)"
    ],
    correct: 1,
    hint: "Chú ý chú thích (1) ở trang 134 giáo trình và bối cảnh cải tổ ở Liên Xô, Đông Âu năm 1989.",
    explanation:
      "Hội nghị Trung ương 6 khóa VI (3/1989) lần đầu tiên chính thức dùng khái niệm 'hệ thống chính trị' thay cho 'hệ thống chuyên chính vô sản' trước đây, đồng thời xác định 6 nguyên tắc chỉ đạo công cuộc đổi mới (giữ vững mục tiêu XHCN, chủ nghĩa Mác-Lênin, vai trò lãnh đạo của Đảng, dân chủ XHCN...).",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 133–134"
  },
  {
    id: 13,
    stage: 3,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "So sánh bước tiến về nhận thức thể chế Nhà nước tại Hội nghị đại biểu toàn quốc giữa nhiệm kỳ khóa VII (1/1994) và Hội nghị Trung ương 8 khóa VII (1/1995):",
    options: [
      "Hội nghị giữa nhiệm kỳ (1/1994) lần đầu tiên trong văn kiện Đảng khẳng định xây dựng 'Nhà nước pháp quyền Việt Nam của nhân dân, do nhân dân, vì nhân dân'; đến HNTW 8 (1/1995) cụ thể hóa chủ trương đó và cải cách một bước nền hành chính nhà nước",
      "Hội nghị giữa nhiệm kỳ (1/1994) chỉ bàn về kinh tế đối ngoại, còn khái niệm Nhà nước pháp quyền lần đầu tiên xuất hiện tại Đại hội VIII (1996)",
      "Cả hai hội nghị đều khẳng định phân chia tam quyền phân lập đối lập nhau giữa lập pháp, hành pháp và tư pháp",
      "Hội nghị giữa nhiệm kỳ (1/1994) chủ trương xóa bỏ cơ chế thị trường để quay lại hành chính bao cấp nhằm chống tham nhũng"
    ],
    correct: 0,
    hint: "Lưu ý cụm từ 'Lần đầu tiên trong Văn kiện Hội nghị giữa nhiệm kỳ của Đảng khẳng định...' ở trang 142.",
    explanation:
      "Lần đầu tiên trong Văn kiện Hội nghị giữa nhiệm kỳ khóa VII (1/1994) khẳng định xây dựng Nhà nước pháp quyền Việt Nam của nhân dân, do nhân dân, vì nhân dân. HNTW 8 (1/1995) cụ thể hóa: quyền lực nhà nước là thống nhất, có sự phân công và phối hợp chặt chẽ giữa ba quyền lập pháp, hành pháp, tư pháp, kết hợp cải cách một bước nền hành chính nhà nước.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 142"
  },
  {
    id: 14,
    stage: 3,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Sự phát triển của tư duy kinh tế từ Đại hội VI (1986) đến Đại hội VII (1991) thể hiện rõ nhất qua sự chuyển dịch công thức mô hình kinh tế nào?",
    options: [
      "Từ 'kinh tế kế hoạch hóa tập trung' sang 'kinh tế tư bản nhà nước'",
      "Từ chủ trương 'phát triển kinh tế nhiều thành phần, kết hợp kế hoạch với thị trường' (ĐH VI) tiến tới xác lập mô hình 'nền kinh tế hàng hóa nhiều thành phần, vận động theo cơ chế thị trường có sự quản lý của Nhà nước, theo định hướng xã hội chủ nghĩa' (ĐH VII)",
      "Từ 'kinh tế hàng hóa nhiều thành phần' (ĐH VI) thu hẹp về 'kinh tế quốc doanh và tập thể' (ĐH VII)",
      "Từ 'kinh tế thị trường định hướng XHCN' (ĐH VI) sang 'kinh tế tự cung tự cấp' (ĐH VII)"
    ],
    correct: 1,
    hint: "Đại hội VI chưa dùng trọn vẹn cụm từ 'cơ chế thị trường ... theo định hướng XHCN' như Cương lĩnh và Chiến lược tại Đại hội VII.",
    explanation:
      "Đại hội VI (1986) đặt nền móng phát triển kinh tế nhiều thành phần, xóa bỏ bao cấp và kết hợp kế hoạch với thị trường. Đến Đại hội VII (1991), Cương lĩnh 1991 và Chiến lược đến năm 2000 đã nâng tầm lý luận thành mô hình hoàn chỉnh hơn: 'nền kinh tế hàng hóa nhiều thành phần, vận động theo cơ chế thị trường có sự quản lý của Nhà nước, theo định hướng xã hội chủ nghĩa'.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 130, 136–137"
  },
  {
    id: 15,
    stage: 3,
    section: "ly_luan",
    sectionLabel: "1.1. Lý luận (1982–1996)",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Khi tổng kết 10 năm đổi mới (1986–1996) tại Đại hội VIII (6/1996), Đảng ta đưa ra đánh giá mang tính bước ngoặt lịch sử nào về tình trạng đất nước?",
    options: [
      "Nước ta đã hoàn thành toàn bộ thời kỳ quá độ lên chủ nghĩa xã hội và trở thành nước công nghiệp phát triển",
      "Nước ta đã ra khỏi khủng hoảng kinh tế – xã hội (nhưng một số mặt còn chưa vững chắc); nhiệm vụ chặng đường đầu đã cơ bản hoàn thành, cho phép chuyển sang thời kỳ mới đẩy mạnh công nghiệp hóa, hiện đại hóa",
      "Nước ta vẫn chưa thoát khỏi khủng hoảng kinh tế – xã hội nên phải tiếp tục kéo dài chặng đường đầu tiên thêm 10 năm nữa",
      "Bổ sung đặc trưng mục tiêu mới là 'Dân giàu, nước mạnh, dân chủ, công bằng, văn minh' (có thêm chữ 'dân chủ' ngay từ năm 1996)"
    ],
    correct: 1,
    hint: "Chú ý: chữ 'dân chủ' được bổ sung ở Đại hội X/XI sau này; ở Đại hội VIII (1996) đặc trưng tổng quát là 'Dân giàu, nước mạnh, xã hội công bằng, văn minh'.",
    explanation:
      "Đại hội VIII (28/6–1/7/1996) tổng kết 10 năm đổi mới: Nước ta đã ra khỏi khủng hoảng kinh tế – xã hội, nhưng một số mặt còn chưa vững chắc; nhiệm vụ chặng đường đầu của thời kỳ quá độ (chuẩn bị tiền đề cho CNH) đã cơ bản hoàn thành, cho phép chuyển sang thời kỳ đẩy mạnh CNH, HĐH đất nước. Báo cáo chính trị ĐH VIII bổ sung đặc trưng tổng quát: 'Dân giàu, nước mạnh, xã hội công bằng, văn minh'.",
    source: "Giáo trình Lịch sử Đảng Cộng sản Việt Nam (2019), tr. 143"
  },

  // =========================================================================
  // PHẦN 1.2: THỰC TIỄN QUỐC GIA & SỐ LIỆU (1986 - 1996) - KHÓ THƯỜNG (4 câu)
  // =========================================================================
  {
    id: 16,
    stage: 2,
    section: "thuc_tien",
    sectionLabel: "1.2. Thực tiễn & Số liệu",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Theo Giáo trình Lịch sử Đảng Cộng sản Việt Nam và số liệu Tổng cục Thống kê (GSO), tỷ lệ lạm phát của Việt Nam từ mức đỉnh năm 1986 đến năm 1995 đã biến chuyển như thế nào?",
    options: [
      "Từ 300% (1986) giảm xuống còn 67,1% (1995)",
      "Từ 774,7% (1986) giảm xuống còn 67,1% (1991) và còn 12,7% (1995)",
      "Từ 774,7% (1986) giảm xuống còn 12,7% (1991) và còn 2,5% (1995)",
      "Từ 500% (1986) tăng lên 774,7% (1991) rồi giảm xuống 12,7% (1995)"
    ],
    correct: 1,
    hint: "Năm 1985 là 300%, năm 1986 lập đỉnh siêu lạm phát gần 800%, đến cuối kế hoạch 1991–1995 xuống mức hơn 12%.",
    explanation:
      "Lạm phát tăng từ 300% năm 1985 lên đỉnh điểm 774,7% năm 1986; sau các biện pháp kiềm chế lạm phát, đến năm 1991 giảm còn 67,1% và kết thúc kế hoạch 5 năm 1991–1995 giảm xuống còn 12,7% năm 1995.",
    source: "Giáo trình LSĐCSVN (2019), tr. 129, 133, 139; Tổng cục Thống kê (GSO)"
  },
  {
    id: 17,
    stage: 3,
    section: "thuc_tien",
    sectionLabel: "1.2. Thực tiễn & Số liệu",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Trong kế hoạch 5 năm 1991–1995, tốc độ tăng trưởng GDP bình quân của Việt Nam đạt bao nhiêu so với mục tiêu kế hoạch đề ra?",
    options: [
      "Đạt 4,0%/năm (thấp hơn kế hoạch 5,5–6,5%)",
      "Đạt 8,2%/năm (vượt mức kế hoạch 5,5–6,5%)",
      "Đạt 6,0%/năm (đúng bằng mức kế hoạch đề ra)",
      "Đạt 10,5%/năm (vượt kế hoạch 8,2%)"
    ],
    correct: 1,
    hint: "Đây là giai đoạn tăng trưởng bứt phá, bắt đầu có tích lũy từ nội bộ nền kinh tế.",
    explanation:
      "Sau 5 năm 1991–1995, nhiều mục tiêu chủ yếu đã hoàn thành vượt mức: tăng trưởng GDP bình quân đạt 8,2%/năm (trong khi kế hoạch đề ra là 5,5–6,5%/năm), đồng thời đã bắt đầu có tích lũy từ nội bộ nền kinh tế.",
    source: "Giáo trình LSĐCSVN (2019), tr. 139; Tổng cục Thống kê (GSO)"
  },
  {
    id: 18,
    stage: 2,
    section: "thuc_tien",
    sectionLabel: "1.2. Thực tiễn & Số liệu",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Bước ngoặt lịch sử trên mặt trận lương thực sau Nghị quyết 10 (Khoán 10, 4/1988) được thể hiện qua mốc số liệu nào giữa năm 1988 và năm 1989?",
    options: [
      "Năm 1988 còn phải nhập hơn 45 vạn tấn gạo (450.000 tấn), đến năm 1989 đã đáp ứng đủ nhu cầu, có dự trữ và chính thức xuất khẩu gạo",
      "Năm 1988 đã xuất khẩu 1,4 triệu tấn gạo, đến năm 1989 tăng lên 5 triệu tấn",
      "Năm 1988 xóa bỏ tem phiếu, đến năm 1995 mới bắt đầu xuất khẩu được những tấn gạo đầu tiên",
      "Sản lượng lương thực bình quân năm 1989 giảm nhẹ nhưng vẫn đủ ăn nhờ nhập khẩu viện trợ"
    ],
    correct: 0,
    hint: "Năm 1988 nhiều nơi từ miền Trung trở ra còn thiếu đói giáp hạt, nhưng chỉ 1 năm sau tình thế đảo ngược hoàn toàn.",
    explanation:
      "Năm 1988 Việt Nam còn phải nhập hơn 45 vạn tấn gạo (giáo trình tr. 133). Nhờ Khoán 10 (4/1988), ngay từ năm 1989 Việt Nam đã đáp ứng đủ nhu cầu trong nước, có dự trữ và xuất khẩu khoảng 1,37–1,4 triệu tấn gạo (số liệu GSO/VFA), chấm dứt tình trạng thiếu đói triền miên.",
    source: "Giáo trình LSĐCSVN (2019), tr. 133; Tổng cục Thống kê (GSO) & VFA"
  },
  {
    id: 19,
    stage: 3,
    section: "thuc_tien",
    sectionLabel: "1.2. Thực tiễn & Số liệu",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Hai sự kiện đối ngoại lịch sử nào diễn ra trong tháng 7/1995 đánh dấu Việt Nam chính thức phá thế bị bao vây, cô lập và hội nhập khu vực, quốc tế?",
    options: [
      "Bình thường hóa quan hệ với Trung Quốc (11/7/1995) và gia nhập WTO (28/7/1995)",
      "Thiết lập quan hệ ngoại giao Việt Nam – Hoa Kỳ (11/7/1995) và trở thành thành viên đầy đủ của ASEAN (28/7/1995)",
      "Ký Hiệp định Thương mại Việt – Mỹ (11/7/1995) và gia nhập APEC (28/7/1995)",
      "Phê chuẩn Công ước Luật Biển 1982 (11/7/1995) và gia nhập Liên hợp quốc (28/7/1995)"
    ],
    correct: 1,
    hint: "Trung Quốc đã bình thường hóa từ 11/1991; tháng 7/1995 là hai dấu mốc với Mỹ và Đông Nam Á.",
    explanation:
      "Tháng 7/1995 ghi nhận hai mốc son đối ngoại: ngày 11/7/1995 thiết lập quan hệ ngoại giao Việt Nam – Hoa Kỳ và ngày 28/7/1995 Việt Nam trở thành thành viên đầy đủ của Hiệp hội các quốc gia Đông Nam Á (ASEAN). Đến cuối năm 1995, Việt Nam có quan hệ ngoại giao với 160 nước và buôn bán với trên 100 nước.",
    source: "Giáo trình LSĐCSVN (2019), tr. 140"
  },

  // =========================================================================
  // PHẦN 1.2: THỰC TIỄN QUỐC GIA & SỐ LIỆU (1986 - 1996) - SIÊU KHÓ (4 câu)
  // =========================================================================
  {
    id: 20,
    stage: 2,
    section: "thuc_tien",
    sectionLabel: "1.2. Thực tiễn & Số liệu",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Đặt các số liệu lạm phát và tăng trưởng kinh tế giai đoạn 1985–1995 cạnh nhau, nhận định nào sau đây phản ánh CHÍNH XÁC mối quan hệ giữa kiểm soát lạm phát và quá trình thoát khủng hoảng?",
    options: [
      "Lạm phát chỉ giảm khi Việt Nam quay lại áp dụng tem phiếu năm 1988, khiến mức lạm phát 1988 giảm ngay xuống dưới 20%",
      "Lạm phát năm 1988 vẫn ở mức siêu lạm phát (393,3%) nhưng giảm mạnh xuống 67,4% (1990) – 67,1% (1991) sau khi xóa bỏ tem phiếu cuối 1988 và áp dụng đồng bộ Khoán 10, lãi suất dương thực tế; từ nền tảng ổn định vĩ mô đó, GDP 1991–1995 mới bứt phá đạt 8,2%/năm và lạm phát về 12,7% (1995)",
      "Lạm phát tăng liên tục từ 1986 đến 1991 (đỉnh 774,7% vào năm 1991), rồi mới giảm đột ngột năm 1995 nhờ gia nhập ASEAN",
      "Giai đoạn 1986–1990 GDP đã đạt trên 8,2%/năm bất chấp siêu lạm phát 774,7%"
    ],
    correct: 1,
    hint: "Đối chiếu chuỗi mốc: 1985 (300%) -> 1986 (774,7%) -> 1988 (393,3%) -> 1990 (67,4%) -> 1991 (67,1%) -> 1995 (12,7%).",
    explanation:
      "Chuỗi số liệu thực chứng cho thấy: ngay cả năm 1988 lạm phát vẫn rất cao (393,3%, tr. 136). Chỉ khi các cải cách cơ bản phát huy tác dụng (xóa tem phiếu cuối 1988, Khoán 10, Luật Đầu tư nước ngoài 1988, điều chỉnh lãi suất dương), lạm phát mới hạ xuống 67,4% (1990) và 67,1% (1991). Ổn định vĩ mô cuối thập niên 1980 chính là bệ phóng để GDP 1991–1995 đạt bình quân 8,2%/năm và lạm phát còn 12,7% (1995).",
    source: "Giáo trình LSĐCSVN (2019), tr. 129, 133, 136, 139; GSO"
  },
  {
    id: 21,
    stage: 3,
    section: "thuc_tien",
    sectionLabel: "1.2. Thực tiễn & Số liệu",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Theo số liệu Tổng cục Thống kê (GSO) và Hiệp hội Lương thực Việt Nam (VFA), quy mô xuất khẩu hàng hóa nói chung và xuất khẩu gạo nói riêng từ năm 1986 đến năm 1995 đã thay đổi như thế nào?",
    options: [
      "Tổng kim ngạch xuất khẩu tăng từ ~789 triệu USD (1986) lên hơn 5,4 tỷ USD (1995); xuất khẩu gạo từ 0 tấn (phải nhập khẩu) lên 1,37–1,4 triệu tấn (1989) và đạt ~2,02 triệu tấn (1995)",
      "Tổng kim ngạch xuất khẩu tăng từ 5,4 tỷ USD (1986) lên 20 tỷ USD (1995); xuất khẩu gạo giữ nguyên ở mức 500.000 tấn/năm",
      "Tổng kim ngạch xuất khẩu năm 1986 đạt hơn 2 tỷ USD nhờ xuất khẩu dầu thô; đến năm 1995 giảm còn 789 triệu USD do mất thị trường Đông Âu",
      "Việt Nam chỉ xuất khẩu gạo năm 1989 rồi ngừng xuất khẩu hoàn toàn đến năm 1996 để dự trữ"
    ],
    correct: 0,
    hint: "Nhớ mốc 789 triệu USD (1986) -> >5,4 tỷ USD (1995) và sản lượng gạo xuất khẩu tăng từ 0 lên ~1,37–1,4 triệu tấn (1989) -> ~2,02 triệu tấn (1995).",
    explanation:
      "Theo GSO và VFA, khi kinh tế đối ngoại được khơi thông cùng Luật Đầu tư nước ngoài (1988) và chính sách mở cửa, tổng kim ngạch xuất khẩu tăng gần 7 lần từ khoảng 789 triệu USD (1986) lên hơn 5,4 tỷ USD (1995). Riêng gạo: từ chỗ phải nhập khẩu, năm 1989 xuất khẩu 1,37–1,4 triệu tấn (~310 triệu USD) và năm 1995 đạt khoảng 2,02 triệu tấn (~538,8 triệu USD).",
    source: "Tổng cục Thống kê (GSO) & Hiệp hội Lương thực Việt Nam (VFA)"
  },
  {
    id: 22,
    stage: 1,
    section: "thuc_tien",
    sectionLabel: "1.2. Thực tiễn & Số liệu",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Nhìn vào số liệu thương mại và sản lượng lương thực trước Đổi mới (1975–1985) trong giáo trình, con số nào phản ánh rõ nhất sự mất cân đối nghiêm trọng của cơ chế bao cấp trước khi đổi mới?",
    options: [
      "Giai đoạn 1975–1981 nhập khẩu tăng gấp 4–5 lần xuất khẩu; sản lượng lương thực bình quân 1976–1980 chỉ đạt 13,4 triệu tấn/năm (tăng lên 17 triệu tấn/năm thời kỳ 1981–1985 nhờ Chỉ thị 100)",
      "Giai đoạn 1976–1980 xuất khẩu tăng gấp 4–5 lần nhập khẩu nhưng bị ứ đọng không tiêu thụ được",
      "Sản lượng lương thực bình quân 1976–1980 đạt 24,5 triệu tấn/năm nhưng vẫn thiếu đói do xuất khẩu hết",
      "Công nghiệp địa phương giai đoạn 1981–1985 giảm 7,5% so với kế hoạch do Quyết định 25-CP"
    ],
    correct: 0,
    hint: "Xem lại số liệu tổng kết 5 năm 1975–1981 ở trang 124 và kết quả bước đầu của Chỉ thị 100 ở trang 122.",
    explanation:
      "Giáo trình chỉ rõ: sau 5 năm 1975–1981, lưu thông phân phối rối ren, giá cả tăng vọt, nhập khẩu tăng gấp 4–5 lần xuất khẩu (tr. 124). Trước đó, sản lượng lương thực bình quân 1976–1980 chỉ đạt 13,4 triệu tấn/năm; nhờ Chỉ thị 100-CT/TW (1/1981), sản lượng bình quân 1981–1985 tăng lên 17 triệu tấn/năm (tr. 122), còn công nghiệp địa phương vượt kế hoạch 7,5% nhờ QĐ 25-CP, 26-CP.",
    source: "Giáo trình LSĐCSVN (2019), tr. 122, 124"
  },
  {
    id: 23,
    stage: 2,
    section: "thuc_tien",
    sectionLabel: "1.2. Thực tiễn & Số liệu",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Bối cảnh quốc tế giai đoạn 1989–1991 đặt ra thử thách thực tiễn cực kỳ khắc nghiệt nào cho Việt Nam khi vừa bắt đầu thoát khỏi nạn đói?",
    options: [
      "Liên Xô và các nước XHCN Đông Âu khủng hoảng toàn diện và sụp đổ (12/1991) làm nguồn viện trợ và quan hệ kinh tế truyền thống bị thu hẹp nhanh; cùng lúc Mỹ vẫn bao vây cấm vận đến trước 1994–1995",
      "Liên Xô tăng gấp đôi viện trợ không hoàn lại cho Việt Nam nhưng yêu cầu Việt Nam ngừng xuất khẩu gạo",
      "ASEAN ngay lập tức kết nạp Việt Nam vào năm 1989 nhưng Trung Quốc cắt đứt quan hệ ngoại giao năm 1991",
      "Việt Nam hoàn toàn không bị ảnh hưởng bởi sự sụp đổ của Đông Âu vì 90% ngoại thương lúc đó đã là với Hoa Kỳ"
    ],
    correct: 0,
    hint: "Xem tác động của sự sụp đổ ở Liên Xô – Đông Âu (12/1991) kết hợp với thế bao vây cấm vận ở trang 131–132.",
    explanation:
      "Khi Liên Xô và các nước XHCN Đông Âu rơi vào khủng hoảng và sụp đổ hoàn toàn (12/1991), nguồn viện trợ và quan hệ kinh tế với Việt Nam bị thu hẹp đột ngột, trong khi Mỹ và các thế lực thù địch tiếp tục bao vây, cấm vận. Đây chính là phép thử sinh tử buộc Việt Nam phải đa phương hóa, đa dạng hóa đối ngoại từ năm 1990 ('thêm bạn, bớt thù') và phát huy nội lực.",
    source: "Giáo trình LSĐCSVN (2019), tr. 131–132, 135"
  },

  // =========================================================================
  // PHẦN 1.3: BÀI HỌC (XÃ HỘI - QUẢN TRỊ QUỐC GIA - CÁ NHÂN) - KHÓ THƯỜNG (3 câu)
  // =========================================================================
  {
    id: 24,
    stage: 2,
    section: "bai_hoc",
    sectionLabel: "1.3. Bài học lịch sử & Vận dụng",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Bài học quản trị quốc gia đầu tiên được Đại hội VI (12/1986) đúc kết và trở thành kim chỉ nam cho mọi chính sách xã hội là gì?",
    options: [
      "Ưu tiên phát triển công nghiệp nặng bằng mọi giá để rút ngắn thời gian",
      "Trong toàn bộ hoạt động của mình, Đảng phải quán triệt tư tưởng 'lấy dân làm gốc'",
      "Tăng cường kiểm soát hành chính tuyệt đối đối với mọi hoạt động giao lưu hàng hóa",
      "Phụ thuộc vào nguồn vốn viện trợ bên ngoài để ổn định đời sống nhân dân"
    ],
    correct: 1,
    hint: "Đây là bài học số một trong 4 bài học quý báu của Đại hội VI (tr. 130).",
    explanation:
      "Đại hội VI rút ra 4 bài học quý báu, trong đó bài học đầu tiên là quán triệt tư tưởng 'lấy dân làm gốc', xây dựng và phát huy quyền làm chủ của nhân dân lao động ('dân biết, dân bàn, dân làm, dân kiểm tra'). Chính sáng kiến từ thực tiễn của nhân dân ('khoán chui', 'xé rào') là nguồn gốc của các đột phá chính sách.",
    source: "Giáo trình LSĐCSVN (2019), tr. 130–131"
  },
  {
    id: 25,
    stage: 1,
    section: "bai_hoc",
    sectionLabel: "1.3. Bài học lịch sử & Vận dụng",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Từ bài học số 2 của Đại hội VI ('xuất phát từ thực tế, tôn trọng và hành động theo quy luật khách quan'), bài học quan trọng nhất đối với người làm công tác quản trị và mỗi cá nhân là gì?",
    options: [
      "Chỉ cần có quyết tâm chính trị cao thì có thể bỏ qua các quy luật kinh tế khách quan",
      "Không duy ý chí, nóng vội chạy theo nguyện vọng chủ quan; mọi quyết sách và lựa chọn cá nhân phải dựa trên dữ liệu thực tiễn và quy luật vận động khách quan",
      "Luôn giữ nguyên mô hình cũ để tránh mọi rủi ro khi đổi mới",
      "Chờ đợi hoàn cảnh bên ngoài thay đổi hoàn toàn rồi mới hành động"
    ],
    correct: 1,
    hint: "Liên hệ nguyên nhân thất bại của các chỉ tiêu nóng vội (1976–1980) và sai lầm tổng điều chỉnh giá–lương–tiền (1985).",
    explanation:
      "Thất bại của mô hình kế hoạch hóa tập trung quá mức và cú sốc đổi tiền 1985 cho thấy: ý chí chủ quan không thể thay thế quy luật khách quan (quy luật giá trị, cung – cầu, quan hệ hàng hóa – tiền tệ). Trong quản trị quốc gia lẫn phát triển cá nhân, dám nhìn thẳng sự thật và hành động theo quy luật thực tiễn là điều kiện tiên quyết để thành công.",
    source: "Giáo trình LSĐCSVN (2019), tr. 130 & Tổng hợp bài học"
  },
  {
    id: 26,
    stage: 3,
    section: "bai_hoc",
    sectionLabel: "1.3. Bài học lịch sử & Vận dụng",
    difficulty: "hard",
    difficultyLabel: "Khó thường",
    question:
      "Trong 6 bài học chủ yếu qua 10 năm đổi mới (1986–1996) tại Đại hội VIII, mối quan hệ giữa đổi mới kinh tế và đổi mới chính trị được xác định như thế nào?",
    options: [
      "Đổi mới chính trị trước, sau đó mới từng bước đổi mới kinh tế",
      "Kết hợp chặt chẽ ngay từ đầu đổi mới kinh tế với đổi mới chính trị; lấy đổi mới kinh tế làm trọng tâm, đồng thời từng bước đổi mới chính trị",
      "Chỉ đổi mới kinh tế, giữ nguyên hoàn toàn bộ máy hành chính và hệ thống pháp luật cũ",
      "Tách rời hoàn toàn đổi mới kinh tế khỏi sự lãnh đạo của Đảng và quản lý của Nhà nước"
    ],
    correct: 1,
    hint: "Đây là bài học thứ hai trong 6 bài học tổng kết 10 năm đổi mới tại Đại hội VIII (tr. 143).",
    explanation:
      "Bài học thứ hai của Đại hội VIII (1996) khẳng định: kết hợp chặt chẽ ngay từ đầu đổi mới kinh tế với đổi mới chính trị; lấy đổi mới kinh tế làm trọng tâm, đồng thời từng bước đổi mới chính trị. Cách tiếp cận này giúp Việt Nam giữ vững ổn định chính trị – xã hội trong khi chuyển đổi kinh tế thành công, tránh rơi vào khủng hoảng đổ vỡ như Liên Xô và Đông Âu.",
    source: "Giáo trình LSĐCSVN (2019), tr. 143"
  },

  // =========================================================================
  // PHẦN 1.3: BÀI HỌC (XÃ HỘI - QUẢN TRỊ QUỐC GIA - CÁ NHÂN) - SIÊU KHÓ (4 câu)
  // =========================================================================
  {
    id: 27,
    stage: 1,
    section: "bai_hoc",
    sectionLabel: "1.3. Bài học lịch sử & Vận dụng",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Nếu đối chiếu thất bại của cuộc tổng điều chỉnh giá – lương – tiền (1985) với thành công của gói cải cách 1987–1989 (HNTW 2/1987, QĐ 217, Khoán 10, xóa tem phiếu), đâu là bài học sâu sắc nhất về QUẢN TRỊ QUỐC GIA?",
    options: [
      "Cải cách giá cả chỉ cần mệnh lệnh hành chính thật mạnh là đủ, không cần tăng cung hàng hóa hay giảm bội chi ngân sách",
      "Một chủ trương đúng về hướng đi (hạch toán kinh doanh) vẫn có thể gây khủng hoảng trầm trọng nếu cải cách thiếu tính đồng bộ, nóng vội về thời điểm và thiếu nền tảng vĩ mô (tài khóa, tiền tệ, nguồn cung hàng hóa và quyền tự chủ cơ sở)",
      "Muốn chống lạm phát thì phải đóng cửa biên giới và cấm hoàn toàn thị trường tự do",
      "Cải cách nông nghiệp không có vai trò gì trong việc kiềm chế lạm phát"
    ],
    correct: 1,
    hint: "So sánh cách làm năm 1985 (đổi tiền vội vàng khi chưa đủ điều kiện) với năm 1987–1989 (bốn giảm + mở lưu thông + Khoán 10 giải phóng nguồn cung + trao tự chủ doanh nghiệp).",
    explanation:
      "Năm 1985, mục tiêu xóa bao cấp là đúng nhưng thực hiện đơn lẻ, nóng vội (đổi tiền, tăng lương bằng tiền in thêm khi thiếu hàng hóa và thâm hụt ngân sách lớn) dẫn tới siêu lạm phát 774,7%. Ngược lại, giai đoạn 1987–1989 kết hợp đồng bộ: siết kỷ luật tài khóa ('bốn giảm'), giải phóng lưu thông (bỏ trạm kiểm soát), giải phóng sức sản xuất (Khoán 10, QĐ 217) và mở cửa (Luật Đầu tư nước ngoài). Bài học quản trị là: cải cách thể chế phải đồng bộ, có lộ trình và giải phóng nguồn cung thực chất.",
    source: "Tổng hợp phân tích từ Giáo trình LSĐCSVN (2019), tr. 127, 132–133"
  },
  {
    id: 28,
    stage: 1,
    section: "bai_hoc",
    sectionLabel: "1.3. Bài học lịch sử & Vận dụng",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Quá trình đi từ 'khoán chui', 'xé rào' ở cơ sở (cuối thập niên 1970) đến Chỉ thị 100 (1981) và Khoán 10 (1988) gợi mở bài học gì về mối quan hệ giữa XÃ HỘI (người dân) và QUẢN TRỊ NHÀ NƯỚC?",
    options: [
      "Nhà nước nên xử phạt thật nặng mọi sáng kiến tự phát ở cơ sở vì làm sai quy định hiện hành",
      "Thể chế quản trị hiệu quả không chỉ ban hành từ trên xuống mà phải biết lắng nghe, tổng kết thực tiễn sống động từ cơ sở, kịp thời thể chế hóa những sáng kiến hợp quy luật và lợi ích chính đáng của nhân dân thành chính sách quốc gia",
      "Người dân tự làm kinh tế thì không cần bất kỳ khuôn khổ pháp luật hay chính sách vĩ mô nào của Nhà nước",
      "Chỉ có các chuyên gia nước ngoài mới có thể đề xuất mô hình khoán sản phẩm"
    ],
    correct: 1,
    hint: "Giáo trình tr. 129 viết: 'phản ánh sự phát triển nhận thức từ quá trình khảo nghiệm, tổng kết thực tiễn, từ sáng kiến và nguyện vọng lợi ích của nhân dân'.",
    explanation:
      "Những bước đột phá đổi mới (8/1979, Chỉ thị 100, QĐ 25-CP, Khoán 10) đều bắt nguồn từ thực tiễn vượt rào hợp quy luật của nông dân và xí nghiệp cơ sở (Vĩnh Phúc, Hải Phòng, TP.HCM, Long An...). Bài học xã hội – quản trị là: chính sách công chỉ có sức sống khi xuất phát từ lợi ích chính đáng của người dân, biết thử nghiệm (pilot), tổng kết thực tiễn và thể chế hóa kịp thời.",
    source: "Giáo trình LSĐCSVN (2019), tr. 122, 129"
  },
  {
    id: 29,
    stage: 3,
    section: "bai_hoc",
    sectionLabel: "1.3. Bài học lịch sử & Vận dụng",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Bốn nguy cơ được Hội nghị giữa nhiệm kỳ khóa VII (1/1994) chỉ ra (tụt hậu kinh tế, chệch hướng, tham nhũng – quan liêu, 'diễn biến hòa bình') mang lại bài học cảnh tỉnh nào cho quản trị quốc gia và trách nhiệm cá nhân trong bối cảnh hội nhập?",
    options: [
      "Khi đất nước đã có tăng trưởng GDP cao (8,2%) thì mọi nguy cơ tự động biến mất, không cần chỉnh đốn bộ máy",
      "Thành tựu kinh tế không tự động đảm bảo sự bền vững; tụt hậu kinh tế và tham nhũng – quan liêu là 'nội xâm' làm xói mòn niềm tin xã hội, đòi hỏi song hành cải cách Nhà nước pháp quyền với tu dưỡng đạo đức, liêm chính và năng lực cạnh tranh của mỗi cá nhân",
      "Để tránh nguy cơ tụt hậu và chệch hướng, cách tốt nhất là ngừng hội nhập ASEAN và hạn chế đầu tư nước ngoài",
      "Chống tham nhũng là việc riêng của cơ quan công an, không liên quan đến cải cách hành chính hay dân chủ cơ sở"
    ],
    correct: 1,
    hint: "Nhớ nhận định của HNTW giữa nhiệm kỳ (1994): 'Các nguy cơ đó có liên quan mật thiết với nhau, tác động lẫn nhau' và ngay sau đó Đảng thúc đẩy xây dựng Nhà nước pháp quyền & cải cách hành chính.",
    explanation:
      "Bốn nguy cơ liên kết chặt chẽ: tham nhũng và quan liêu làm suy yếu bộ máy, kéo tụt tăng trưởng (tụt hậu kinh tế), làm mất lòng dân và tạo kẽ hở cho bất ổn. Vì vậy, bài học quản trị quốc gia là phải xây dựng Nhà nước pháp quyền, cải cách hành chính, minh bạch hóa; còn bài học cá nhân là không ngừng nâng cao tri thức (tránh tụt hậu) và giữ vững liêm chính, trách nhiệm công dân.",
    source: "Giáo trình LSĐCSVN (2019), tr. 141–142 & Tổng hợp bài học"
  },
  {
    id: 30,
    stage: 2,
    section: "bai_hoc",
    sectionLabel: "1.3. Bài học lịch sử & Vận dụng",
    difficulty: "super_hard",
    difficultyLabel: "Siêu khó",
    question:
      "Đối với sinh viên và thế hệ trẻ ngày nay, tinh thần cốt lõi của Đại hội VI ('nhìn thẳng vào sự thật, đánh giá đúng sự thật, nói rõ sự thật') cùng bài học tự cường từ giai đoạn 1986–1996 có ý nghĩa thực tiễn gì nhất?",
    options: [
      "Chỉ cần học thuộc lòng các con số lịch sử mà không cần đối chiếu với thực tiễn phát triển hiện nay",
      "Rèn luyện tư duy phản biện trung thực, dám nhận diện điểm yếu của bản thân để tự đổi mới; đồng thời kết hợp phát huy nội lực cá nhân với chủ động hội nhập quốc tế ('kết hợp sức mạnh dân tộc với sức mạnh thời đại')",
      "Tránh mọi sự thay đổi vì đổi mới luôn tiềm ẩn rủi ro như năm 1985",
      "Chỉ tập trung làm giàu cho bản thân mà không cần quan tâm đến kỷ cương pháp luật hay trách nhiệm xã hội"
    ],
    correct: 1,
    hint: "Kết nối tinh thần tự phê bình dũng cảm của Đại hội VI với quan điểm phát huy nguồn lực con người ở Chiến lược 1991–2000 và Đại hội VIII.",
    explanation:
      "Bước ngoặt Đổi mới bắt đầu từ bản lĩnh tự soi, tự sửa: dám từ bỏ tư duy cũ lỗi thời khi thực tiễn chứng minh nó không còn phù hợp. Với cá nhân trong thời đại số và hội nhập, đó là bản lĩnh đối diện sự thật, tư duy khoa học, tinh thần tự chủ – tự cường ('nội lực là chính') kết hợp với mở rộng hợp tác và học hỏi tinh hoa thế giới.",
    source: "Giáo trình LSĐCSVN (2019), tr. 130, 137, 143 & Tổng hợp bài học"
  },
  // Bộ 50 câu mới từ tệp do người chơi cung cấp (ID 31–80).
  {
    "id": 31,
    "stage": 1,
    "section": "phan_v",
    "sectionLabel": "Đại hội V và những bước đột phá đổi mới (1982–1986)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Điểm hạn chế căn bản trong nhận thức và chỉ đạo thực hiện công nghiệp hóa được thể hiện ở giai đoạn trước đổi mới là gì?",
    "options": [
      "Quá chú trọng mở rộng kinh tế tư nhân, xem nhẹ vai trò của kinh tế nhà nước.",
      "Chưa xuất phát đầy đủ từ điều kiện thực tế, còn nóng vội trong xác định mục tiêu và bước đi.",
      "Quá chú trọng phát triển nông nghiệp, chưa quan tâm đến công nghiệp nặng.",
      "Quá phụ thuộc vào thị trường quốc tế, chưa xây dựng được nền kinh tế độc lập."
    ],
    "correct": 1,
    "hint": "Ôn lại phần đại hội v và những bước đột phá đổi mới (1982–1986) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là B: Chưa xuất phát đầy đủ từ điều kiện thực tế, còn nóng vội trong xác định mục tiêu và bước đi.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 1."
  },
  {
    "id": 32,
    "stage": 1,
    "section": "phan_v",
    "sectionLabel": "Đại hội V và những bước đột phá đổi mới (1982–1986)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao Đại hội V (1982) chưa thể tạo ra bước chuyển căn bản trong cơ chế quản lý kinh tế?",
    "options": [
      "Vì Đại hội chưa xác định công nghiệp hóa là nhiệm vụ trung tâm của thời kỳ quá độ.",
      "Vì Đại hội chủ trương xóa bỏ hoàn toàn cơ chế kế hoạch hóa tập trung.",
      "Vì Đại hội chưa đặt vấn đề phát triển kinh tế nhiều thành phần.",
      "Vì những điều chỉnh còn nằm trong khuôn khổ cơ chế cũ, chưa thay đổi căn bản phương thức quản lý."
    ],
    "correct": 3,
    "hint": "Ôn lại phần đại hội v và những bước đột phá đổi mới (1982–1986) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là D: Vì những điều chỉnh còn nằm trong khuôn khổ cơ chế cũ, chưa thay đổi căn bản phương thức quản lý.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 2."
  },
  {
    "id": 33,
    "stage": 1,
    "section": "phan_v",
    "sectionLabel": "Đại hội V và những bước đột phá đổi mới (1982–1986)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Ý nghĩa quan trọng của Hội nghị Trung ương 6 khóa IV (1979) đối với quá trình đổi mới là gì?",
    "options": [
      "Bước đầu tìm cách tháo gỡ khó khăn, khuyến khích sản xuất và làm cho sản xuất bung ra.",
      "Chính thức xác lập nền kinh tế thị trường định hướng xã hội chủ nghĩa.",
      "Hoàn thành việc chuyển đổi từ cơ chế tập trung sang cơ chế thị trường.",
      "Đề ra chủ trương mở cửa toàn diện và hội nhập kinh tế quốc tế."
    ],
    "correct": 0,
    "hint": "Ôn lại phần đại hội v và những bước đột phá đổi mới (1982–1986) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là A: Bước đầu tìm cách tháo gỡ khó khăn, khuyến khích sản xuất và làm cho sản xuất bung ra.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 3."
  },
  {
    "id": 34,
    "stage": 1,
    "section": "phan_v",
    "sectionLabel": "Đại hội V và những bước đột phá đổi mới (1982–1986)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Điểm mới trong tư duy kinh tế được thể hiện qua chủ trương khuyến khích sản xuất trước Đại hội VI là gì?",
    "options": [
      "Xem thị trường là yếu tố duy nhất quyết định mọi hoạt động kinh tế.",
      "Chuyển toàn bộ quyền quản lý sản xuất từ Nhà nước sang doanh nghiệp.",
      "Bước đầu thừa nhận cần vận dụng lợi ích kinh tế và các hình thức tổ chức sản xuất linh hoạt hơn.",
      "Thay thế hoàn toàn kế hoạch nhà nước bằng hoạt động tự phát của thị trường."
    ],
    "correct": 2,
    "hint": "Ôn lại phần đại hội v và những bước đột phá đổi mới (1982–1986) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là C: Bước đầu thừa nhận cần vận dụng lợi ích kinh tế và các hình thức tổ chức sản xuất linh hoạt hơn.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 4."
  },
  {
    "id": 35,
    "stage": 1,
    "section": "phan_v",
    "sectionLabel": "Đại hội V và những bước đột phá đổi mới (1982–1986)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Hội nghị Trung ương 8 khóa V (1985) gắn với nội dung đột phá nào?",
    "options": [
      "Đổi mới tổ chức bộ máy và phương thức hoạt động của hệ thống chính trị.",
      "Xóa bỏ cơ chế tập trung quan liêu bao cấp bằng một chương trình cải cách toàn diện.",
      "Thực hiện chủ trương khoán sản phẩm cuối cùng đến hộ nông dân trên cả nước.",
      "Điều chỉnh giá – lương – tiền, nhằm giải quyết những bất hợp lý trong lưu thông và phân phối."
    ],
    "correct": 3,
    "hint": "Ôn lại phần đại hội v và những bước đột phá đổi mới (1982–1986) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là D: Điều chỉnh giá – lương – tiền, nhằm giải quyết những bất hợp lý trong lưu thông và phân phối.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 5."
  },
  {
    "id": 36,
    "stage": 1,
    "section": "phan_v",
    "sectionLabel": "Đại hội V và những bước đột phá đổi mới (1982–1986)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao việc điều chỉnh giá – lương – tiền năm 1985 không đạt được mục tiêu như mong muốn?",
    "options": [
      "Do không giải quyết được đồng bộ các mất cân đối kinh tế, trong khi cách thực hiện còn nhiều bất cập.",
      "Do Nhà nước không tiến hành thay đổi hệ thống tiền tệ và chính sách tiền lương.",
      "Do nền kinh tế đã chuyển sang cơ chế thị trường nên chính sách không còn phù hợp.",
      "Do chính sách tập trung quá nhiều vào xuất khẩu, khiến thị trường trong nước thiếu hàng hóa."
    ],
    "correct": 0,
    "hint": "Ôn lại phần đại hội v và những bước đột phá đổi mới (1982–1986) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là A: Do không giải quyết được đồng bộ các mất cân đối kinh tế, trong khi cách thực hiện còn nhiều bất cập.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 6."
  },
  {
    "id": 37,
    "stage": 1,
    "section": "phan_v",
    "sectionLabel": "Đại hội V và những bước đột phá đổi mới (1982–1986)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Bài học quan trọng nhất từ thất bại của cuộc cải cách giá – lương – tiền năm 1985 là gì?",
    "options": [
      "Không nên thực hiện cải cách tiền tệ khi nền kinh tế còn thiếu hàng hóa.",
      "Cải cách kinh tế phải phù hợp thực tiễn và có sự phối hợp đồng bộ giữa các chính sách.",
      "Chỉ cần thay đổi chính sách tiền lương là có thể giải quyết lạm phát.",
      "Cần ưu tiên ổn định giá cả trước khi xem xét các vấn đề sản xuất."
    ],
    "correct": 1,
    "hint": "Ôn lại phần đại hội v và những bước đột phá đổi mới (1982–1986) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là B: Cải cách kinh tế phải phù hợp thực tiễn và có sự phối hợp đồng bộ giữa các chính sách.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 7."
  },
  {
    "id": 38,
    "stage": 1,
    "section": "phan_v",
    "sectionLabel": "Đại hội V và những bước đột phá đổi mới (1982–1986)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Kết luận của Bộ Chính trị tháng 8/1986 có ý nghĩa như thế nào đối với quá trình hình thành đường lối đổi mới?",
    "options": [
      "Khẳng định mô hình kinh tế cũ vẫn phù hợp nếu tăng cường kỷ luật sản xuất.",
      "Đưa ra quyết định chuyển ngay sang nền kinh tế tư bản chủ nghĩa.",
      "Thể hiện sự đổi mới tư duy về cơ cấu sản xuất, cơ chế quản lý và chính sách kinh tế.",
      "Chỉ tập trung điều chỉnh quan hệ đối ngoại, chưa đề cập đến vấn đề kinh tế trong nước."
    ],
    "correct": 2,
    "hint": "Ôn lại phần đại hội v và những bước đột phá đổi mới (1982–1986) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là C: Thể hiện sự đổi mới tư duy về cơ cấu sản xuất, cơ chế quản lý và chính sách kinh tế.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 8."
  },
  {
    "id": 39,
    "stage": 1,
    "section": "phan_v",
    "sectionLabel": "Đại hội V và những bước đột phá đổi mới (1982–1986)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Nhận định nào phản ánh chính xác nhất mối quan hệ giữa ba bước đột phá trước Đại hội VI?",
    "options": [
      "Ba bước đột phá là ba chính sách độc lập, không có sự kế thừa về nhận thức.",
      "Bước đột phá năm 1979 đã giải quyết cơ bản khủng hoảng, hai bước sau chỉ hoàn thiện kết quả.",
      "Cả ba đều hướng đến việc thay đổi chế độ chính trị trước khi cải cách kinh tế.",
      "Các bước đột phá thể hiện quá trình tìm tòi, điều chỉnh từng phần và tích lũy nhận thức cho đổi mới toàn diện."
    ],
    "correct": 3,
    "hint": "Ôn lại phần đại hội v và những bước đột phá đổi mới (1982–1986) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là D: Các bước đột phá thể hiện quá trình tìm tòi, điều chỉnh từng phần và tích lũy nhận thức cho đổi mới toàn diện.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 9."
  },
  {
    "id": 40,
    "stage": 1,
    "section": "phan_v",
    "sectionLabel": "Đại hội V và những bước đột phá đổi mới (1982–1986)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Nếu chỉ đánh giá Đại hội V qua những chủ trương đổi mới kinh tế, nhận định nào sau đây là thiếu chính xác nhất?",
    "options": [
      "Đại hội V có những điều chỉnh quan trọng nhằm khắc phục khó khăn kinh tế.",
      "Đại hội V vẫn còn chịu ảnh hưởng của tư duy và cơ chế quản lý cũ.",
      "Đại hội V đã hoàn chỉnh đường lối đổi mới toàn diện, thay thế căn bản mô hình kinh tế cũ.",
      "Đại hội V góp phần chuẩn bị về nhận thức và thực tiễn cho quá trình đổi mới sau này."
    ],
    "correct": 2,
    "hint": "Ôn lại phần đại hội v và những bước đột phá đổi mới (1982–1986) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là C: Đại hội V đã hoàn chỉnh đường lối đổi mới toàn diện, thay thế căn bản mô hình kinh tế cũ.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 10."
  },
  {
    "id": 41,
    "stage": 1,
    "section": "dai_hoi_vi",
    "sectionLabel": "Đại hội VI – Khởi xướng đường lối đổi mới toàn diện",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao Đại hội VI (1986) được xác định là Đại hội khởi xướng công cuộc đổi mới toàn diện?",
    "options": [
      "Vì Đại hội chỉ tập trung giải quyết tình trạng thiếu lương thực và hàng tiêu dùng.",
      "Vì Đại hội xác định đổi mới đồng bộ từ kinh tế, chính trị, tư tưởng, tổ chức đến đối ngoại.",
      "Vì Đại hội quyết định chuyển đổi ngay lập tức toàn bộ nền kinh tế sang cơ chế thị trường tự do.",
      "Vì Đại hội chủ trương ưu tiên phát triển công nghiệp nặng trước mọi lĩnh vực khác."
    ],
    "correct": 1,
    "hint": "Ôn lại phần đại hội vi – khởi xướng đường lối đổi mới toàn diện trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là B: Vì Đại hội xác định đổi mới đồng bộ từ kinh tế, chính trị, tư tưởng, tổ chức đến đối ngoại.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 11."
  },
  {
    "id": 42,
    "stage": 1,
    "section": "dai_hoi_vi",
    "sectionLabel": "Đại hội VI – Khởi xướng đường lối đổi mới toàn diện",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Nội dung nào thể hiện rõ nhất tinh thần nhìn thẳng vào sự thật, đánh giá đúng sự thật của Đại hội VI?",
    "options": [
      "Thừa nhận những sai lầm, khuyết điểm trong lãnh đạo và quản lý, từ đó xác định yêu cầu đổi mới.",
      "Khẳng định những khó khăn kinh tế chủ yếu bắt nguồn từ nguyên nhân khách quan bên ngoài.",
      "Tiếp tục bảo vệ các phương thức quản lý cũ và chỉ điều chỉnh một số chính sách cụ thể.",
      "Xác định đổi mới chủ yếu là thay đổi nhân sự, không cần điều chỉnh tư duy kinh tế."
    ],
    "correct": 0,
    "hint": "Ôn lại phần đại hội vi – khởi xướng đường lối đổi mới toàn diện trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là A: Thừa nhận những sai lầm, khuyết điểm trong lãnh đạo và quản lý, từ đó xác định yêu cầu đổi mới.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 12."
  },
  {
    "id": 43,
    "stage": 1,
    "section": "dai_hoi_vi",
    "sectionLabel": "Đại hội VI – Khởi xướng đường lối đổi mới toàn diện",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Điểm cốt lõi trong đổi mới tư duy kinh tế của Đại hội VI là gì?",
    "options": [
      "Chuyển trọng tâm từ sản xuất sang mở rộng tiêu dùng trong nước.",
      "Ưu tiên tuyệt đối kinh tế nhà nước và hạn chế các thành phần kinh tế khác.",
      "Chuyển từ nền kinh tế tự cung tự cấp sang nền kinh tế phụ thuộc vào viện trợ.",
      "Thừa nhận sự cần thiết của nền kinh tế nhiều thành phần và đổi mới cơ chế quản lý."
    ],
    "correct": 3,
    "hint": "Ôn lại phần đại hội vi – khởi xướng đường lối đổi mới toàn diện trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là D: Thừa nhận sự cần thiết của nền kinh tế nhiều thành phần và đổi mới cơ chế quản lý.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 13."
  },
  {
    "id": 44,
    "stage": 1,
    "section": "dai_hoi_vi",
    "sectionLabel": "Đại hội VI – Khởi xướng đường lối đổi mới toàn diện",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao đổi mới kinh tế được xem là trọng tâm trong công cuộc đổi mới nhưng không đồng nghĩa với việc chỉ đổi mới kinh tế?",
    "options": [
      "Vì đổi mới kinh tế không có liên hệ với đổi mới chính trị và xã hội.",
      "Vì đổi mới chính trị phải hoàn thành trước, sau đó mới tiến hành đổi mới kinh tế.",
      "Vì kinh tế là lĩnh vực trọng tâm, nhưng các lĩnh vực khác phải đổi mới phù hợp để tạo điều kiện phát triển.",
      "Vì đổi mới toàn diện chỉ là cách diễn đạt, còn thực tế chỉ cần thay đổi cơ chế sản xuất."
    ],
    "correct": 2,
    "hint": "Ôn lại phần đại hội vi – khởi xướng đường lối đổi mới toàn diện trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là C: Vì kinh tế là lĩnh vực trọng tâm, nhưng các lĩnh vực khác phải đổi mới phù hợp để tạo điều kiện phát triển.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 14."
  },
  {
    "id": 45,
    "stage": 1,
    "section": "dai_hoi_vi",
    "sectionLabel": "Đại hội VI – Khởi xướng đường lối đổi mới toàn diện",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao Đại hội VI không lựa chọn phương án tiếp tục duy trì nguyên trạng cơ chế tập trung quan liêu bao cấp?",
    "options": [
      "Vì cơ chế này không còn phù hợp, gây cản trở sản xuất và làm suy giảm động lực kinh tế.",
      "Vì cơ chế này chỉ phù hợp với nền kinh tế tư bản chủ nghĩa, không phù hợp với Việt Nam.",
      "Vì cơ chế này đã hoàn thành toàn bộ nhiệm vụ lịch sử ngay sau khi đất nước thống nhất.",
      "Vì cơ chế này không cho phép Nhà nước tham gia vào hoạt động điều tiết kinh tế."
    ],
    "correct": 0,
    "hint": "Ôn lại phần đại hội vi – khởi xướng đường lối đổi mới toàn diện trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là A: Vì cơ chế này không còn phù hợp, gây cản trở sản xuất và làm suy giảm động lực kinh tế.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 15."
  },
  {
    "id": 46,
    "stage": 1,
    "section": "dai_hoi_vi",
    "sectionLabel": "Đại hội VI – Khởi xướng đường lối đổi mới toàn diện",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Trong đường lối đổi mới, việc kết hợp kế hoạch với thị trường phản ánh nhận thức nào?",
    "options": [
      "Thị trường có thể thay thế hoàn toàn vai trò quản lý của Nhà nước.",
      "Kế hoạch hóa và thị trường có thể cùng tồn tại trong một cơ chế quản lý phù hợp.",
      "Kế hoạch hóa chỉ áp dụng với doanh nghiệp nhà nước, còn thị trường áp dụng cho tư nhân.",
      "Nhà nước không cần xây dựng kế hoạch khi nền kinh tế đã có quan hệ cung – cầu."
    ],
    "correct": 1,
    "hint": "Ôn lại phần đại hội vi – khởi xướng đường lối đổi mới toàn diện trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là B: Kế hoạch hóa và thị trường có thể cùng tồn tại trong một cơ chế quản lý phù hợp.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 16."
  },
  {
    "id": 47,
    "stage": 1,
    "section": "dai_hoi_vi",
    "sectionLabel": "Đại hội VI – Khởi xướng đường lối đổi mới toàn diện",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao việc thừa nhận nền kinh tế nhiều thành phần có ý nghĩa quan trọng trong giai đoạn đầu đổi mới?",
    "options": [
      "Vì giúp Nhà nước chuyển toàn bộ trách nhiệm sản xuất sang khu vực tư nhân.",
      "Vì tạo điều kiện loại bỏ vai trò của kinh tế tập thể trong nền kinh tế.",
      "Vì huy động thêm nguồn lực xã hội, giải phóng sức sản xuất và tạo động lực phát triển.",
      "Vì giúp nền kinh tế không còn cần đến chính sách điều tiết của Nhà nước."
    ],
    "correct": 2,
    "hint": "Ôn lại phần đại hội vi – khởi xướng đường lối đổi mới toàn diện trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là C: Vì huy động thêm nguồn lực xã hội, giải phóng sức sản xuất và tạo động lực phát triển.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 17."
  },
  {
    "id": 48,
    "stage": 1,
    "section": "dai_hoi_vi",
    "sectionLabel": "Đại hội VI – Khởi xướng đường lối đổi mới toàn diện",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Điểm khác biệt căn bản giữa đổi mới tư duy kinh tế và việc sửa đổi một chính sách kinh tế đơn lẻ là gì?",
    "options": [
      "Đổi mới tư duy chỉ tập trung vào mục tiêu tăng trưởng, không thay đổi cách quản lý.",
      "Đổi mới tư duy chỉ thay đổi cách phân phối, không tác động đến sản xuất.",
      "Đổi mới tư duy chủ yếu thay đổi tên gọi của các thành phần kinh tế.",
      "Đổi mới tư duy thay đổi cách nhận thức và giải quyết các quan hệ kinh tế một cách căn bản."
    ],
    "correct": 3,
    "hint": "Ôn lại phần đại hội vi – khởi xướng đường lối đổi mới toàn diện trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là D: Đổi mới tư duy thay đổi cách nhận thức và giải quyết các quan hệ kinh tế một cách căn bản.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 18."
  },
  {
    "id": 49,
    "stage": 1,
    "section": "dai_hoi_vi",
    "sectionLabel": "Đại hội VI – Khởi xướng đường lối đổi mới toàn diện",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Nếu một địa phương chỉ mở rộng sản xuất nhưng vẫn giữ cơ chế phân phối bình quân, bao cấp, vấn đề nào có thể tiếp tục tồn tại?",
    "options": [
      "Động lực sản xuất chưa được giải phóng đầy đủ vì lợi ích kinh tế chưa gắn với kết quả lao động.",
      "Năng lực sản xuất chắc chắn tăng nhanh vì quy mô sản xuất được mở rộng.",
      "Quan hệ cung – cầu tự động cân bằng vì sản lượng hàng hóa đã tăng lên.",
      "Tình trạng thiếu hàng hóa sẽ được giải quyết hoàn toàn mà không cần thay đổi cơ chế."
    ],
    "correct": 0,
    "hint": "Ôn lại phần đại hội vi – khởi xướng đường lối đổi mới toàn diện trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là A: Động lực sản xuất chưa được giải phóng đầy đủ vì lợi ích kinh tế chưa gắn với kết quả lao động.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 19."
  },
  {
    "id": 50,
    "stage": 1,
    "section": "dai_hoi_vi",
    "sectionLabel": "Đại hội VI – Khởi xướng đường lối đổi mới toàn diện",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Nhận định nào phân biệt đúng nhất giữa Đại hội VI và các bước đột phá trước đó?",
    "options": [
      "Đại hội VI chỉ tiếp tục thực hiện các giải pháp kinh tế đã được thử nghiệm từ năm 1979.",
      "Đại hội VI tổng kết thực tiễn, khái quát thành đường lối đổi mới toàn diện có tính hệ thống.",
      "Đại hội VI tập trung hoàn thiện chính sách tiền tệ, chưa đặt ra vấn đề đổi mới quản lý.",
      "Đại hội VI chủ trương thay thế toàn bộ vai trò quản lý kinh tế của Nhà nước bằng thị trường."
    ],
    "correct": 1,
    "hint": "Ôn lại phần đại hội vi – khởi xướng đường lối đổi mới toàn diện trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là B: Đại hội VI tổng kết thực tiễn, khái quát thành đường lối đổi mới toàn diện có tính hệ thống.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 20."
  },
  {
    "id": 51,
    "stage": 1,
    "section": "dai_hoi_vii",
    "sectionLabel": "Đại hội VII và Cương lĩnh xây dựng đất nước năm 1991",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Ý nghĩa nổi bật của Đại hội VII (1991) đối với tiến trình đổi mới là gì?",
    "options": [
      "Chấm dứt quá trình đổi mới kinh tế và chuyển sang ưu tiên ổn định chính trị.",
      "Khẳng định những thành tựu ban đầu đã giải quyết xong toàn bộ khó khăn của đất nước.",
      "Tiếp tục cụ thể hóa đường lối đổi mới và xác định những định hướng lớn cho thời kỳ quá độ.",
      "Thay thế hoàn toàn đường lối đổi mới của Đại hội VI bằng một mô hình phát triển khác."
    ],
    "correct": 2,
    "hint": "Ôn lại phần đại hội vii và cương lĩnh xây dựng đất nước năm 1991 trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là C: Tiếp tục cụ thể hóa đường lối đổi mới và xác định những định hướng lớn cho thời kỳ quá độ.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 21."
  },
  {
    "id": 52,
    "stage": 1,
    "section": "dai_hoi_vii",
    "sectionLabel": "Đại hội VII và Cương lĩnh xây dựng đất nước năm 1991",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội năm 1991 có ý nghĩa chủ yếu nào?",
    "options": [
      "Xác lập cơ sở chính trị, tư tưởng và định hướng chiến lược cho sự nghiệp xây dựng đất nước.",
      "Đưa ra một kế hoạch phát triển kinh tế ngắn hạn cho giai đoạn 1991–1995.",
      "Xác định Việt Nam đã hoàn thành thời kỳ quá độ lên chủ nghĩa xã hội.",
      "Tập trung giải quyết những khó khăn về thương mại và quan hệ tiền tệ quốc tế."
    ],
    "correct": 0,
    "hint": "Ôn lại phần đại hội vii và cương lĩnh xây dựng đất nước năm 1991 trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là A: Xác lập cơ sở chính trị, tư tưởng và định hướng chiến lược cho sự nghiệp xây dựng đất nước.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 22."
  },
  {
    "id": 53,
    "stage": 1,
    "section": "dai_hoi_vii",
    "sectionLabel": "Đại hội VII và Cương lĩnh xây dựng đất nước năm 1991",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao Đại hội VII vẫn khẳng định con đường đi lên chủ nghĩa xã hội trong bối cảnh chủ nghĩa xã hội ở Liên Xô và Đông Âu lâm vào khủng hoảng?",
    "options": [
      "Vì Việt Nam cho rằng biến động quốc tế không có ảnh hưởng đến tình hình trong nước.",
      "Vì Việt Nam quyết định giữ nguyên mọi mô hình tổ chức kinh tế và chính trị trước đó.",
      "Vì Việt Nam chủ trương tách biệt hoàn toàn khỏi các quan hệ quốc tế.",
      "Vì Đảng kiên định mục tiêu chiến lược, đồng thời nhận thức rõ yêu cầu phải đổi mới và phát triển phù hợp thực tiễn."
    ],
    "correct": 3,
    "hint": "Ôn lại phần đại hội vii và cương lĩnh xây dựng đất nước năm 1991 trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là D: Vì Đảng kiên định mục tiêu chiến lược, đồng thời nhận thức rõ yêu cầu phải đổi mới và phát triển phù hợp thực tiễn.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 23."
  },
  {
    "id": 54,
    "stage": 1,
    "section": "dai_hoi_vii",
    "sectionLabel": "Đại hội VII và Cương lĩnh xây dựng đất nước năm 1991",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Đặc điểm nào thể hiện sự phát triển trong nhận thức của Đảng về chủ nghĩa xã hội qua Cương lĩnh năm 1991?",
    "options": [
      "Xem chủ nghĩa xã hội là mô hình có thể hoàn thành ngay sau khi ổn định kinh tế.",
      "Xác định những đặc trưng cơ bản của xã hội xã hội chủ nghĩa mà nhân dân Việt Nam xây dựng.",
      "Đồng nhất chủ nghĩa xã hội với cơ chế quản lý tập trung và bao cấp.",
      "Đặt mục tiêu phát triển kinh tế tách rời độc lập dân tộc và tiến bộ xã hội."
    ],
    "correct": 1,
    "hint": "Ôn lại phần đại hội vii và cương lĩnh xây dựng đất nước năm 1991 trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là B: Xác định những đặc trưng cơ bản của xã hội xã hội chủ nghĩa mà nhân dân Việt Nam xây dựng.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 24."
  },
  {
    "id": 55,
    "stage": 1,
    "section": "dai_hoi_vii",
    "sectionLabel": "Đại hội VII và Cương lĩnh xây dựng đất nước năm 1991",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Việc Đại hội VII xác định đối ngoại là một bộ phận quan trọng của sự nghiệp đổi mới phản ánh yêu cầu nào?",
    "options": [
      "Việt Nam cần hạn chế các quan hệ quốc tế để tập trung phát triển nội lực.",
      "Việt Nam cần ưu tiên quan hệ với một nhóm quốc gia có cùng mô hình chính trị.",
      "Việt Nam cần mở rộng quan hệ đối ngoại để tranh thủ điều kiện quốc tế thuận lợi cho phát triển.",
      "Việt Nam cần thay thế hoàn toàn nguồn lực trong nước bằng nguồn lực bên ngoài."
    ],
    "correct": 2,
    "hint": "Ôn lại phần đại hội vii và cương lĩnh xây dựng đất nước năm 1991 trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là C: Việt Nam cần mở rộng quan hệ đối ngoại để tranh thủ điều kiện quốc tế thuận lợi cho phát triển.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 25."
  },
  {
    "id": 56,
    "stage": 1,
    "section": "dai_hoi_vii",
    "sectionLabel": "Đại hội VII và Cương lĩnh xây dựng đất nước năm 1991",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Điểm nào sau đây phản ánh đúng mối quan hệ giữa độc lập dân tộc và chủ nghĩa xã hội trong Cương lĩnh năm 1991?",
    "options": [
      "Độc lập dân tộc là mục tiêu riêng biệt, không liên quan đến định hướng phát triển xã hội.",
      "Chủ nghĩa xã hội là mục tiêu có thể thực hiện mà không cần giữ vững độc lập dân tộc.",
      "Hai mục tiêu chỉ có quan hệ trong lĩnh vực chính trị, không liên quan đến kinh tế.",
      "Độc lập dân tộc gắn liền với chủ nghĩa xã hội là định hướng xuyên suốt của cách mạng Việt Nam."
    ],
    "correct": 3,
    "hint": "Ôn lại phần đại hội vii và cương lĩnh xây dựng đất nước năm 1991 trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là D: Độc lập dân tộc gắn liền với chủ nghĩa xã hội là định hướng xuyên suốt của cách mạng Việt Nam.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 26."
  },
  {
    "id": 57,
    "stage": 1,
    "section": "dai_hoi_vii",
    "sectionLabel": "Đại hội VII và Cương lĩnh xây dựng đất nước năm 1991",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Nếu một chính sách phát triển kinh tế tạo ra tăng trưởng cao nhưng làm gia tăng bất bình đẳng nghiêm trọng, cách đánh giá nào phù hợp nhất với định hướng xây dựng xã hội chủ nghĩa?",
    "options": [
      "Cần xem xét cả hiệu quả kinh tế, công bằng xã hội và tác động đến đời sống nhân dân.",
      "Chỉ cần duy trì chính sách vì tăng trưởng kinh tế luôn là tiêu chí cao nhất.",
      "Nên dừng mọi hoạt động kinh tế có khả năng tạo ra chênh lệch thu nhập.",
      "Chỉ cần Nhà nước tăng thu ngân sách mà không cần điều chỉnh chính sách phân phối."
    ],
    "correct": 0,
    "hint": "Ôn lại phần đại hội vii và cương lĩnh xây dựng đất nước năm 1991 trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là A: Cần xem xét cả hiệu quả kinh tế, công bằng xã hội và tác động đến đời sống nhân dân.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 27."
  },
  {
    "id": 58,
    "stage": 1,
    "section": "dai_hoi_vii",
    "sectionLabel": "Đại hội VII và Cương lĩnh xây dựng đất nước năm 1991",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Nhận định nào thể hiện đúng nhất tính kế thừa và phát triển giữa Đại hội VI và Đại hội VII?",
    "options": [
      "Đại hội VII phủ nhận các quan điểm đổi mới kinh tế đã được Đại hội VI xác lập.",
      "Đại hội VII tiếp tục đường lối đổi mới, đồng thời bổ sung nhận thức về mục tiêu và định hướng xây dựng đất nước.",
      "Đại hội VII chỉ tập trung vào đối ngoại, không tiếp tục giải quyết các vấn đề kinh tế trong nước.",
      "Đại hội VII chuyển trọng tâm từ phát triển kinh tế sang xây dựng quốc phòng và an ninh."
    ],
    "correct": 1,
    "hint": "Ôn lại phần đại hội vii và cương lĩnh xây dựng đất nước năm 1991 trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là B: Đại hội VII tiếp tục đường lối đổi mới, đồng thời bổ sung nhận thức về mục tiêu và định hướng xây dựng đất nước.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 28."
  },
  {
    "id": 59,
    "stage": 1,
    "section": "dai_hoi_vii",
    "sectionLabel": "Đại hội VII và Cương lĩnh xây dựng đất nước năm 1991",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Hội nghị đại biểu toàn quốc giữa nhiệm kỳ khóa VII (1994) có ý nghĩa gì trong quá trình phát triển đường lối đổi mới?",
    "options": [
      "Đề ra chủ trương chấm dứt đổi mới để tập trung củng cố mô hình kinh tế cũ.",
      "Xác định Việt Nam đã thoát hoàn toàn khỏi mọi nguy cơ và thách thức phát triển.",
      "Tổng kết những vấn đề đặt ra trong quá trình đổi mới và nhận diện các nguy cơ đối với đất nước.",
      "Chuyển trọng tâm chiến lược sang phát triển kinh tế tư nhân và giảm vai trò quản lý nhà nước."
    ],
    "correct": 2,
    "hint": "Ôn lại phần đại hội vii và cương lĩnh xây dựng đất nước năm 1991 trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là C: Tổng kết những vấn đề đặt ra trong quá trình đổi mới và nhận diện các nguy cơ đối với đất nước.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 29."
  },
  {
    "id": 60,
    "stage": 1,
    "section": "dai_hoi_vii",
    "sectionLabel": "Đại hội VII và Cương lĩnh xây dựng đất nước năm 1991",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Bốn nguy cơ được Hội nghị giữa nhiệm kỳ năm 1994 chỉ ra là gì?",
    "options": [
      "Tụt hậu kinh tế, chệch hướng xã hội chủ nghĩa, tham nhũng và tệ quan liêu, diễn biến hòa bình.",
      "Lạm phát, thất nghiệp, thiếu vốn đầu tư và phụ thuộc vào viện trợ quốc tế.",
      "Tụt hậu kinh tế, ô nhiễm môi trường, mất cân đối vùng miền và thiếu lao động kỹ thuật.",
      "Chệch hướng xã hội chủ nghĩa, xung đột dân tộc, khủng hoảng năng lượng và suy giảm xuất khẩu."
    ],
    "correct": 0,
    "hint": "Ôn lại phần đại hội vii và cương lĩnh xây dựng đất nước năm 1991 trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là A: Tụt hậu kinh tế, chệch hướng xã hội chủ nghĩa, tham nhũng và tệ quan liêu, diễn biến hòa bình.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 30."
  },
  {
    "id": 61,
    "stage": 1,
    "section": "hoi_nghi_1994",
    "sectionLabel": "Hội nghị giữa nhiệm kỳ (1994) và những nguy cơ",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao nguy cơ tụt hậu kinh tế được xem là thách thức nghiêm trọng đối với Việt Nam?",
    "options": [
      "Vì Việt Nam không có khả năng tham gia vào các hoạt động thương mại quốc tế.",
      "Vì tốc độ tăng trưởng kinh tế trong nước luôn thấp hơn mức tăng dân số.",
      "Vì nền kinh tế không còn khả năng tiếp nhận khoa học và công nghệ từ bên ngoài.",
      "Vì khoảng cách về trình độ phát triển có thể ngày càng lớn nếu năng lực cạnh tranh không được cải thiện."
    ],
    "correct": 3,
    "hint": "Ôn lại phần hội nghị giữa nhiệm kỳ (1994) và những nguy cơ trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là D: Vì khoảng cách về trình độ phát triển có thể ngày càng lớn nếu năng lực cạnh tranh không được cải thiện.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 31."
  },
  {
    "id": 62,
    "stage": 1,
    "section": "hoi_nghi_1994",
    "sectionLabel": "Hội nghị giữa nhiệm kỳ (1994) và những nguy cơ",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Nguy cơ chệch hướng xã hội chủ nghĩa có thể xuất hiện trong tình huống nào?",
    "options": [
      "Khi nền kinh tế có nhiều thành phần cùng tồn tại và phát triển.",
      "Khi mục tiêu, bản chất và định hướng xã hội chủ nghĩa bị xem nhẹ trong quá trình phát triển.",
      "Khi Nhà nước sử dụng thị trường như một công cụ để điều tiết nền kinh tế.",
      "Khi Việt Nam mở rộng quan hệ hợp tác với các quốc gia có chế độ chính trị khác nhau."
    ],
    "correct": 1,
    "hint": "Ôn lại phần hội nghị giữa nhiệm kỳ (1994) và những nguy cơ trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là B: Khi mục tiêu, bản chất và định hướng xã hội chủ nghĩa bị xem nhẹ trong quá trình phát triển.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 32."
  },
  {
    "id": 63,
    "stage": 1,
    "section": "hoi_nghi_1994",
    "sectionLabel": "Hội nghị giữa nhiệm kỳ (1994) và những nguy cơ",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao tham nhũng và tệ quan liêu được xác định là một trong những nguy cơ đối với đất nước?",
    "options": [
      "Vì chúng làm suy giảm niềm tin của nhân dân, gây thất thoát nguồn lực và làm yếu hiệu lực quản lý.",
      "Vì chúng khiến Nhà nước không thể ban hành các chính sách phát triển kinh tế mới.",
      "Vì chúng làm cho nền kinh tế không thể tham gia vào các hoạt động thương mại quốc tế.",
      "Vì chúng chỉ ảnh hưởng đến hoạt động của cơ quan hành chính, không tác động đến xã hội."
    ],
    "correct": 0,
    "hint": "Ôn lại phần hội nghị giữa nhiệm kỳ (1994) và những nguy cơ trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là A: Vì chúng làm suy giảm niềm tin của nhân dân, gây thất thoát nguồn lực và làm yếu hiệu lực quản lý.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 33."
  },
  {
    "id": 64,
    "stage": 1,
    "section": "hoi_nghi_1994",
    "sectionLabel": "Hội nghị giữa nhiệm kỳ (1994) và những nguy cơ",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Khi Việt Nam mở rộng hợp tác quốc tế, việc nhận diện nguy cơ diễn biến hòa bình có ý nghĩa gì?",
    "options": [
      "Là cơ sở để hạn chế mọi hoạt động giao lưu văn hóa và hợp tác kinh tế với nước ngoài.",
      "Là căn cứ để xem mọi quan hệ đối ngoại đều có khả năng gây mất ổn định chính trị.",
      "Là yêu cầu phải nâng cao cảnh giác, giữ vững ổn định chính trị và bảo vệ độc lập, chủ quyền.",
      "Là lý do để ưu tiên giải quyết vấn đề an ninh thay vì phát triển kinh tế và xã hội."
    ],
    "correct": 2,
    "hint": "Ôn lại phần hội nghị giữa nhiệm kỳ (1994) và những nguy cơ trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là C: Là yêu cầu phải nâng cao cảnh giác, giữ vững ổn định chính trị và bảo vệ độc lập, chủ quyền.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 34."
  },
  {
    "id": 65,
    "stage": 1,
    "section": "hoi_nghi_1994",
    "sectionLabel": "Hội nghị giữa nhiệm kỳ (1994) và những nguy cơ",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Mối quan hệ giữa bốn nguy cơ được Hội nghị năm 1994 chỉ ra nên được hiểu như thế nào?",
    "options": [
      "Bốn nguy cơ hoàn toàn độc lập và chỉ xuất hiện trong những lĩnh vực riêng biệt.",
      "Bốn nguy cơ có thể tác động qua lại, làm trầm trọng thêm những khó khăn của quá trình phát triển.",
      "Bốn nguy cơ chỉ xuất hiện khi Việt Nam mở rộng quan hệ với các nước tư bản chủ nghĩa.",
      "Bốn nguy cơ có thể được giải quyết bằng một chính sách kinh tế duy nhất."
    ],
    "correct": 1,
    "hint": "Ôn lại phần hội nghị giữa nhiệm kỳ (1994) và những nguy cơ trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là B: Bốn nguy cơ có thể tác động qua lại, làm trầm trọng thêm những khó khăn của quá trình phát triển.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 35."
  },
  {
    "id": 66,
    "stage": 1,
    "section": "hoi_nghi_1994",
    "sectionLabel": "Hội nghị giữa nhiệm kỳ (1994) và những nguy cơ",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Một địa phương đạt tốc độ tăng trưởng cao nhưng cán bộ lợi dụng chức vụ để trục lợi. Trường hợp này phản ánh rõ nhất nguy cơ nào?",
    "options": [
      "Nguy cơ tụt hậu kinh tế do thiếu khả năng cạnh tranh.",
      "Nguy cơ diễn biến hòa bình do tác động từ các yếu tố bên ngoài.",
      "Nguy cơ chệch hướng xã hội chủ nghĩa do thay đổi cơ cấu thành phần kinh tế.",
      "Nguy cơ tham nhũng, quan liêu làm suy giảm hiệu quả quản lý và niềm tin xã hội."
    ],
    "correct": 3,
    "hint": "Ôn lại phần hội nghị giữa nhiệm kỳ (1994) và những nguy cơ trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là D: Nguy cơ tham nhũng, quan liêu làm suy giảm hiệu quả quản lý và niềm tin xã hội.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 36."
  },
  {
    "id": 67,
    "stage": 1,
    "section": "hoi_nghi_1994",
    "sectionLabel": "Hội nghị giữa nhiệm kỳ (1994) và những nguy cơ",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao đổi mới cơ chế quản lý kinh tế được xem là điều kiện quan trọng để giải phóng sức sản xuất?",
    "options": [
      "Vì giúp xóa bỏ mọi hình thức quản lý của Nhà nước đối với hoạt động kinh tế.",
      "Vì tạo điều kiện gắn trách nhiệm và lợi ích của người sản xuất với kết quả lao động.",
      "Vì chuyển toàn bộ nguồn lực sản xuất sang khu vực kinh tế tư nhân.",
      "Vì thay thế hoàn toàn hoạt động sản xuất trong nước bằng hàng hóa nhập khẩu."
    ],
    "correct": 1,
    "hint": "Ôn lại phần hội nghị giữa nhiệm kỳ (1994) và những nguy cơ trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là B: Vì tạo điều kiện gắn trách nhiệm và lợi ích của người sản xuất với kết quả lao động.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 37."
  },
  {
    "id": 68,
    "stage": 1,
    "section": "hoi_nghi_1994",
    "sectionLabel": "Hội nghị giữa nhiệm kỳ (1994) và những nguy cơ",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Chính sách khoán trong nông nghiệp, đặc biệt là Nghị quyết 10 năm 1988, có tác động nổi bật nào?",
    "options": [
      "Củng cố cơ chế hợp tác xã tập trung, hạn chế quyền chủ động của hộ nông dân.",
      "Chuyển toàn bộ đất nông nghiệp sang sở hữu tư nhân của từng hộ gia đình.",
      "Tăng quyền chủ động của hộ nông dân, tạo động lực phát triển sản xuất nông nghiệp.",
      "Giảm vai trò của nông nghiệp và chuyển nhanh lao động sang công nghiệp."
    ],
    "correct": 2,
    "hint": "Ôn lại phần hội nghị giữa nhiệm kỳ (1994) và những nguy cơ trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là C: Tăng quyền chủ động của hộ nông dân, tạo động lực phát triển sản xuất nông nghiệp.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 38."
  },
  {
    "id": 69,
    "stage": 1,
    "section": "hoi_nghi_1994",
    "sectionLabel": "Hội nghị giữa nhiệm kỳ (1994) và những nguy cơ",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao việc Việt Nam từ một nước thiếu lương thực trở thành nước xuất khẩu gạo có ý nghĩa lớn?",
    "options": [
      "Thể hiện tác động của việc đổi mới cơ chế quản lý và giải phóng năng lực sản xuất nông nghiệp.",
      "Chứng minh nền kinh tế đã hoàn toàn chuyển sang công nghiệp hóa và hiện đại hóa.",
      "Cho thấy Việt Nam không còn cần đầu tư vào các ngành công nghiệp và dịch vụ.",
      "Khẳng định sản xuất nông nghiệp không còn chịu tác động của điều kiện tự nhiên."
    ],
    "correct": 0,
    "hint": "Ôn lại phần hội nghị giữa nhiệm kỳ (1994) và những nguy cơ trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là A: Thể hiện tác động của việc đổi mới cơ chế quản lý và giải phóng năng lực sản xuất nông nghiệp.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 39."
  },
  {
    "id": 70,
    "stage": 1,
    "section": "hoi_nghi_1994",
    "sectionLabel": "Hội nghị giữa nhiệm kỳ (1994) và những nguy cơ",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Việc kiềm chế lạm phát trong giai đoạn đầu đổi mới có ý nghĩa quan trọng nào?",
    "options": [
      "Làm cho nền kinh tế không còn chịu ảnh hưởng của biến động giá cả quốc tế.",
      "Tạo điều kiện để Nhà nước ngừng hoàn toàn việc điều tiết các hoạt động kinh tế.",
      "Giúp giải quyết ngay mọi vấn đề về việc làm, tiền lương và đời sống nhân dân.",
      "Góp phần ổn định kinh tế vĩ mô, củng cố niềm tin và tạo điều kiện cho sản xuất phát triển."
    ],
    "correct": 3,
    "hint": "Ôn lại phần hội nghị giữa nhiệm kỳ (1994) và những nguy cơ trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là D: Góp phần ổn định kinh tế vĩ mô, củng cố niềm tin và tạo điều kiện cho sản xuất phát triển.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 40."
  },
  {
    "id": 71,
    "stage": 1,
    "section": "thoat_khung_hoang",
    "sectionLabel": "Thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao quá trình chuyển đổi cơ chế quản lý kinh tế không thể hoàn thành chỉ bằng một quyết định hành chính?",
    "options": [
      "Vì thay đổi cơ chế kinh tế chỉ liên quan đến việc sửa đổi các văn bản pháp luật.",
      "Vì quá trình này đòi hỏi thay đổi đồng bộ về thể chế, tổ chức, nhận thức và phương thức vận hành.",
      "Vì mọi thành phần kinh tế đều có thể tự điều chỉnh mà không cần sự quản lý của Nhà nước.",
      "Vì cơ chế kinh tế mới chỉ có thể hình thành sau khi Việt Nam hoàn thành công nghiệp hóa."
    ],
    "correct": 1,
    "hint": "Ôn lại phần thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là B: Vì quá trình này đòi hỏi thay đổi đồng bộ về thể chế, tổ chức, nhận thức và phương thức vận hành.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 41."
  },
  {
    "id": 72,
    "stage": 1,
    "section": "thoat_khung_hoang",
    "sectionLabel": "Thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Thành tựu mở rộng quan hệ kinh tế đối ngoại trong giai đoạn 1986–1996 có ý nghĩa gì?",
    "options": [
      "Giúp Việt Nam thay thế hoàn toàn thị trường trong nước bằng thị trường nước ngoài.",
      "Làm cho nền kinh tế không còn phụ thuộc vào các điều kiện phát triển trong nước.",
      "Tạo thêm cơ hội tiếp cận vốn, công nghệ, thị trường và nguồn lực phát triển.",
      "Giúp Việt Nam không cần tiếp tục đổi mới cơ chế quản lý kinh tế trong nước."
    ],
    "correct": 2,
    "hint": "Ôn lại phần thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là C: Tạo thêm cơ hội tiếp cận vốn, công nghệ, thị trường và nguồn lực phát triển.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 42."
  },
  {
    "id": 73,
    "stage": 1,
    "section": "thoat_khung_hoang",
    "sectionLabel": "Thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Nhận định nào đánh giá đúng nhất về kết quả của công cuộc đổi mới trong giai đoạn 1986–1996?",
    "options": [
      "Đất nước đã giải quyết triệt để mọi khó khăn kinh tế, xã hội và không còn thách thức phát triển.",
      "Đổi mới chỉ đem lại kết quả trong lĩnh vực nông nghiệp, chưa tạo chuyển biến ở các lĩnh vực khác.",
      "Nền kinh tế đã hoàn thành quá trình công nghiệp hóa và hội nhập quốc tế.",
      "Đất nước từng bước vượt qua khủng hoảng, đạt nhiều thành tựu nhưng vẫn còn hạn chế và nguy cơ."
    ],
    "correct": 3,
    "hint": "Ôn lại phần thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là D: Đất nước từng bước vượt qua khủng hoảng, đạt nhiều thành tựu nhưng vẫn còn hạn chế và nguy cơ.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 43."
  },
  {
    "id": 74,
    "stage": 1,
    "section": "thoat_khung_hoang",
    "sectionLabel": "Thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao không thể đánh giá thành công của đổi mới chỉ bằng tốc độ tăng trưởng GDP?",
    "options": [
      "Vì cần xem xét thêm ổn định kinh tế, đời sống nhân dân, công bằng xã hội và định hướng phát triển.",
      "Vì tăng trưởng GDP không phản ánh bất kỳ thay đổi nào trong nền kinh tế quốc dân.",
      "Vì chỉ tiêu GDP chỉ có giá trị trong nền kinh tế kế hoạch hóa tập trung.",
      "Vì tăng trưởng kinh tế không có quan hệ với chất lượng đời sống của người dân."
    ],
    "correct": 0,
    "hint": "Ôn lại phần thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là A: Vì cần xem xét thêm ổn định kinh tế, đời sống nhân dân, công bằng xã hội và định hướng phát triển.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 44."
  },
  {
    "id": 75,
    "stage": 1,
    "section": "thoat_khung_hoang",
    "sectionLabel": "Thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Một người cho rằng: “Đổi mới năm 1986 là do Việt Nam bắt đầu áp dụng kinh tế thị trường nên không còn cần vai trò quản lý của Nhà nước”. Nhận định này sai ở điểm nào?",
    "options": [
      "Sai vì Đại hội VI không đề cập đến vấn đề đổi mới cơ chế quản lý kinh tế.",
      "Sai vì đổi mới không đồng nghĩa với từ bỏ vai trò quản lý, điều tiết của Nhà nước.",
      "Sai vì Việt Nam chủ trương giữ nguyên cơ chế bao cấp trong mọi lĩnh vực.",
      "Sai vì kinh tế thị trường chỉ có thể áp dụng ở những nước phát triển."
    ],
    "correct": 1,
    "hint": "Ôn lại phần thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là B: Sai vì đổi mới không đồng nghĩa với từ bỏ vai trò quản lý, điều tiết của Nhà nước.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 45."
  },
  {
    "id": 76,
    "stage": 1,
    "section": "thoat_khung_hoang",
    "sectionLabel": "Thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Nếu Việt Nam chỉ mở rộng quan hệ kinh tế đối ngoại mà không đổi mới năng lực sản xuất trong nước, hệ quả nào dễ xảy ra?",
    "options": [
      "Nền kinh tế chắc chắn tăng trưởng nhanh do có thêm thị trường tiêu thụ.",
      "Việt Nam có thể nhanh chóng thu hẹp khoảng cách phát triển với các quốc gia tiên tiến.",
      "Nguồn vốn nước ngoài sẽ tự động giải quyết những hạn chế của nền kinh tế trong nước.",
      "Khả năng tận dụng cơ hội hội nhập bị hạn chế, nguy cơ phụ thuộc và tụt hậu vẫn tồn tại."
    ],
    "correct": 3,
    "hint": "Ôn lại phần thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là D: Khả năng tận dụng cơ hội hội nhập bị hạn chế, nguy cơ phụ thuộc và tụt hậu vẫn tồn tại.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 46."
  },
  {
    "id": 77,
    "stage": 1,
    "section": "thoat_khung_hoang",
    "sectionLabel": "Thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996)",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Một chính sách giúp doanh nghiệp tăng lợi nhuận nhưng làm người lao động mất quyền lợi cơ bản. Bài học nào từ đường lối đổi mới cần được vận dụng?",
    "options": [
      "Phát triển kinh tế cần gắn với tiến bộ và công bằng xã hội, bảo đảm lợi ích chính đáng của người lao động.",
      "Ưu tiên lợi nhuận doanh nghiệp vì đây là điều kiện duy nhất để tạo việc làm.",
      "Nhà nước không nên can thiệp vào quan hệ giữa người lao động và doanh nghiệp.",
      "Chỉ cần tăng sản lượng hàng hóa, không cần xem xét tác động xã hội."
    ],
    "correct": 0,
    "hint": "Ôn lại phần thành tựu và quá trình đưa đất nước ra khỏi khủng hoảng (1986–1996) trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là A: Phát triển kinh tế cần gắn với tiến bộ và công bằng xã hội, bảo đảm lợi ích chính đáng của người lao động.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 47."
  },
  {
    "id": 78,
    "stage": 1,
    "section": "van_dung",
    "sectionLabel": "Phân tích, phản biện và vận dụng lịch sử",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Vì sao nói đổi mới là một quá trình vừa kiên định mục tiêu, vừa linh hoạt trong phương pháp thực hiện?",
    "options": [
      "Vì mục tiêu phát triển có thể thay đổi tùy theo tình hình kinh tế từng năm.",
      "Vì cần giữ nguyên mọi chính sách cũ nhưng thay đổi cách diễn đạt cho phù hợp.",
      "Vì phải giữ vững mục tiêu chiến lược, đồng thời điều chỉnh tư duy và cách làm theo thực tiễn.",
      "Vì chỉ cần linh hoạt về kinh tế, không cần quan tâm đến chính trị và xã hội."
    ],
    "correct": 2,
    "hint": "Ôn lại phần phân tích, phản biện và vận dụng lịch sử trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là C: Vì phải giữ vững mục tiêu chiến lược, đồng thời điều chỉnh tư duy và cách làm theo thực tiễn.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 48."
  },
  {
    "id": 79,
    "stage": 1,
    "section": "van_dung",
    "sectionLabel": "Phân tích, phản biện và vận dụng lịch sử",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Một quốc gia có tốc độ tăng trưởng cao nhưng năng lực khoa học – công nghệ yếu và phụ thuộc nhiều vào bên ngoài. Bài học nào từ giai đoạn 1986–1996 có thể vận dụng?",
    "options": [
      "Tiếp tục mở rộng nhập khẩu vì đây là cách nhanh nhất để duy trì tăng trưởng.",
      "Cần kết hợp tranh thủ nguồn lực bên ngoài với phát huy nội lực và nâng cao năng lực cạnh tranh.",
      "Hạn chế mọi hoạt động hợp tác quốc tế để bảo vệ nền sản xuất trong nước.",
      "Tập trung vào tăng trưởng ngắn hạn, sau đó mới đầu tư cho khoa học – công nghệ."
    ],
    "correct": 1,
    "hint": "Ôn lại phần phân tích, phản biện và vận dụng lịch sử trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là B: Cần kết hợp tranh thủ nguồn lực bên ngoài với phát huy nội lực và nâng cao năng lực cạnh tranh.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 49."
  },
  {
    "id": 80,
    "stage": 1,
    "section": "van_dung",
    "sectionLabel": "Phân tích, phản biện và vận dụng lịch sử",
    "difficulty": "hard",
    "difficultyLabel": "Khó – Siêu khó",
    "question": "Nhận định nào khái quát chính xác nhất tiến trình từ những bước đột phá trước năm 1986 đến năm 1996?",
    "options": [
      "Việt Nam thay đổi hoàn toàn mục tiêu phát triển, từ độc lập dân tộc sang ưu tiên kinh tế thị trường.",
      "Những bước đột phá trước năm 1986 đã giải quyết khủng hoảng, Đại hội VI chỉ công nhận kết quả đó.",
      "Đại hội VI khởi xướng đổi mới, nhưng Đại hội VII và Hội nghị năm 1994 không có đóng góp về phát triển nhận thức.",
      "Quá trình đổi mới là sự kế thừa, điều chỉnh và phát triển nhận thức, đưa đất nước từng bước ra khỏi khủng hoảng."
    ],
    "correct": 3,
    "hint": "Ôn lại phần phân tích, phản biện và vận dụng lịch sử trong tài liệu bạn gửi.",
    "explanation": "Đáp án đúng là D: Quá trình đổi mới là sự kế thừa, điều chỉnh và phát triển nhận thức, đưa đất nước từng bước ra khỏi khủng hoảng.",
    "source": "Bộ 50 câu trắc nghiệm lịch sử Đảng mới do bạn cung cấp, câu 50."
  }
];
