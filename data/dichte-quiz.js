// Module Dich te - XSTK Quiz Bank (5 Azota sessions + Curated Leak from 8 images & PDF): 76 questions
window.DICHTE_QUIZ = {
    "dt01":  [
                 {
                     "q":  "Gieo một con súc sắc cân đối và đồng chất, gọi A là biến cố xuất hiện mặt có số chấm chẵn, B là biến cố xuất hiện mặt có số chấm lẻ. Mối quan hệ giữa hai biến cố A và B là gì?",
                     "opts":  [
                                  "Đối lập",
                                  "Xung khắc nhưng không đối lập",
                                  "Không xung khắc và không đối lập",
                                  "Độc lập"
                              ],
                     "ans":  0,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "A = {2, 4, 6} và B = {1, 3, 5}. Ta có A ∩ B = ∅ (xung khắc) và A ∪ B = Ω (đầy đủ) nên A và B là hai biến cố đối lập nhau.",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "easy",
                     "ds":  24,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false
                 },
                 {
                     "q":  "Giả sử B₁, B₂ là một nhóm biến cố đầy đủ và A là một biến cố tùy ý của cùng một phép thử ngẫu nhiên. Công thức xác suất toàn phần để tính P(A) là công thức nào?",
                     "opts":  [
                                  "P(A) = P(B₁)·P(B₁|A) + P(B₂)·P(B₂|A)",
                                  "P(A) = P(B₁|A) + P(B₂|A)",
                                  "P(A) = P(A|B₁) + P(A|B₂)",
                                  "P(A) = P(B₁)·P(A|B₁) + P(B₂)·P(A|B₂)"
                              ],
                     "ans":  3,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "Theo công thức xác suất toàn phần cho hệ đầy đủ B₁, B₂: P(A) = P(B₁)·P(A|B₁) + P(B₂)·P(A|B₂).",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  false
                 },
                 {
                     "q":  "Gieo một con súc sắc. Gọi X là biến cố xuất hiện mặt có số chấm chẵn, Y là biến cố xuất hiện mặt có số chấm chia hết cho 3, Z là biến cố xuất hiện mặt lẻ. Dãy biến cố nào sau đây tạo thành một nhóm biến cố đầy đủ?",
                     "opts":  [
                                  "X, Y",
                                  "Y, Z",
                                  "Z, X",
                                  "X, Y, Z"
                              ],
                     "ans":  2,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "X = {2, 4, 6} và Z = {1, 3, 5} vừa xung khắc từng đôi (X ∩ Z = ∅) vừa có hợp bằng không gian mẫu Ω = {1..6}, nên (Z, X) tạo thành nhóm biến cố đầy đủ. Y = {3, 6} giao khác rỗng với cả X và Z.",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "easy",
                     "ds":  26,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false
                 },
                 {
                     "q":  "Tại một địa phương xảy ra dịch bệnh X. Dùng một xét nghiệm giúp chẩn đoán. Gọi A là biến cố một người có kết quả dương tính, B là biến cố một người bị bệnh. Khi đó P(A|B) được gọi là gì?",
                     "opts":  [
                                  "Tỉ lệ dương tính giả",
                                  "Giá trị của kết quả dương tính",
                                  "Độ đặc hiệu của xét nghiệm",
                                  "Độ nhạy của xét nghiệm"
                              ],
                     "ans":  3,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "P(A|B) là xác suất xét nghiệm dương tính khi người đó thật sự bị bệnh — đây chính là định nghĩa Độ nhạy (Sensitivity). Độ đặc hiệu là P(Ā|B̄); giá trị tiên đoán dương tính là P(B|A); dương tính giả là P(A|B̄).",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "medium",
                     "ds":  46,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  true
                 },
                 {
                     "q":  "Có bao nhiêu cách chọn k phần tử từ n phần tử cho trước (không phân biệt thứ tự)?",
                     "opts":  [
                                  "n",
                                  "Cₙᵏ — Tổ hợp chập k của n",
                                  "n!",
                                  "Aₙᵏ — Chỉnh hợp chập k của n"
                              ],
                     "ans":  1,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "Chọn k phần tử từ n phần tử không xét thứ tự là tổ hợp chập k của n: Cₙᵏ = n! / [k!(n−k)!].",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "easy",
                     "ds":  20,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false
                 },
                 {
                     "q":  "Có bao nhiêu cách chọn k phần tử từ n phần tử cho trước và sắp xếp thứ tự vào k vị trí?",
                     "opts":  [
                                  "n",
                                  "n!",
                                  "Aₙᵏ — Chỉnh hợp chập k của n",
                                  "Cₙᵏ — Tổ hợp chập k của n"
                              ],
                     "ans":  2,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "Chọn k phần tử từ n phần tử có phân biệt thứ tự là chỉnh hợp chập k của n: Aₙᵏ = n! / (n−k)!.",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "easy",
                     "ds":  22,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false
                 },
                 {
                     "q":  "Trong các phép thử sau, phép thử nào là đồng khả năng?",
                     "opts":  [
                                  "Thử nghiệm một thuốc mới trên một bệnh nhân.",
                                  "Một xạ thủ bắn vào bia đạn.",
                                  "Bác sĩ khám cho một bệnh nhân.",
                                  "Chọn ngẫu nhiên một sinh viên từ lớp học."
                              ],
                     "ans":  3,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "Đáp án đúng là D (Chọn ngẫu nhiên một sinh viên từ lớp học.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Giả sử A, B là các biến cố của một phép thử. Khi đó P(A.B) được tính theo công thức nào?",
                     "opts":  [
                                  "P(AB)=P(A)P(B)",
                                  "P(AB) = P(A|B)·P(A)",
                                  "P(AB)=P(A)+P(B)",
                                  "P(AB)=P(A|B)P(B)"
                              ],
                     "ans":  3,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "Đáp án đúng là D (P(AB)=P(A|B)P(B)). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Dùng một xét nghiệm giúp chẩn đoán bệnh B trên một nhóm người. Gọi A là biến cố một người có kết quả dương tính, B là biến cố một người bị bệnh. Khi đó P(B¯/A¯) được gọi là gì?",
                     "opts":  [
                                  "Xác suất một người không bị bệnh hoặc âm tính.",
                                  "Xác suất một người âm tính biết người đó không bị bệnh.",
                                  "Xác suất một người không bị bệnh biết người đó âm tính.",
                                  "Xác suất một người vừa không bị bệnh vừa âm tính."
                              ],
                     "ans":  2,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "Đáp án đúng là C (Xác suất một người không bị bệnh biết người đó âm tính.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  false
                 },
                 {
                     "q":  "Giả sử A, B là các biến cố của một phép thử. Khi đó P(A+B) được tính theo công thức nào?",
                     "opts":  [
                                  "P(A+B)=P(A|B)P(B)",
                                  "P(A+B)=P(A)+P(B)",
                                  "P(A+B)=P(A)+P(B)-P(AB)",
                                  "P(A+B)=P(A)P(B)"
                              ],
                     "ans":  2,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "Đáp án đúng là C (P(A+B)=P(A)+P(B)-P(AB)). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Có bao nhiêu cách xếp n phần tử vào n vị trí cho trước?",
                     "opts":  [
                                  "Aₙᵏ",
                                  "n",
                                  "n!",
                                  "Cₙᵏ"
                              ],
                     "ans":  2,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "Đáp án đúng là C (n!). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Sử dụng một xét nghiệm giúp chẩn đoán bệnh B trên một nhóm người thấy số người thuộc mỗi nhóm như sau:\n\n| | Bị bệnh | Không bị bệnh | Tổng |\n| Dương tính | a | b | a+b |\n| Âm tính | c | d | c+d |\n| Tổng | a+c | b+d | n=a+b+c+d |\n\nTỉ lệ người dương tính được tính bằng tỉ số nào?",
                     "opts":  [
                                  "a / (a + b)",
                                  "a / n",
                                  "(a + b) / n",
                                  "a / (a + c)"
                              ],
                     "ans":  2,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "Đáp án đúng là C ((a + b) / n). Tổng số người có kết quả dương tính là (a + b) trên tổng số n người được xét nghiệm.",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Hai bác sĩ cùng khám cho một bệnh nhân, bác sĩ này không biết kết quả của bác sĩ kia. Gọi A, B lần lượt là biến cố bác sĩ thứ nhất và bác sĩ thứ hai chẩn đoán đúng. Mối quan hệ giữa hai biến cố A và B là gì?",
                     "opts":  [
                                  "Độc lập.",
                                  "Xung khắc nhưng không đối lập.",
                                  "Đối lập.",
                                  "Không xung khắc và không độc lập."
                              ],
                     "ans":  0,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "Đáp án đúng là A (Độc lập.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  false
                 },
                 {
                     "q":  "Ba bác sĩ độc lập khám cho một bệnh nhân. Gọi T1,T2,T3 lần lượt là biến cố bác sĩ thứ nhất, bác sĩ thứ 2, bác sĩ thứ 3 chẩn đoán đúng. Biến cố ít nhất một bác sĩ chẩn đoán đúng là biến cố nào?",
                     "opts":  [
                                  "T1.T2¯.T3¯+T1¯.T2.T3¯+T1¯.T2¯.T3",
                                  "T1¯.T2¯.T3¯",
                                  "T1+T2+T3",
                                  "T1.T2.T3"
                              ],
                     "ans":  2,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "Đáp án đúng là C (T1+T2+T3). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  false
                 },
                 {
                     "q":  "Giả sử A, B là các biến cố của một phép thử. Khi đó P(A|B) được tính theo công thức nào?",
                     "opts":  [
                                  "P(A|B) = P(AB) / P(B)",
                                  "P(A|B) = P(A+B) / P(B)",
                                  "P(A|B) = P(A) / P(B)",
                                  "P(A|B) = P(B) / P(A)"
                              ],
                     "ans":  0,
                     "source":  "Pretest Buổi 1 (Azota)",
                     "exp":  "Đáp án đúng là A (P(A|B) = P(AB) / P(B)). Đây là công thức xác suất có điều kiện với P(B) \u003e 0.",
                     "quote":  "",
                     "ref":  "Pretest Buổi 1 (Azota)",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 }
             ],
    "dt02":  [
                 {
                     "q":  "Có 3 bệnh nhân nặng cùng điều trị tại bệnh viện. Trong một giờ xác suất cần cấp cứu đối với 3 bệnh nhân tương ứng là 0,9; 0,85 và 0,8. Xác suất sao cho trong một giờ có đúng một bệnh nhân cần cấp cứu bằng bao nhiêu?",
                     "opts":  [
                                  "0,997",
                                  "0,612",
                                  "0,056",
                                  "0,388"
                              ],
                     "ans":  2,
                     "source":  "Azota Buổi 2 (Bài 1–4)",
                     "exp":  "P(đúng 1 BN) = 0,9×0,15×0,2 + 0,1×0,85×0,2 + 0,1×0,15×0,8 = 0,027 + 0,017 + 0,012 = 0,056.",
                     "quote":  "",
                     "ref":  "Azota Buổi 2 (Bài 1–4)",
                     "diff":  "hard",
                     "ds":  72,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true
                 },
                 {
                     "q":  "Tại một trạm cấp cứu bỏng có 80% số bệnh nhân bỏng do nhiệt, 20% bỏng do hóa chất. Trong số những người bỏng do nóng có 10% bị biến chứng, trong số những người bỏng do hóa chất có 30% bị biến chứng. Tỉ lệ bệnh nhân bỏng bị biến chứng ở trạm cấp cứu trên bằng bao nhiêu?",
                     "opts":  [
                                  "0,14",
                                  "0,06",
                                  "0,07",
                                  "0,08"
                              ],
                     "ans":  0,
                     "source":  "Azota Buổi 2 (Bài 1–4)",
                     "exp":  "Áp dụng công thức xác suất toàn phần: P(biến chứng) = 0,8×0,1 + 0,2×0,3 = 0,08 + 0,06 = 0,14.",
                     "quote":  "",
                     "ref":  "Azota Buổi 2 (Bài 1–4)",
                     "diff":  "medium",
                     "ds":  52,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  true
                 },
                 {
                     "q":  "Một hồi cứu về ung thư vú đã phẫu thuật cho biết: tỉ lệ sống trên 5 năm là 90%, tỉ lệ có hạch di căn trong số những người được phẫu thuật và sống trên 5 năm là 17%. Điều tra một nhóm phụ nữ bị ung thư vú thấy có 10% được phẫu thuật. Tỉ lệ những người được phẫu thuật, sống trên 5 năm và không có hạch di căn trong nhóm phụ nữ trên bằng bao nhiêu?",
                     "opts":  [
                                  "0,017",
                                  "0,985",
                                  "0,075",
                                  "0,015"
                              ],
                     "ans":  2,
                     "source":  "Azota Buổi 2 (Bài 1–4)",
                     "exp":  "Áp dụng công thức nhân xác suất: P(PT ∩ sống \u003e5 năm ∩ không hạch) = 0,10 × 0,90 × (1 − 0,17) = 0,09 × 0,83 = 0,0747 ≈ 0,075.",
                     "quote":  "",
                     "ref":  "Azota Buổi 2 (Bài 1–4)",
                     "diff":  "hard",
                     "ds":  70,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true
                 },
                 {
                     "q":  "Xác suất phản ứng thuốc của kháng sinh I và II lần lượt là 0,0015 và 0,001. Một người dùng ngẫu nhiên 1 trong 2 kháng sinh trên. Xác suất người đó bị phản ứng thuốc bằng bao nhiêu?",
                     "opts":  [
                                  "0,001",
                                  "0,0015",
                                  "0,00125",
                                  "0,0025"
                              ],
                     "ans":  2,
                     "source":  "Azota Buổi 2 (Bài 1–4)",
                     "exp":  "Xác suất chọn mỗi loại kháng sinh là 0,5. Theo công thức xác suất toàn phần: P(phản ứng) = 0,5×0,0015 + 0,5×0,001 = 0,00125.",
                     "quote":  "",
                     "ref":  "Azota Buổi 2 (Bài 1–4)",
                     "diff":  "medium",
                     "ds":  46,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  false
                 },
                 {
                     "q":  "Tỉ lệ bệnh B tại một địa phương là 0,02. Dùng một phản ứng giúp chẩn đoán, trong số những người bị bệnh thì 95% có phản ứng dương tính, trong số những người không bị bệnh thì 1% có phản ứng dương tính. Tỉ lệ những người có phản ứng dương tính bằng bao nhiêu?",
                     "opts":  [
                                  "0,025",
                                  "0,019",
                                  "0,03",
                                  "0,02"
                              ],
                     "ans":  2,
                     "source":  "Azota Buổi 2 (Bài 1–4)",
                     "exp":  "P(+) = P(B)·P(+|B) + P(B̄)·P(+|B̄) = 0,02×0,95 + 0,98×0,01 = 0,019 + 0,0098 = 0,0288 ≈ 0,03.",
                     "quote":  "",
                     "ref":  "Azota Buổi 2 (Bài 1–4)",
                     "diff":  "medium",
                     "ds":  54,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  true
                 },
                 {
                     "q":  "Có 3 bệnh nhân nặng cùng điều trị tại bệnh viện. Trong một giờ xác suất cần cấp cứu đối với 3 bệnh nhân tương ứng là 0,9; 0,85 và 0,8. Xác suất sao cho trong một giờ cả ba bệnh nhân đều cần cấp cứu bằng bao nhiêu?",
                     "opts":  [
                                  "0,003",
                                  "0,997",
                                  "0,388",
                                  "0,612"
                              ],
                     "ans":  3,
                     "source":  "Azota Buổi 2 (Bài 1–4)",
                     "exp":  "3 biến cố độc lập nên P(A₁A₂A₃) = 0,9 × 0,85 × 0,8 = 0,612.",
                     "quote":  "",
                     "ref":  "Azota Buổi 2 (Bài 1–4)",
                     "diff":  "easy",
                     "ds":  32,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  false
                 },
                 {
                     "q":  "Hai loại thuốc A và B cùng để điều trị một loại bệnh. Tỉ lệ khỏi của hai thuốc lần lượt là 0,9; 0,85 và tác dụng của hai thuốc là độc lập nhau. Tỉ lệ khỏi khi dùng phối hợp hai thuốc bằng bao nhiêu?",
                     "opts":  [
                                  "0,996",
                                  "0,965",
                                  "0,985",
                                  "0,923"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là C (0,985). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Một đoạn gen gồm có 2 gen X, 2 gen Y, 2 gen Z và 2 gen T liên kết ngẫu nhiên với nhau theo 1 hàng dọc. Xác suất để 2 gen X đứng cạnh nhau bằng bao nhiêu?",
                     "opts":  [
                                  "0,125",
                                  "0,25",
                                  "0,5",
                                  "0,75"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là B (0,25). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Xếp ngẫu nhiên 5 bệnh nhân vào 3 phòng bệnh I, II, III, mỗi phòng đều có thể chứa cả 3 bệnh nhân. Xác suất để phòng nào cũng có bệnh nhân bằng bao nhiêu?",
                     "opts":  [
                                  "0,62",
                                  "0,79",
                                  "0,41",
                                  "0,39"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là A (0,62). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Có 3 bệnh nhân nặng cùng điều trị tại bệnh viện. Trong một giờ xác suất cần cấp cứu đối với 3 bệnh nhân tương ứng là: 0,9; 0,85 và 0,8. Xác suất sao cho trong một giờ ít nhất một trong ba bệnh nhân cần cấp cứu bằng bao nhiêu?",
                     "opts":  [
                                  "0,997",
                                  "0,388",
                                  "0,612",
                                  "0,056"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là A (0,997). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Hai loại thuốc kháng sinh I và II cùng để điều trị một loại bệnh. Tỉ lệ kháng thuốc của hai thuốc lần lượt là 0,2; 0,1 và tác dụng của hai thuốc độc lập nhau. Tỉ lệ kháng thuốc khi dùng phối hợp hai kháng sinh trên bằng bao nhiêu?",
                     "opts":  [
                                  "0,10",
                                  "0,02",
                                  "0,28",
                                  "0,01"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là B (0,02). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Tỉ lệ bệnh B tại một địa phương là 0,02. Dùng một phản ứng giúp chẩn đoán, trong số những người bị bệnh thì 95% có phản ứng dương tính, trong số những người không bị bệnh thì 1% có phản ứng dương tính. Một người có phản ứng dương tính, xác suất người đó bị bệnh bằng bao nhiêu?",
                     "opts":  [
                                  "0,019",
                                  "0,99",
                                  "0,66",
                                  "0,95"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là C (0,66). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Một hộp thuốc có 16 ống trong đó 10 ống nước cất. Lấy ngẫu nhiên 3 ống, xác suất để trong 3 ống có ít nhất 2 ống nước cất bằng bao nhiêu?",
                     "opts":  [
                                  "0,70",
                                  "0,3",
                                  "0,48",
                                  "0,20"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là A (0,70). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Xác suất phản ứng thuốc của kháng sinh I và II lần lượt là 0,0015; 0,001. Một người dùng ngẫu nhiên 1 trong 2 kháng sinh trên. Một người dùng ngẫu nhiên 1 trong 2 kháng sinh trên và bị phản ứng, xác suất sao cho người đó dùng kháng sinh I bằng bao nhiêu?",
                     "opts":  [
                                  "0,00075",
                                  "0,5",
                                  "0,6",
                                  "0,4"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là C (0,6). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Một bài thi trắc nghiệm gồm 10 câu hỏi, mỗi câu hỏi có 4 phương án trả lời, trong đó chỉ có một phương án đúng. Một học sinh vì không học bài nên trả lời ngẫu nhiên cả 10 câu hỏi trên. Xác suất học sinh trên trả lời đúng 5 câu bằng bao nhiêu?",
                     "opts":  [
                                  "0,5",
                                  "0,25",
                                  "2×10−4",
                                  "0,06"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là D (0,06). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho dãy n phép thử Bernoulli với xác suất xảy ra biến cố A trong mỗi phép thử là p. Gọi X là số lần xuất hiện của A trong n phép thử. Khi đó P(X= k) được tính theo công thức nào?",
                     "opts":  [
                                  "P(X=k)=Cₙᵏpn−k(1−p)k",
                                  "P(X=k)=pk(1−p)n−k",
                                  "P(X=k)=pk",
                                  "P(X=k)=Cₙᵏpk(1−p)n−k"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là D (P(X=k)=Cₙᵏpk(1−p)n−k). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Công thức xác suất nhị thức áp dụng trong trường hợp nào?",
                     "opts":  [
                                  "Để tính xác suất của tích của hai hay nhiều biến cố",
                                  "Để tính số lần xảy ra của biến cố A trong dãy phép thử Becnuli",
                                  "Để tính xác suất của một biến cố mà việc xảy ra của biến cố đó phụ thuộc vào hai hay nhiều biến cố trước đó",
                                  "Để tính xác suất của tổng hai hay nhiều biến cố"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là C (Để tính xác suất của một biến cố mà việc xảy ra của biến cố đó phụ thuộc vào hai hay nhiều biến cố trước đó). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Xét các dãy phép thử.\n+ T­1: tung đồng xu 5 lần liên tiếp với A là biến cố xuất hiện mặt sấp trong mỗi lần tung.\n+ T2: lấy lần lượt không hoàn lại 5 viên bi từ một hộp đựng 5 viên bi xanh và 5 viên bi vàng, A là biến cố lấy được bi xanh trong mỗi lần.\n+ T3: một bác sĩ khám cho 5 bệnh nhân, A là biến cố bác sĩ chẩn đoán đúng cho mỗi bệnh nhân.\nTrong các dãy phép thử trên đâu là dãy phép thử Bernoulli?",
                     "opts":  [
                                  "T­1, T­3",
                                  "T­2, T­3",
                                  "T­1, T­2, T­3",
                                  "T­1, T­2"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là A (T­1, T­3). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho biến ngẫu nhiên X có hàm phân phối\nF(x). Khẳng định nào sau đây đúng?",
                     "opts":  [
                                  "F(x)=P(X\u003ex)",
                                  "F(x)=P(X≥x)",
                                  "F(x)=P(X≤x)",
                                  "F(x)=P(X\u003cx)"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là D (F(x)=P(X\u003cx)). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho các phép thử: tung một đồng xu 5 lần liên tiếp gọi X là số lần sấp; một bác sĩ khám cho 10 bệnh nhân gọi Y là số bệnh nhân được chẩn đoán đúng; chọn ngẫu nhiên một nam thanh niên Việt Nam gọi Z là chiều cao của người đó. Trong các biến ngẫu nhiên X, Y, Z đâu là biến ngẫu nhiên liên tục?",
                     "opts":  [
                                  "X",
                                  "Z",
                                  "Y",
                                  "X, Y"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là B (Z). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  false
                 },
                 {
                     "q":  "Khẳng định nào sau đây về biến ngẫu nhiên là đúng?",
                     "opts":  [
                                  "Biến ngẫu nhiên là một loại biến cố trong phép thử ngẫu nhiên",
                                  "Biến ngẫu nhiên là một đại lượng cố định trong phép thử ngẫu nhiên",
                                  "Biến ngẫu nhiên là một đại lượng trong phép thử ngẫu nhiên mà giá trị của nó thay đổi tuỳ theo kết quả của phép thử"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là C (Biến ngẫu nhiên là một đại lượng trong phép thử ngẫu nhiên mà giá trị của nó thay đổi tuỳ theo kết quả của phép thử). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho biến ngẫu nhiên X có bảng phân phối\n\n| X | 0 | 1 | 2 |\n| P | 0,2 | 0,5 | 0,3 |\n\nGọi F(x) là hàm phân phối của X. Tính T =\nF(0)+F(1)+F(1,5).",
                     "opts":  [
                                  "T=0,9",
                                  "T=1,2",
                                  "T=0,7",
                                  "T=1"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là A (T=0,9). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  true
                 },
                 {
                     "q":  "Một hộp có 5 quả cầu xanh và 6 quả cầu đỏ, các quả cầu có cùng kích thước. Lấy ngẫu nhiên 2 quả cầu, gọi X là số quả cầu xanh trong hai quả lấy ra. Tập giá trị của X là tập nào?",
                     "opts":  [
                                  "{0;1}",
                                  "{1;2}",
                                  "{0;1;2;3;4;5}",
                                  "{0;1;2}"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là D ({0;1;2}). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Một bài thi trắc nghiệm gồm 10 câu hỏi, mỗi câu hỏi có 4 phương án trả lời, trong đó chỉ có một phương án đúng. Một học sinh vì không học bài nên trả lời ngẫu nhiên cả 10 câu hỏi trên. Gọi X là biến ngẫu nhiên chỉ số câu trả lời đúng của sinh viên. Số phần tử của X là?",
                     "opts":  [
                                  "1",
                                  "10",
                                  "11",
                                  "4"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là C (11). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho các phép thử: tung một đồng xu 5 lần liên tiếp gọi X là số lần sấp; một bác sĩ khám cho 10 bệnh nhân gọi Y là số bệnh nhân được chẩn đoán đúng; chọn ngẫu nhiên một nam thanh niên Việt Nam gọi Z là chiều cao của người đó. Trong các biến ngẫu nhiên X, Y, Z đâu là biến ngẫu nhiên rời rạc?",
                     "opts":  [
                                  "Y, Z",
                                  "Z",
                                  "X, Y",
                                  "X, Z"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là C (X, Y). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho X là một biến ngẫu nhiên. Phương sai của X được tính theo công thức nào sau đây?",
                     "opts":  [
                                  "D(X)=M[X−M(X)]2",
                                  "D(X)=M[X−M(X)]3",
                                  "D(X)=M[X−M(X)]4",
                                  "D(X)=M[X−M(X)]"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là A (D(X)=M[X−M(X)]2). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho biến ngẫu nhiên rời rạc X có bảng phân phối như sau:\n\n| X | x1 | x2 | … | xn |\n| P | p1 | p2 | … | pn |\n\nKì vọng của X được tính bởi công thức nào sau đây?",
                     "opts":  [
                                  "M(X)=x13p1+x23p2+...+xn3pn",
                                  "M(X)=x1p1+x2p2+...+xnpn.",
                                  "M(X)=x12p1+x22p2+...+xn2pn",
                                  "M(X)=x14p1+x24p2+...+xn4pn"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là B (M(X)=x1p1+x2p2+...+xnpn.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  true
                 },
                 {
                     "q":  "Cho biến ngẫu nhiên liên tục X có hàm mật độ\nf(x). Kì vọng của X được tính theo công thức nào sau đây?",
                     "opts":  [
                                  "M(X)=∫−∞+∞x2f(x)dx",
                                  "M(X)=∫−∞+∞f(x)dx",
                                  "M(X)=x∫−∞+∞f(x)dx",
                                  "M(X)=∫−∞+∞xf(x)dx"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là D (M(X)=∫−∞+∞xf(x)dx). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho biến ngẫu nhiên rời rạc X có bảng phân phối:\n\n| X | 1 | 2 | 3 | 4 |\n| P | 0,1 | 0,3 | 0,4 | 0,2 |\n\nPhương sai của X bằng bao nhiêu?",
                     "opts":  [
                                  "0,62",
                                  "0,81",
                                  "1,21",
                                  "1,45"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là B (0,81). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  true
                 },
                 {
                     "q":  "Cho X là một biến ngẫu nhiên. Độ lệch chuẩn của X được tính theo công thức nào sau đây?",
                     "opts":  [
                                  "σ(X)=M[X−M(X)]2",
                                  "σ(X)=M[X−M(X)]",
                                  "σ(X)=M[X−M(X)]2",
                                  "σ(X)=M[X−M(X)]4"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là A (σ(X)=M[X−M(X)]2). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho biến ngẫu nhiên liên tục X có hàm mật độ\n\nf(x)={34(1−x2)   khi  x∈[−1;1],0                     khi  x∉[−1;1].\nKì vọng của X bằng bao nhiêu?",
                     "opts":  [
                                  "0,3",
                                  "0",
                                  "0,7",
                                  "0,2"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là B (0). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho biến ngẫu nhiên rời rạc X có bảng phân phối:\n\n| X | 1 | 2 | 3 | 4 |\n| P | 0,1 | 0,3 | 0,4 | 0,2 |\n\nKì vọng của X bằng bao nhiêu?",
                     "opts":  [
                                  "1,45",
                                  "2,70",
                                  "0,62",
                                  "1,21"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 2",
                     "exp":  "Đáp án đúng là B (2,70). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 2",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  true
                 }
             ],
    "dt03":  [
                 {
                     "q":  "Điều trị cho 30 người bệnh sau một thời gian bác sĩ thấy: 8 người khỏi bệnh sau 7 ngày, 12 người khỏi bệnh sau 8 ngày, 10 người khỏi bệnh sau 9 ngày. Gọi X là số ngày khỏi bệnh của bệnh nhân. Hàm phân phối F(x) của X là hàm số nào sau đây?",
                     "opts":  [
                                  "F(x) = 0 (x≤8); 0,23 (8\u003cx≤10); 0,50 (10\u003cx≤12); 1 (x\u003e12)",
                                  "F(x) = 0 (x≤7); 0,27 (7\u003cx≤8); 0,67 (8\u003cx≤9); 1 (x\u003e9)",
                                  "F(x) = 0 (x≤7); 0,23 (7\u003cx≤8); 0,50 (8\u003cx≤9); 1 (x\u003e9)",
                                  "F(x) = 0 (x≤8); 0,292 (8\u003cx≤10); 0,667 (10\u003cx≤12); 1 (x\u003e12)"
                              ],
                     "ans":  1,
                     "source":  "Azota Buổi 3 (Bài 4–7)",
                     "exp":  "Bảng phân phối xác suất: P(X=7) = 8/30 ≈ 0,27; P(X=8) = 12/30 = 0,40; P(X=9) = 10/30 ≈ 0,33. Do đó F(x) = P(X\u003cx): 0 khi x≤7; 0,27 khi 7\u003cx≤8; 0,27+0,40 = 0,67 khi 8\u003cx≤9; 1 khi x\u003e9.",
                     "quote":  "",
                     "ref":  "Azota Buổi 3 (Bài 4–7)",
                     "diff":  "medium",
                     "ds":  58,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true
                 },
                 {
                     "q":  "Cho biến ngẫu nhiên liên tục X có hàm mật độ f(x) = cos(x) nếu x ∈ [0; π/2], và f(x) = 0 nếu x ∉ [0; π/2]. Kỳ vọng E(X) của X bằng bao nhiêu?",
                     "opts":  [
                                  "π/2 − 1",
                                  "0",
                                  "1,23",
                                  "π/2"
                              ],
                     "ans":  0,
                     "source":  "Azota Buổi 3 (Bài 4–7)",
                     "exp":  "E(X) = ∫₀^(π/2) x·cos(x)dx = [x·sin(x) + cos(x)]₀^(π/2) = (π/2·1 + 0) − (0 + 1) = π/2 − 1 ≈ 0,5708.",
                     "quote":  "",
                     "ref":  "Azota Buổi 3 (Bài 4–7)",
                     "diff":  "hard",
                     "ds":  74,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true
                 },
                 {
                     "q":  "Biết 2% dân số mắc bệnh B. Người ta chẩn đoán bệnh này bằng xét nghiệm T có độ nhạy 0,995 và độ đặc hiệu 0,998. Để chắc chắn hơn, người cho kết quả dương tính được xét nghiệm lại lần hai (độc lập). Nếu một người có kết quả cả 2 lần xét nghiệm đều dương tính thì xác suất người đó thật sự có bệnh là bao nhiêu?",
                     "opts":  [
                                  "0,9997",
                                  "0,9995",
                                  "0,9998",
                                  "0,9996"
                              ],
                     "ans":  2,
                     "source":  "Azota Buổi 3 (Bài 4–7)",
                     "exp":  "Theo công thức Bayes cho 2 lần dương tính liên tiếp: P(B | +₁,+₂) = [0,02 × 0,995²] / [0,02 × 0,995² + 0,98 × 0,002²] = 0,0198005 / (0,0198005 + 0,00000392) ≈ 0,9998.",
                     "quote":  "",
                     "ref":  "Azota Buổi 3 (Bài 4–7)",
                     "diff":  "hard",
                     "ds":  84,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true
                 },
                 {
                     "q":  "Cho biến ngẫu nhiên liên tục X có hàm mật độ f(x) = cos(x) nếu x ∈ [0; π/2], và f(x) = 0 nếu x ∉ [0; π/2]. Phương sai D(X) của X bằng bao nhiêu?",
                     "opts":  [
                                  "1,23",
                                  "−0,22",
                                  "π/2 − 1",
                                  "π − 3"
                              ],
                     "ans":  3,
                     "source":  "Azota Buổi 3 (Bài 4–7)",
                     "exp":  "E(X²) = ∫₀^(π/2) x²·cos(x)dx = (π/2)² − 2. Với E(X) = π/2 − 1, ta có D(X) = E(X²) − [E(X)]² = (π²/4 − 2) − (π²/4 − π + 1) = π − 3 ≈ 0,1416.",
                     "quote":  "",
                     "ref":  "Azota Buổi 3 (Bài 4–7)",
                     "diff":  "hard",
                     "ds":  80,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true
                 },
                 {
                     "q":  "Tại một địa phương xuất hiện dịch bệnh B. Dùng một xét nghiệm giúp chẩn đoán thấy tỉ lệ người có kết quả dương tính là 0,2. Biết giá trị tiên đoán dương tính bằng 0,98 và giá trị tiên đoán âm tính bằng 0,96. Độ đặc hiệu của xét nghiệm bằng bao nhiêu?",
                     "opts":  [
                                  "0,98",
                                  "0,99",
                                  "0,97",
                                  "0,96"
                              ],
                     "ans":  1,
                     "source":  "Azota Buổi 3 (Bài 4–7)",
                     "exp":  "P(+) = 0,2 → P(−) = 0,8. Số không bệnh \u0026 âm tính: P(B̄ ∩ −) = 0,8 × 0,96 = 0,768. Số không bệnh \u0026 dương tính: P(B̄ ∩ +) = 0,2 × (1 − 0,98) = 0,004. Tổng không bệnh P(B̄) = 0,768 + 0,004 = 0,772. Độ đặc hiệu Sp = 0,768 / 0,772 ≈ 0,9948 ≈ 0,99.",
                     "quote":  "",
                     "ref":  "Azota Buổi 3 (Bài 4–7)",
                     "diff":  "hard",
                     "ds":  82,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true
                 },
                 {
                     "q":  "Điều trị cho 30 người bệnh sau một thời gian bác sĩ thấy: 8 người khỏi bệnh sau 7 ngày, 12 người khỏi bệnh sau 8 ngày, 10 người khỏi bệnh sau 9 ngày. Phương sai số ngày khỏi bệnh của phương pháp điều trị trên bằng bao nhiêu?",
                     "opts":  [
                                  "2,1",
                                  "1,6",
                                  "0,6",
                                  "1,1"
                              ],
                     "ans":  2,
                     "source":  "Azota Buổi 3 (Bài 4–7)",
                     "exp":  "E(X) = (7×8 + 8×12 + 9×10)/30 = 242/30 = 8,067. E(X²) = (49×8 + 64×12 + 81×10)/30 = 1970/30 = 65,667. Phương sai D(X) = 65,667 − (8,067)² ≈ 0,596 ≈ 0,6.",
                     "quote":  "",
                     "ref":  "Azota Buổi 3 (Bài 4–7)",
                     "diff":  "medium",
                     "ds":  60,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true
                 },
                 {
                     "q":  "Tỉ lệ mắc cận thị của sinh viên tại một trường đại học là 0,3. Cần chọn ít nhất bao nhiêu sinh viên để xác suất trong đó có ít nhất 1 sinh viên cận thị lớn hơn 0,99?",
                     "opts":  [
                                  "12",
                                  "99",
                                  "13",
                                  "100"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là C (13). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Tại một địa phương xuất hiện dịch bệnh B. Dùng một xét nghiệm giúp chẩn đoán thấy tỉ lệ người có kết quả dương tính là 0,2. Biết giá trị của kết quả dương tính bằng 0,98; giá trị của kết quả âm tính bằng 0,96. Độ nhạy của xét nghiệm bằng bao nhiêu?",
                     "opts":  [
                                  "0,95",
                                  "0,85",
                                  "0,86",
                                  "0,96"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là C (0,86). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Cho biến ngẫu nhiên liên tục X có hàm mật độ\n\nf(x)={34(1−x2)   khi  x∈[−1;1],0                     khi  x∉[−1;1].\n\nP(0≤X\u003c0,5)bằng bao nhiêu?",
                     "opts":  [
                                  "0,75",
                                  "0,35",
                                  "0,34",
                                  "0,54"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là C (0,34). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Tỉ lệ khỏi bệnh Y khi điều trị bởi một phương pháp là 95%. Sử dụng phương pháp này cho 50 bệnh nhân mắc bệnh Y. Xác suất để cả 50 bệnh nhân đều khỏi bệnh bằng bao nhiêu?",
                     "opts":  [
                                  "0,92",
                                  "0,08",
                                  "0,95",
                                  "0,9"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là B (0,08). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Điều trị cho 30 người bệnh sau một thời gian bác sĩ thấy: 8 người khỏi bệnh sau 7 ngày, 12 người khỏi bệnh sau 8 ngày, 10 người khỏi bệnh sau 9 ngày. Gọi X là số ngày khỏi bệnh của bệnh nhân. Bảng phân phối của X là bảng nào sau đây?",
                     "opts":  [
                                  "X = [7; 8; 9], P = [0,23; 0,27; 0,30]",
                                  "X = [7; 8; 9], P = [0,27; 0,40; 0,33]",
                                  "X = [8; 12; 10], P = [0,23; 0,27; 0,30]",
                                  "X = [8; 12; 10], P = [0,292; 0,333; 0,375]"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là B (X = [7; 8; 9], P = [0,27; 0,40; 0,33]). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  false,
                     "imgs":  [
                                  "files/images/quiz_dt/b3_q14_A.png",
                                  "files/images/quiz_dt/b3_q14_B.png",
                                  "files/images/quiz_dt/b3_q14_C.png",
                                  "files/images/quiz_dt/b3_q14_D.png"
                              ]
                 },
                 {
                     "q":  "Điều trị cho 30 người bệnh sau một thời gian bác sĩ thấy: 8 người khỏi bệnh sau 7 ngày, 12 người khỏi bệnh sau 8 ngày, 10 người khỏi bệnh sau 9 ngày. Số ngày khỏi bệnh trung bình của phương pháp điều trị trên bằng bao nhiêu?",
                     "opts":  [
                                  "8,3",
                                  "7,9",
                                  "8,1",
                                  "8,7"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là C (8,1). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Sử dụng xét nghiệm troponin trong chẩn đoán nhồi máu cơ tim trên 718 bệnh nhân tại một khoa cấp cứu của một bệnh viện người ta được kết quả sau:\n\n| | Bị bệnh | Không bị bệnh | Tổng |\n| Dương tính | 102 | 42 | 144 |\n| Âm tính | 21 | 553 | 574 |\n| Tổng | 123 | 595 | 718 |\n\nTỉ lệ âm tính giả của xét nghiệm bằng bao nhiêu?",
                     "opts":  [
                                  "0,04",
                                  "0,17",
                                  "0.03",
                                  "0,035"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là B (0,17). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Tại một địa phương xuất hiện dịch bệnh B. Dùng một xét nghiệm giúp chẩn đoán thấy tỉ lệ người có kết quả dương tính là 0,2. Biết giá trị của kết quả dương tính bằng 0,98; giá trị của kết quả âm tính bằng 0,96. Giá trị của xét nghiệm bằng bao nhiêu?",
                     "opts":  [
                                  "0,964",
                                  "0,990",
                                  "0,984",
                                  "0,960"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là A (0,964). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Tại một địa phương xuất hiện dịch bệnh B. Dùng một xét nghiệm giúp chẩn đoán thấy tỉ lệ người có kết quả dương tính là 0,2. Biết giá trị của kết quả dương tính bằng 0,98; giá trị của kết quả âm tính bằng 0,96. Tỉ lệ bị bệnh B ở địa phương trên bằng bao nhiêu?",
                     "opts":  [
                                  "0,228",
                                  "0,196",
                                  "0,220",
                                  "0,200"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là A (0,228). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Tỉ lệ mắc cận thị của sinh viên tại một trường đại học là 0,3. Chọn ngẫu nhiên 20 sinh viên. Số sinh viên cận thị có xác suất xảy ra cao nhất bằng bao nhiêu?",
                     "opts":  [
                                  "1",
                                  "3",
                                  "2",
                                  "6"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là D (6). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho X là biến ngẫu nhiên có phân phối chuẩn với hàm mật độ\nf(x). Khi đó,\nf(x) phụ thuộc vào mấy tham số?",
                     "opts":  [
                                  "4",
                                  "1",
                                  "2",
                                  "3"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là C (2). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Chiều cao của nam thanh niên Việt Nam có phân phối chuẩn với μ=164,5cm,σ=6cm. Tỉ lệ nam thanh niên Việt Nam có chiều cao từ 165cm đến 175cm bằng bao nhiêu?",
                     "opts":  [
                                  "0,19",
                                  "0,49",
                                  "0,43",
                                  "0,73"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là C (0,43). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho X là biến ngẫu nhiên có phân phối chuẩn với tham số (μ,σ²). Khi đó, kì vọng và phương sai của X bằng bao nhiêu?",
                     "opts":  [
                                  "M(X)=σ²n, D(X)=μ",
                                  "M(X)=σ², D(X)=μ",
                                  "M(X)=μ, D(X)=σ²n",
                                  "M(X)=μ, D(X)=σ²"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là D (M(X)=μ, D(X)=σ²). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Giả sử biến ngẫu nhiên X có phân phối chuẩn với tham số (μ,σ²). Khi đó xác suất để X nhận giá trị trong khoảng (a; b) được tính bởi công thức nào?",
                     "opts":  [
                                  "P(a\u003cX\u003cb)=Πb-μ-Π(a-μ)",
                                  "P(a\u003cX\u003cb)=Πb-μσ²-Πa-μσ²",
                                  "P(a\u003cX\u003cb)=Πb-μσ-Πa-μσ",
                                  "P(a\u003cX\u003cb)=Πb-μσ-Πa-μσ"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là C (P(a\u003cX\u003cb)=Πb-μσ-Πa-μσ). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho Π(x) là hàm phân phối của biến ngẫu nhiên có phân phối chuẩn tắc. Tính\nT=Π(1,52)+Π(−0,75)+Π(5)?",
                     "opts":  [
                                  "T = 1612",
                                  "T = 1611",
                                  "T = 2,1611",
                                  "T = 1,1611"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là C (T = 2,1611). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Khẳng định nào sau đây về mẫu nghiên cứu là đúng",
                     "opts":  [
                                  "Toàn thể số liệu mà người nghiên cứu thu thập được",
                                  "Mẫu là toàn thể các phần tử cần nghiên cứu",
                                  "Mẫu là số phần tử đại diện cho các phần tử cần nghiên cứu"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là C (Mẫu là số phần tử đại diện cho các phần tử cần nghiên cứu). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Phát biểu nào sau đây về tần suất của một số liệu xi là đúng?",
                     "opts":  [
                                  "Tần suất là tỉ số của tần số của số liệu chia cho cỡ mẫu.",
                                  "Tần suất là số lần lặp lại của số liệu.",
                                  "Tần suất là tỉ số của cỡ mẫu chia cho tần số của số liệu."
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là A (Tần suất là tỉ số của tần số của số liệu chia cho cỡ mẫu.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho mẫu số liệu\n \nĐộ lệch chuẩn mẫu bằng bao nhiêu (tính gần đúng đến 3 chữ số sau dấu phẩy)?\n(Bảng số liệu: xᵢ = [11; 14; 16; 17; 18; 19; 20; 21; 22; 23], nᵢ = [3; 5; 4; 4; 6; 7; 6; 5; 4; 5])",
                     "opts":  [
                                  "3,201",
                                  "10,247",
                                  "10,461",
                                  "3,234"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là A (3,201). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false,
                     "imgs":  [
                                  "files/images/quiz_dt/b3_q33.png"
                              ]
                 },
                 {
                     "q":  "Khám cho 803 người ở xã A thấy 98 người bị bệnh về phổi. Khoảng tin cậy của tỉ lệ bị bệnh về phổi ở xã A với độ tin cậy 95% là?",
                     "opts":  [
                                  "(0,095; 0,149)",
                                  "(0,103; 0,141)",
                                  "(0,099; 0,145)",
                                  "(\n0,092;0,152)"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là C ((0,099; 0,145)). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Giả sử một biến ngẫu nhiên X của một tổng thể có phân phối phụ thuộc vào tham số\nθ. Khi nào\n(G1^;G2^) được gọi là khoảng tin cậy của\nθ với độ tin cậy\nβ ?",
                     "opts":  [
                                  "Khi xác suất\n(G1^;G2^) chứa\nθ bằng\n1−β",
                                  "Khi\n(G1^;G2^) chứa\nθ",
                                  "Khi xác suất\n[G1^;G2^] chứa\nθ bằng\nβ",
                                  "Khi xác suất\n(G1^;G2^) chứa\nθ bằng\nβ"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là C (Khi xác suất\n[G1^;G2^] chứa\nθ bằng\nβ). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Công thức nào xác định cỡ mẫu n cho bài toán ước lượng tỉ lệ với độ tin cậy β và sai số không vượt quá ε?",
                     "opts":  [
                                  "n≥uα224ε2",
                                  "n≥uα224ε",
                                  "n≥uα24ε2",
                                  "n≥uα24ε2"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là A (n≥uα224ε2). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Ure trong máu (mmol/l) của 25 bệnh nhân mắc bệnh\nYcó kết quả sau:\n \nBiết ure trong máu của các bệnh nhân mắc bệnh\nYcó phân phối chuẩn. Khoảng tin cậy của ure trong máu trung bình của các bệnh nhân mắc bệnh\nYở độ tin cậy 99% là?\n(Bảng số liệu: Ure (cg/l) = [2,4; 2,6; 3,0; 3,5; 4,0; 4,5; 5,0], Số người = [2; 3; 4; 5; 6; 2; 3])",
                     "opts":  [
                                  "(3,20; 4,01)",
                                  "(3,33; 3,88)",
                                  "(3,27; 3,94)",
                                  "(3,15; 4,06)"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là D ((3,15; 4,06)). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true,
                     "imgs":  [
                                  "files/images/quiz_dt/b3_q37.png"
                              ]
                 },
                 {
                     "q":  "Công thức nào xác định khoảng tin cậy cho giá trị trung bình của một biến ngẫu nhiên có phân phối chuẩn trong trường hợp chưa biết phương sai?",
                     "opts":  [
                                  "X--uα2S\u0027n;X-+uα2S\u0027n",
                                  "X--uα2σn;X-+uα2σn",
                                  "X--tn-1;α2σn;X-+tn-1;α2σn",
                                  "X--tn-1;α2S\u0027n;X-+tn-1;α2S\u0027n"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là D (X--tn-1;α2S\u0027n;X-+tn-1;α2S\u0027n). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Công thức nào xác định khoảng tin cậy cho tỉ lệ xảy ra đặc tính (biến cố) A?",
                     "opts":  [
                                  "f-tn-1;α2f(1-f)n;w+tn-1;α2f(1-f)n",
                                  "f-uα2f(1-f)n;f+uα2f(1-f)n",
                                  "f-uα2f(1-f)n-1;f+uα2f(1-f)n-1",
                                  "f-uα2f(1+f)n;f+uα2f(1+f)n"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 3",
                     "exp":  "Đáp án đúng là B (f-uα2f(1-f)n;f+uα2f(1-f)n). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 3",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 }
             ],
    "dt04":  [
                 {
                     "q":  "Chiều cao trung bình của 1000 nam thanh niên Việt Nam là 160,7 cm, độ lệch chuẩn mẫu hiệu chỉnh là 10,8 cm. Biết chiều cao có phân phối chuẩn. Khoảng tin cậy của chiều cao trung bình với độ tin cậy 95% là bao nhiêu? (Biết u₀,₀₅ = 1,645; u₀,₀₂₅ = 1,96; u₀,₀₁ = 2,3; u₀,₀₀₅ = 2,6)",
                     "opts":  [
                                  "(160,03; 161,37)",
                                  "(159,11; 161,05)",
                                  "(158,24; 162,16)",
                                  "(160,03; 162,27)"
                              ],
                     "ans":  0,
                     "source":  "Azota Buổi 4 (Bài 9 \u0026 15)",
                     "exp":  "Với n = 1000 \u003e 30, độ tin cậy 95% → u₀,₀₂₅ = 1,96. Sai số ε = 1,96 × 10,8 / √1000 ≈ 0,669 ≈ 0,67. Khoảng tin cậy: 160,7 ± 0,67 = (160,03; 161,37).",
                     "quote":  "",
                     "ref":  "Azota Buổi 4 (Bài 9 \u0026 15)",
                     "diff":  "medium",
                     "ds":  56,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  true
                 },
                 {
                     "q":  "Điều tra Cholesterol (mg%) trong máu trên 25 bệnh nhân mắc bệnh Y thu được bảng số liệu: Xi = [152, 154, 156, 158, 159, 160, 161] với tần số tương ứng ni = [3, 4, 3, 4, 2, 4, 5]. Giao độ mẫu (khoảng biến thiên) của mẫu số liệu trên là bao nhiêu?",
                     "opts":  [
                                  "9",
                                  "158",
                                  "152",
                                  "161"
                              ],
                     "ans":  0,
                     "source":  "Azota Buổi 4 (Bài 9 \u0026 15)",
                     "exp":  "Giao độ mẫu (R) = X_max − X_min = 161 − 152 = 9.",
                     "quote":  "",
                     "ref":  "Azota Buổi 4 (Bài 9 \u0026 15)",
                     "diff":  "easy",
                     "ds":  25,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false
                 },
                 {
                     "q":  "Điều tra Cholesterol (mg%) trong máu trên 25 bệnh nhân mắc bệnh Y thu được bảng số liệu: Xi = [152, 154, 156, 158, 159, 160, 161] với tần số tương ứng ni = [3, 4, 3, 4, 2, 4, 5]. Độ lệch chuẩn mẫu hiệu chỉnh (S\u0027) của số liệu trên bằng bao nhiêu? (Lưu ý: Phương sai hiệu chỉnh S\u0027² = 9,92)",
                     "opts":  [
                                  "3,15",
                                  "9,92",
                                  "9,52",
                                  "3,09"
                              ],
                     "ans":  0,
                     "source":  "Azota Buổi 4 (Bài 9 \u0026 15)",
                     "exp":  "Từ bảng số liệu n = 25: trung bình x̄ = 157,44; phương sai mẫu S² = 9,526; phương sai mẫu hiệu chỉnh S\u0027² = 25/24 × 9,526 = 9,923; độ lệch chuẩn mẫu hiệu chỉnh S\u0027 = √9,923 ≈ 3,15 (đề Azota gốc ghi nhầm chữ \u0027Phương sai\u0027 nhưng chấm đáp án A = 3,15 là S\u0027).",
                     "quote":  "",
                     "ref":  "Azota Buổi 4 (Bài 9 \u0026 15)",
                     "diff":  "medium",
                     "ds":  58,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true
                 },
                 {
                     "q":  "Dùng thuốc PAS điều trị cho 100 bệnh nhân mắc bệnh lao thấy khỏi 82 người. Khoảng tin cậy của tỉ lệ khỏi bệnh khi điều trị bằng thuốc PAS với độ tin cậy 99% là bao nhiêu?",
                     "opts":  [
                                  "(0,74; 0,90)",
                                  "(0,73; 0,91)",
                                  "(0,72; 0,92)",
                                  "(0,69; 0,95)"
                              ],
                     "ans":  2,
                     "source":  "Azota Buổi 4 (Bài 9 \u0026 15)",
                     "exp":  "f = 82/100 = 0,82; n = 100. Với độ tin cậy 99%, u₀,₀₀₅ = 2,576 (hoặc 2,58). Sai số ε = 2,576 × √(0,82×0,18/100) ≈ 0,099 ≈ 0,10. KTC 99% là (0,82 − 0,10; 0,82 + 0,10) = (0,72; 0,92).",
                     "quote":  "",
                     "ref":  "Azota Buổi 4 (Bài 9 \u0026 15)",
                     "diff":  "medium",
                     "ds":  60,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  true
                 },
                 {
                     "q":  "Điều tra nhịp mạch của 49 người làm nghề A: Xi (lần/phút) = [68, 69, 70, 72, 74, 75, 76, 78, 79, 80] với tần số ni = [5, 4, 5, 4, 4, 5, 7, 4, 6, 5]. Khoảng tin cậy của nhịp mạch trung bình ở độ tin cậy 95% là bao nhiêu?",
                     "opts":  [
                                  "(73,17; 75,52)",
                                  "(73,39; 75,30)",
                                  "(72,77; 75,92)",
                                  "(73,21; 75,49)"
                              ],
                     "ans":  0,
                     "source":  "Azota Buổi 4 (Bài 9 \u0026 15)",
                     "exp":  "n = 49 \u003e 30; trung bình mẫu x̄ = 3643/49 ≈ 74,347; độ lệch chuẩn hiệu chỉnh S\u0027 ≈ 4,196. Với độ tin cậy 95% (u₀,₀₂₅ = 1,96): ε = 1,96 × 4,196 / √49 ≈ 1,175 → KTC = (73,17; 75,52).",
                     "quote":  "",
                     "ref":  "Azota Buổi 4 (Bài 9 \u0026 15)",
                     "diff":  "hard",
                     "ds":  70,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true
                 },
                 {
                     "q":  "Cho mẫu số liệu: xi = [11, 14, 16, 17, 18, 19, 20, 21, 22, 23] với tần số tương ứng ni = [3, 5, 4, 4, 6, 7, 6, 5, 4, 5]. Mốt mẫu (Mo) có giá trị là bao nhiêu?",
                     "opts":  [
                                  "19",
                                  "3",
                                  "7",
                                  "11"
                              ],
                     "ans":  0,
                     "source":  "Azota Buổi 4 (Bài 9 \u0026 15)",
                     "exp":  "Mốt mẫu (Mo) là giá trị xi có tần số xuất hiện lớn nhất. Giá trị xi = 19 có tần số cao nhất là ni = 7 → Mo = 19.",
                     "quote":  "",
                     "ref":  "Azota Buổi 4 (Bài 9 \u0026 15)",
                     "diff":  "easy",
                     "ds":  22,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho X là biến ngẫu nhiên có phân phối chuẩn với tham số (μ,σ²). Khi đó, biến ngẫu nhiên nào sau đây có phân phối chuẩn tắc?",
                     "opts":  [
                                  "X−μσ²",
                                  "X−μσ",
                                  "X−σμ",
                                  "X−σ²μ"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là B (X−μσ). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Chiều cao của nữ thanh niên Việt Nam có phân phối chuẩn với μ=155cm, σ=6cm. Gọi a là giá trị để tỉ lệ nữ thanh niên Việt Nam có chiều cao lớn hơn a bằng 95%. Giá trị của a (tính gần đúng đến hàng đơn vị) bằng bao nhiêu? Cho Π(1,2816) = 0,9; Π(1,6449) = 0,95; Π(1,96) = 0,975.",
                     "opts":  [
                                  "a=145cm.",
                                  "a=165cm.",
                                  "a=155cm.",
                                  "a=175cm."
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là A (a=145cm.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Điều tra Cholestrol (mg%) trong máu trên 25 bệnh nhân mắc bệnh\nYcó kết quả sau:\n\n| Xi | 152 | 154 | 156 | 158 | 159 | 160 | 161 |\n| ni | 3 | 4 | 3 | 4 | 2 | 4 | 5 |\n\nTrung vị của mẫu số liệu trên là bao nhiêu?",
                     "opts":  [
                                  "158",
                                  "9",
                                  "161",
                                  "152"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là A (158). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Khảo sát ngẫu nhiên 1000 học sinh trung học cơ sở ở Việt Nam thấy có 273 em mắc các tật về mắt (cận thị, loạn thị). Tìm khoảng tin cậy của số số học sinh trung học cơ sở ở Việt Nam mắc các tật về mắt với độ tin cậy 99%, biết ở Việt Nam hiện có 5625000 học sinh trung học cơ sở.",
                     "opts":  [
                                  "(1274869; 1796380)",
                                  "(1351278; 1719972)",
                                  "(1380305; 1690945)",
                                  "(1331506; 1739743)"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là D ((1331506; 1739743)). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Cho X là một biến ngẫu nhiên có phân phối chuẩn tắc có hàm phân phối là Π(x). Khẳng định nào sau đây đúng?",
                     "opts":  [
                                  "Π(-x)=1+Π(x)",
                                  "Π(-x)=Π(x)",
                                  "Π(-x)=-Π(x)",
                                  "Π(-x)=1-Π(x)"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là D (Π(-x)=1-Π(x)). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Một nhà máy sản xuất loại thuốc A, qua kiểm tra chất lượng cho thấy đường kính viên thuốc có phân phối chuẩn với giá trị trung bình là\nμ=10mm, độ lệch chuẩn\nσ=0,5mm. Một viên thuốc được xem là đạt tiêu chuẩn nếu đường kính sai không quá 1 mm so với đường kính trung bình. Tỉ lệ viên thuốc đạt yêu cầu của nhà máy bằng bao nhiêu? Cho Π(3,1) = 0,999; Π(2,1) = 0,982; Π(2) = 0,9772?",
                     "opts":  [
                                  "95%",
                                  "99,8%",
                                  "99,5%",
                                  "95,8%"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là A (95%). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Một tổ chức xã hội vừa thực hiện một nghiên cứu về chi phí cho việc hút thuốc lá và thu được độ lệch chuẩn bằng 60.000 đồng. Số liệu điều tra trên mẫu 81 người hút thuốc lá thường xuyên cho thấy mức chi trung bình 1 tuần là 150.000 đồng. Nếu muốn ước lượng chi tiêu trung bình cho thuốc lá đạt độ chính xác là 12.000 đồng và độ tin cậy 99% thì cần điều tra ít nhất bao nhiêu người?",
                     "opts":  [
                                  "160",
                                  "130",
                                  "165",
                                  "135"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là C (165). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Điều tra Cholestrol (mg%) trong máu trên 25 bệnh nhân mắc bệnh\nYcó kết quả sau:\n\n| Xi | 152 | 154 | 156 | 158 | 159 | 160 | 161 |\n| ni | 3 | 4 | 3 | 4 | 2 | 4 | 5 |\n\nTrung bình của mẫu số liệu trên là bao nhiêu?",
                     "opts":  [
                                  "9,92",
                                  "158",
                                  "157.4",
                                  "161"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là C (157.4). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Chiều cao của nữ thanh niên Việt Nam có phân phối chuẩn với μ=155cm, σ=6cm. Biết Π(0,83) = 0,7967; Π(1,67) = 0,9525. Tỉ lệ nữ thanh niên Việt Nam có chiều cao từ 150cm đến 160cm bằng bao nhiêu?",
                     "opts":  [
                                  "0,59",
                                  "0,80",
                                  "0,75",
                                  "0,62"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là A (0,59). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Để ước lượng số người hút thuốc lá ở địa phương A người ta ghi tên ngẫu nhiên 1000 người hút thuốc lá ở địa phương đó. Sau một thời gian người ta lại khảo sát ngẫu nhiên 200 người hút thuốc lá ở địa phương A thì thấy trong số đó có 125 người đã được ghi tên. Với số liệu trên khoảng tin cậy của tổng số người hút thuốc lá ở địa phương A ở độ tin cậy 95% là khoảng nào?",
                     "opts":  [
                                  "(1538;1667)",
                                  "(1467; 1758)",
                                  "(1526; 1681)",
                                  "(1445; 1792)"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là D ((1445; 1792)). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Bài toán so sánh hai phương sai của hai biến ngẫu nhiên X, Y có phân phối chuẩn với đối thuyết hai phía mức ý nghĩa α. Nếu sử dụng hai mẫu số liệu tương ứng có cỡ n và m, tính được S\u0027ₓ²\u003eS\u0027ᵧ² thì ta tính giá trị kiểm định T và giá trị tới hạn\ntα theo công thức nào?",
                     "opts":  [
                                  "T=S\u0027ₓ²S\u0027ᵧ² và tα=fn-1;m-1;α.",
                                  "T=S\u0027ᵧ²S\u0027ₓ² và tα=fn-1;m-1;α.",
                                  "T=S\u0027ₓ²S\u0027ᵧ² và tα=fm-1;n-1;α.",
                                  "T=S\u0027ᵧ²S\u0027ₓ² và tα=fm-1;n-1;α."
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là A (T=S\u0027ₓ²S\u0027ᵧ² và tα=fn-1;m-1;α.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Đo đường kính (mm) của những viên thuốc do 2 máy thuộc 2 loại dập ra có số liệu:\nĐường kính của những viên thuốc do máy I dập ra: 5,21 5,21 5,23 5,23 5,24 5,25 5,25 5,25 5,25 5,25 5,25 5,26 5,26 5,26 5,27 5,27 5,27 5,27 5,27 5,27 5,27 5,28 5,28 5,28.\nĐường kính của những viên thuốc do máy II dập ra: 5,19 5,19 5,19 5,19 5,21 5,21 5,25 5,25 5,25 5,25 5,25 5,25 5,36 5,36 5,36 5,47 5,47 5,47 5,47 5,47 5,47 5,47 5,48 5,48 5,48.\nĐể trả lời câu hỏi: “độ chính xác của hai máy có như nhau không ở độ tin cậy 95%?”, ta cần tra giá trị tới hạn ở bảng phân phân nào? Dòng bao nhiêu và cột bao nhiêu?",
                     "opts":  [
                                  "Bảng Khi bình phương dòng n = 47; cột 0,05",
                                  "Bảng Fisher với n1 = 24; n1 = 23",
                                  "Bảng Fisher với n1 = 23; n1 = 24",
                                  "Bảng Student dòng n = 47; cột 0,05"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là B (Bảng Fisher với n1 = 24; n1 = 23). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Trong bài toán kiểm định giả thuyết thống kê, kết luận nào sau đây đúng?",
                     "opts":  [
                                  "Nếu đối thuyết một phía dạng A \u003c B và\nT≤tα thì ta chấp nhận giả thuyết.",
                                  "Nếu đối thuyết hai phía và\nT≤tα thì ta chấp nhận giả thuyết.",
                                  "Nếu đối thuyết hai phía và\n|T|≤tα thì ta chấp nhận giả thuyết.",
                                  "Nếu đối thuyết một phía dạng A \u003e B và\nT≥tα thì ta chấp nhận giả thuyết."
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là C (Nếu đối thuyết hai phía và\n|T|≤tα thì ta chấp nhận giả thuyết.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Trong kiểm định giả thuyết thống kê, giả thuyết và đối thuyết là hai mệnh đề về mẫu hay tổng thể?",
                     "opts":  [
                                  "Giả thuyết về tổng thể, đối thuyết về mẫu.",
                                  "Cả hai đều là mệnh đề về tổng thể.",
                                  "Cả hai đều là mệnh đề về mẫu.",
                                  "Giả thuyết về mẫu, đối thuyết về tổng thể."
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là B (Cả hai đều là mệnh đề về tổng thể.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Đo đường kính (mm) của những viên thuốc do 2 máy thuộc 2 loại dập ra có số liệu:\nĐường kính của những viên thuốc do máy I dập ra: 5,21 5,21 5,23 5,23 5,24 5,25 5,25 5,25 5,25 5,25 5,25 5,26 5,26 5,26 5,27 5,27 5,27 5,27 5,27 5,27 5,27 5,28 5,28 5,28.\nĐường kính của những viên thuốc do máy II dập ra: 5,19 5,19 5,19 5,19 5,21 5,21 5,25 5,25 5,25 5,25 5,25 5,25 5,36 5,36 5,36 5,47 5,47 5,47 5,47 5,47 5,47 5,47 5,48 5,48 5,48.\nGọi\nσX2,σY2 lần lượt là phương sai đường kính các viên thuốc do máy I và II dập ra.\nĐể trả lời câu hỏi: “độ chính xác của hai máy có như nhau không?”, ta cần kiểm định cặp giả thuyết, đối thuyết nào?",
                     "opts":  [
                                  "H₀:σX2≠σY2;   H₁:σX2=σY2,",
                                  "H₀:σX2=σY2; H₁:σX2\u003eσY2",
                                  "H₀:σX2=σY2,\nH₁:σX2≠σY2.",
                                  "H₀:σX2=σY2; H₁:σX2\u003cσY2"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là C (H₀:σX2=σY2,\nH₁:σX2≠σY2.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Trong kiểm định giả thuyết thống kê, sai lầm loại I xảy ra khi nào?",
                     "opts":  [
                                  "Bác bỏ một giả thuyết sai.",
                                  "Chấp nhận một giả thuyết đúng.",
                                  "Chấp nhận một giả thuyết sai.",
                                  "Bác bỏ một giả thuyết đúng."
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là D (Bác bỏ một giả thuyết đúng.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Nhịp mạch (lần/phút) của nhóm người làm nghề A như sau:\n\n| Nhịp mạch | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 |\n| Số người | 5 | 4 | 5 | 3 | 2 | 6 | 5 | 3 | 7 |\n\nBiết nhịp mạch trung bình của người bình thường là 72 lần/phút. Gọi\nμₓ là nhịp mạch trung bình của những người làm nghề A. Để trả lời câu hỏi: “Nhịp mạch của người làm nghề A có cao hơn bình thường không với độ tin cậy 95% ?”, ta cần kiểm định cặp giả thuyết, đối thuyết nào?",
                     "opts":  [
                                  "H₀:μₓ=72;  H₁:μₓ\u003e72",
                                  "H₀:μₓ=72;  H₁:μₓ\u003c72",
                                  "H₀:μₓ=72;  H₁:μₓ≠72",
                                  "H₀:μₓ≠72;  H₁:μₓ=72"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là A (H₀:μₓ=72;  H₁:μₓ\u003e72). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Theo dõi nhịp tim (nhịp/phút) của sản phụ khi mổ lấy thai tại hai thời điểm sau gây tê tủy sống 5 phút và 10 phút bởi thuốc A thu được số liệu sau:\n\n| Thời điểm sau 5 phút | 83 | 85 | 87 | 80 | 81 | 83 | 79 | 78 | 80 | 85 |\n| Thời điểm sau 10 phút | 79 | 81 | 82 | 80 | 78 | 81 | 83 | 77 | 78 | 79 |\n\nBiết nhịp tim của sản phụ có phân phối chuẩn. Để trả lời câu hỏi: “Nhịp tim của sản phụ sau khi gây tê có ổn định không với mức ý nghĩa 0,05?”, ta tra giá trị tới hạn\ntα nào?",
                     "opts":  [
                                  "tαở bảng khi bình phương, dòng n = 9, cột p = 0,025",
                                  "tαở bảng Student, dòng n = 9, cột p = 0,025.",
                                  "tαở bảng khi bình phương, dòng n = 9, cột p = 0,05",
                                  "tαở bảng Student, dòng n = 9, cột p = 0,05"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là B (tαở bảng Student, dòng n = 9, cột p = 0,025.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Theo dõi nhịp tim (nhịp/phút) của sản phụ khi mổ lấy thai tại hai thời điểm sau gây tê tủy sống 5 phút và 10 phút bởi thuốc A thu được số liệu sau:\n\n| Thời điểm sau 5 phút | 83 | 85 | 87 | 80 | 81 | 83 | 79 | 78 | 80 | 85 |\n| Thời điểm sau 10 phút | 79 | 81 | 82 | 80 | 78 | 81 | 83 | 77 | 78 | 79 |\n\nBiết nhịp tim của sản phụ có phân phối chuẩn. Để trả lời câu hỏi: “Nhịp tim của sản phụ sau khi gây tê có ổn định không với mức ý nghĩa 0,05?”, ta chọn đối thuyết là mệnh đề nào sau đây?",
                     "opts":  [
                                  "Nhịp mạch trung bình của các sản phụ ở thời điểm sau 10 phút nhỏ hơn ở thời điểm sau 5 phút.",
                                  "Nhịp mạch trung bình của các sản phụ ở hai thời điểm khác nhau.",
                                  "Nhịp mạch trung bình của các sản phụ ở thời điểm sau 10 phút lớn hơn ở thời điểm sau 5 phút.",
                                  "Nhịp mạch trung bình của các sản phụ ở hai thời điểm như nhau."
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là B (Nhịp mạch trung bình của các sản phụ ở hai thời điểm khác nhau.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Nhịp mạch (lần/phút) của nhóm người làm nghề A như sau:\n\n| Nhịp mạch | 70 | 71 | 72 | 73 | 74 | 75 | 76 | 77 | 78 |\n| Số người | 5 | 4 | 5 | 3 | 2 | 6 | 5 | 3 | 7 |\n\nBiết nhịp mạch trung bình của người bình thường là 72 lần/phút. Gọi\nμₓ là nhịp mạch trung bình của những người làm nghề A. Để trả lời câu hỏi: “Nhịp mạch của người làm nghề A có cao hơn bình thường không với độ tin cậy 95% ?”, ta tính được giá trị của tiêu chuẩn kiểm định bằng bao nhiêu?",
                     "opts":  [
                                  "2,785",
                                  "74,2",
                                  "4,996",
                                  "1,684"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là C (4,996). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Cân nặng X của trẻ sơ sinh trai là lượng ngẫu nhiên tuân theo quy luật chuẩn. Theo dõi 25 em ta có kết quả sau:\n\n| X (g) | 2200 | 2500 | 2800 | 3100 | 3400 | 3700 |\n| Số em | 1 | 1 | 4 | 10 | 7 | 2 |\n\nTheo dõi cân nặng Y của 30 trẻ sơ sinh gái được cân nặng trung bình của 30 em đó là 3000g với độ lệch chuẩn hiệu chỉnh là 300g. Biết cân nặng của trẻ sơ sinh gái là đại lượng ngẫu nhiên tuân theo quy luật chuẩn. Gọi\nμₓ;μᵧ lần lượt là cân nặng trung bình của trẻ sơ sinh trai và trẻ sơ sinh nữ. Để trả lời câu hỏi: “Với độ tin cậy 95% cân nặng trung bình của trẻ sơ sinh trai có cao hơn cân nặng trung bình của trẻ sơ sinh gái hay không?”, ta cần kiểm định cặ giả thuyết, đối thuyết nào?",
                     "opts":  [
                                  "H₀:μₓ=μᵧ;  H₁:μₓ≠μᵧ",
                                  "H₀:μₓ=μᵧ;  H₁:μₓ\u003cμᵧ",
                                  "H₀:μₓ≠μᵧ;  H₁:μₓ=μᵧ",
                                  "H₀:μₓ=μᵧ;  H₁:μₓ\u003eμᵧ"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là D (H₀:μₓ=μᵧ;  H₁:μₓ\u003eμᵧ). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Cân nặng X của trẻ sơ sinh trai là lượng ngẫu nhiên tuân theo quy luật chuẩn. Theo dõi 25 em ta có kết quả sau:\n\n| X (g) | 2200 | 2500 | 2800 | 3100 | 3400 | 3700 |\n| Số em | 1 | 1 | 4 | 10 | 7 | 2 |\n\nTheo dõi cân nặng Y của 30 trẻ sơ sinh gái được cân nặng trung bình của 30 em đó là 3000g với độ lệch chuẩn hiệu chỉnh là 300g. Biết cân nặng của trẻ sơ sinh gái là đại lượng ngẫu nhiên tuân theo quy luật chuẩn. Gọi\nμₓ;μᵧ lần lượt là cân nặng trung bình của trẻ sơ sinh trai và trẻ sơ sinh nữ. Để trả lời câu hỏi: “Với độ tin cậy 95% cân nặng trung bình của trẻ sơ sinh trai có cao hơn cân nặng trung bình của trẻ sơ sinh gái hay không?”, ta tính được giá trị của tiêu chuẩn kiểm định bằng bao nhiêu?",
                     "opts":  [
                                  "0,523",
                                  "1,327",
                                  "1,671",
                                  "1,94"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là A (0,523). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Để so sánh giá trị trung bình của hai tổng thể khi chưa biết phương sai của hai tổng thể\nσX2 và\nσY2, nhưng biết rằng\nσX2=σY2, ta tính giá trị của tiêu chuẩn kiểm định T theo công thức nào và giá trị tới hạn\ntα tra ở bảng phân phối gì?",
                     "opts":  [
                                  "T=x̄−Y¯S\u0027ₓ²n+S\u0027ᵧ²m và\ntα tra ở bảng Fisher.",
                                  "T=x̄−Y¯S\u0027ₓ²n+S\u0027ᵧ²m và\ntα tra ở bảng Student.",
                                  "T=x̄−Y¯S\u0027XY1n+1mvà\ntα tra ở bảng Student.",
                                  "T=x̄−Y¯S\u0027XY1n+1mvà\ntα tra ở bảng Fisher."
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là C (T=x̄−Y¯S\u0027XY1n+1mvà\ntα tra ở bảng Student.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Khi nào ta có bài toán so sánh hai giá trị trung bình khi có số liệu theo cặp?",
                     "opts":  [
                                  "Khi cần so sánh giá trị trung bình của một tổng thể với một giá trị cho trước.",
                                  "Khi cần so sánh giá trị trung bình của một tổng thể ở hai thời điểm khác nhau.",
                                  "Khi cần so sánh giá trị trung bình của hai tổng thể."
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là B (Khi cần so sánh giá trị trung bình của một tổng thể ở hai thời điểm khác nhau.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Hai loại thuốc A, B cùng điều trị bệnh Y. Dùng thuốc A cho 120 bệnh nhân mắc bệnh Y thấy có 84 người khỏi bệnh. Dùng thuốc B cho 100 bệnh nhân thấy có 75 người khỏi bệnh. Để trả lời câu hỏi: “Hiệu quả của hai loại thuốc có như nhau không với độ tin cậy 95%?”, ta đặt đối thuyết ở dạng nào và tính được giá trị của tiêu chuẩn kiểm định bằng bao nhiêu?",
                     "opts":  [
                                  "Đối thuyết 1 phía và giá trị của tiêu chuẩn kiểm định bằng (0,277).",
                                  "Đối thuyết 2 phía và giá trị của tiêu chuẩn kiểm định bằng (0,277).",
                                  "Đối thuyết 2 phía và giá trị của tiêu chuẩn kiểm định bằng (– 0,825).",
                                  "Đối thuyết 1 phía và giá trị của tiêu chuẩn kiểm định bằng (– 0,825)."
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là C (Đối thuyết 2 phía và giá trị của tiêu chuẩn kiểm định bằng (– 0,825).). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Tại địa phương A tỉ lệ sốt rét là 20%. Sau một thời gian dùng DDT để diệt muỗi, khám cho 100 người thấy có 13 người bị sốt rét. Để trả lời câu hỏi: “Với độ tin cậy 99% thì tỉ lệ sốt rét ở địa phương A sau một thời gian dùng DDT có giảm hơn trước khi dùng DDT không?”, ta so sánh giá trị của tiêu chuẩn kiểm định T với giá trị tới hạn\ntα bằng bao nhiêu và có kết luận nào?",
                     "opts":  [
                                  "tα=u0,005 và DDT không làm giảm tỉ lệ sốt rét ở địa phương.",
                                  "tα=u0,01 và DDT không làm giảm tỉ lệ sốt rét ở địa phương.",
                                  "tα=u0,01 và DDT làm giảm tỉ lệ sốt rét ở địa phương.",
                                  "tα=u0,005 và DDT làm giảm tỉ lệ sốt rét ở địa phương."
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là B (tα=u0,01 và DDT không làm giảm tỉ lệ sốt rét ở địa phương.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Tại địa phương A tỉ lệ sốt rét là 20%. Sau một thời gian dùng DDT để diệt muỗi, khám cho 100 người thấy có 13 người bị sốt rét. Gọi p là tỉ lệ người bị sốt rét sau khi dùng DDT. Để trả lời câu hỏi: “Với độ tin cậy 99% thì tỉ lệ sốt rét ở địa phương A sau một thời gian dùng DDT có giảm hơn trước khi dùng DDT không?”, ta kiểm định cặp giả thuyết – đối thuyết nào?",
                     "opts":  [
                                  "H₀:p=0,2;  H₁: p \u003c 0,2",
                                  "H₀:p=0,2;  H₁:p\u003e0,2",
                                  "H₀:p\u003c0,2;  H₁:p=0,2",
                                  "H₀:p=0,2;  H₁:p≠0,2"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là A (H₀:p=0,2;  H₁: p \u003c 0,2). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  false
                 },
                 {
                     "q":  "Hai loại thuốc A, B cùng điều trị bệnh Y. Dùng thuốc A cho 120 bệnh nhân mắc bệnh Y thấy có 84 người khỏi bệnh. Dùng thuốc B cho 100 bệnh nhân thấy có 75 người khỏi bệnh. Để trả lời câu hỏi: “Hiệu quả của hai loại thuốc có như nhau không với độ tin cậy 95%?”, ta so sánh giá trị của tiêu chuẩn kiểm định với giá trị\ntα bằng bao nhiêu và có kết luận nào?",
                     "opts":  [
                                  "tα=u0,025 và hiệu quả hai thuốc như nhau.",
                                  "tα=u0,05 và hiệu quả hai thuốc khác nhau.",
                                  "tα=u0,025 và hiệu quả hai thuốc khác nhau.",
                                  "tα=u0,05 và hiệu quả hai thuốc như nhau."
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là A (tα=u0,025 và hiệu quả hai thuốc như nhau.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Trong bài toán so sánh hai tỉ lệ quan sát, ta tính giá trị của tiêu chuẩn kiểm định T theo công thức nào?",
                     "opts":  [
                                  "T=x̄−μSX\u0027n",
                                  "T=fA−fBpq(1nA+1nB)",
                                  "T=f−p0p0(1−p0)n",
                                  "T=x̄−Y¯S\u0027ₓ²n+S\u0027ᵧ²m"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 4",
                     "exp":  "Đáp án đúng là B (T=fA−fBpq(1nA+1nB)). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 4",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 }
             ],
    "dt05":  [
                 {
                     "q":  "Theo dõi tần số mạch ở 2 nhóm bệnh nhân bỏng sâu: Nhóm I (≤20%, n=10): [76, 82, 82, 84, 96, 100, 102, 104, 110, 114]; Nhóm II (\u003e20%, m=10): [120, 130, 120, 130, 96, 100, 102, 104, 110, 120]. Để kiểm định xem nhịp mạch 2 nhóm có khác nhau ở mức ý nghĩa 5% không, kết quả so sánh hai phương sai và giá trị tiêu chuẩn kiểm định T gần giá trị nào?",
                     "opts":  [
                                  "Hai phương sai bằng nhau và T = −2,013",
                                  "Hai phương sai khác nhau và T = −2,013",
                                  "Hai phương sai bằng nhau và T = −3,013",
                                  "Hai phương sai khác nhau và T = −3,013"
                              ],
                     "ans":  2,
                     "source":  "Azota Buổi 5 (Bài 16–20)",
                     "exp":  "Nhóm I: x̄ = 95, S\u0027₁² = 171,78; Nhóm II: ȳ = 113,2, S\u0027₂² = 152,18. Tỷ số F = 171,78 / 152,18 = 1,13 \u003c f(9;9;0,025) → hai phương sai bằng nhau. Phương sai gộp S\u0027² = (171,78+152,18)/2 = 161,98 → T = (95 − 113,2) / √(161,98 × 2/10) = −18,2 / 5,692 ≈ −3,197 (gần nhất là −3,013, đáp án C).",
                     "quote":  "",
                     "ref":  "Azota Buổi 5 (Bài 16–20)",
                     "diff":  "hard",
                     "ds":  82,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true
                 },
                 {
                     "q":  "Với số liệu nhịp mạch 2 nhóm bệnh nhân bỏng (n = 10, m = 10, hai phương sai bằng nhau), để trả lời câu hỏi \u0027nhịp mạch của 2 nhóm có khác nhau không với mức ý nghĩa 5%?\u0027, ta chọn giá trị tới hạn tα và kết luận nào?",
                     "opts":  [
                                  "tα = [S\u0027²X·t(n−1;α) + S\u0027²Y·t(m−1;α)] / (S\u0027²X + S\u0027²Y) và nhịp mạch hai nhóm bằng nhau",
                                  "tα = t(18; 0,05) và nhịp mạch trung bình của hai nhóm khác nhau",
                                  "tα = t(18; 0,025) và nhịp mạch trung bình của hai nhóm khác nhau",
                                  "tα = [S\u0027²X·t(n−1;α/2) + S\u0027²Y·t(m−1;α/2)] / (S\u0027²X + S\u0027²Y) và nhịp mạch hai nhóm bằng nhau"
                              ],
                     "ans":  2,
                     "source":  "Azota Buổi 5 (Bài 16–20)",
                     "exp":  "Kiểm định 2 phía (H₁: μ₁ ≠ μ₂) với mức ý nghĩa α = 5% và hai phương sai bằng nhau nên dùng phân phối Student bậc tự do n + m − 2 = 18 và mức α/2 = 0,025 → t(18; 0,025) = 2,101. Vì |T| \u003e 2,101 nên bác bỏ H₀: nhịp mạch trung bình 2 nhóm khác nhau.",
                     "quote":  "",
                     "ref":  "Azota Buổi 5 (Bài 16–20)",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true
                 },
                 {
                     "q":  "Trong khoa truyền nhiễm, chọn ngẫu nhiên 50 nhân viên áp dụng biện pháp bảo vệ đặc biệt (7 người bị lây) và 50 nhân viên áp dụng biện pháp thông thường (11 người bị lây). Gọi pA, pB lần lượt là tỉ lệ bị lây của biện pháp đặc biệt và thông thường. Để kiểm định \u0027biện pháp đặc biệt có hiệu quả hơn không ở mức ý nghĩa 5%?\u0027, cặp giả thuyết và giá trị tới hạn là gì?",
                     "opts":  [
                                  "H₀: pA = pB; H₁: pA ≠ pB; tα = u₀,₀₅",
                                  "H₀: pA = pB; H₁: pA ≠ pB; tα = u₀,₀₂₅",
                                  "H₀: pA = pB; H₁: pA \u003e pB; tα = u₀,₀₅",
                                  "H₀: pA = pB; H₁: pA \u003c pB; tα = u₀,₀₅"
                              ],
                     "ans":  3,
                     "source":  "Azota Buổi 5 (Bài 16–20)",
                     "exp":  "Hiệu quả hơn nghĩa là tỉ lệ bị lây thấp hơn: H₁: pA \u003c pB (kiểm định 1 phía trái). Với n = m = 50 lớn, dùng phân phối chuẩn tắc 1 phía → tα = u₀,₀₅ = 1,645.",
                     "quote":  "",
                     "ref":  "Azota Buổi 5 (Bài 16–20)",
                     "diff":  "medium",
                     "ds":  60,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  true
                 },
                 {
                     "q":  "Điều trị bệnh B bằng hai phương pháp: Phương pháp I gồm n₁ = 73 bệnh nhân (Số ngày 7..18), Phương pháp II gồm n₂ = 77 bệnh nhân (Số ngày 7..24). Biết phương sai hiệu chỉnh của phương pháp I lớn hơn phương pháp II (S\u0027₁² \u003e S\u0027₂²). Để so sánh hai phương sai ở mức ý nghĩa α = 0,05, giá trị giới hạn và kết luận đúng là gì?",
                     "opts":  [
                                  "f(72; 76; 0,05) và hai phương pháp có phương sai số ngày khỏi bệnh khác nhau",
                                  "f(76; 72; 0,05) và hai phương pháp có phương sai số ngày khỏi bệnh khác nhau",
                                  "f(76; 72; 0,05) và hai phương pháp có phương sai số ngày khỏi bệnh như nhau",
                                  "f(72; 76; 0,05) và hai phương pháp có phương sai số ngày khỏi bệnh như nhau"
                              ],
                     "ans":  0,
                     "source":  "Azota Buổi 5 (Bài 16–20)",
                     "exp":  "Khi kiểm định Fisher với F = S\u0027₁² / S\u0027₂², bậc tự do tử số là k₁ = n₁ − 1 = 72 và mẫu số là k₂ = n₂ − 1 = 76 → tra f(72; 76; 0,05). Tính được F vượt ngưỡng tra bảng nên kết luận hai phương pháp có phương sai khác nhau.",
                     "quote":  "",
                     "ref":  "Azota Buổi 5 (Bài 16–20)",
                     "diff":  "hard",
                     "ds":  76,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true
                 },
                 {
                     "q":  "Thử nghiệm chế độ ăn kiêng giảm cân trên 17 người béo phì (đo cân nặng Trước X và Sau Y của cùng 17 người, phân phối chuẩn). Đặt D = X − Y. Để kiểm định \u0027chế độ ăn kiêng có làm giảm cân không với mức ý nghĩa 5%?\u0027, cặp giả thuyết – đối thuyết đúng là gì?",
                     "opts":  [
                                  "H₀: μD = 0; H₁: μD ≠ 0",
                                  "H₀: μD = 0; H₁: μD \u003c 0",
                                  "H₀: μD = 0; H₁: μD \u003e 0",
                                  "H₀: chế độ ăn kiêng làm giảm cân; H₁: chế độ ăn kiêng không làm giảm cân"
                              ],
                     "ans":  2,
                     "source":  "Azota Buổi 5 (Bài 16–20)",
                     "exp":  "Đặt D = Trước − Sau = X − Y. Nếu chế độ ăn kiêng làm giảm cân thì cân nặng Trước lớn hơn Sau → μD = μX − μY \u003e 0. Do đó H₀: μD = 0 và đối thuyết H₁: μD \u003e 0.",
                     "quote":  "",
                     "ref":  "Azota Buổi 5 (Bài 16–20)",
                     "diff":  "medium",
                     "ds":  56,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  true
                 },
                 {
                     "q":  "Trong khoa truyền nhiễm, 50 nhân viên áp dụng biện pháp bảo vệ đặc biệt có 7 người bị lây (f₁ = 0,14) và 50 nhân viên áp dụng biện pháp thông thường có 11 người bị lây (f₂ = 0,22). Kiểm định xem biện pháp đặc biệt có thực sự hiệu quả hơn không ở mức ý nghĩa 5% cho giá trị |T| và kết luận nào?",
                     "opts":  [
                                  "|T| = 2,082 và biện pháp bảo vệ đặc biệt có hiệu quả hơn",
                                  "|T| = 1,04 và biện pháp bảo vệ đặc biệt có hiệu quả hơn",
                                  "|T| = 1,04 và biện pháp bảo vệ đặc biệt không hiệu quả hơn",
                                  "|T| = 2,082 và biện pháp bảo vệ đặc biệt không hiệu quả hơn"
                              ],
                     "ans":  2,
                     "source":  "Azota Buổi 5 (Bài 16–20)",
                     "exp":  "f chung = (7+11)/(50+50) = 0,18. T = (0,14 − 0,22) / √[0,18×0,82×(1/50 + 1/50)] = −0,08 / 0,0768 ≈ −1,04. Vì |T| = 1,04 \u003c u₀,₀₅ = 1,645 nên chưa đủ cơ sở bác bỏ H₀: biện pháp bảo vệ đặc biệt chưa chứng minh được hiệu quả hơn có ý nghĩa thống kê.",
                     "quote":  "",
                     "ref":  "Azota Buổi 5 (Bài 16–20)",
                     "diff":  "hard",
                     "ds":  74,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true
                 },
                 {
                     "q":  "Thử nghiệm chế độ ăn kiêng để giảm cân trên 17 người béo phì, người ta đo được cân nặng (kg) của 17 người trước và sau khi ăn kiêng như sau:\n\n| Trước | 80 | 78 | 85 | 70 | 90 | 78 | 92 | 88 | 75 | 75 | 63 | 72 | 89 | 76 | 77 | 71 | 83 |\n| Sau | 75 | 77 | 80 | 70 | 84 | 74 | 85 | 82 | 80 | 65 | 62 | 71 | 83 | 72 | 82 | 71 | 79 |\n\nBiết cân nặng của những người béo có phân phối chuẩn. Để trả lời câu hỏi “chế độ ăn kiêng có làm giảm cân không với mức ý nghĩa 5%?”, ta tính được giá trị của tiêu chuẩn kiểm định T bằng bao nhiêu và được kết luận nào sau đây?",
                     "opts":  [
                                  "T=1,124 và chế độ ăn kiêng có làm giảm cân",
                                  "T=1,158 và chế độ ăn kiêng không làm giảm cân",
                                  "T=3,00 và chế độ ăn kiêng có làm giảm cân",
                                  "T=3,00 và chế độ ăn kiêng không làm giảm cân"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là C (T=3,00 và chế độ ăn kiêng có làm giảm cân). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  true
                 },
                 {
                     "q":  "Theo dõi ure trong máu của 36 bệnh nhân mắc bệnh Y có kết quả sau:\n\n| Ure (cg/l) | 22 | 24 | 26 | 30 | 33 | 35 | 40 | 42 | 45 |\n| Số người | 3 | 2 | 5 | 4 | 6 | 3 | 5 | 4 | 4 |\n\nBiết rằng theo hằng số sinh hoá thì ure trong máu trung bình của người bình thường là 30 (cg/l) và ure trong máu của những bệnh nhân mắc bệnh Y có phân phối chuẩn. Để trả lời câu hỏi “những bệnh nhân mắc bệnh Y có ure trong máu khác người bình thường không với độ tin cậy 95%?”, ta đối thuyết bài toán ở dạng một phía hay hai phía và tính được kiểm định T gần với giá trị nào sau đây?",
                     "opts":  [
                                  "Đối thuyết hai phía và T = 1,10",
                                  "Đối thuyết hai phía và T = 3,02",
                                  "Đối thuyết một phía và T = 1,10",
                                  "Đối thuyết một phía và T = 3,02"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là B (Đối thuyết hai phía và T = 3,02). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Điều tra 1000 trẻ tại một địa phương thấy có 278 trẻ suy dinh dưỡng. Biết tỉ lệ trẻ suy dinh dưỡng chung của cả nước là 0,3. Để kiểm tra khẳng định “Tỉ lệ trẻ suy dinh dưỡng của địa phương trên (kí hiệu là p) thấp hơn tỉ lệ trẻ suy dinh dưỡng chung của cả nước ở với độ tin cậy 99%”, ta chọn cặp giả thuyết - đối thuyết và giá trị tới hạn nào sau đây?",
                     "opts":  [
                                  "H₀:p=0,3;H₁:p≠0,3;\ntα=u0,01",
                                  "H₀:p=0,3;H₁:p\u003e0,3;\ntα=u0,01",
                                  "H₀:p=0,3;H₁:p≠0,3;\ntα=u0,005",
                                  "H₀:p=0,3;H₁:p\u003c0,3;\ntα=u0,01"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là D (H₀:p=0,3;H₁:p\u003c0,3;\ntα=u0,01). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  false
                 },
                 {
                     "q":  "Điều trị bệnh B bằng một trong hai phương pháp\nSố ngày điều trị của các bệnh nhân điều trị bằng phương pháp I như sau\n\n| Số ngày ĐT | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 |\n| Số BN | 5 | 5 | 10 | 7 | 3 | 6 | 4 | 18 | 2 | 8 | 2 | 3 |\n\n Số ngày điều trị của các bệnh nhân điều trị bằng phương pháp II như sau\n\n| Số ngày ĐT | 7 | 10 | 11 | 15 | 16 | 17 | 18 | 19 | 21 | 22 | 23 | 24 |\n| Số BN | 4 | 18 | 2 | 8 | 2 | 3 | 1 | 21 | 2 | 7 | 4 | 5 |\n\nĐể so sánh phương sai số ngày khỏi bệnh của hai phương pháp trên, ta tính được giá trị kiểm định T gần giá trị nào sau đây nhất?",
                     "opts":  [
                                  "1,742",
                                  "4,742",
                                  "3,742",
                                  "2,742"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là D (2,742). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Điều tra 1000 trẻ tại một địa phương thấy có 278 trẻ suy dinh dưỡng. Biết tỉ lệ trẻ suy dinh dưỡng chung của cả nước là 0,3. Để kiểm tra khẳng định “Tỉ lệ trẻ suy dinh dưỡng của địa phương trên (kí hiệu là p) thấp hơn tỉ lệ trẻ suy dinh dưỡng chung của cả nước ở với độ tin cậy 99%”, ta tính được giá trị tới hạn T gần bằng bao nhiêu và có được kết luận nào sau đây?",
                     "opts":  [
                                  "T=−1,518và khẳng định trên là đúng",
                                  "T=−0,800 và khẳng định trên là sai",
                                  "T=−0,800 và khẳng định trên là đúng",
                                  "T=−1,518 và khẳng định trên là sai"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là A (T=−1,518và khẳng định trên là đúng). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Theo dõi ure trong máu của 36 bệnh nhân mắc bệnh Y có kết quả sau:\n\n| Ure (cg/l) | 22 | 24 | 26 | 30 | 33 | 35 | 40 | 42 | 45 |\n| Số người | 3 | 2 | 5 | 4 | 6 | 3 | 5 | 4 | 4 |\n\nBiết rằng theo hằng số sinh hoá thì ure trong máu trung bình của người bình thường là 30 (cg/l) và ure trong máu của những bệnh nhân mắc bệnh Y có phân phối chuẩn. Để trả lời câu hỏi “những bệnh nhân mắc bệnh Y có ure trong máu khác người bình thường không với độ tin cậy 95%?”, ta chọn giá trị tới hạn và có kết luận nào sau đây?",
                     "opts":  [
                                  "tα=t(8;0,025) và những bệnh nhân mắc bệnh Y có ure trong máu khác người bình thường",
                                  "tα=t(35;0,025) và những bệnh nhân mắc bệnh Y có ure trong máu khác người bình thường",
                                  "tα=t(35;0,05) và những bệnh nhân mắc bệnh Y có ure trong máu giống người bình thường",
                                  "tα=t(8;0,05) và những bệnh nhân mắc bệnh Y có ure trong máu giống người bình thường"
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là B (tα=t(35;0,025) và những bệnh nhân mắc bệnh Y có ure trong máu khác người bình thường). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Gọi t (năm) là thời gian tính từ thời điểm tiêm chủng phòng bệnh X cho đến khi bị bệnh này. Ta có kết quả thực nghiệm sau:\n\n| t (B) mức độ bệnh (A) | t≤10 B1 | 10\u003ct≤25 B2 | 25\u003ct B3 | Tổng ni0 |\n| Nặng A1 | 5 | 42 | 230 | 277 |\n| Vừa A2 | 6 | 114 | 347 | 467 |\n| Nhẹ A3 | 23 | 301 | 510 | 834 |\n| Tổng n0j | 34 | 457 | 1087 | n=1578 |\n\nĐể trả lời câu hỏi: “Mức độ bị bệnh X có phụ thuộc vào thời gian tiêm chủng phòng bệnh không với mức ý nghĩa 0,05?”, ta chọn giá trị tới hạn\ntα bằng bao nhiêu và có kết luận nào?",
                     "opts":  [
                                  "tα=χ(4;0,05)2 và mức độ bị bệnh không phụ thuộc vào thời gian tiêm chủng.",
                                  "tα=χ(4;0,025)2 và mức độ bị bệnh không phụ thuộc vào thời gian tiêm chủng.",
                                  "tα=χ(4;0,025)2 và mức độ bị bệnh có phụ thuộc vào thời gian tiêm chủng.",
                                  "tα=χ(4;0,05)2 và mức độ bị bệnh có phụ thuộc vào thời gian tiêm chủng."
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là D (tα=χ(4;0,05)2 và mức độ bị bệnh có phụ thuộc vào thời gian tiêm chủng.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Giả sử\nA1,A2,...,Ak là một nhóm biến cố đầy đủ của một phép thử. Ta cần kiểm định cặp giả thuyết – đối thuyết:\n\nH₀:P(A1)=p1, P(A2=p2), ..., P(Ak)=pk,\n\nH₁:∃i,   P(Ai)≠pi ,   i=1,k¯ (với\np1,p1,...,pk cho trước).\nTa chọn giá trị tới hạn nào?",
                     "opts":  [
                                  "tα=t(k−1,α2)",
                                  "tα=χ(k−1;α2)2",
                                  "tα=t(k−1,α)",
                                  "tα=χ(k−1;α)2"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là D (tα=χ(k−1;α)2). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Gọi t (năm) là thời gian tính từ thời điểm tiêm chủng phòng bệnh X cho đến khi bị bệnh này. Ta có kết quả thực nghiệm sau:\n\n| t (B) mức độ bệnh (A) | t≤10 B1 | 10\u003ct≤25 B2 | 25\u003ct B3 | Tổng ni0 |\n| Nặng A1 | 5 | 42 | 230 | 277 |\n| Vừa A2 | 6 | 114 | 347 | 467 |\n| Nhẹ A3 | 23 | 301 | 510 | 834 |\n| Tổng n0j | 34 | 457 | 1087 | n=1578 |\n\nĐể trả lời câu hỏi: “Mức độ bị bệnh X có phụ thuộc vào thời gian tiêm chủng phòng bệnh không với mức ý nghĩa 0,05?”, ta tính chọn giả thuyết - Ho nào và tính được giá trị của tiêu chuẩn kiểm định T bằng bao nhiêu?",
                     "opts":  [
                                  "H₀: Mức độ bị bệnh X không phụ thuộc vào thời gian tiêm chủng phòng bệnh và T = 9,49.",
                                  "H₀: Mức độ bị bệnh X có phụ thuộc vào thời gian tiêm chủng phòng bệnh và T = 40,838.",
                                  "H₀: Mức độ bị bệnh X có phụ thuộc vào thời gian tiêm chủng phòng bệnh và T = 9,49.",
                                  "H₀: Mức độ bị bệnh X không phụ thuộc vào thời gian tiêm chủng phòng bệnh và T = 40,838."
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là B (H₀: Mức độ bị bệnh X có phụ thuộc vào thời gian tiêm chủng phòng bệnh và T = 40,838.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Xét một tổng thể mà mỗi phần tử đều mang hai thuộc tính A và B. Thuộc tính A có k mức độ\nA1,A2,....,Ak ; thuộc tính B có m mức độ\nB1,B2,...,Bm. Để kiểm định xem hai thuộc tính A, B có độc lập với nhau không, ta chọn cặp giả thuyết – đối thuyết và giá trị tới hạn nào?",
                     "opts":  [
                                  "H0 : A, B không độc lập;\nH₁: A, B độc lập\ntα=χ2((k−1)(m−1);α)",
                                  "H0 : A, B độc lập;\nH₁: A, B không độc lập và\ntα=uα",
                                  "H0 : A, B không độc lập;\nH₁: A, B độc lập\ntα=uα",
                                  "H0 : A, B độc lập;\nH₁: A, B không độc lập và\ntα=χ2((k−1)(m−1);α)"
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là D (H0 : A, B độc lập;\nH₁: A, B không độc lập và\ntα=χ2((k−1)(m−1);α)). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Giả sử\nA1,A2,...,Ak là một nhóm biến cố đầy đủ của một phép thử. Ta cần kiểm định cặp giả thuyết – đối thuyết:\n\nH₀:P(A1)=p1, P(A2=p2), ..., P(Ak)=pk,\n\nH₁:∃i,   P(Ai)≠pi ,   i=1,k¯ (với\np1,p1,...,pk cho trước).\nQuan sát n phép thử ta có kết quả:\n\n| Biến cố | A1 | A2 | ... | Ak |\n| Tần số | n1 | n2 | ... | nk |\n\nKhi đó giá trị kiểm định T được tính theo công thức nào?",
                     "opts":  [
                                  "T=∑i=1k(ni−npi)2ni",
                                  "T=∑i=1k(ni−npi)2ni2",
                                  "T=∑i=1k(ni−npi)2npi",
                                  "T=∑i=1k(ni−npi)2(npi)2"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là C (T=∑i=1k(ni−npi)2npi). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  true
                 },
                 {
                     "q":  "Trong một cộng đồng dân cư, tỉ lệ người trong 4 nhóm máu O, A, B, AB tương ứng là:\np1=0,4;p2=0,43;p3=0,12;p4=0,05. Chọn ngẫu nhiên 100 người trong dân cư của vùng núi cao thuộc cộng đồng trên thấy có 35 người có nhóm máu A, 20 người có nhóm B và 10 người có nhóm AB, còn lại là nhóm máu O. Để trả lời câu hỏi: “kết quả điều tra có phù hợp với phân bố chung về nhóm máu của cộng đồng trên với mức ý nghĩa 5%? không”, ta tính được giá trị của tiêu chuẩn kiểm định bằng bao nhiêu?",
                     "opts":  [
                                  "12,447",
                                  "7,815",
                                  "9,49",
                                  "40,838"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là A (12,447). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Giả sử X, Y là các biến ngẫu nhiên của cùng một tổng thể. Khi nào ta nói rằng X, Y có tương quan với nhau?",
                     "opts":  [
                                  "Hiệp phương sai của X và Y khác 0",
                                  "Hai biến ngẫu nhiên X, Y là không độc lập",
                                  "Hai biến ngẫu nhiên X, Y là độc lập",
                                  "Hiệp phương sai của X và Y bằng 0"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là A (Hiệp phương sai của X và Y khác 0). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Một nghiên cứu về sựu liên quan giữa hàm lượng iot trong nước uống X (\nμg/l) và tỉ lệ bướu cổ Y (%) ở một vùng dân cư như sau:\n\n| X | 50 | 60 | 70 | 80 | 90 | 100 |\n| Y | 10 | 8 | 7 | 5 | 5 | 4 |\n\nHệ số tương quan tuyến tính mẫu của hai đại lượng X, Y trên bằng bao nhiêu?",
                     "opts":  [
                                  "– 0,97",
                                  "0,97",
                                  "– 7,98",
                                  "7,98"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là A (– 0,97). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Giả sử hai đại lượng ngẫu nhiên X và Y có mối tương quan tuyến tính với đường hồi quy Y = aX + b và ta thu thập được n cặp giá trị tương ứng của chúng. Khi đó, hệ số a có thể tính bằng công thức nào?",
                     "opts":  [
                                  "a=X.Y¯-x̄.Y¯X2--x̄2",
                                  "a=X.Y¯-x̄.Y¯Y2--Y¯2",
                                  "a=X.Y¯-x̄.Y¯X2--x̄2",
                                  "a=x̄.Y¯-X.Y¯X2--x̄2"
                              ],
                     "ans":  0,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là A (a=X.Y¯-x̄.Y¯X2--x̄2). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Một nghiên cứu về sựu liên quan giữa hàm lượng iot trong nước uống X (\nμg/l) và tỉ lệ bướu cổ Y (%) ở một vùng dân cư như sau:\n\n| X | 50 | 60 | 70 | 80 | 90 | 100 |\n| Y | 10 | 8 | 7 | 5 | 5 | 4 |\n\nĐể trả lời câu hỏi: “Tỉ lệ bướu cổ có liên quan đến hàm lượng iot trong nước uống không với độ tin cậy 95%?”, ta tính được giá trị của tiêu chuẩn kiểm định T bằng bao nhiêu và có kết luận nào?",
                     "opts":  [
                                  "T = 2,776 và X, Y có tương quan.",
                                  "T = – 7,98 và X, Y không tương quan.",
                                  "T = 2,776 và X, Y không tương quan.",
                                  "T = – 7,98 và X, Y có tương quan."
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là D (T = – 7,98 và X, Y có tương quan.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Để tìm mối quan hệ giữa tuổi tác và huyết áp tối đa của phụ nữ, người ta điều tra 12 phụ nữ. Tuổi X và huyết áp tối đa Y tương ứng của từng người cho bởi bảng sau:\n\n| Xi | 56 | 42 | 72 | 36 | 63 | 47 | 55 | 49 | 38 | 42 | 68 | 60 |\n| Yi | 147 | 125 | 160 | 118 | 149 | 128 | 150 | 145 | 115 | 140 | 152 | 155 |\n\nGiả sử X, Y có tương quan tuyến tính với nhau và phương trình hồi quy có dạng Y =aX +b, khi đó giá trị của a và b bằng bao nhiêu?",
                     "opts":  [
                                  "a = – 0,865; b = 92,804.",
                                  "a = 92,804; b = 0,865.",
                                  "a = 92,804; b = – 0,865.",
                                  "a = 0,865; b = 92,804."
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là D (a = 0,865; b = 92,804.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "clinical",
                     "cs":  75,
                     "finalPick":  true
                 },
                 {
                     "q":  "Giả sử thu thập được n cặp giá trị tương ứng của hai đại lượng ngẫu nhiên X và Y. Tính toán được hệ số tương quan tuyến tính R. Để kiểm định mối tương quan tuyến tính giữa X và Y, ta tính tiêu chuẩn kiểm định T theo công thức nào?",
                     "opts":  [
                                  "T=n-21-R2.",
                                  "T=R.n-21-R2.",
                                  "T=R.n-11-R2.",
                                  "T=R.n-11-R."
                              ],
                     "ans":  1,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là B (T=R.n-21-R2.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Giả sử thu thập được n cặp giá trị tương ứng của hai đại lượng ngẫu nhiên X và Y. Khi đó, hệ số tương quan tuyến tính mẫu giữa X và Y được tính theo công thức nào?",
                     "opts":  [
                                  "R=XY¯-x̄.Y¯X2¯-x̄2.Y2¯-Y¯2.",
                                  "R=XY¯-x̄.Y¯X2¯-x̄2.",
                                  "R=XY¯-x̄.Y¯X2¯-x̄2.Y2¯-Y¯2",
                                  "R=XY¯-x̄.Y¯Y2¯-Y¯2."
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là C (R=XY¯-x̄.Y¯X2¯-x̄2.Y2¯-Y¯2). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Giả sử hai biến ngẫu nhiên X, Y của cùng một tổng thể có tương quan tuyến tính với nhau. Khi đó đương hồi quy tuyến tính thực nghiệm Y = aX + b tìm được từ n cặp số liệu (Xi; Yi), (i = 1, 2, …, n) là đường có tính chất nào sau đây?",
                     "opts":  [
                                  "là đường thẳng đi qua nhiều điểm (Xi; Yi)",
                                  "là đường thẳng có tổng bình phương các khoảng cách từ các điểm (Xi; Yi) đến nó nhỏ nhất.",
                                  "là đường thẳng có tổng bình phương các khoảng cách từ các điểm (Xi; Yi) đến nó tính dọc theo trục OX nhỏ nhất.",
                                  "là đường thẳng có tổng bình phương các khoảng cách từ các điểm (Xi; Yi) đến nó tính dọc theo trục OY nhỏ nhất."
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là D (là đường thẳng có tổng bình phương các khoảng cách từ các điểm (Xi; Yi) đến nó tính dọc theo trục OY nhỏ nhất.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "hard",
                     "ds":  78,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Giả sử X, Y có tương quan tuyến tính với đương hồi quy Y = aX + b. Khi đó, ý nghĩa của đường hồi quy là gì?",
                     "opts":  [
                                  "Để ước lượng giá trị trung bình của Y.",
                                  "Để ước lượng giá trị trung bình của X.",
                                  "Để ước lượng giá trị của X theo Y.",
                                  "Để ước lượng giá trị của Y theo X."
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là D (Để ước lượng giá trị của Y theo X.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Giả sử hai đại lượng X và Y có tương quan tuyến tính với hệ số tương quan tuyến tính mẫu R = – 0,76. Hãy chọn khẳng định đúng nhất?",
                     "opts":  [
                                  "X, Y tương quan tuyến tính thuận, chặt chẽ.",
                                  "X, Y tương quan tuyến tính nghịch, yếu",
                                  "X, Y tương quan tuyến tính thuận, yếu",
                                  "X, Y tương quan tuyến tính nghịch, chặt chẽ."
                              ],
                     "ans":  3,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là D (X, Y tương quan tuyến tính nghịch, chặt chẽ.). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "medium",
                     "ds":  55,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 },
                 {
                     "q":  "Gọi ρ hệ số tương quan tuyến tính giữa X và Y. Để kiểm định mối tương quan tuyến tính giữa X và Y, ta chọn cặp giả thuyết - đối thuyết nào và giá trị tới hạn nào?",
                     "opts":  [
                                  "H₀:ρ=0;H₁:ρ\u003e0; tα=tn-1;α",
                                  "H₀:ρ=0;H₁:ρ\u003c0; tα=tn-2;α",
                                  "H₀:ρ=0;H₁:ρ≠0; tα=tn-2;α2",
                                  "H₀:ρ=0;H₁:ρ≠0; tα=tn-1;α2"
                              ],
                     "ans":  2,
                     "source":  "Trắc nghiệm Azota Buổi 5",
                     "exp":  "Đáp án đúng là C (H₀:ρ=0;H₁:ρ≠0; tα=tn-2;α2). Áp dụng công thức và quy tắc xác suất – thống kê y học tương ứng với dữ kiện đề bài.",
                     "quote":  "",
                     "ref":  "Trắc nghiệm Azota Buổi 5",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  30,
                     "finalPick":  false
                 }
             ],
    "dt06":  [
                 {
                     "q":  "Trong diễn biến tự nhiên của bệnh truyền nhiễm, các triệu chứng lâm sàng ở thời kỳ toàn phát có đặc điểm nào sau đây?",
                     "opts":  [
                                  "Chưa xuất hiện triệu chứng nhưng có thể lây lan",
                                  "Biểu hiện đầy đủ và điển hình nhất của bệnh",
                                  "Biểu hiện mơ hồ, thoáng qua và không đặc hiệu",
                                  "Triệu chứng giảm dần và chỉ còn di chứng muộn"
                              ],
                     "ans":  1,
                     "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "exp":  "Thời kỳ toàn phát là giai đoạn triệu chứng lâm sàng biểu hiện đầy đủ và điển hình nhất. B là thời kỳ ủ bệnh; C là thời kỳ khởi phát; D là thời kỳ lui bệnh/hồi phục.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Tại sao thời kỳ khởi phát của bệnh truyền nhiễm thường ít có ý nghĩa để chẩn đoán xác định trên lâm sàng?",
                     "opts":  [
                                  "Tác nhân gây bệnh chưa xâm nhập vào cơ thể người bệnh",
                                  "Người bệnh hoàn toàn chưa xuất hiện bất kỳ dấu hiệu nào",
                                  "Triệu chứng lâm sàng còn mơ hồ và không đặc hiệu cho bệnh",
                                  "Các xét nghiệm vi sinh đặc hiệu luôn cho kết quả âm tính"
                              ],
                     "ans":  2,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Ở thời kỳ khởi phát, người bệnh chỉ có các biểu hiện chung chung như sốt nhẹ, mệt mỏi, đau đầu — không đặc hiệu nên khó chẩn đoán xác định trên lâm sàng. Thời kỳ ủ bệnh mới hoàn toàn chưa có triệu chứng.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "easy",
                     "ds":  32,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  false,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Vì sao thời kỳ ủ bệnh của bệnh truyền nhiễm không có ý nghĩa trong việc chẩn đoán bằng khám lâm sàng?",
                     "opts":  [
                                  "Triệu chứng lâm sàng đã thuyên giảm gần như hoàn toàn",
                                  "Bệnh nhân chỉ có các triệu chứng nặng ở cơ quan đích",
                                  "Mầm bệnh chưa bắt đầu nhân lên trong cơ thể vật chủ",
                                  "Người bệnh chưa xuất hiện bất kỳ triệu chứng lâm sàng nào"
                              ],
                     "ans":  3,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Trong thời kỳ ủ bệnh (từ khi mầm bệnh xâm nhập đến khi xuất hiện triệu chứng đầu tiên), mầm bệnh đã nhân lên nhưng người bệnh hoàn toàn chưa có biểu hiện lâm sàng.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "easy",
                     "ds":  26,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Trong phân loại các thiết kế nghiên cứu dịch tễ học, thiết kế nào sau đây thuộc nhóm nghiên cứu phân tích quan sát?",
                     "opts":  [
                                  "Nghiên cứu bệnh – chứng",
                                  "Nghiên cứu tương quan sinh thái",
                                  "Thử nghiệm lâm sàng ngẫu nhiên",
                                  "Nghiên cứu mô tả chùm ca bệnh"
                              ],
                     "ans":  0,
                     "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "exp":  "Nghiên cứu phân tích quan sát gồm nghiên cứu bệnh – chứng (case-control) và nghiên cứu thuần tập (cohort). Tương quan sinh thái và chùm ca bệnh thuộc nghiên cứu mô tả; thử nghiệm lâm sàng ngẫu nhiên thuộc nghiên cứu can thiệp.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "diff":  "medium",
                     "ds":  48,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Trên đồ thị trình bày số liệu dịch tễ học theo hệ trục tọa độ vuông góc, trục hoành (Ox) thường được dùng để biểu diễn đại lượng nào?",
                     "opts":  [
                                  "Biến số phụ thuộc như tỷ lệ mắc hoặc tử vong",
                                  "Biến số độc lập như thời gian hoặc địa điểm",
                                  "Giá trị tần số tích lũy của mẫu nghiên cứu",
                                  "Sai số chuẩn của các ước lượng thống kê"
                              ],
                     "ans":  1,
                     "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "exp":  "Theo quy ước trình bày đồ thị dịch tễ học, trục hoành (Ox) biểu diễn biến số độc lập (thời gian, nhóm tuổi, địa điểm...), còn trục tung (Oy) biểu diễn biến số phụ thuộc (số ca, tỷ lệ, tần số).",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "diff":  "easy",
                     "ds":  30,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Khi muốn mô tả sự biến thiên và xu hướng thay đổi của số ca sốt xuất huyết theo từng tuần qua nhiều năm, dạng đồ thị nào thích hợp nhất?",
                     "opts":  [
                                  "Đồ thị hình tròn",
                                  "Đồ thị cột chồng",
                                  "Đồ thị dây (đường)",
                                  "Bản đồ chấm địa lý"
                              ],
                     "ans":  2,
                     "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "exp":  "Đồ thị dây (line graph) chuyên dùng để biểu diễn xu hướng, mô hình biến thiên liên tục theo thời gian và dễ so sánh nhiều năm trên cùng hệ trục.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "diff":  "medium",
                     "ds":  44,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Trong trình bày số liệu dịch tễ học, đồ thị cột chồng (stacked bar chart) thích hợp nhất cho mục đích nào sau đây?",
                     "opts":  [
                                  "Mô tả tốc độ tăng giảm liên tục của bệnh theo từng giờ",
                                  "Biểu diễn mối tương quan tuyến tính giữa hai biến định lượng",
                                  "Thể hiện vị trí địa lý chính xác của từng ca bệnh rải rác",
                                  "So sánh tổng số của các nhóm kèm phân loại con trong mỗi nhóm"
                              ],
                     "ans":  3,
                     "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "exp":  "Đồ thị cột chồng thể hiện đồng thời tổng số của từng nhóm (chiều cao toàn cột) và cơ cấu/phân loại con bên trong mỗi nhóm đó.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "diff":  "medium",
                     "ds":  50,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Đồ thị hình tròn (pie chart) được lựa chọn trình bày số liệu trong trường hợp nào sau đây?",
                     "opts":  [
                                  "Biểu diễn cơ cấu phần trăm các thành phần của một biến số",
                                  "So sánh diễn biến tỷ lệ mắc bệnh giữa hai tỉnh qua 10 năm",
                                  "Trình bày phân phối tần số của một biến định lượng liên tục",
                                  "Đối chiếu mật độ phân bố ca bệnh theo từng vùng địa lý"
                              ],
                     "ans":  0,
                     "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf \u0026 Ảnh)",
                     "exp":  "Đồ thị hình tròn chuyên dùng để biểu diễn cơ cấu tỷ lệ phần trăm các thành phần cấu thành 100% của một nhóm hoặc một biến số định tính.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf \u0026 Ảnh)",
                     "diff":  "easy",
                     "ds":  30,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Để trình bày và so sánh tỷ lệ mắc bệnh giữa các tỉnh, khu vực khác nhau bằng màu sắc hoặc ký hiệu mật độ, loại bản đồ nào được sử dụng?",
                     "opts":  [
                                  "Bản đồ chấm (spot map)",
                                  "Bản đồ vùng (area/choropleth map)",
                                  "Biểu đồ tần số (histogram)",
                                  "Đồ thị cột phân nhóm"
                              ],
                     "ans":  1,
                     "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "exp":  "Bản đồ vùng thể hiện tỷ lệ mắc bệnh ở các vùng/địa lý khác nhau bằng dải màu sắc; còn bản đồ chấm chỉ chấm vị trí địa lý của từng ca bệnh (không phản ánh mẫu số dân số).",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "diff":  "medium",
                     "ds":  46,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Tỷ lệ tử vong thô (CDR — Crude Death Rate) trong một quần thể xác định trong một khoảng thời gian được tính bằng công thức nào?",
                     "opts":  [
                                  "Tổng số ca chết vì một bệnh cụ thể chia cho tổng số ca mắc bệnh đó",
                                  "Tổng số ca chết vì một bệnh cụ thể chia cho tổng số ca tử vong chung",
                                  "Tổng số ca chết vì mọi nguyên nhân chia cho dân số trung bình kỳ đó",
                                  "Tổng số ca mắc mới trong kỳ chia cho tổng thời gian người-năm nguy cơ"
                              ],
                     "ans":  2,
                     "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "exp":  "CDR = (Tổng số trường hợp chết vì mọi nguyên nhân trong quần thể/thời gian) / (Dân số trung bình quần thể/thời gian đó). B là tỷ lệ chết/mắc (CFR); C là tỷ lệ tử vong tương đối theo nguyên nhân; D là tỷ suất mới mắc.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "diff":  "medium",
                     "ds":  52,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Trong một quần thể ổn định, tỷ lệ hiện mắc (Prevalence, P) của một bệnh chịu ảnh hưởng trực tiếp bởi hai yếu tố cơ bản nào?",
                     "opts":  [
                                  "Tỷ lệ tử vong thô và tỷ lệ sinh thô của quần thể đó",
                                  "Độ nhạy của xét nghiệm và kích thước mẫu điều tra",
                                  "Thời kỳ ủ bệnh và thời kỳ lây truyền của tác nhân",
                                  "Tỷ lệ mới mắc và thời gian tồn tại trung bình của bệnh"
                              ],
                     "ans":  3,
                     "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "exp":  "Công thức liên hệ kinh điển trong dịch tễ học: P ≈ I × D̄, tức là tỷ lệ hiện mắc phụ thuộc trực tiếp vào tỷ lệ mới mắc (I) và thời gian tồn tại trung bình của bệnh (D̄).",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "diff":  "medium",
                     "ds":  56,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Một trắc nghiệm sàng tuyển có ĐỘ NHẠY CAO (high sensitivity) thích hợp nhất khi áp dụng trong bối cảnh nào sau đây?",
                     "opts":  [
                                  "Bệnh nguy hiểm không thể bỏ sót, có thể chữa khỏi và dương tính giả ít gây tổn hại",
                                  "Bệnh trầm trọng không có khả năng điều trị khỏi và dương tính giả gây sốc tâm lý nặng",
                                  "Bệnh nhẹ tự khỏi nhanh và xét nghiệm khẳng định tiếp theo có chi phí rất cao",
                                  "Bệnh hiếm gặp mà tình trạng âm tính giả mang lại lợi ích tâm lý cho người dân"
                              ],
                     "ans":  0,
                     "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "exp":  "Test có độ nhạy cao giúp hạn chế tối đa âm tính giả → ưu tiên khi bệnh nguy hiểm không được bỏ qua, có thể điều trị khỏi và kết quả dương tính giả không gây tổn thương tâm lý/kinh tế nghiêm trọng.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "diff":  "hard",
                     "ds":  72,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Một trắc nghiệm sàng tuyển có ĐỘ ĐẶC HIỆU CAO (high specificity) thích hợp nhất cho trường hợp nào sau đây?",
                     "opts":  [
                                  "Bệnh dễ lây lan mạnh cần phát hiện mọi ca nghi ngờ ở bước sàng lọc ban đầu",
                                  "Bệnh trầm trọng khó điều trị khỏi và dương tính giả gây tổn thương tâm lý, kinh tế lớn",
                                  "Bệnh có sẵn thuốc điều trị đặc hiệu giá rẻ và ít tác dụng không mong muốn",
                                  "Bệnh có tỷ lệ mắc rất cao trong cộng đồng cần tối đa hóa số ca phát hiện sớm"
                              ],
                     "ans":  1,
                     "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "exp":  "Test có độ đặc hiệu cao giúp hạn chế tối đa dương tính giả → ưu tiên với bệnh trầm trọng khó/không khỏi, khi chẩn đoán dương tính giả gây tổn thương nặng nề về tâm lý và kinh tế cho đối tượng.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
                     "diff":  "hard",
                     "ds":  74,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Trong 100 người bị bệnh lao có 24 người có triệu chứng ho ra máu. Nếu coi ho ra máu là dấu hiệu sàng tuyển bệnh lao thì giá trị (24/100) × 100% = 24% biểu thị chỉ số nào?",
                     "opts":  [
                                  "Độ đặc hiệu của dấu hiệu sàng tuyển",
                                  "Giá trị tiên đoán dương tính",
                                  "Độ nhạy của dấu hiệu sàng tuyển",
                                  "Giá trị tiên đoán âm tính"
                              ],
                     "ans":  2,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Mẫu số là 100 người ĐÃ BỊ BỆNH lao, tử số là 24 người có dấu hiệu dương tính (ho ra máu) → P(+|Bệnh) = 24% chính là Độ nhạy (Sensitivity).",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "medium",
                     "ds":  58,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Trong nghiên cứu tình trạng suy dinh dưỡng của trẻ em dưới 5 tuổi tại các hộ gia đình thuộc tỉnh A, mỗi đứa trẻ dưới 5 tuổi được gọi là gì?",
                     "opts":  [
                                  "Quần thể đích",
                                  "Khung chọn mẫu",
                                  "Cỡ mẫu nghiên cứu",
                                  "Đơn vị quan sát"
                              ],
                     "ans":  3,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Mỗi đứa trẻ dưới 5 tuổi là đối tượng trực tiếp đo đạc thu thập thông tin → Đơn vị quan sát (Observation unit). Toàn bộ trẻ dưới 5 tuổi của tỉnh A là quần thể đích.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "medium",
                     "ds":  54,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Trong phòng chống dịch bệnh nguy hiểm, việc tổ chức giao lưu giữa vùng dịch, vùng đệm và vùng an toàn phải tuân theo nguyên tắc nào?",
                     "opts":  [
                                  "Nguyên tắc một chiều, kiểm soát chặt không để người và nguồn lây từ vùng dịch ra vùng an toàn",
                                  "Cho phép vận chuyển tự do thực phẩm từ vùng dịch sang vùng an toàn sau khi rửa sạch",
                                  "Cấm tuyệt đối nhân lực y tế và hàng cứu trợ đi từ vùng an toàn vào vùng dịch",
                                  "Cho phép người chưa có triệu chứng đi tự do từ vùng dịch sang vùng an toàn không cần cách ly"
                              ],
                     "ans":  0,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Sự giao lưu giữa vùng an toàn – vùng đệm – vùng dịch tuân theo nguyên tắc một chiều (hàng hóa/hỗ trợ vào vùng dịch qua vùng đệm, kiểm soát chặt chiều ra để không phát tán mầm bệnh sang vùng an toàn).",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "medium",
                     "ds":  52,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Hoạt động tiêm vắc-xin phòng bệnh cho trẻ em khỏe mạnh trong chương trình tiêm chủng mở rộng thuộc dự phòng cấp độ mấy?",
                     "opts":  [
                                  "Dự phòng cấp 0",
                                  "Dự phòng cấp 1",
                                  "Dự phòng cấp 2",
                                  "Dự phòng cấp 3"
                              ],
                     "ans":  1,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Tiêm vắc-xin tác động ở giai đoạn trước khi mắc bệnh nhằm nâng cao miễn dịch đặc hiệu, ngăn ngừa bệnh phát sinh → Dự phòng cấp 1 (Primary prevention). Sàng tuyển là cấp 2; phục hồi chức năng là cấp 3.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  false,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Khi đánh giá mối liên quan giữa yếu tố phơi nhiễm và bệnh bằng tỷ suất chênh OR kèm khoảng tin cậy 95% (95% CI), kết quả nào sau đây chứng tỏ có mối liên quan có ý nghĩa thống kê?",
                     "opts":  [
                                  "OR = 1,8 (95% CI: 0,2 – 6,0)",
                                  "OR = 2,0 (95% CI: 0,2 – 6,0)",
                                  "OR = 5,0 (95% CI: 3,0 – 6,0)",
                                  "OR = 4,0 (95% CI: 0,2 – 6,0)"
                              ],
                     "ans":  2,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Mối liên quan có ý nghĩa thống kê ở mức α = 5% khi khoảng tin cậy 95% của OR KHÔNG chứa giá trị 1. Chỉ phương án B (3,0 – 6,0) không chứa giá trị 1; các khoảng còn lại đều chứa 1 nên không có ý nghĩa thống kê.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "hard",
                     "ds":  72,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Trong dịch tễ học, nhóm phương pháp nghiên cứu nào được sử dụng để KIỂM ĐỊNH giả thuyết nhân quả, và nhóm nào dùng để CHỨNG MINH giả thuyết nhân quả?",
                     "opts":  [
                                  "Nghiên cứu mô tả để kiểm định; nghiên cứu bệnh – chứng để chứng minh",
                                  "Nghiên cứu cắt ngang để kiểm định; nghiên cứu tương quan sinh thái để chứng minh",
                                  "Nghiên cứu chùm ca bệnh để kiểm định; nghiên cứu thuần tập hồi cứu để chứng minh",
                                  "Nghiên cứu phân tích quan sát để kiểm định; nghiên cứu can thiệp để chứng minh"
                              ],
                     "ans":  3,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Chu trình dịch tễ học: Nghiên cứu mô tả → hình thành giả thuyết; Nghiên cứu phân tích quan sát (bệnh–chứng, thuần tập) → kiểm định giả thuyết; Nghiên cứu can thiệp (RCT) → chứng minh mối quan hệ nhân quả.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "hard",
                     "ds":  70,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Nghiên cứu theo dõi 10.000 phụ nữ Việt Nam trong vòng 10 năm phát hiện có 2.500 người mắc ung thư vú, trong đó có 165 người chết vì ung thư vú. Tỷ lệ chết/mắc (CFR) của bệnh ung thư vú trong nghiên cứu này là bao nhiêu?",
                     "opts":  [
                                  "6,60%",
                                  "1,65%",
                                  "25,0%",
                                  "15,15%"
                              ],
                     "ans":  0,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Tỷ lệ chết/mắc (CFR) = (Số ca chết vì bệnh / Tổng số ca mắc bệnh đó) × 100% = (165 / 2.500) × 100% = 6,60%. Lưu ý 165/10.000 = 1,65% là tỷ lệ chết đặc hiệu theo bệnh trong toàn quần thể, không phải CFR.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "medium",
                     "ds":  56,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Theo dõi 500 người có phơi nhiễm thấy 400 người tử vong (80%), trong khi ở 500 người không phơi nhiễm thấy 100 người tử vong (20%). Nguy cơ tương đối (RR) tử vong ở nhóm phơi nhiễm so với nhóm không phơi nhiễm bằng bao nhiêu?",
                     "opts":  [
                                  "0,25",
                                  "4,0",
                                  "0,80",
                                  "1,60"
                              ],
                     "ans":  1,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Nguy cơ tử vong ở nhóm phơi nhiễm Ie = 400/500 = 80%; ở nhóm không phơi nhiễm Io = 100/500 = 20%. Nguy cơ tương đối RR = Ie / Io = 80% / 20% = 4,0.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "easy",
                     "ds":  34,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  false,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Trong một quần thể có n₁ nam và n₂ nữ, biểu thức n₁ / (n₁ + n₂) (hoặc nữ / (nam + nữ)) thuộc loại chỉ số dịch tễ học nào?",
                     "opts":  [
                                  "Tỷ số (Ratio)",
                                  "Tỷ suất (Rate)",
                                  "Tỷ lệ (Proportion)",
                                  "Tỷ suất chênh (Odds)"
                              ],
                     "ans":  2,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Tử số (n₁) là một bộ phận nằm trong mẫu số (n₁ + n₂) và không chứa yếu tố thời gian → đây là Tỷ lệ (Proportion). Tỷ số là n₁/n₂ (tử số không nằm trong mẫu số); tỷ suất có kèm đơn vị thời gian.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "easy",
                     "ds":  30,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Một cộng đồng có 10.000 dân; năm 2010 ghi nhận 300 người mắc bệnh lao và 60 bệnh nhân lao tử vong. Tỷ lệ chết/mắc của bệnh lao năm 2010 tại cộng đồng này là bao nhiêu?",
                     "opts":  [
                                  "0,6%",
                                  "3,0%",
                                  "60,0%",
                                  "20,0%"
                              ],
                     "ans":  3,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Tỷ lệ chết/mắc (CFR) = (Số BN lao chết / Tổng số BN mắc lao) × 100% = (60 / 300) × 100% = 20%.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "medium",
                     "ds":  44,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  false,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Cùng sử dụng một xét nghiệm sàng tuyển có độ nhạy 95% và độ đặc hiệu 90% cho bốn cộng đồng có tỷ lệ hiện mắc lần lượt là: Cộng đồng A (30%), B (10%), C (20%), D (1%). Nên triển khai sàng tuyển ở cộng đồng nào để giá trị tiên đoán dương tính (PPV) đạt cao nhất?",
                     "opts":  [
                                  "Sàng tuyển ở cộng đồng A (P = 30%)",
                                  "Sàng tuyển ở cộng đồng B (P = 10%)",
                                  "Sàng tuyển ở cộng đồng C (P = 20%)",
                                  "Sàng tuyển ở cộng đồng D (P = 1%)"
                              ],
                     "ans":  0,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Khi độ nhạy và độ đặc hiệu không đổi, giá trị tiên đoán dương tính (PPV) tăng mạnh khi tỷ lệ hiện mắc (P) tăng. Do đó cộng đồng A (P = 30%) cho PPV cao nhất và hiệu quả sàng tuyển cao nhất.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "hard",
                     "ds":  76,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Mục đích chính của hoạt động chẩn đoán cộng đồng trong dịch tễ học là gì?",
                     "opts":  [
                                  "Chẩn đoán xác định bằng xét nghiệm chuyên sâu cho từng cá thể bệnh nhân",
                                  "Theo dõi, phát hiện và xác định các vấn đề sức khỏe ưu tiên trong cộng đồng",
                                  "Thử nghiệm đánh giá độc tính pha I của thuốc mới trên người tình nguyện",
                                  "Cách ly điều trị nội trú toàn bộ người dân sinh sống trong vùng dịch"
                              ],
                     "ans":  1,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Chẩn đoán cộng đồng nhằm mô tả thực trạng sức khỏe cộng đồng, theo dõi và phát hiện các vấn đề sức khỏe ưu tiên cùng các yếu tố liên quan để lập kế hoạch can thiệp y tế công cộng.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "easy",
                     "ds":  34,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Về cấu trúc theo dõi theo chiều thời gian, thiết kế nghiên cứu can thiệp (thử nghiệm lâm sàng) gần giống với loại nghiên cứu quan sát nào nhất?",
                     "opts":  [
                                  "Nghiên cứu cắt ngang mô tả",
                                  "Nghiên cứu bệnh – chứng hồi cứu",
                                  "Nghiên cứu thuần tập (Cohort)",
                                  "Nghiên cứu tương quan sinh thái"
                              ],
                     "ans":  2,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Nghiên cứu can thiệp chia nhóm phơi nhiễm/can thiệp và nhóm đối chứng rồi theo dõi xuôi chiều thời gian tới khi xuất hiện kết cục — cấu trúc hoàn toàn tương tự nghiên cứu thuần tập tiến cứu, chỉ khác ở chỗ nhà nghiên cứu chủ động phân bổ yếu tố can thiệp.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "medium",
                     "ds":  56,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Ở một quần thể có tỷ lệ hiện mắc bệnh X ở nam và nữ ngang nhau, nhưng tỷ lệ chết của nam cao gấp 5 lần nữ (với tỷ lệ mới mắc tương đương). Kết luận dịch tễ học nào phù hợp nhất?",
                     "opts":  [
                                  "Thời gian mắc bệnh trung bình của nam dài hơn nữ",
                                  "Thời gian ủ bệnh của nam ngắn hơn nữ gấp 5 lần",
                                  "Độ nhạy chẩn đoán ở nam cao hơn ở nữ gấp 5 lần",
                                  "Thời gian mắc bệnh trung bình của nữ dài hơn nam"
                              ],
                     "ans":  3,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Do P ≈ I × D̄, nam chết nhanh hơn gấp 5 lần khiến thời gian sống chung với bệnh (D̄) ở nam ngắn hơn, ngược lại thời gian mắc bệnh trung bình của nữ dài hơn nam.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "hard",
                     "ds":  74,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Vì sao các bệnh truyền nhiễm lây truyền theo đường tiêu hóa thường phát triển mạnh vào mùa hè?",
                     "opts":  [
                                  "Nhiệt độ nóng ẩm tạo điều kiện thuận lợi cho mầm bệnh sinh sôi và thức ăn dễ nhiễm bẩn",
                                  "Hệ miễn dịch đường ruột của con người suy giảm sinh lý vào các tháng mùa hè",
                                  "Vi khuẩn gây bệnh đường tiêu hóa chỉ tồn tại được khi độ ẩm không khí dưới 40%",
                                  "Con người có xu hướng tụ tập trong phòng kín ít thông khí nhiều hơn vào mùa hè"
                              ],
                     "ans":  0,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Khí hậu nóng ẩm mùa hè thúc đẩy vi sinh vật gây bệnh đường tiêu hóa phát triển nhanh trong thực phẩm/nước uống, đồng thời ruồi nhặng sinh sôi mạnh làm tăng nguy cơ lây truyền.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "easy",
                     "ds":  30,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  false,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Khi thực hiện một điều tra chọn 400 công nhân tại một nhà máy lớn gồm nhiều phân xưởng có mức độ tiếp xúc bụi khác nhau để đảm bảo đại diện đủ mọi phân xưởng, phương pháp chọn mẫu nào phù hợp nhất?",
                     "opts":  [
                                  "Chọn mẫu thuận tiện",
                                  "Chọn mẫu phân tầng",
                                  "Chọn mẫu quả cầu tuyết",
                                  "Chọn mẫu chỉ tiêu phi xác suất"
                              ],
                     "ans":  1,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Khi quần thể không đồng nhất và chia rõ theo từng nhóm/phân xưởng, chọn mẫu phân tầng (stratified sampling) chia quần thể thành các tầng đồng nhất rồi chọn ngẫu nhiên trong từng tầng giúp tăng tính đại diện.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "medium",
                     "ds":  52,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Ưu điểm nổi bật của phương pháp chọn mẫu chùm tỷ lệ với quy mô dân số (PPS) khi đánh giá chương trình Tiêm chủng mở rộng là gì?",
                     "opts":  [
                                  "Loại bỏ hoàn toàn sai số chọn mẫu và cho phép tính trực tiếp phương sai như mẫu đơn",
                                  "Chỉ cần điều tra một cụm duy nhất đại diện cho toàn bộ tỉnh nên không cần tính hiệu ứng thiết kế",
                                  "Không cần lập khung mẫu danh sách toàn bộ cá thể mà vẫn đảm bảo xác suất được chọn công bằng",
                                  "Phù hợp nhất cho các bệnh cực kỳ hiếm gặp có tỷ lệ lưu hành dưới 1 phần triệu"
                              ],
                     "ans":  2,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Chọn mẫu chùm PPS (thường 30 cụm × 7 trẻ của WHO) không cần danh sách toàn bộ trẻ em trên diện rộng, tiết kiệm thời gian và chi phí di chuyển trong khi mọi cá thể đều có xác suất vào mẫu ngang nhau.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "hard",
                     "ds":  72,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Trong các kỹ thuật thu thập thông tin dịch tễ học, công cụ \u0027bảng câu hỏi thiết kế sẵn\u0027 được sử dụng trực tiếp cho phương pháp nào sau đây?",
                     "opts":  [
                                  "Quan sát hành vi không tham gia",
                                  "Thảo luận nhóm trọng tâm",
                                  "Hồi cứu sổ sách có sẵn tại trạm y tế",
                                  "Phỏng vấn trực tiếp hoặc tự điền"
                              ],
                     "ans":  3,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Bảng câu hỏi có cấu trúc dùng cho phỏng vấn trực tiếp/gián tiếp (tự điền). Quan sát dùng bảng kiểm (checklist); thảo luận nhóm dùng hướng dẫn chủ đề; thông tin có sẵn dùng phiếu trích xuất.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "medium",
                     "ds":  46,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Trong nghiên cứu thử nghiệm lâm sàng can thiệp, kỹ thuật làm mù (đơn, đôi, ba) được áp dụng với mục đích chính là gì?",
                     "opts":  [
                                  "Hạn chế sai số thông tin và yếu tố chủ quan từ người tham gia hoặc người đánh giá",
                                  "Tăng kích thước cỡ mẫu nghiên cứu mà không cần tuyển thêm bệnh nhân mới",
                                  "Thay thế hoàn toàn bước phân bổ ngẫu nhiên giữa nhóm can thiệp và nhóm chứng",
                                  "Giảm thời gian theo dõi tự nhiên của bệnh xuống dưới một nửa so với thực tế"
                              ],
                     "ans":  0,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Kỹ thuật làm mù giúp ngăn chặn ảnh hưởng tâm lý (hiệu ứng giả dược) ở đối tượng nghiên cứu và định kiến chủ quan khi đo lường/đánh giá kết cục của điều tra viên và người phân tích số liệu.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "medium",
                     "ds":  54,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 },
                 {
                     "q":  "Khi muốn nghiên cứu một BỆNH HIẾM GẶP có thời gian ủ bệnh kéo dài nhiều năm, thiết kế nghiên cứu phân tích nào có ưu thế vượt trội hơn?",
                     "opts":  [
                                  "Nghiên cứu thuần tập tiến cứu",
                                  "Nghiên cứu bệnh – chứng",
                                  "Nghiên cứu cắt ngang một thời điểm",
                                  "Thử nghiệm can thiệp cộng đồng"
                              ],
                     "ans":  1,
                     "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "exp":  "Nghiên cứu bệnh – chứng (case-control) chọn thẳng từ nhóm đã mắc bệnh nên đặc biệt hiệu quả, nhanh và ít tốn kém với bệnh hiếm gặp hoặc bệnh có thời gian ủ bệnh dài; ngược lại nghiên cứu thuần tập phù hợp với phơi nhiễm hiếm gặp.",
                     "quote":  "",
                     "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
                     "diff":  "medium",
                     "ds":  56,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt06"
                 }
             ],
    "dt07":  [
                 {
                     "q":  "Có hai loại thuốc A, B cùng điều trị bệnh X với tỉ lệ khỏi lần lượt là 0,9 và 0,85. Biết rằng tác dụng của hai thuốc là độc lập. Tỉ lệ khỏi khi dùng phối hợp cả hai thuốc bằng bao nhiêu?",
                     "opts":  [
                                  "0,900",
                                  "0,875",
                                  "0,850",
                                  "0,985"
                              ],
                     "ans":  3,
                     "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "exp":  "P(A ∪ B) = P(A) + P(B) − P(AB) = 0,9 + 0,85 − 0,9×0,85 = 1,75 − 0,765 = 0,985.",
                     "quote":  "",
                     "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "diff":  "medium",
                     "ds":  52,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true,
                     "lessonId":  "dt07"
                 },
                 {
                     "q":  "Tỉ lệ bệnh B tại một địa phương là 0,02. Dùng một phản ứng giúp chẩn đoán: trong số những người bị bệnh có 95% có phản ứng dương tính, trong số những người không bị bệnh có 0,5% cho phản ứng dương tính. Độ đặc hiệu của xét nghiệm bằng bao nhiêu?",
                     "opts":  [
                                  "0,995",
                                  "0,005",
                                  "0,040",
                                  "0,950"
                              ],
                     "ans":  0,
                     "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "exp":  "Tỉ lệ dương tính giả P(A|B̄) = 0,5% = 0,005. Độ đặc hiệu là xác suất âm tính trong nhóm không bệnh: P(Ā|B̄) = 1 − P(A|B̄) = 1 − 0,005 = 0,995.",
                     "quote":  "",
                     "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "diff":  "medium",
                     "ds":  50,
                     "tag":  "clinical",
                     "cs":  70,
                     "finalPick":  true,
                     "lessonId":  "dt07"
                 },
                 {
                     "q":  "Chiều cao của nam thanh niên Việt Nam có phân phối chuẩn với μ = 165,5 cm và σ = 6 cm. Gọi a là giá trị để tỉ lệ nam thanh niên Việt Nam có chiều cao nhỏ hơn a bằng 90%. Giá trị của a bằng bao nhiêu? (Biết u₀,₁ = 1,28)",
                     "opts":  [
                                  "a = 174,4 cm",
                                  "a = 173,18 cm",
                                  "a = 178,26 cm",
                                  "a = 176,66 cm"
                              ],
                     "ans":  1,
                     "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "exp":  "P(X \u003c a) = 0,90 ↔ Φ((a − 165,5)/6) = 0,90 → (a − 165,5)/6 = u₀,₁ = 1,28 → a = 165,5 + 1,28 × 6 = 173,18 cm.",
                     "quote":  "",
                     "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "diff":  "hard",
                     "ds":  72,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true,
                     "lessonId":  "dt07"
                 },
                 {
                     "q":  "Cho công thức tính xác suất có điều kiện của biến cố A khi biết biến cố B đã xảy ra (với P(B) \u003e 0). Biểu thức đúng là công thức nào?",
                     "opts":  [
                                  "P(A|B) = P(AB) / P(A)",
                                  "P(A|B) = P(A) + P(B) − P(AB)",
                                  "P(A|B) = P(AB) / P(B)",
                                  "P(A|B) = P(A)·P(B)"
                              ],
                     "ans":  2,
                     "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "exp":  "Theo định nghĩa xác suất có điều kiện: P(A|B) = P(AB) / P(B) với P(B) \u003e 0. B là công thức của P(B|A); C là công thức cộng xác suất P(A ∪ B); D là xác suất tích khi A, B độc lập.",
                     "quote":  "",
                     "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "diff":  "easy",
                     "ds":  24,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false,
                     "lessonId":  "dt07"
                 },
                 {
                     "q":  "Trong bài toán so sánh hai giá trị trung bình của hai mẫu độc lập kích thước nhỏ (chưa biết phương sai tổng thể, phân phối chuẩn) bằng tiêu chuẩn T = (X̄ − Ȳ) / √(S\u0027²X/n + S\u0027²Y/m), giá trị tới hạn tα được tra ở bảng phân phối nào?",
                     "opts":  [
                                  "Bảng phân phối Chuẩn tắc (u)",
                                  "Bảng phân phối Khi bình phương (χ²)",
                                  "Bảng phân phối Fisher (F)",
                                  "Bảng phân phối Student (t)"
                              ],
                     "ans":  3,
                     "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "exp":  "Khi mẫu nhỏ (n, m \u003c 30) chưa biết phương sai tổng thể, tiêu chuẩn kiểm định T so sánh hai trung bình tuân theo phân phối Student và giá trị tới hạn tα được tra ở bảng Student.",
                     "quote":  "",
                     "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "diff":  "medium",
                     "ds":  52,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt07"
                 },
                 {
                     "q":  "Cho hai đại lượng ngẫu nhiên X và Y có mối tương quan tuyến tính. Hệ số tương quan mẫu r giữa X và Y được tính theo công thức nào sau đây?",
                     "opts":  [
                                  "r = (XȲ − X̄·Ȳ) / √((X²̄ − X̄²)·(Y²̄ − Ȳ²))",
                                  "r = (XȲ − X̄·Ȳ) / [(X²̄ − X̄²)·(Y²̄ − Ȳ²)]",
                                  "r = (XȲ − X̄·Ȳ) / √(X²̄ − X̄²)",
                                  "r = (X̄·Ȳ − XȲ) / [(X²̄ − X̄²) + (Y²̄ − Ȳ²)]"
                              ],
                     "ans":  0,
                     "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "exp":  "Hệ số tương quan mẫu Pearson: r = cov(X, Y) / (S_X · S_Y) = (mean(XY) − X̄·Ȳ) / √[(mean(X²) − X̄²)(mean(Y²) − Ȳ²)]. Giá trị r luôn nằm trong đoạn [−1; 1].",
                     "quote":  "",
                     "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "diff":  "hard",
                     "ds":  70,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt07"
                 },
                 {
                     "q":  "Trong thống kê mô tả, tham số nào sau đây phản ánh trực tiếp mức độ tập trung hay phân tán của các giá trị mẫu xung quanh giá trị trung bình?",
                     "opts":  [
                                  "Kỳ vọng toán học",
                                  "Phương sai (và độ lệch chuẩn)",
                                  "Mốt mẫu (Mo)",
                                  "Trung vị mẫu (Me)"
                              ],
                     "ans":  1,
                     "source":  "Đề Leak XSTK (Ảnh ghi chú thi)",
                     "exp":  "Phương sai (S², S\u0027²) và độ lệch chuẩn (S, S\u0027) đo mức độ phân tán dữ liệu quanh giá trị trung bình. Kỳ vọng, mốt và trung vị là các tham số đo xu hướng trung tâm.",
                     "quote":  "",
                     "ref":  "Đề Leak XSTK (Ảnh ghi chú thi)",
                     "diff":  "easy",
                     "ds":  28,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false,
                     "lessonId":  "dt07"
                 },
                 {
                     "q":  "Tìm hiểu dân số tại vùng X có 365.000 người. Xét nghiệm máu ngẫu nhiên cho 120 người tại vùng này thấy 47 người có nhóm máu O. Ước lượng tối thiểu số người có nhóm máu O trong quần thể với mức ý nghĩa 1% (độ tin cậy 99%, biết u₀,₀₁ = 2,326) gần nhất với giá trị nào?",
                     "opts":  [
                                  "Khoảng 142.958 người",
                                  "Khoảng 180.783 người",
                                  "Khoảng 105.134 người",
                                  "Khoảng 119.520 người"
                              ],
                     "ans":  2,
                     "source":  "Đề Leak XSTK (Ảnh ghi chú thi)",
                     "exp":  "Tỉ lệ mẫu f = 47/120 ≈ 0,39167. Ước lượng tối thiểu (1 phía) với mức ý nghĩa 1% (u₀,₀₁ = 2,326): p_min = 0,39167 − 2,326 × √(0,39167×0,60833/120) ≈ 0,39167 − 0,10364 = 0,28803. Số người tối thiểu: N_min = 365.000 × 0,28803 ≈ 105.131–105.134 người.",
                     "quote":  "",
                     "ref":  "Đề Leak XSTK (Ảnh ghi chú thi)",
                     "diff":  "hard",
                     "ds":  84,
                     "tag":  "case",
                     "cs":  90,
                     "finalPick":  true,
                     "lessonId":  "dt07"
                 },
                 {
                     "q":  "Nếu tăng tất cả các giá trị quan sát trong một mẫu số liệu lên gấp 3 lần (Y = 3X), các tham số thống kê của mẫu sẽ thay đổi như thế nào?",
                     "opts":  [
                                  "Trung bình tăng 3 lần, độ lệch chuẩn tăng 9 lần và phương sai tăng 3 lần",
                                  "Trung bình tăng 3 lần, độ lệch chuẩn và phương sai không thay đổi",
                                  "Trung bình tăng 9 lần, độ lệch chuẩn tăng 3 lần và phương sai tăng 9 lần",
                                  "Trung bình tăng 3 lần, độ lệch chuẩn tăng 3 lần và phương sai tăng 9 lần"
                              ],
                     "ans":  3,
                     "source":  "Đề Leak XSTK (Ảnh ghi chú thi)",
                     "exp":  "Theo tính chất tuyến tính của tham số mẫu: với Y = aX (a = 3), ta có Ȳ = a·X̄ (tăng 3 lần), S_Y = |a|·S_X (tăng 3 lần), và phương sai S²_Y = a²·S²_X (tăng 3² = 9 lần).",
                     "quote":  "",
                     "ref":  "Đề Leak XSTK (Ảnh ghi chú thi)",
                     "diff":  "medium",
                     "ds":  58,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt07"
                 },
                 {
                     "q":  "Trong bài toán ước lượng hoặc kiểm định giả thuyết về giá trị trung bình tổng thể (chưa biết phương sai σ²), khi nào sử dụng bảng phân phối Student với bậc tự do (n − 1) thay vì bảng Chuẩn tắc?",
                     "opts":  [
                                  "Khi cỡ mẫu nhỏ (n \u003c 30) và biến nghiên cứu có phân phối chuẩn",
                                  "Khi cỡ mẫu lớn (n ≥ 100) và đã biết chính xác phương sai tổng thể",
                                  "Khi biến nghiên cứu là biến nhị phân chỉ nhận hai giá trị 0 và 1",
                                  "Khi muốn so sánh hai phương sai mẫu hiệu chỉnh với nhau"
                              ],
                     "ans":  0,
                     "source":  "Đề Leak XSTK (Ảnh tổng kết Chương 5)",
                     "exp":  "Chưa biết σ² và mẫu nhỏ (n \u003c 30, phân phối chuẩn) → dùng phân phối Student t(n−1). Khi mẫu lớn (n ≥ 30) hoặc đã biết σ² → dùng phân phối Chuẩn tắc u. So sánh 2 phương sai dùng phân phối Fisher F.",
                     "quote":  "",
                     "ref":  "Đề Leak XSTK (Ảnh tổng kết Chương 5)",
                     "diff":  "medium",
                     "ds":  54,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt07"
                 },
                 {
                     "q":  "Trong công thức tính cỡ mẫu tối thiểu n = [Z²_(1−α/2) · p(1 − p)] / d², công thức này được dùng cho mục đích nào sau đây?",
                     "opts":  [
                                  "Ước lượng một giá trị trung bình với độ lệch chuẩn σ",
                                  "Ước lượng một tỷ lệ trong quần thể với sai số tuyệt đối d",
                                  "So sánh hai giá trị trung bình của hai nhóm mẫu ghép cặp",
                                  "Kiểm định hệ số tương quan tuyến tính giữa hai biến định lượng"
                              ],
                     "ans":  1,
                     "source":  "Đề Leak XSTK (Ảnh ghi chú thi)",
                     "exp":  "Công thức chứa p(1−p) và d² là công thức tính cỡ mẫu để ước lượng một TỶ LỆ với độ chính xác tuyệt đối d. Công thức ước lượng trung bình dùng σ² thay cho p(1−p).",
                     "quote":  "",
                     "ref":  "Đề Leak XSTK (Ảnh ghi chú thi)",
                     "diff":  "medium",
                     "ds":  48,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt07"
                 },
                 {
                     "q":  "Trong hồi quy tương quan tuyến tính (Chương 6), tiêu chuẩn kiểm định giả thuyết H₀: ρ = 0 (hai biến X, Y không tương quan tuyến tính) với cỡ mẫu n là công thức nào?",
                     "opts":  [
                                  "T = r · √[(n − 1) / (1 − r²)], tra bảng Chuẩn tắc mức α/2",
                                  "T = r² · √[(n − 2) / (1 − r)], tra bảng Fisher bậc tự do (1; n − 2)",
                                  "T = r · √[(n − 2) / (1 − r²)], tra bảng Student bậc tự do (n − 2)",
                                  "T = (1 − r²) / √(n − 2), tra bảng Khi bình phương bậc tự do (n − 1)"
                              ],
                     "ans":  2,
                     "source":  "Đề Leak XSTK (Ảnh tổng kết Chương 6)",
                     "exp":  "Để kiểm định ý nghĩa hệ số tương quan mẫu r (H₀: ρ = 0), ta dùng tiêu chuẩn T = r·√[(n−2)/(1−r²)] tuân theo phân phối Student bậc tự do k = n − 2.",
                     "quote":  "",
                     "ref":  "Đề Leak XSTK (Ảnh tổng kết Chương 6)",
                     "diff":  "hard",
                     "ds":  74,
                     "tag":  "mechanism",
                     "cs":  50,
                     "finalPick":  true,
                     "lessonId":  "dt07"
                 },
                 {
                     "q":  "Giữa phương sai mẫu (S²) và phương sai mẫu hiệu chỉnh (S\u0027²) của cùng một mẫu kích thước n, mối quan hệ toán học chính xác là gì?",
                     "opts":  [
                                  "S\u0027² = [(n − 1) / n] · S²",
                                  "S\u0027² = S² / √(n − 1)",
                                  "S\u0027² = √(S² / n)",
                                  "S\u0027² = [n / (n − 1)] · S²"
                              ],
                     "ans":  3,
                     "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "exp":  "S² chia cho n còn phương sai hiệu chỉnh S\u0027² (ước lượng không chệch của σ²) chia cho (n−1), nên S\u0027² = [n / (n − 1)] · S² luôn lớn hơn S².",
                     "quote":  "",
                     "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
                     "diff":  "easy",
                     "ds":  34,
                     "tag":  "core",
                     "cs":  25,
                     "finalPick":  false,
                     "lessonId":  "dt07"
                 }
             ]
};
window.DICHTE_LEAK_QUIZ = [
    {
        "q":  "Trong diễn biến tự nhiên của bệnh truyền nhiễm, các triệu chứng lâm sàng ở thời kỳ toàn phát có đặc điểm nào sau đây?",
        "opts":  [
                     "Chưa xuất hiện triệu chứng nhưng có thể lây lan",
                     "Biểu hiện đầy đủ và điển hình nhất của bệnh",
                     "Biểu hiện mơ hồ, thoáng qua và không đặc hiệu",
                     "Triệu chứng giảm dần và chỉ còn di chứng muộn"
                 ],
        "ans":  1,
        "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "exp":  "Thời kỳ toàn phát là giai đoạn triệu chứng lâm sàng biểu hiện đầy đủ và điển hình nhất. B là thời kỳ ủ bệnh; C là thời kỳ khởi phát; D là thời kỳ lui bệnh/hồi phục.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "core",
        "cs":  25,
        "finalPick":  false,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_1",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Tại sao thời kỳ khởi phát của bệnh truyền nhiễm thường ít có ý nghĩa để chẩn đoán xác định trên lâm sàng?",
        "opts":  [
                     "Tác nhân gây bệnh chưa xâm nhập vào cơ thể người bệnh",
                     "Người bệnh hoàn toàn chưa xuất hiện bất kỳ dấu hiệu nào",
                     "Triệu chứng lâm sàng còn mơ hồ và không đặc hiệu cho bệnh",
                     "Các xét nghiệm vi sinh đặc hiệu luôn cho kết quả âm tính"
                 ],
        "ans":  2,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Ở thời kỳ khởi phát, người bệnh chỉ có các biểu hiện chung chung như sốt nhẹ, mệt mỏi, đau đầu — không đặc hiệu nên khó chẩn đoán xác định trên lâm sàng. Thời kỳ ủ bệnh mới hoàn toàn chưa có triệu chứng.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "easy",
        "ds":  32,
        "tag":  "clinical",
        "cs":  70,
        "finalPick":  false,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_2",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Vì sao thời kỳ ủ bệnh của bệnh truyền nhiễm không có ý nghĩa trong việc chẩn đoán bằng khám lâm sàng?",
        "opts":  [
                     "Triệu chứng lâm sàng đã thuyên giảm gần như hoàn toàn",
                     "Bệnh nhân chỉ có các triệu chứng nặng ở cơ quan đích",
                     "Mầm bệnh chưa bắt đầu nhân lên trong cơ thể vật chủ",
                     "Người bệnh chưa xuất hiện bất kỳ triệu chứng lâm sàng nào"
                 ],
        "ans":  3,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Trong thời kỳ ủ bệnh (từ khi mầm bệnh xâm nhập đến khi xuất hiện triệu chứng đầu tiên), mầm bệnh đã nhân lên nhưng người bệnh hoàn toàn chưa có biểu hiện lâm sàng.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "easy",
        "ds":  26,
        "tag":  "core",
        "cs":  25,
        "finalPick":  false,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_3",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Trong phân loại các thiết kế nghiên cứu dịch tễ học, thiết kế nào sau đây thuộc nhóm nghiên cứu phân tích quan sát?",
        "opts":  [
                     "Nghiên cứu bệnh – chứng",
                     "Nghiên cứu tương quan sinh thái",
                     "Thử nghiệm lâm sàng ngẫu nhiên",
                     "Nghiên cứu mô tả chùm ca bệnh"
                 ],
        "ans":  0,
        "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "exp":  "Nghiên cứu phân tích quan sát gồm nghiên cứu bệnh – chứng (case-control) và nghiên cứu thuần tập (cohort). Tương quan sinh thái và chùm ca bệnh thuộc nghiên cứu mô tả; thử nghiệm lâm sàng ngẫu nhiên thuộc nghiên cứu can thiệp.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "diff":  "medium",
        "ds":  48,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_4",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Trên đồ thị trình bày số liệu dịch tễ học theo hệ trục tọa độ vuông góc, trục hoành (Ox) thường được dùng để biểu diễn đại lượng nào?",
        "opts":  [
                     "Biến số phụ thuộc như tỷ lệ mắc hoặc tử vong",
                     "Biến số độc lập như thời gian hoặc địa điểm",
                     "Giá trị tần số tích lũy của mẫu nghiên cứu",
                     "Sai số chuẩn của các ước lượng thống kê"
                 ],
        "ans":  1,
        "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "exp":  "Theo quy ước trình bày đồ thị dịch tễ học, trục hoành (Ox) biểu diễn biến số độc lập (thời gian, nhóm tuổi, địa điểm...), còn trục tung (Oy) biểu diễn biến số phụ thuộc (số ca, tỷ lệ, tần số).",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "diff":  "easy",
        "ds":  30,
        "tag":  "core",
        "cs":  25,
        "finalPick":  false,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_5",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Khi muốn mô tả sự biến thiên và xu hướng thay đổi của số ca sốt xuất huyết theo từng tuần qua nhiều năm, dạng đồ thị nào thích hợp nhất?",
        "opts":  [
                     "Đồ thị hình tròn",
                     "Đồ thị cột chồng",
                     "Đồ thị dây (đường)",
                     "Bản đồ chấm địa lý"
                 ],
        "ans":  2,
        "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "exp":  "Đồ thị dây (line graph) chuyên dùng để biểu diễn xu hướng, mô hình biến thiên liên tục theo thời gian và dễ so sánh nhiều năm trên cùng hệ trục.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "diff":  "medium",
        "ds":  44,
        "tag":  "core",
        "cs":  25,
        "finalPick":  false,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_6",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Trong trình bày số liệu dịch tễ học, đồ thị cột chồng (stacked bar chart) thích hợp nhất cho mục đích nào sau đây?",
        "opts":  [
                     "Mô tả tốc độ tăng giảm liên tục của bệnh theo từng giờ",
                     "Biểu diễn mối tương quan tuyến tính giữa hai biến định lượng",
                     "Thể hiện vị trí địa lý chính xác của từng ca bệnh rải rác",
                     "So sánh tổng số của các nhóm kèm phân loại con trong mỗi nhóm"
                 ],
        "ans":  3,
        "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "exp":  "Đồ thị cột chồng thể hiện đồng thời tổng số của từng nhóm (chiều cao toàn cột) và cơ cấu/phân loại con bên trong mỗi nhóm đó.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "diff":  "medium",
        "ds":  50,
        "tag":  "core",
        "cs":  25,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_7",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Đồ thị hình tròn (pie chart) được lựa chọn trình bày số liệu trong trường hợp nào sau đây?",
        "opts":  [
                     "Biểu diễn cơ cấu phần trăm các thành phần của một biến số",
                     "So sánh diễn biến tỷ lệ mắc bệnh giữa hai tỉnh qua 10 năm",
                     "Trình bày phân phối tần số của một biến định lượng liên tục",
                     "Đối chiếu mật độ phân bố ca bệnh theo từng vùng địa lý"
                 ],
        "ans":  0,
        "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf \u0026 Ảnh)",
        "exp":  "Đồ thị hình tròn chuyên dùng để biểu diễn cơ cấu tỷ lệ phần trăm các thành phần cấu thành 100% của một nhóm hoặc một biến số định tính.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf \u0026 Ảnh)",
        "diff":  "easy",
        "ds":  30,
        "tag":  "core",
        "cs":  25,
        "finalPick":  false,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_8",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Để trình bày và so sánh tỷ lệ mắc bệnh giữa các tỉnh, khu vực khác nhau bằng màu sắc hoặc ký hiệu mật độ, loại bản đồ nào được sử dụng?",
        "opts":  [
                     "Bản đồ chấm (spot map)",
                     "Bản đồ vùng (area/choropleth map)",
                     "Biểu đồ tần số (histogram)",
                     "Đồ thị cột phân nhóm"
                 ],
        "ans":  1,
        "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "exp":  "Bản đồ vùng thể hiện tỷ lệ mắc bệnh ở các vùng/địa lý khác nhau bằng dải màu sắc; còn bản đồ chấm chỉ chấm vị trí địa lý của từng ca bệnh (không phản ánh mẫu số dân số).",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "diff":  "medium",
        "ds":  46,
        "tag":  "core",
        "cs":  25,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_9",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Tỷ lệ tử vong thô (CDR — Crude Death Rate) trong một quần thể xác định trong một khoảng thời gian được tính bằng công thức nào?",
        "opts":  [
                     "Tổng số ca chết vì một bệnh cụ thể chia cho tổng số ca mắc bệnh đó",
                     "Tổng số ca chết vì một bệnh cụ thể chia cho tổng số ca tử vong chung",
                     "Tổng số ca chết vì mọi nguyên nhân chia cho dân số trung bình kỳ đó",
                     "Tổng số ca mắc mới trong kỳ chia cho tổng thời gian người-năm nguy cơ"
                 ],
        "ans":  2,
        "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "exp":  "CDR = (Tổng số trường hợp chết vì mọi nguyên nhân trong quần thể/thời gian) / (Dân số trung bình quần thể/thời gian đó). B là tỷ lệ chết/mắc (CFR); C là tỷ lệ tử vong tương đối theo nguyên nhân; D là tỷ suất mới mắc.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "diff":  "medium",
        "ds":  52,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_10",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Trong một quần thể ổn định, tỷ lệ hiện mắc (Prevalence, P) của một bệnh chịu ảnh hưởng trực tiếp bởi hai yếu tố cơ bản nào?",
        "opts":  [
                     "Tỷ lệ tử vong thô và tỷ lệ sinh thô của quần thể đó",
                     "Độ nhạy của xét nghiệm và kích thước mẫu điều tra",
                     "Thời kỳ ủ bệnh và thời kỳ lây truyền của tác nhân",
                     "Tỷ lệ mới mắc và thời gian tồn tại trung bình của bệnh"
                 ],
        "ans":  3,
        "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "exp":  "Công thức liên hệ kinh điển trong dịch tễ học: P ≈ I × D̄, tức là tỷ lệ hiện mắc phụ thuộc trực tiếp vào tỷ lệ mới mắc (I) và thời gian tồn tại trung bình của bệnh (D̄).",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "diff":  "medium",
        "ds":  56,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_11",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Một trắc nghiệm sàng tuyển có ĐỘ NHẠY CAO (high sensitivity) thích hợp nhất khi áp dụng trong bối cảnh nào sau đây?",
        "opts":  [
                     "Bệnh nguy hiểm không thể bỏ sót, có thể chữa khỏi và dương tính giả ít gây tổn hại",
                     "Bệnh trầm trọng không có khả năng điều trị khỏi và dương tính giả gây sốc tâm lý nặng",
                     "Bệnh nhẹ tự khỏi nhanh và xét nghiệm khẳng định tiếp theo có chi phí rất cao",
                     "Bệnh hiếm gặp mà tình trạng âm tính giả mang lại lợi ích tâm lý cho người dân"
                 ],
        "ans":  0,
        "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "exp":  "Test có độ nhạy cao giúp hạn chế tối đa âm tính giả → ưu tiên khi bệnh nguy hiểm không được bỏ qua, có thể điều trị khỏi và kết quả dương tính giả không gây tổn thương tâm lý/kinh tế nghiêm trọng.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "diff":  "hard",
        "ds":  72,
        "tag":  "clinical",
        "cs":  70,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_12",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Một trắc nghiệm sàng tuyển có ĐỘ ĐẶC HIỆU CAO (high specificity) thích hợp nhất cho trường hợp nào sau đây?",
        "opts":  [
                     "Bệnh dễ lây lan mạnh cần phát hiện mọi ca nghi ngờ ở bước sàng lọc ban đầu",
                     "Bệnh trầm trọng khó điều trị khỏi và dương tính giả gây tổn thương tâm lý, kinh tế lớn",
                     "Bệnh có sẵn thuốc điều trị đặc hiệu giá rẻ và ít tác dụng không mong muốn",
                     "Bệnh có tỷ lệ mắc rất cao trong cộng đồng cần tối đa hóa số ca phát hiện sớm"
                 ],
        "ans":  1,
        "source":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "exp":  "Test có độ đặc hiệu cao giúp hạn chế tối đa dương tính giả → ưu tiên với bệnh trầm trọng khó/không khỏi, khi chẩn đoán dương tính giả gây tổn thương nặng nề về tâm lý và kinh tế cho đối tượng.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Chp dịch tễ.pdf)",
        "diff":  "hard",
        "ds":  74,
        "tag":  "clinical",
        "cs":  70,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_13",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Trong 100 người bị bệnh lao có 24 người có triệu chứng ho ra máu. Nếu coi ho ra máu là dấu hiệu sàng tuyển bệnh lao thì giá trị (24/100) × 100% = 24% biểu thị chỉ số nào?",
        "opts":  [
                     "Độ đặc hiệu của dấu hiệu sàng tuyển",
                     "Giá trị tiên đoán dương tính",
                     "Độ nhạy của dấu hiệu sàng tuyển",
                     "Giá trị tiên đoán âm tính"
                 ],
        "ans":  2,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Mẫu số là 100 người ĐÃ BỊ BỆNH lao, tử số là 24 người có dấu hiệu dương tính (ho ra máu) → P(+|Bệnh) = 24% chính là Độ nhạy (Sensitivity).",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "medium",
        "ds":  58,
        "tag":  "case",
        "cs":  90,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_14",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Trong nghiên cứu tình trạng suy dinh dưỡng của trẻ em dưới 5 tuổi tại các hộ gia đình thuộc tỉnh A, mỗi đứa trẻ dưới 5 tuổi được gọi là gì?",
        "opts":  [
                     "Quần thể đích",
                     "Khung chọn mẫu",
                     "Cỡ mẫu nghiên cứu",
                     "Đơn vị quan sát"
                 ],
        "ans":  3,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Mỗi đứa trẻ dưới 5 tuổi là đối tượng trực tiếp đo đạc thu thập thông tin → Đơn vị quan sát (Observation unit). Toàn bộ trẻ dưới 5 tuổi của tỉnh A là quần thể đích.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "medium",
        "ds":  54,
        "tag":  "core",
        "cs":  25,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_15",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Trong phòng chống dịch bệnh nguy hiểm, việc tổ chức giao lưu giữa vùng dịch, vùng đệm và vùng an toàn phải tuân theo nguyên tắc nào?",
        "opts":  [
                     "Nguyên tắc một chiều, kiểm soát chặt không để người và nguồn lây từ vùng dịch ra vùng an toàn",
                     "Cho phép vận chuyển tự do thực phẩm từ vùng dịch sang vùng an toàn sau khi rửa sạch",
                     "Cấm tuyệt đối nhân lực y tế và hàng cứu trợ đi từ vùng an toàn vào vùng dịch",
                     "Cho phép người chưa có triệu chứng đi tự do từ vùng dịch sang vùng an toàn không cần cách ly"
                 ],
        "ans":  0,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Sự giao lưu giữa vùng an toàn – vùng đệm – vùng dịch tuân theo nguyên tắc một chiều (hàng hóa/hỗ trợ vào vùng dịch qua vùng đệm, kiểm soát chặt chiều ra để không phát tán mầm bệnh sang vùng an toàn).",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "medium",
        "ds":  52,
        "tag":  "clinical",
        "cs":  70,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_16",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Hoạt động tiêm vắc-xin phòng bệnh cho trẻ em khỏe mạnh trong chương trình tiêm chủng mở rộng thuộc dự phòng cấp độ mấy?",
        "opts":  [
                     "Dự phòng cấp 0",
                     "Dự phòng cấp 1",
                     "Dự phòng cấp 2",
                     "Dự phòng cấp 3"
                 ],
        "ans":  1,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Tiêm vắc-xin tác động ở giai đoạn trước khi mắc bệnh nhằm nâng cao miễn dịch đặc hiệu, ngăn ngừa bệnh phát sinh → Dự phòng cấp 1 (Primary prevention). Sàng tuyển là cấp 2; phục hồi chức năng là cấp 3.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "clinical",
        "cs":  70,
        "finalPick":  false,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_17",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Khi đánh giá mối liên quan giữa yếu tố phơi nhiễm và bệnh bằng tỷ suất chênh OR kèm khoảng tin cậy 95% (95% CI), kết quả nào sau đây chứng tỏ có mối liên quan có ý nghĩa thống kê?",
        "opts":  [
                     "OR = 1,8 (95% CI: 0,2 – 6,0)",
                     "OR = 2,0 (95% CI: 0,2 – 6,0)",
                     "OR = 5,0 (95% CI: 3,0 – 6,0)",
                     "OR = 4,0 (95% CI: 0,2 – 6,0)"
                 ],
        "ans":  2,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Mối liên quan có ý nghĩa thống kê ở mức α = 5% khi khoảng tin cậy 95% của OR KHÔNG chứa giá trị 1. Chỉ phương án B (3,0 – 6,0) không chứa giá trị 1; các khoảng còn lại đều chứa 1 nên không có ý nghĩa thống kê.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "hard",
        "ds":  72,
        "tag":  "case",
        "cs":  90,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_18",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Trong dịch tễ học, nhóm phương pháp nghiên cứu nào được sử dụng để KIỂM ĐỊNH giả thuyết nhân quả, và nhóm nào dùng để CHỨNG MINH giả thuyết nhân quả?",
        "opts":  [
                     "Nghiên cứu mô tả để kiểm định; nghiên cứu bệnh – chứng để chứng minh",
                     "Nghiên cứu cắt ngang để kiểm định; nghiên cứu tương quan sinh thái để chứng minh",
                     "Nghiên cứu chùm ca bệnh để kiểm định; nghiên cứu thuần tập hồi cứu để chứng minh",
                     "Nghiên cứu phân tích quan sát để kiểm định; nghiên cứu can thiệp để chứng minh"
                 ],
        "ans":  3,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Chu trình dịch tễ học: Nghiên cứu mô tả → hình thành giả thuyết; Nghiên cứu phân tích quan sát (bệnh–chứng, thuần tập) → kiểm định giả thuyết; Nghiên cứu can thiệp (RCT) → chứng minh mối quan hệ nhân quả.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "hard",
        "ds":  70,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_19",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Nghiên cứu theo dõi 10.000 phụ nữ Việt Nam trong vòng 10 năm phát hiện có 2.500 người mắc ung thư vú, trong đó có 165 người chết vì ung thư vú. Tỷ lệ chết/mắc (CFR) của bệnh ung thư vú trong nghiên cứu này là bao nhiêu?",
        "opts":  [
                     "6,60%",
                     "1,65%",
                     "25,0%",
                     "15,15%"
                 ],
        "ans":  0,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Tỷ lệ chết/mắc (CFR) = (Số ca chết vì bệnh / Tổng số ca mắc bệnh đó) × 100% = (165 / 2.500) × 100% = 6,60%. Lưu ý 165/10.000 = 1,65% là tỷ lệ chết đặc hiệu theo bệnh trong toàn quần thể, không phải CFR.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "medium",
        "ds":  56,
        "tag":  "case",
        "cs":  90,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_20",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Theo dõi 500 người có phơi nhiễm thấy 400 người tử vong (80%), trong khi ở 500 người không phơi nhiễm thấy 100 người tử vong (20%). Nguy cơ tương đối (RR) tử vong ở nhóm phơi nhiễm so với nhóm không phơi nhiễm bằng bao nhiêu?",
        "opts":  [
                     "0,25",
                     "4,0",
                     "0,80",
                     "1,60"
                 ],
        "ans":  1,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Nguy cơ tử vong ở nhóm phơi nhiễm Ie = 400/500 = 80%; ở nhóm không phơi nhiễm Io = 100/500 = 20%. Nguy cơ tương đối RR = Ie / Io = 80% / 20% = 4,0.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "easy",
        "ds":  34,
        "tag":  "case",
        "cs":  90,
        "finalPick":  false,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_21",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Trong một quần thể có n₁ nam và n₂ nữ, biểu thức n₁ / (n₁ + n₂) (hoặc nữ / (nam + nữ)) thuộc loại chỉ số dịch tễ học nào?",
        "opts":  [
                     "Tỷ số (Ratio)",
                     "Tỷ suất (Rate)",
                     "Tỷ lệ (Proportion)",
                     "Tỷ suất chênh (Odds)"
                 ],
        "ans":  2,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Tử số (n₁) là một bộ phận nằm trong mẫu số (n₁ + n₂) và không chứa yếu tố thời gian → đây là Tỷ lệ (Proportion). Tỷ số là n₁/n₂ (tử số không nằm trong mẫu số); tỷ suất có kèm đơn vị thời gian.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "easy",
        "ds":  30,
        "tag":  "core",
        "cs":  25,
        "finalPick":  false,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_22",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Một cộng đồng có 10.000 dân; năm 2010 ghi nhận 300 người mắc bệnh lao và 60 bệnh nhân lao tử vong. Tỷ lệ chết/mắc của bệnh lao năm 2010 tại cộng đồng này là bao nhiêu?",
        "opts":  [
                     "0,6%",
                     "3,0%",
                     "60,0%",
                     "20,0%"
                 ],
        "ans":  3,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Tỷ lệ chết/mắc (CFR) = (Số BN lao chết / Tổng số BN mắc lao) × 100% = (60 / 300) × 100% = 20%.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "medium",
        "ds":  44,
        "tag":  "case",
        "cs":  90,
        "finalPick":  false,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_23",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Cùng sử dụng một xét nghiệm sàng tuyển có độ nhạy 95% và độ đặc hiệu 90% cho bốn cộng đồng có tỷ lệ hiện mắc lần lượt là: Cộng đồng A (30%), B (10%), C (20%), D (1%). Nên triển khai sàng tuyển ở cộng đồng nào để giá trị tiên đoán dương tính (PPV) đạt cao nhất?",
        "opts":  [
                     "Sàng tuyển ở cộng đồng A (P = 30%)",
                     "Sàng tuyển ở cộng đồng B (P = 10%)",
                     "Sàng tuyển ở cộng đồng C (P = 20%)",
                     "Sàng tuyển ở cộng đồng D (P = 1%)"
                 ],
        "ans":  0,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Khi độ nhạy và độ đặc hiệu không đổi, giá trị tiên đoán dương tính (PPV) tăng mạnh khi tỷ lệ hiện mắc (P) tăng. Do đó cộng đồng A (P = 30%) cho PPV cao nhất và hiệu quả sàng tuyển cao nhất.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "hard",
        "ds":  76,
        "tag":  "case",
        "cs":  90,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_24",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Mục đích chính của hoạt động chẩn đoán cộng đồng trong dịch tễ học là gì?",
        "opts":  [
                     "Chẩn đoán xác định bằng xét nghiệm chuyên sâu cho từng cá thể bệnh nhân",
                     "Theo dõi, phát hiện và xác định các vấn đề sức khỏe ưu tiên trong cộng đồng",
                     "Thử nghiệm đánh giá độc tính pha I của thuốc mới trên người tình nguyện",
                     "Cách ly điều trị nội trú toàn bộ người dân sinh sống trong vùng dịch"
                 ],
        "ans":  1,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Chẩn đoán cộng đồng nhằm mô tả thực trạng sức khỏe cộng đồng, theo dõi và phát hiện các vấn đề sức khỏe ưu tiên cùng các yếu tố liên quan để lập kế hoạch can thiệp y tế công cộng.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "easy",
        "ds":  34,
        "tag":  "core",
        "cs":  25,
        "finalPick":  false,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_25",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Về cấu trúc theo dõi theo chiều thời gian, thiết kế nghiên cứu can thiệp (thử nghiệm lâm sàng) gần giống với loại nghiên cứu quan sát nào nhất?",
        "opts":  [
                     "Nghiên cứu cắt ngang mô tả",
                     "Nghiên cứu bệnh – chứng hồi cứu",
                     "Nghiên cứu thuần tập (Cohort)",
                     "Nghiên cứu tương quan sinh thái"
                 ],
        "ans":  2,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Nghiên cứu can thiệp chia nhóm phơi nhiễm/can thiệp và nhóm đối chứng rồi theo dõi xuôi chiều thời gian tới khi xuất hiện kết cục — cấu trúc hoàn toàn tương tự nghiên cứu thuần tập tiến cứu, chỉ khác ở chỗ nhà nghiên cứu chủ động phân bổ yếu tố can thiệp.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "medium",
        "ds":  56,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_26",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Ở một quần thể có tỷ lệ hiện mắc bệnh X ở nam và nữ ngang nhau, nhưng tỷ lệ chết của nam cao gấp 5 lần nữ (với tỷ lệ mới mắc tương đương). Kết luận dịch tễ học nào phù hợp nhất?",
        "opts":  [
                     "Thời gian mắc bệnh trung bình của nam dài hơn nữ",
                     "Thời gian ủ bệnh của nam ngắn hơn nữ gấp 5 lần",
                     "Độ nhạy chẩn đoán ở nam cao hơn ở nữ gấp 5 lần",
                     "Thời gian mắc bệnh trung bình của nữ dài hơn nam"
                 ],
        "ans":  3,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Do P ≈ I × D̄, nam chết nhanh hơn gấp 5 lần khiến thời gian sống chung với bệnh (D̄) ở nam ngắn hơn, ngược lại thời gian mắc bệnh trung bình của nữ dài hơn nam.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "hard",
        "ds":  74,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_27",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Vì sao các bệnh truyền nhiễm lây truyền theo đường tiêu hóa thường phát triển mạnh vào mùa hè?",
        "opts":  [
                     "Nhiệt độ nóng ẩm tạo điều kiện thuận lợi cho mầm bệnh sinh sôi và thức ăn dễ nhiễm bẩn",
                     "Hệ miễn dịch đường ruột của con người suy giảm sinh lý vào các tháng mùa hè",
                     "Vi khuẩn gây bệnh đường tiêu hóa chỉ tồn tại được khi độ ẩm không khí dưới 40%",
                     "Con người có xu hướng tụ tập trong phòng kín ít thông khí nhiều hơn vào mùa hè"
                 ],
        "ans":  0,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Khí hậu nóng ẩm mùa hè thúc đẩy vi sinh vật gây bệnh đường tiêu hóa phát triển nhanh trong thực phẩm/nước uống, đồng thời ruồi nhặng sinh sôi mạnh làm tăng nguy cơ lây truyền.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "easy",
        "ds":  30,
        "tag":  "clinical",
        "cs":  70,
        "finalPick":  false,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_28",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Khi thực hiện một điều tra chọn 400 công nhân tại một nhà máy lớn gồm nhiều phân xưởng có mức độ tiếp xúc bụi khác nhau để đảm bảo đại diện đủ mọi phân xưởng, phương pháp chọn mẫu nào phù hợp nhất?",
        "opts":  [
                     "Chọn mẫu thuận tiện",
                     "Chọn mẫu phân tầng",
                     "Chọn mẫu quả cầu tuyết",
                     "Chọn mẫu chỉ tiêu phi xác suất"
                 ],
        "ans":  1,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Khi quần thể không đồng nhất và chia rõ theo từng nhóm/phân xưởng, chọn mẫu phân tầng (stratified sampling) chia quần thể thành các tầng đồng nhất rồi chọn ngẫu nhiên trong từng tầng giúp tăng tính đại diện.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "medium",
        "ds":  52,
        "tag":  "case",
        "cs":  90,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_29",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Ưu điểm nổi bật của phương pháp chọn mẫu chùm tỷ lệ với quy mô dân số (PPS) khi đánh giá chương trình Tiêm chủng mở rộng là gì?",
        "opts":  [
                     "Loại bỏ hoàn toàn sai số chọn mẫu và cho phép tính trực tiếp phương sai như mẫu đơn",
                     "Chỉ cần điều tra một cụm duy nhất đại diện cho toàn bộ tỉnh nên không cần tính hiệu ứng thiết kế",
                     "Không cần lập khung mẫu danh sách toàn bộ cá thể mà vẫn đảm bảo xác suất được chọn công bằng",
                     "Phù hợp nhất cho các bệnh cực kỳ hiếm gặp có tỷ lệ lưu hành dưới 1 phần triệu"
                 ],
        "ans":  2,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Chọn mẫu chùm PPS (thường 30 cụm × 7 trẻ của WHO) không cần danh sách toàn bộ trẻ em trên diện rộng, tiết kiệm thời gian và chi phí di chuyển trong khi mọi cá thể đều có xác suất vào mẫu ngang nhau.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "hard",
        "ds":  72,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_30",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Trong các kỹ thuật thu thập thông tin dịch tễ học, công cụ \u0027bảng câu hỏi thiết kế sẵn\u0027 được sử dụng trực tiếp cho phương pháp nào sau đây?",
        "opts":  [
                     "Quan sát hành vi không tham gia",
                     "Thảo luận nhóm trọng tâm",
                     "Hồi cứu sổ sách có sẵn tại trạm y tế",
                     "Phỏng vấn trực tiếp hoặc tự điền"
                 ],
        "ans":  3,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Bảng câu hỏi có cấu trúc dùng cho phỏng vấn trực tiếp/gián tiếp (tự điền). Quan sát dùng bảng kiểm (checklist); thảo luận nhóm dùng hướng dẫn chủ đề; thông tin có sẵn dùng phiếu trích xuất.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "medium",
        "ds":  46,
        "tag":  "core",
        "cs":  25,
        "finalPick":  false,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_31",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Trong nghiên cứu thử nghiệm lâm sàng can thiệp, kỹ thuật làm mù (đơn, đôi, ba) được áp dụng với mục đích chính là gì?",
        "opts":  [
                     "Hạn chế sai số thông tin và yếu tố chủ quan từ người tham gia hoặc người đánh giá",
                     "Tăng kích thước cỡ mẫu nghiên cứu mà không cần tuyển thêm bệnh nhân mới",
                     "Thay thế hoàn toàn bước phân bổ ngẫu nhiên giữa nhóm can thiệp và nhóm chứng",
                     "Giảm thời gian theo dõi tự nhiên của bệnh xuống dưới một nửa so với thực tế"
                 ],
        "ans":  0,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Kỹ thuật làm mù giúp ngăn chặn ảnh hưởng tâm lý (hiệu ứng giả dược) ở đối tượng nghiên cứu và định kiến chủ quan khi đo lường/đánh giá kết cục của điều tra viên và người phân tích số liệu.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "medium",
        "ds":  54,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_32",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Khi muốn nghiên cứu một BỆNH HIẾM GẶP có thời gian ủ bệnh kéo dài nhiều năm, thiết kế nghiên cứu phân tích nào có ưu thế vượt trội hơn?",
        "opts":  [
                     "Nghiên cứu thuần tập tiến cứu",
                     "Nghiên cứu bệnh – chứng",
                     "Nghiên cứu cắt ngang một thời điểm",
                     "Thử nghiệm can thiệp cộng đồng"
                 ],
        "ans":  1,
        "source":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "exp":  "Nghiên cứu bệnh – chứng (case-control) chọn thẳng từ nhóm đã mắc bệnh nên đặc biệt hiệu quả, nhanh và ít tốn kém với bệnh hiếm gặp hoặc bệnh có thời gian ủ bệnh dài; ngược lại nghiên cứu thuần tập phù hợp với phơi nhiễm hiếm gặp.",
        "quote":  "",
        "ref":  "Đề Leak Dịch tễ (Ảnh ghi chú thi)",
        "diff":  "medium",
        "ds":  56,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt06",
        "uid":  "dichte_leak_33",
        "topic":  "Dịch tễ học (Đề Leak)"
    },
    {
        "q":  "Có hai loại thuốc A, B cùng điều trị bệnh X với tỉ lệ khỏi lần lượt là 0,9 và 0,85. Biết rằng tác dụng của hai thuốc là độc lập. Tỉ lệ khỏi khi dùng phối hợp cả hai thuốc bằng bao nhiêu?",
        "opts":  [
                     "0,900",
                     "0,875",
                     "0,850",
                     "0,985"
                 ],
        "ans":  3,
        "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "exp":  "P(A ∪ B) = P(A) + P(B) − P(AB) = 0,9 + 0,85 − 0,9×0,85 = 1,75 − 0,765 = 0,985.",
        "quote":  "",
        "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "diff":  "medium",
        "ds":  52,
        "tag":  "case",
        "cs":  90,
        "finalPick":  true,
        "lessonId":  "dt07",
        "uid":  "dichte_leak_34",
        "topic":  "Xác suất Thống kê (Đề Leak)"
    },
    {
        "q":  "Tỉ lệ bệnh B tại một địa phương là 0,02. Dùng một phản ứng giúp chẩn đoán: trong số những người bị bệnh có 95% có phản ứng dương tính, trong số những người không bị bệnh có 0,5% cho phản ứng dương tính. Độ đặc hiệu của xét nghiệm bằng bao nhiêu?",
        "opts":  [
                     "0,995",
                     "0,005",
                     "0,040",
                     "0,950"
                 ],
        "ans":  0,
        "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "exp":  "Tỉ lệ dương tính giả P(A|B̄) = 0,5% = 0,005. Độ đặc hiệu là xác suất âm tính trong nhóm không bệnh: P(Ā|B̄) = 1 − P(A|B̄) = 1 − 0,005 = 0,995.",
        "quote":  "",
        "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "diff":  "medium",
        "ds":  50,
        "tag":  "clinical",
        "cs":  70,
        "finalPick":  true,
        "lessonId":  "dt07",
        "uid":  "dichte_leak_35",
        "topic":  "Xác suất Thống kê (Đề Leak)"
    },
    {
        "q":  "Chiều cao của nam thanh niên Việt Nam có phân phối chuẩn với μ = 165,5 cm và σ = 6 cm. Gọi a là giá trị để tỉ lệ nam thanh niên Việt Nam có chiều cao nhỏ hơn a bằng 90%. Giá trị của a bằng bao nhiêu? (Biết u₀,₁ = 1,28)",
        "opts":  [
                     "a = 174,4 cm",
                     "a = 173,18 cm",
                     "a = 178,26 cm",
                     "a = 176,66 cm"
                 ],
        "ans":  1,
        "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "exp":  "P(X \u003c a) = 0,90 ↔ Φ((a − 165,5)/6) = 0,90 → (a − 165,5)/6 = u₀,₁ = 1,28 → a = 165,5 + 1,28 × 6 = 173,18 cm.",
        "quote":  "",
        "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "diff":  "hard",
        "ds":  72,
        "tag":  "case",
        "cs":  90,
        "finalPick":  true,
        "lessonId":  "dt07",
        "uid":  "dichte_leak_36",
        "topic":  "Xác suất Thống kê (Đề Leak)"
    },
    {
        "q":  "Cho công thức tính xác suất có điều kiện của biến cố A khi biết biến cố B đã xảy ra (với P(B) \u003e 0). Biểu thức đúng là công thức nào?",
        "opts":  [
                     "P(A|B) = P(AB) / P(A)",
                     "P(A|B) = P(A) + P(B) − P(AB)",
                     "P(A|B) = P(AB) / P(B)",
                     "P(A|B) = P(A)·P(B)"
                 ],
        "ans":  2,
        "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "exp":  "Theo định nghĩa xác suất có điều kiện: P(A|B) = P(AB) / P(B) với P(B) \u003e 0. B là công thức của P(B|A); C là công thức cộng xác suất P(A ∪ B); D là xác suất tích khi A, B độc lập.",
        "quote":  "",
        "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "diff":  "easy",
        "ds":  24,
        "tag":  "core",
        "cs":  25,
        "finalPick":  false,
        "lessonId":  "dt07",
        "uid":  "dichte_leak_37",
        "topic":  "Xác suất Thống kê (Đề Leak)"
    },
    {
        "q":  "Trong bài toán so sánh hai giá trị trung bình của hai mẫu độc lập kích thước nhỏ (chưa biết phương sai tổng thể, phân phối chuẩn) bằng tiêu chuẩn T = (X̄ − Ȳ) / √(S\u0027²X/n + S\u0027²Y/m), giá trị tới hạn tα được tra ở bảng phân phối nào?",
        "opts":  [
                     "Bảng phân phối Chuẩn tắc (u)",
                     "Bảng phân phối Khi bình phương (χ²)",
                     "Bảng phân phối Fisher (F)",
                     "Bảng phân phối Student (t)"
                 ],
        "ans":  3,
        "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "exp":  "Khi mẫu nhỏ (n, m \u003c 30) chưa biết phương sai tổng thể, tiêu chuẩn kiểm định T so sánh hai trung bình tuân theo phân phối Student và giá trị tới hạn tα được tra ở bảng Student.",
        "quote":  "",
        "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "diff":  "medium",
        "ds":  52,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt07",
        "uid":  "dichte_leak_38",
        "topic":  "Xác suất Thống kê (Đề Leak)"
    },
    {
        "q":  "Cho hai đại lượng ngẫu nhiên X và Y có mối tương quan tuyến tính. Hệ số tương quan mẫu r giữa X và Y được tính theo công thức nào sau đây?",
        "opts":  [
                     "r = (XȲ − X̄·Ȳ) / √((X²̄ − X̄²)·(Y²̄ − Ȳ²))",
                     "r = (XȲ − X̄·Ȳ) / [(X²̄ − X̄²)·(Y²̄ − Ȳ²)]",
                     "r = (XȲ − X̄·Ȳ) / √(X²̄ − X̄²)",
                     "r = (X̄·Ȳ − XȲ) / [(X²̄ − X̄²) + (Y²̄ − Ȳ²)]"
                 ],
        "ans":  0,
        "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "exp":  "Hệ số tương quan mẫu Pearson: r = cov(X, Y) / (S_X · S_Y) = (mean(XY) − X̄·Ȳ) / √[(mean(X²) − X̄²)(mean(Y²) − Ȳ²)]. Giá trị r luôn nằm trong đoạn [−1; 1].",
        "quote":  "",
        "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "diff":  "hard",
        "ds":  70,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt07",
        "uid":  "dichte_leak_39",
        "topic":  "Xác suất Thống kê (Đề Leak)"
    },
    {
        "q":  "Trong thống kê mô tả, tham số nào sau đây phản ánh trực tiếp mức độ tập trung hay phân tán của các giá trị mẫu xung quanh giá trị trung bình?",
        "opts":  [
                     "Kỳ vọng toán học",
                     "Phương sai (và độ lệch chuẩn)",
                     "Mốt mẫu (Mo)",
                     "Trung vị mẫu (Me)"
                 ],
        "ans":  1,
        "source":  "Đề Leak XSTK (Ảnh ghi chú thi)",
        "exp":  "Phương sai (S², S\u0027²) và độ lệch chuẩn (S, S\u0027) đo mức độ phân tán dữ liệu quanh giá trị trung bình. Kỳ vọng, mốt và trung vị là các tham số đo xu hướng trung tâm.",
        "quote":  "",
        "ref":  "Đề Leak XSTK (Ảnh ghi chú thi)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "core",
        "cs":  25,
        "finalPick":  false,
        "lessonId":  "dt07",
        "uid":  "dichte_leak_40",
        "topic":  "Xác suất Thống kê (Đề Leak)"
    },
    {
        "q":  "Tìm hiểu dân số tại vùng X có 365.000 người. Xét nghiệm máu ngẫu nhiên cho 120 người tại vùng này thấy 47 người có nhóm máu O. Ước lượng tối thiểu số người có nhóm máu O trong quần thể với mức ý nghĩa 1% (độ tin cậy 99%, biết u₀,₀₁ = 2,326) gần nhất với giá trị nào?",
        "opts":  [
                     "Khoảng 142.958 người",
                     "Khoảng 180.783 người",
                     "Khoảng 105.134 người",
                     "Khoảng 119.520 người"
                 ],
        "ans":  2,
        "source":  "Đề Leak XSTK (Ảnh ghi chú thi)",
        "exp":  "Tỉ lệ mẫu f = 47/120 ≈ 0,39167. Ước lượng tối thiểu (1 phía) với mức ý nghĩa 1% (u₀,₀₁ = 2,326): p_min = 0,39167 − 2,326 × √(0,39167×0,60833/120) ≈ 0,39167 − 0,10364 = 0,28803. Số người tối thiểu: N_min = 365.000 × 0,28803 ≈ 105.131–105.134 người.",
        "quote":  "",
        "ref":  "Đề Leak XSTK (Ảnh ghi chú thi)",
        "diff":  "hard",
        "ds":  84,
        "tag":  "case",
        "cs":  90,
        "finalPick":  true,
        "lessonId":  "dt07",
        "uid":  "dichte_leak_41",
        "topic":  "Xác suất Thống kê (Đề Leak)"
    },
    {
        "q":  "Nếu tăng tất cả các giá trị quan sát trong một mẫu số liệu lên gấp 3 lần (Y = 3X), các tham số thống kê của mẫu sẽ thay đổi như thế nào?",
        "opts":  [
                     "Trung bình tăng 3 lần, độ lệch chuẩn tăng 9 lần và phương sai tăng 3 lần",
                     "Trung bình tăng 3 lần, độ lệch chuẩn và phương sai không thay đổi",
                     "Trung bình tăng 9 lần, độ lệch chuẩn tăng 3 lần và phương sai tăng 9 lần",
                     "Trung bình tăng 3 lần, độ lệch chuẩn tăng 3 lần và phương sai tăng 9 lần"
                 ],
        "ans":  3,
        "source":  "Đề Leak XSTK (Ảnh ghi chú thi)",
        "exp":  "Theo tính chất tuyến tính của tham số mẫu: với Y = aX (a = 3), ta có Ȳ = a·X̄ (tăng 3 lần), S_Y = |a|·S_X (tăng 3 lần), và phương sai S²_Y = a²·S²_X (tăng 3² = 9 lần).",
        "quote":  "",
        "ref":  "Đề Leak XSTK (Ảnh ghi chú thi)",
        "diff":  "medium",
        "ds":  58,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt07",
        "uid":  "dichte_leak_42",
        "topic":  "Xác suất Thống kê (Đề Leak)"
    },
    {
        "q":  "Trong bài toán ước lượng hoặc kiểm định giả thuyết về giá trị trung bình tổng thể (chưa biết phương sai σ²), khi nào sử dụng bảng phân phối Student với bậc tự do (n − 1) thay vì bảng Chuẩn tắc?",
        "opts":  [
                     "Khi cỡ mẫu nhỏ (n \u003c 30) và biến nghiên cứu có phân phối chuẩn",
                     "Khi cỡ mẫu lớn (n ≥ 100) và đã biết chính xác phương sai tổng thể",
                     "Khi biến nghiên cứu là biến nhị phân chỉ nhận hai giá trị 0 và 1",
                     "Khi muốn so sánh hai phương sai mẫu hiệu chỉnh với nhau"
                 ],
        "ans":  0,
        "source":  "Đề Leak XSTK (Ảnh tổng kết Chương 5)",
        "exp":  "Chưa biết σ² và mẫu nhỏ (n \u003c 30, phân phối chuẩn) → dùng phân phối Student t(n−1). Khi mẫu lớn (n ≥ 30) hoặc đã biết σ² → dùng phân phối Chuẩn tắc u. So sánh 2 phương sai dùng phân phối Fisher F.",
        "quote":  "",
        "ref":  "Đề Leak XSTK (Ảnh tổng kết Chương 5)",
        "diff":  "medium",
        "ds":  54,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt07",
        "uid":  "dichte_leak_43",
        "topic":  "Xác suất Thống kê (Đề Leak)"
    },
    {
        "q":  "Trong công thức tính cỡ mẫu tối thiểu n = [Z²_(1−α/2) · p(1 − p)] / d², công thức này được dùng cho mục đích nào sau đây?",
        "opts":  [
                     "Ước lượng một giá trị trung bình với độ lệch chuẩn σ",
                     "Ước lượng một tỷ lệ trong quần thể với sai số tuyệt đối d",
                     "So sánh hai giá trị trung bình của hai nhóm mẫu ghép cặp",
                     "Kiểm định hệ số tương quan tuyến tính giữa hai biến định lượng"
                 ],
        "ans":  1,
        "source":  "Đề Leak XSTK (Ảnh ghi chú thi)",
        "exp":  "Công thức chứa p(1−p) và d² là công thức tính cỡ mẫu để ước lượng một TỶ LỆ với độ chính xác tuyệt đối d. Công thức ước lượng trung bình dùng σ² thay cho p(1−p).",
        "quote":  "",
        "ref":  "Đề Leak XSTK (Ảnh ghi chú thi)",
        "diff":  "medium",
        "ds":  48,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt07",
        "uid":  "dichte_leak_44",
        "topic":  "Xác suất Thống kê (Đề Leak)"
    },
    {
        "q":  "Trong hồi quy tương quan tuyến tính (Chương 6), tiêu chuẩn kiểm định giả thuyết H₀: ρ = 0 (hai biến X, Y không tương quan tuyến tính) với cỡ mẫu n là công thức nào?",
        "opts":  [
                     "T = r · √[(n − 1) / (1 − r²)], tra bảng Chuẩn tắc mức α/2",
                     "T = r² · √[(n − 2) / (1 − r)], tra bảng Fisher bậc tự do (1; n − 2)",
                     "T = r · √[(n − 2) / (1 − r²)], tra bảng Student bậc tự do (n − 2)",
                     "T = (1 − r²) / √(n − 2), tra bảng Khi bình phương bậc tự do (n − 1)"
                 ],
        "ans":  2,
        "source":  "Đề Leak XSTK (Ảnh tổng kết Chương 6)",
        "exp":  "Để kiểm định ý nghĩa hệ số tương quan mẫu r (H₀: ρ = 0), ta dùng tiêu chuẩn T = r·√[(n−2)/(1−r²)] tuân theo phân phối Student bậc tự do k = n − 2.",
        "quote":  "",
        "ref":  "Đề Leak XSTK (Ảnh tổng kết Chương 6)",
        "diff":  "hard",
        "ds":  74,
        "tag":  "mechanism",
        "cs":  50,
        "finalPick":  true,
        "lessonId":  "dt07",
        "uid":  "dichte_leak_45",
        "topic":  "Xác suất Thống kê (Đề Leak)"
    },
    {
        "q":  "Giữa phương sai mẫu (S²) và phương sai mẫu hiệu chỉnh (S\u0027²) của cùng một mẫu kích thước n, mối quan hệ toán học chính xác là gì?",
        "opts":  [
                     "S\u0027² = [(n − 1) / n] · S²",
                     "S\u0027² = S² / √(n − 1)",
                     "S\u0027² = √(S² / n)",
                     "S\u0027² = [n / (n − 1)] · S²"
                 ],
        "ans":  3,
        "source":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "exp":  "S² chia cho n còn phương sai hiệu chỉnh S\u0027² (ước lượng không chệch của σ²) chia cho (n−1), nên S\u0027² = [n / (n − 1)] · S² luôn lớn hơn S².",
        "quote":  "",
        "ref":  "Đề Leak XSTK (Chp dịch tễ.pdf)",
        "diff":  "easy",
        "ds":  34,
        "tag":  "core",
        "cs":  25,
        "finalPick":  false,
        "lessonId":  "dt07",
        "uid":  "dichte_leak_46",
        "topic":  "Xác suất Thống kê (Đề Leak)"
    },
    {
        "q":  "Cung cấp các phương pháp đánh giá hiệu lực của các biện pháp áp dụng trong các dịch vụ y tế là nội dung của mục tiêu dịch tễ học nào sau đây?",
        "opts":  [
                     "Mô tả sự phân bố và quy luật xuất hiện của các bệnh trạng trong cộng đồng",
                     "Xác định các yếu tố nguyên nhân và nguy cơ gây ra bệnh trạng ở người",
                     "Lựa chọn, hoàn thiện các biện pháp phòng chống bệnh trạng và cải thiện sức khỏe cộng đồng",
                     "Dự đoán xu hướng phát triển của bệnh tật để lập kế hoạch phân bổ nguồn lực y tế"
                 ],
        "ans":  2,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là C. Đánh giá hiệu lực các biện pháp can thiệp/dịch vụ y tế thuộc mục tiêu lựa chọn và hoàn thiện biện pháp phòng chống bệnh trạng, cải thiện sức khỏe cộng đồng (3 phương án còn lại là các mục tiêu khác của dịch tễ học).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "core",
        "cs":  30,
        "finalPick":  true
    },
    {
        "q":  "Tỉ suất mắc bệnh X là a% có ý nghĩa gì?",
        "opts":  [
                     "Số ca mắc mới của bệnh X là a ca trên 100 người trong một năm",
                     "Tổng số ca hiện có của bệnh X là a ca trên 100 người tại một thời điểm",
                     "Số ca tử vong do bệnh X là a ca trên 100 người mắc bệnh trong một năm",
                     "Số ca mắc mới của bệnh X là a ca trên 1.000 người trong một năm"
                 ],
        "ans":  0,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là A. Tỉ suất mới mắc a% biểu thị số ca mắc mới phát sinh tính trên 100 người có nguy cơ trong đơn vị thời gian 1 năm (khác với tỉ lệ hiện mắc tại một thời điểm hay tỉ lệ chết/mắc).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "core",
        "cs":  35,
        "finalPick":  true
    },
    {
        "q":  "Chỉ số nào sau đây thường được sử dụng để đánh giá tình trạng sức khỏe của quần thể đối với một bệnh tại một thời điểm hoặc giai đoạn?",
        "opts":  [
                     "Tỷ lệ mới mắc tích lũy",
                     "Tỷ lệ hiện mắc",
                     "Tỷ suất chết thô",
                     "Nguy cơ tương đối"
                 ],
        "ans":  1,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là B. Tỷ lệ hiện mắc phản ánh gánh nặng bệnh tật đang tồn tại trong quần thể nên được dùng để đánh giá sức khỏe quần thể đối với một bệnh; tỷ lệ mới mắc dùng đánh giá nguy cơ phát sinh bệnh mới.",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "core",
        "cs":  30,
        "finalPick":  false
    },
    {
        "q":  "Khi biết số ca mới mắc của một bệnh trong khoảng thời gian theo dõi và tổng số dân cư có nguy cơ của quần thể, ta tính được chỉ số nào sau đây?",
        "opts":  [
                     "Tỷ lệ hiện mắc điểm",
                     "Tỷ suất chết theo nguyên nhân",
                     "Tỷ suất chênh",
                     "Tỷ lệ mới mắc tích lũy"
                 ],
        "ans":  3,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là D. Tỷ lệ mới mắc tích lũy (CI) = Số ca mới mắc trong kỳ / Tổng số cá thể có nguy cơ ở đầu kỳ.",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "core",
        "cs":  30,
        "finalPick":  false
    },
    {
        "q":  "Khi nghiên cứu một bệnh trong năm 20xx, tỷ lệ mới mắc tích lũy (CI) được tính bằng số ca mới mắc trong năm 20xx chia cho tổng số cá thể có nguy cơ ở giai đoạn nào?",
        "opts":  [
                     "Đầu năm 20xx",
                     "Giữa năm 20xx",
                     "Cuối năm 20xx",
                     "Trung bình cả năm 20xx"
                 ],
        "ans":  0,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là A. Mẫu số của tỷ lệ mới mắc tích lũy (CI) là tổng số cá thể khỏe mạnh có nguy cơ mắc bệnh tại thời điểm bắt đầu theo dõi (đầu năm 20xx).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "medium",
        "ds":  52,
        "tag":  "core",
        "cs":  35,
        "finalPick":  true
    },
    {
        "q":  "Đã biết tổng số người tử vong do mọi nguyên nhân trong một năm tại địa phương. Để tính được tỷ lệ tử vong thô (CDR), cần biết thêm chỉ số nào sau đây?",
        "opts":  [
                     "Tổng số ca mắc bệnh trong năm của quần thể",
                     "Tổng dân số trung bình của quần thể",
                     "Tổng số trẻ sinh sống trong năm của quần thể",
                     "Tổng số người cao tuổi của quần thể"
                 ],
        "ans":  1,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là B. Tỷ lệ tử vong thô (CDR) = (Tổng số tử vong do mọi nguyên nhân trong năm / Tổng dân số trung bình của quần thể) × 1.000.",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "core",
        "cs":  30,
        "finalPick":  false
    },
    {
        "q":  "Cho tỷ lệ tử vong thô của một bệnh ở tuyến xã \u003c tuyến tỉnh \u003c tuyến trung ương. Kết luận nào sau đây là đúng nhất?",
        "opts":  [
                     "Tỷ lệ tử vong của tuyến xã thấp nhất",
                     "Tỷ lệ tử vong của tuyến trung ương cao nhất",
                     "Tỷ lệ tử vong của tuyến huyện cao hơn tuyến xã",
                     "Không đủ dữ liệu để kết luận"
                 ],
        "ans":  3,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là D. Không thể kết luận trực tiếp về nguy cơ/chất lượng điều trị giữa các tuyến chỉ từ tỷ lệ tử vong thô (do tuyến trên tiếp nhận bệnh nhân nặng hơn, cơ cấu bệnh/tuổi khác nhau và đề cũng không có số liệu tuyến huyện).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "medium",
        "ds":  60,
        "tag":  "clinical",
        "cs":  75,
        "finalPick":  true
    },
    {
        "q":  "Trong công tác giám sát dịch tễ học, việc điều tra dịch tại thực địa được thực hiện khi ghi nhận sự gia tăng bất thường của chỉ số nào sau đây?",
        "opts":  [
                     "Tỷ lệ hiện mắc",
                     "Tỷ lệ mới mắc",
                     "Tỷ lệ tử vong thô",
                     "Tuổi thọ trung bình"
                 ],
        "ans":  1,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là B. Điều tra dịch tại thực địa được kích hoạt khi số ca mới mắc (tỷ lệ mới mắc) gia tăng vượt mức bình thường dự kiến, báo hiệu nguy cơ bùng phát dịch.",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "medium",
        "ds":  52,
        "tag":  "clinical",
        "cs":  70,
        "finalPick":  true
    },
    {
        "q":  "Trong các bước điều tra một vụ dịch, việc tiến hành điều tra vụ dịch ở thời điểm nào sau đây là hợp lý nhất?",
        "opts":  [
                     "Khi xuất hiện những ca bệnh đầu tiên",
                     "Khi số ca mắc đạt đỉnh dịch trong cộng đồng",
                     "Khi dịch đã lan rộng sang các địa phương lân cận",
                     "Khi số ca tử vong bắt đầu tăng cao liên tiếp"
                 ],
        "ans":  0,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là A. Điều tra dịch cần được triển khai càng sớm càng tốt ngay khi xuất hiện những ca bệnh đầu tiên để kịp thời xác định nguồn lây, đường lây và khống chế ổ dịch.",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "clinical",
        "cs":  70,
        "finalPick":  true
    },
    {
        "q":  "Trong nguyên lý dịch tễ học các bệnh truyền nhiễm, \"tính ưa chủng loài\" của vi sinh vật được hiểu là gì?",
        "opts":  [
                     "Một loại vi sinh vật có thể gây bệnh cho mọi loài sinh vật trong tự nhiên",
                     "Một loại vi sinh vật chỉ lây nhiễm và gây bệnh cho một vài loài sinh vật nhất định",
                     "Một loại vi sinh vật chỉ tồn tại được ở một vùng khí hậu địa lý nhất định",
                     "Một loại vi sinh vật chỉ gây bệnh vào một mùa nhất định trong năm"
                 ],
        "ans":  1,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là B. Tính ưa chủng loài thể hiện sự chọn lọc ký chủ: mỗi loại vi sinh vật chỉ ký sinh và lây nhiễm cho một hoặc một vài loài sinh vật nhất định.",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "core",
        "cs":  30,
        "finalPick":  false
    },
    {
        "q":  "Các bệnh lây truyền theo đường hô hấp thường phát triển mạnh vào mùa đông. Cách giải thích nào sau đây chính xác nhất?",
        "opts":  [
                     "Độ ẩm không khí mùa đông quá cao làm vi sinh vật sinh sản nhanh gấp bội",
                     "Ánh nắng mùa đông kéo dài làm tăng độc lực của virus đường hô hấp",
                     "Nhiệt độ thấp làm giảm sức đề kháng của niêm mạc đường mũi họng",
                     "Mùa đông con người thường hoạt động ngoài trời nhiều nên dễ phát tán mầm bệnh"
                 ],
        "ans":  2,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là C. Không khí lạnh làm co mạch, giảm tiết dịch nhầy và giảm hoạt động lông chuyển, làm suy giảm sức đề kháng tại chỗ của niêm mạc đường mũi họng.",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "clinical",
        "cs":  70,
        "finalPick":  false
    },
    {
        "q":  "Theo nguyên lý dịch tễ học bệnh truyền nhiễm, chu kỳ phát triển của dịch sởi khi chưa có miễn dịch cộng đồng bền vững thường là bao nhiêu năm?",
        "opts":  [
                     "1 năm",
                     "3 năm",
                     "7 năm",
                     "10 năm"
                 ],
        "ans":  1,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là B. Chu kỳ dịch sởi kinh điển là khoảng 3 năm (khi tích lũy đủ số trẻ cảm nhiễm mới sinh chưa có miễn dịch).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "medium",
        "ds":  55,
        "tag":  "core",
        "cs":  30,
        "finalPick":  true
    },
    {
        "q":  "Chỉ số lây bệnh (tỷ lệ cảm nhiễm khi tiếp xúc nguồn lây) của bệnh ho gà thường nằm trong khoảng nào sau đây?",
        "opts":  [
                     "10–20%",
                     "30–40%",
                     "60–70%",
                     "90–100%"
                 ],
        "ans":  2,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là C. Bệnh ho gà có khả năng lây lan mạnh qua đường hô hấp với chỉ số lây bệnh khoảng 60–70% (thấp hơn sởi ~95–100% nhưng cao hơn bạch hầu).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "medium",
        "ds":  55,
        "tag":  "core",
        "cs":  30,
        "finalPick":  true
    },
    {
        "q":  "Theo tài liệu ôn tập dịch tễ học, để phòng chống dịch tả bùng phát trong cộng đồng có nguy cơ cao, biện pháp nào sau đây được nhấn mạnh?",
        "opts":  [
                     "Tiêm chủng và uống thuốc phòng đầy đủ theo hướng dẫn y tế",
                     "Cách ly toàn bộ dân cư trong vùng dịch tối thiểu 6 tháng",
                     "Dùng kháng sinh liều cao đại trà cho mọi người khỏe mạnh",
                     "Chỉ điều trị triệu chứng cho các ca nặng nhập viện"
                 ],
        "ans":  0,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là A. Theo nội dung câu leak, tiêm chủng và uống thuốc phòng đầy đủ là biện pháp phòng chống dịch tả được lựa chọn (kết hợp vệ sinh ăn uống, nguồn nước).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  30,
        "tag":  "clinical",
        "cs":  65,
        "finalPick":  false
    },
    {
        "q":  "Một người thực hiện nghiên cứu về một bệnh cần thu thập các thông tin trong 3 năm gần nhất. Phương pháp thu thập thông tin nào sau đây phù hợp nhất?",
        "opts":  [
                     "Phỏng vấn trực tiếp từng người bệnh về tiền sử chi tiết 3 năm qua",
                     "Quan sát trực tiếp liên tục các đối tượng tại cộng đồng",
                     "Thảo luận nhóm trọng tâm với cán bộ y tế địa phương",
                     "Sử dụng thông tin có sẵn từ hồ sơ, sổ sách y tế"
                 ],
        "ans":  3,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là D. Với dữ liệu quá khứ trong 3 năm gần nhất đã được ghi chép tại cơ sở y tế, sử dụng thông tin có sẵn (hồi cứu sổ sách/bệnh án) là nhanh, ít tốn kém và chính xác nhất.",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "core",
        "cs":  35,
        "finalPick":  false
    },
    {
        "q":  "Trong thiết kế một cuộc điều tra dịch tễ học, nội dung cốt lõi của phương pháp điều tra gồm những bước nào sau đây?",
        "opts":  [
                     "Viết báo cáo và công bố kết quả nghiên cứu",
                     "Chọn mẫu và tính cỡ mẫu nghiên cứu",
                     "Thử nghiệm thuốc và phân tích chi phí điều trị",
                     "Lập bản đồ dịch tễ và ban hành lệnh phong tỏa"
                 ],
        "ans":  1,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là B. Khi thiết kế phương pháp điều tra, hai nội dung kỹ thuật trọng tâm cần xác định là cách chọn mẫu và công thức tính cỡ mẫu.",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "core",
        "cs":  30,
        "finalPick":  false
    },
    {
        "q":  "Trên biểu đồ trình bày số liệu dịch tễ học gồm 2 hệ trục tọa độ vuông góc, trục tung (Oy) thường dùng để biểu diễn loại biến nào?",
        "opts":  [
                     "Biến độc lập",
                     "Biến phân loại định danh",
                     "Biến phụ thuộc",
                     "Biến gây nhiễu"
                 ],
        "ans":  2,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là C. Quy ước đồ thị hai trục: trục hoành (Ox) biểu diễn biến độc lập (như thời gian, nhóm tuổi), còn trục tung (Oy) biểu diễn biến phụ thuộc (như tỷ lệ mắc, số ca bệnh).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "core",
        "cs":  30,
        "finalPick":  false
    },
    {
        "q":  "Một nghiên cứu tìm hiểu mối liên quan giữa viêm tai giữa hiện tại và tiền sử mắc viêm tai giữa 3 năm trở lại đây ở trẻ em. Trong x trẻ bị viêm tai giữa có a trẻ có tiền sử mắc bệnh; trong y trẻ không bị viêm tai giữa có b trẻ có tiền sử mắc bệnh. Thiết kế nghiên cứu nào được sử dụng?",
        "opts":  [
                     "Nghiên cứu bệnh – chứng",
                     "Nghiên cứu thuần tập tương lai",
                     "Nghiên cứu thử nghiệm lâm sàng ngẫu nhiên",
                     "Nghiên cứu tương quan sinh thái"
                 ],
        "ans":  0,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là A. Nghiên cứu xuất phát từ hai nhóm đã có kết quả bệnh (x trẻ mắc bệnh và y trẻ không mắc bệnh) rồi hồi cứu tiền sử phơi nhiễm 3 năm trước là thiết kế bệnh – chứng (Case-control).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "medium",
        "ds":  55,
        "tag":  "clinical",
        "cs":  80,
        "finalPick":  true
    },
    {
        "q":  "Một nghiên cứu thuần tập theo dõi 200 người có phơi nhiễm (ghi nhận 40 ca mắc bệnh) và 200 người không phơi nhiễm (ghi nhận 10 ca mắc bệnh). Nguy cơ phụ thuộc (AR) của nhóm phơi nhiễm bằng bao nhiêu?",
        "opts":  [
                     "5%",
                     "15%",
                     "20%",
                     "75%"
                 ],
        "ans":  1,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là B. Nguy cơ ở nhóm phơi nhiễm Re = 40/200 = 20%; nguy cơ ở nhóm không phơi nhiễm Ro = 10/200 = 5%. Nguy cơ phụ thuộc AR = Re − Ro = 20% − 5% = 15% (lưu ý 75% là AR% = (Re − Ro)/Re).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "hard",
        "ds":  75,
        "tag":  "clinical",
        "cs":  85,
        "finalPick":  true
    },
    {
        "q":  "Giai đoạn 1 (Phase I) của một thử nghiệm thuốc điều trị mới chủ yếu nhằm mục đích gì?",
        "opts":  [
                     "Đánh giá tính an toàn và liều dung nạp của thuốc",
                     "Đánh giá hiệu quả điều trị so với thuốc chuẩn trên quy mô lớn",
                     "Theo dõi tác dụng phụ hiếm gặp sau khi thuốc lưu hành",
                     "So sánh chi phí – hiệu quả của thuốc mới tại cộng đồng"
                 ],
        "ans":  0,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là A. Thử nghiệm lâm sàng Giai đoạn 1 thực hiện trên một nhóm nhỏ người tình nguyện nhằm đánh giá tính an toàn, dược động học và ngưỡng liều dung nạp của thuốc.",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  30,
        "tag":  "clinical",
        "cs":  70,
        "finalPick":  true
    },
    {
        "q":  "Trong công thức tính cỡ mẫu ước tính một giá trị trung bình trong quần thể (n = Z²_(1−α/2)·S² / d²), đại lượng độ lệch chuẩn S thường được lấy từ đâu?",
        "opts":  [
                     "Ước tính từ chính mẫu sau khi đã thu thập xong số liệu",
                     "Từ các nghiên cứu trước đó hoặc nghiên cứu thử trên nhóm nhỏ",
                     "Cố định bằng 0,5 cho mọi biến số định lượng liên tục",
                     "Lấy bằng giá trị sai số tuyệt đối d dự kiến"
                 ],
        "ans":  1,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là B. Khi lập kế hoạch tính cỡ mẫu trước điều tra, giá trị phương sai/độ lệch chuẩn S được tham khảo từ các nghiên cứu tương tự trước đó hoặc từ một nghiên cứu thử (pilot).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "medium",
        "ds":  52,
        "tag":  "core",
        "cs":  35,
        "finalPick":  true
    },
    {
        "q":  "Công thức nào sau đây dùng để tính cỡ mẫu tối thiểu ước tính một tỷ lệ trong quần thể (với Z_(1−α/2) là hệ số tin cậy, p là tỷ lệ ước đoán, d là sai số tuyệt đối)?",
        "opts":  [
                     "n = [Z²_(1−α/2) · p(1 − p)] / d",
                     "n = [Z_(1−α/2) · p(1 − p)] / d²",
                     "n = [Z²_(1−α/2) · p(1 − p)] / d²",
                     "n = [Z²_(1−α/2) · S²] / d²"
                 ],
        "ans":  2,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là C. Công thức chuẩn ước tính một tỷ lệ là n = [Z²_(1−α/2) · p(1 − p)] / d². Phương án A thiếu bình phương ở d, B thiếu bình phương ở Z, và D là công thức ước tính một giá trị trung bình.",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "medium",
        "ds":  55,
        "tag":  "core",
        "cs":  40,
        "finalPick":  true
    },
    {
        "q":  "Tại một tỉnh có nhiều cơ sở y tế khác nhau, nhà nghiên cứu chọn ngẫu nhiên một số cơ sở y tế rồi lấy toàn bộ người bệnh phù hợp tại các cơ sở đó để đủ 600 người bệnh nghiên cứu. Phương pháp chọn mẫu nào phù hợp nhất?",
        "opts":  [
                     "Chọn mẫu ngẫu nhiên đơn",
                     "Chọn mẫu hệ thống",
                     "Chọn mẫu phân tầng",
                     "Chọn mẫu chùm"
                 ],
        "ans":  3,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là D. Mỗi cơ sở y tế đóng vai trò là một \"chùm\" (cluster); chọn ngẫu nhiên các chùm rồi thu thập đối tượng trong các chùm được chọn là kỹ thuật chọn mẫu chùm.",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "medium",
        "ds":  52,
        "tag":  "core",
        "cs":  35,
        "finalPick":  false
    },
    {
        "q":  "Một trong những tiêu chuẩn quan trọng của trắc nghiệm (test) được lựa chọn để áp dụng trong sàng tuyển cộng đồng là gì?",
        "opts":  [
                     "Đơn giản, an toàn và dễ được cộng đồng chấp nhận",
                     "Phải có giá thành cao và thực hiện tại tuyến trung ương",
                     "Chỉ áp dụng cho bệnh nhân đã có triệu chứng nặng rõ rệt",
                     "Đòi hỏi kỹ thuật xâm lấn sâu để đạt độ chính xác tuyệt đối"
                 ],
        "ans":  0,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là A. Trắc nghiệm sàng tuyển cộng đồng cần đơn giản, nhanh, rẻ tiền, an toàn và dễ được đối tượng sàng tuyển chấp nhận.",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "easy",
        "ds":  28,
        "tag":  "clinical",
        "cs":  65,
        "finalPick":  false
    },
    {
        "q":  "Một trắc nghiệm sàng tuyển bệnh B cho kết quả bảng 2×2 như sau: Nhóm có bệnh (a = 90 dương tính, c = 10 âm tính); Nhóm không bệnh (b = 20 dương tính, d = 180 âm tính). Độ đặc hiệu (Sp) của trắc nghiệm bằng bao nhiêu?",
        "opts":  [
                     "81,8%",
                     "90,0%",
                     "94,7%",
                     "66,7%"
                 ],
        "ans":  1,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là B. Độ đặc hiệu Sp = d / (b + d) = 180 / (20 + 180) = 180 / 200 = 90,0% (lưu ý 81,8% = a/(a+b) là PPV; 94,7% = d/(c+d) là NPV).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "hard",
        "ds":  75,
        "tag":  "clinical",
        "cs":  85,
        "finalPick":  true
    },
    {
        "q":  "Kết quả sàng tuyển bệnh X trên 200 người thu được bảng 2×2: Có bệnh (a = 80 dương tính, c = 10 âm tính); Không bệnh (b = 20 dương tính, d = 90 âm tính). Giá trị tiên đoán dương tính (PPV) của trắc nghiệm bằng bao nhiêu?",
        "opts":  [
                     "88,9%",
                     "81,8%",
                     "80,0%",
                     "90,0%"
                 ],
        "ans":  2,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là C. Giá trị tiên đoán dương tính PPV = a / (a + b) = 80 / (80 + 20) = 80 / 100 = 80,0% (88,9% = 80/90 là độ nhạy Se; 90,0% = 90/100 là NPV).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "hard",
        "ds":  75,
        "tag":  "clinical",
        "cs":  85,
        "finalPick":  true
    },
    {
        "q":  "Kết quả đánh giá một xét nghiệm sàng tuyển trên 200 người: Có bệnh (a = 85 dương tính, c = 10 âm tính); Không bệnh (b = 15 dương tính, d = 90 âm tính). Giá trị tiên đoán âm tính (NPV) của xét nghiệm bằng bao nhiêu?",
        "opts":  [
                     "85,0%",
                     "89,5%",
                     "85,7%",
                     "90,0%"
                 ],
        "ans":  3,
        "source":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "exp":  "Đáp án đúng là D. Giá trị tiên đoán âm tính NPV = d / (c + d) = 90 / (10 + 90) = 90 / 100 = 90,0% (85,0% = 85/100 là PPV; 89,5% = 85/95 là độ nhạy Se; 85,7% = 90/105 là độ đặc hiệu Sp).",
        "quote":  "",
        "ref":  "Đề Leak KTHP Dịch tễ - XSTK (Năm nay)",
        "diff":  "hard",
        "ds":  75,
        "tag":  "clinical",
        "cs":  85,
        "finalPick":  true
    }
];
