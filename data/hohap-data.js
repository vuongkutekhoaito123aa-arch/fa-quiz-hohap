// ============================================================================
// Structured Study Data for Module Hô Hấp (E:\Hohap\Lý thuyết — 15 files)
// Loaded directly via <script> so index.html works seamlessly via file:// or http://
// ============================================================================

window.HOHAP_DATA = {
  // Home page subject cards matching the FA Quiz reference visual design
  homeSubjects: [
    {
      id: "hohap",
      school: "Y THÁI BÌNH",
      title: "Hô Hấp",
      color: "#3F69B8",
      icon: "lungs",
      available: true,
      badge: "15 tài liệu",
      footerText: "7 thư mục con • Lý thuyết →"
    },
    {
      id: "ky-sinh-trung",
      school: "Y THÁI BÌNH",
      title: "Ký Sinh Trùng",
      color: "#6A42C2",
      icon: "parasite",
      available: false,
      footerText: "Sắp ra mắt"
    },
    {
      id: "sinh-di-truyen",
      school: "Y ĐÀ NẴNG",
      title: "Thực hành Sinh Di Truyền",
      color: "#8477B5",
      icon: "genetics",
      available: false,
      footerText: "Sắp ra mắt"
    },
    {
      id: "y-hoc-hat-nhan",
      school: "Y QUỐC GIA HÀ NỘI",
      title: "Y học hạt nhân",
      color: "#C44900",
      icon: "scanner",
      available: false,
      footerText: "Sắp ra mắt"
    },
    {
      id: "xac-suat-thong-ke",
      school: "Y PHAN CHÂU TRINH",
      title: "Xác suất thống kê",
      color: "#7C8B67",
      icon: "dice",
      available: false,
      footerText: "Sắp ra mắt"
    },
    {
      id: "tam-ly-dao-duc",
      school: "Y NGUYỄN TẤT THÀNH",
      title: "Tâm Lý - Đạo Đức",
      color: "#009E0F",
      icon: "heartbrain",
      available: false,
      footerText: "Sắp ra mắt"
    },
    {
      id: "giai-phau-sinh-ly",
      school: "CĐYT HÀ NỘI",
      title: "Giải Phẫu & Sinh Lý",
      color: "#00B8D9",
      icon: "stethoscope",
      available: false,
      footerText: "Sắp ra mắt"
    },
    {
      id: "module-s13",
      school: "Y HÀ NỘI",
      title: "Module S1.3",
      color: "#5E460E",
      icon: "microscope",
      available: false,
      footerText: "Sắp ra mắt"
    }
  ],

  // 7 Subfolders inside "Hô Hấp" containing all 15 files from E:\Hohap\Lý thuyết
  folders: [
    {
      id: "giai-phau-mo-phoi",
      name: "Giải phẫu – Mô phôi",
      eyebrow: "PHÂN MÔN 01 • CẤU TRÚC",
      color: "#3F69B8",
      icon: "lungs",
      description: "Phôi thai học, cấu tạo vi thể đường dẫn khí – phổi, giải phẫu lồng ngực, cơ hô hấp, phổi, màng phổi và mạch máu.",
      lessonIds: ["bai1", "bai2", "bai9"]
    },
    {
      id: "sinh-ly",
      name: "Sinh lý Hô hấp",
      eyebrow: "PHÂN MÔN 02 • CHỨC NĂNG",
      color: "#6A42C2",
      icon: "wind",
      description: "Quá trình thông khí phổi, áp suất âm khoang màng phổi, thể tích – dung tích hô hấp, vận chuyển O₂/CO₂ và điều hòa hô hấp.",
      lessonIds: ["bai3", "bai10"]
    },
    {
      id: "sinh-ly-benh",
      name: "Sinh lý bệnh Hô hấp",
      eyebrow: "PHÂN MÔN 03 • CƠ CHẾ BỆNH SINH",
      color: "#C44900",
      icon: "activity",
      description: "Rối loạn thông khí (độ cao, ngạt, COPD, hen, viêm phổi), rối loạn trao đổi khí, phù phổi cấp, thiếu oxy mô và suy hô hấp.",
      lessonIds: ["bai4", "bai11"]
    },
    {
      id: "hoa-sinh",
      name: "Hóa sinh Hô hấp",
      eyebrow: "PHÂN MÔN 04 • XÉT NGHIỆM",
      color: "#00A8C6",
      icon: "flask",
      description: "Khí máu động mạch, hệ đệm máu – phổi – thận, rối loạn thăng bằng Acid–Base và hóa sinh dịch tràn màng phổi (dịch thấm vs dịch tiết).",
      lessonIds: ["bai5", "bai6"]
    },
    {
      id: "giai-phau-benh",
      name: "Giải phẫu bệnh",
      eyebrow: "PHÂN MÔN 05 • ĐẠI THỂ & VI THỂ",
      color: "#0A9B1E",
      icon: "microscope",
      description: "Tổn thương cơ bản khí phế quản & phế nang, viêm phế quản, giãn phế quản, hen, ung thư phổi, viêm phổi thùy, khí phế thũng và bệnh bụi phổi.",
      lessonIds: ["bai7", "bai12"]
    },
    {
      id: "duoc-ly",
      name: "Dược lý Hô hấp",
      eyebrow: "PHÂN MÔN 06 • ĐIỀU TRỊ",
      color: "#8477B5",
      icon: "pill",
      description: "Thuốc điều trị hen (SABA, LABA, SAMA/LAMA, Xanthin, ICS/SCS, kháng leukotrien, kháng IgE) và thuốc long đờm, giảm ho, trợ hô hấp.",
      lessonIds: ["bai8", "bai14"]
    },
    {
      id: "chan-doan-hinh-anh",
      name: "Chẩn đoán hình ảnh",
      eyebrow: "PHÂN MÔN 07 • X-QUANG & CLVT",
      color: "#6B5010",
      icon: "xray",
      description: "Tiêu chuẩn & 7 bước đọc phim phổi thẳng/nghiêng, cắt lớp vi tính ngực, 7 hội chứng X-quang hô hấp và 56 slide bài giảng kèm 11 Case lâm sàng.",
      lessonIds: ["bai13", "cdha-slides"]
    }
  ],

  // All 15 lessons from E:\Hohap\Lý thuyết
  lessons: [
    // ------------------------------------------------------------------------
    // BÀI 1
    // ------------------------------------------------------------------------
    {
      id: "bai1",
      order: 1,
      code: "Bài 1",
      folderId: "giai-phau-mo-phoi",
      fileName: "bai1.pdf",
      pdfPath: "files/bai1.pdf",
      fileType: "PDF",
      pages: "12 trang",
      source: "TBUMP • Modul Hô hấp 2020-2021",
      title: "Sự hình thành, phát triển và cấu tạo hệ hô hấp",
      summary: "Nguồn gốc phôi thai học (nội bì & trung bì lá tạng), dị tật bẩm sinh hệ hô hấp, cấu tạo vi thể đường dẫn khí và phế nang, hàng rào máu – khí.",
      objectives: [
        "Dựa vào sự hình thành và phát triển của hệ hô hấp, giải thích được một số dị tật có thể gặp (rò khí quản – thực quản, không khí quản và phế quản, bệnh màng trong).",
        "Trình bày cấu tạo vi thể của đường dẫn khí và trao đổi khí của hệ hô hấp; nhận biết các cấu trúc vi thể trên tiêu bản.",
        "Giải thích mối liên quan giữa cấu trúc và chức năng bình thường của hệ hô hấp."
      ],
      sections: [
        {
          id: "b1-s1",
          heading: "1. Sự hình thành và phát triển của hệ hô hấp",
          html: `
            <p>Khi phôi khoảng <strong>3 tuần tuổi</strong>, hệ hô hấp nguyên thủy xuất hiện như một túi phụ từ thành bụng ống ruột trước (ngay dưới đuôi túi hầu cuối cùng) → có nguồn gốc từ <strong>nội bì</strong>. Các thành phần sụn, cơ phát triển từ <strong>trung bì lá tạng</strong>.</p>
            <ul>
              <li><strong>Tuần thứ 5:</strong> Hình thành vách thực quản – khí quản (esophagotracheal septum) ngăn cách thực quản và khí quản; phía trên vẫn thông qua lỗ thanh quản. Cây phế quản phân nhánh phân đôi tổng cộng <strong>23 lần</strong> (17 thế hệ trước sinh và thêm 6 lần sau sinh; sau 8 tuổi có hình thái mô học chính thức).</li>
              <li><strong>1.1. Tạo thanh quản:</strong> Trung mô cung mang 4 và 6 tạo sụn giáp, sụn nhẫn, sụn phễu; chi phối bởi <strong>dây thần kinh X</strong> (thần kinh thanh quản trên cho cung hầu 4; thanh quản quặt ngược cho cung hầu 6).</li>
              <li><strong>1.2. Tạo khí quản, phế quản và phổi:</strong> Cặp nụ phế quản nảy thêm <strong>3 nụ bên phải</strong> (3 thùy phổi phải) và <strong>2 nụ bên trái</strong> (2 thùy phổi trái). Lá tạng màng phổi từ trung bì phủ phổi; lá thành từ trung bì lá thành. Lúc lọt lòng, điểm phân đôi khí quản ngang mức <strong>đốt sống ngực T4</strong>.</li>
              <li><strong>1.3 – 1.4. Hoàn thiện phổi & Phế nang:</strong> Cuối tháng thứ 6 xuất hiện tế bào phế nang loại II sản xuất <strong>surfactant</strong> giảm sức căng bề mặt; sau sinh 3 ngày các phế nang nở tương đối đầy đủ.</li>
            </ul>
            <h3>1.5. Các dị tật bẩm sinh thường gặp</h3>
            <ul>
              <li><strong>Rò khí quản – thực quản:</strong> Thường gặp nhất, do bất thường vách ngăn (đột biến Nkx2.1, Gli2/3, sonic hedgehog). Biểu hiện sớm sau sinh: nghẹn, trào ngược sau bú.</li>
              <li><strong>Không khí quản, không phế quản:</strong> Rất hiếm, thai không sống được (đột biến gen FGF-10).</li>
              <li><strong>U nang bẩm sinh phổi:</strong> Hình ảnh tổ ong trên X-quang, dễ gây nhiễm trùng mạn tính.</li>
              <li><strong>Bệnh màng trong (Hội chứng suy hô hấp cấp ở trẻ sinh non):</strong> Phế nang chứa đầy dịch protein, nhu mô không nở do tế bào phế nang loại II chưa tạo đủ chất diện hoạt <strong>surfactant</strong>.</li>
            </ul>
          `
        },
        {
          id: "b1-s2",
          heading: "2. Cấu tạo vi thể đường dẫn khí ngoài phổi",
          html: `
            <ul>
              <li><strong>Khoang mũi:</strong> Gồm 3 vùng: Tiền đình (biểu mô lát tầng không sừng hóa có lông ngăn bụi), Vùng hô hấp (biểu mô trụ giả tầng có lông chuyển, nhiều tế bào hình đài), Vùng khứu giác (3 loại tế bào: chống đỡ, đáy, khứu giác).</li>
              <li><strong>Thanh quản:</strong> Mặt trước, nửa trên sau nếp thanh quản và dây thanh âm là biểu mô lát tầng không sừng hóa; vùng còn lại là biểu mô trụ giả tầng có lông chuyển.</li>
              <li><strong>Khí quản & Phế quản gốc:</strong> Gồm 3 tầng từ trong ra ngoài:
                <ul>
                  <li><em>Niêm mạc:</em> Biểu mô trụ giả tầng có lông chuyển (gồm tế bào lông chuyển, tế bào hình đài tiết nhầy, tế bào tiết thanh dịch, tế bào mâm khía, tế bào trung gian, tế bào đáy, <strong>tế bào Clara</strong> tiết chất phủ, <strong>tế bào nội tiết Kultschizky</strong>) + lớp đệm.</li>
                  <li><em>Tầng dưới niêm mạc:</em> Tuyến ngoại tiết hỗn hợp và <strong>tấm sụn trong hình chữ C</strong> khuyết mặt sau (nối bằng bó cơ trơn ngang).</li>
                  <li><em>Áo ngoài:</em> Mô liên kết thưa, mỡ, mạch máu và thần kinh.</li>
                </ul>
              </li>
            </ul>
          `
        },
        {
          id: "b1-s3",
          heading: "3. Cấu tạo phổi, cây phế quản & hàng rào máu – khí",
          html: `
            <p>Đơn vị cấu tạo của phổi là <strong>tiểu thùy phổi</strong> (hình tháp, đỉnh hướng rốn phổi, đáy ra ngoài). Phổi phải 3 thùy, phổi trái 2 thùy.</p>
            <div class="table-scroll">
              <table class="med-table">
                <thead>
                  <tr><th>Đoạn đường dẫn khí</th><th>Biểu mô</th><th>Đặc điểm nổi bật</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Phế quản gian tiểu thùy</strong></td><td>Trụ giả tầng có lông chuyển</td><td>4 lớp áo; có <strong>cơ trơn Reissessen</strong>, có mảnh sụn trong và tuyến (mất khi đk ≤ 1 mm).</td></tr>
                  <tr><td><strong>Tiểu phế quản chính thức</strong></td><td>Trụ đơn có lông chuyển (ít TB đài)</td><td>Đk ≤ 1 mm, <strong>không có sụn & điểm bạch huyết</strong>; lòng nhăn nheo; cơ Reissessen co thắt gây cơn hen.</td></tr>
                  <tr><td><strong>Tiểu phế quản tận</strong></td><td>Vuông đơn có lông chuyển</td><td>Lòng không có nếp gấp, ít cơ trơn. Đoạn cuối của phần dẫn khí.</td></tr>
                  <tr><td><strong>Tiểu phế quản hô hấp</strong></td><td>Vuông đơn rất thấp</td><td>Không có tế bào hình đài, không lông chuyển; thành phình thành túi (bắt đầu phần trao đổi khí).</td></tr>
                </tbody>
              </table>
            </div>
            <h3>Thành phế nang & Hàng rào máu – khí (4 lớp)</h3>
            <ul>
              <li><strong>Tế bào phế nang I (dẹt):</strong> Chiếm chủ yếu, bào tương mỏng giúp trao đổi khí.</li>
              <li><strong>Tế bào phế nang II (chế tiết):</strong> Hình cầu, giàu phospholipid, tiết <strong>surfactant</strong> giúp hòa tan khí và giảm sức căng bề mặt.</li>
              <li><strong>Hàng rào trao đổi khí (4 lớp):</strong> (1) Dịch phủ surfactant → (2) Biểu mô hô hấp → (3) Màng đáy hợp nhất (biểu mô + mao mạch) → (4) Bào tương tế bào nội mô mao mạch.</li>
              <li><strong>Tuần hoàn phổi:</strong> 2 hệ riêng biệt: <em>Tuần hoàn dinh dưỡng</em> (động mạch phế quản, không vào tiểu thùy) và <em>Tuần hoàn chức năng</em> (động mạch phổi từ thất phải → mao mạch hô hấp → tĩnh mạch phổi về nhĩ trái).</li>
            </ul>
          `
        }
      ],
      reviewQuestions: [
        "Trình bày sự hình thành, phát triển và cấu tạo thanh quản, cây phế quản và các giai đoạn tạo phổi?",
        "Trình bày các dị tật bẩm sinh có thể gặp của hệ hô hấp?",
        "So sánh cấu tạo của phế quản gian tiểu thùy với tiểu phế quản chính thức; tiểu phế quản tận với tiểu phế quản hô hấp.",
        "Hàng rào khí – máu gồm các lớp nào? Chức năng của lớp dịch phủ surfactant là gì?"
      ]
    },

    // ------------------------------------------------------------------------
    // BÀI 2
    // ------------------------------------------------------------------------
    {
      id: "bai2",
      order: 2,
      code: "Bài 2",
      folderId: "giai-phau-mo-phoi",
      fileName: "bai2.pdf",
      pdfPath: "files/bai2.pdf",
      fileType: "PDF",
      pages: "8 trang",
      source: "TBUMP • Modul Hô hấp 2020-2021",
      title: "Giải phẫu lồng ngực – Cơ hô hấp",
      summary: "Cấu trúc khung xương lồng ngực (xương ức, 12 đôi xương sườn), định khu thành ngực, bó mạch thần kinh gian sườn và các cơ hô hấp chính – phụ.",
      objectives: [
        "Mô tả cấu trúc của lồng ngực và các cơ hô hấp.",
        "Giải thích các cấu trúc tham gia một số động tác hô hấp chính (hít vào, thở ra bình thường và gắng sức)."
      ],
      sections: [
        {
          id: "b2-s1",
          heading: "1. Xương của ngực & Khung lồng ngực",
          html: `
            <ul>
              <li><strong>Xương ức (Sternum):</strong> Xương dẹt dài ~17 cm, gồm 3 phần: <em>Cán ức</em> (khuyết tĩnh mạch cảnh, khuyết đòn, khớp sụn sườn 1–2), <em>Thân xương ức</em> (khớp cán ức tạo <strong>góc ức</strong>), và <em>Mỏm mũi kiếm</em>.</li>
              <li><strong>Xương sườn (Costae):</strong> <strong>12 đôi</strong> chia 2 loại:
                <ul>
                  <li><em>7 đôi xương sườn thật (1–7):</em> Khớp xương ức qua sụn sườn riêng biệt.</li>
                  <li><em>5 đôi xương sườn giả (8–12):</em> Đôi 8, 9, 10 nối qua sụn sườn 7; đôi 11, 12 là <strong>xương sườn cụt</strong> (đầu trước tự do).</li>
                  <li>Mặt trong bờ dưới thân xương sườn có <strong>rãnh sườn</strong> chứa bó mạch thần kinh gian sườn.</li>
                </ul>
              </li>
              <li><strong>Lồng ngực:</strong> Hình nón cụt, thiết diện ngang hình thận, gồm 4 thành (trước, sau, 2 thành bên với <strong>11 khoang gian sườn</strong>) và 2 lỗ: <em>Lỗ ngực trên</em> (T1 – cán ức – sườn 1, đk trước sau 5 cm, ngang 11 cm) và <em>Lỗ ngực dưới</em> (T12 – sườn 11, 12 – sụn sườn 7–10 và mũi kiếm ức).</li>
            </ul>
          `
        },
        {
          id: "b2-s2",
          heading: "2. Định khu thành ngực & Bó mạch thần kinh gian sườn",
          html: `
            <ul>
              <li><strong>3 lớp thành ngực:</strong> Lớp ngoài (da, mỡ, mạc nông, cơ ngực lớn/bé, cơ dưới đòn) → Lớp giữa / lớp gian sườn (cơ & màng gian sườn ngoài → cơ & màng gian sườn trong → cơ gian sườn trong cùng & cơ dưới sườn) → Lớp trong (mạc nội ngực, cơ ngang ngực).</li>
              <li><strong>Bó mạch thần kinh gian sườn:</strong> Chạy trong rãnh sườn theo thứ tự từ trên xuống dưới: <strong>Tĩnh mạch – Động mạch – Thần kinh (VAN)</strong>.</li>
              <li><strong>Động mạch gian sườn:</strong> Mỗi khoang có 1 ĐM gian sườn sau (2 đôi trên từ thân sườn cổ, các đôi còn lại từ ĐM chủ ngực) và 2 ĐM gian sườn trước (6 khoang trên từ ĐM ngực trong; khoang 7–9 từ ĐM cơ hoành; 2 khoang cuối không có nhánh trước).</li>
              <li><strong>Bạch huyết:</strong> Tiếp nối rộng rãi với hạch nách, trên đòn, hạch phổi và màng phổi (giải thích di căn ung thư vú tới cột sống hoặc phổi).</li>
            </ul>
          `
        },
        {
          id: "b2-s3",
          heading: "3. Các cơ hô hấp chính và phụ",
          html: `
            <div class="table-scroll">
              <table class="med-table">
                <thead>
                  <tr><th>Nhóm cơ</th><th>Tên cơ</th><th>Tác dụng hô hấp chính</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Cơ hô hấp chính</strong></td><td><strong>Cơ hoành (Diaphragma)</strong></td><td>Cơ thở quan trọng nhất. Co kéo trung tâm gân xuống dưới và ra trước → tăng kích thước lồng ngực theo chiều dọc và trước–sau khi <strong>hít vào</strong>.</td></tr>
                  <tr><td><strong>Cơ hô hấp chính</strong></td><td><strong>Cơ gian sườn ngoài (11 cơ/bên)</strong></td><td>Co nâng xương sườn lên → tăng đường kính trước–sau (<strong>hít vào</strong>).</td></tr>
                  <tr><td><strong>Cơ hô hấp chính</strong></td><td><strong>Cơ gian sườn trong & trong cùng</strong></td><td>Co hạ thấp xương sườn → giảm thể tích lồng ngực (<strong>thở ra</strong>).</td></tr>
                  <tr><td><strong>Cơ phụ hít vào</strong></td><td>Cơ ức đòn chũm, cơ ngực lớn, cơ ngực bé, cơ nâng vai, cơ trám lớn/bé</td><td>Nâng xương ức và xương sườn lên trên khi <strong>hít vào gắng sức</strong>.</td></tr>
                  <tr><td><strong>Cơ phụ thở ra</strong></td><td>Cơ chéo bụng ngoài/trong, cơ ngang bụng, cơ thẳng bụng</td><td>Ép các tạng ổ bụng đẩy cơ hoành lên cao → giảm chiều trên–dưới khi <strong>thở ra gắng sức</strong>.</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },

    // ------------------------------------------------------------------------
    // BÀI 9
    // ------------------------------------------------------------------------
    {
      id: "bai9",
      order: 9,
      code: "Bài 9",
      folderId: "giai-phau-mo-phoi",
      fileName: "bai9.pdf",
      pdfPath: "files/bai9.pdf",
      fileType: "PDF",
      pages: "13 trang",
      source: "TBUMP • Modul Hô hấp 2020-2021",
      title: "Giải phẫu phổi – Màng phổi – Mạch máu",
      summary: "Hình thể ngoài phổi, đối chiếu phổi – màng phổi lên thành ngực, phân chia cây phế quản và 10 phân thùy, hệ động – tĩnh mạch phổi, bạch huyết và màng phổi.",
      objectives: [
        "Mô tả đặc điểm cấu trúc giải phẫu, mạch máu, thần kinh của phổi và màng phổi.",
        "Xác định được đối chiếu của phổi và màng phổi lên thành ngực.",
        "Giải thích vị trí khám phổi, chọc hút dịch và khí trong khoang màng phổi."
      ],
      sections: [
        {
          id: "b9-s1",
          heading: "1. Hình thể ngoài & Liên quan của phổi",
          html: `
            <ul>
              <li><strong>Đỉnh phổi:</strong> Nhô cao hơn sụn sườn 1 khoảng 3–4 cm và cao hơn 1/3 giữa xương đòn ~2,5 cm.</li>
              <li><strong>Đáy phổi:</strong> Liên quan các tạng dưới cơ hoành (gan bên phải làm đáy phổi phải cao hơn và lõm hơn; dạ dày, lách bên trái). Giải thích triệu chứng hô hấp trong áp xe gan hoặc đau hạ sườn phải khi viêm đáy phổi phải.</li>
              <li><strong>Mặt sườn:</strong> Phổi phải có <strong>khe chếch & khe ngang</strong> (3 thùy); phổi trái có khe chếch (2 thùy).</li>
              <li><strong>Mặt trung thất & Cuống phổi:</strong> Cuống phổi đối diện thân đốt sống <strong>T5–T7</strong>.
                <ul>
                  <li><em>Từ trước ra sau:</em> Tĩnh mạch phổi → Động mạch phổi → Phế quản chính → Mạch phế quản.</li>
                  <li><em>Từ trên xuống dưới:</em> Phổi phải (PQ thùy trên → ĐM phổi → PQ chính → TM phổi dưới); Phổi trái (ĐM phổi → PQ chính → TM phổi dưới).</li>
                </ul>
              </li>
              <li><strong>Bờ dưới phổi (hình chiếu):</strong> Xương sườn 6 đường trung đòn → Xương sườn 8 đường nách giữa → Cách mỏm gai T10 khoảng 2 cm.</li>
            </ul>
          `
        },
        {
          id: "b9-s2",
          heading: "2. Cây phế quản & Các phân thùy phổi",
          html: `
            <ul>
              <li><strong>Phế quản chính phải:</strong> Lớn hơn, ngắn hơn và thẳng đứng hơn → <strong>dị vật đường thở dễ rơi vào phổi phải</strong>. Chia 3 phế quản thùy → <strong>10 phân thùy phổi</strong>.</li>
              <li><strong>Phế quản chính trái:</strong> Dài ~5 cm, hẹp và ít dốc hơn, đi dưới cung ĐM chủ vào rốn phổi ngang T6. Chia 2 phế quản thùy → 8 (hoặc 10 tùy tác giả) phân thùy phổi.</li>
              <li><strong>Mạch máu phổi:</strong> Hệ mạch phổi (trao đổi khí) và hệ mạch phế quản (nuôi dưỡng). Tĩnh mạch phổi chạy ở <em>vách gian phân thùy</em> (lưu ý quan trọng khi phẫu thuật cắt phân thùy phổi).</li>
              <li><strong>Bạch huyết:</strong> Đám rối nông dưới màng phổi và đám rối sâu → hạch phổi → hạch phế quản phổi → hạch khí phế quản trên/dưới. <em>Thành phế nang không có mạch bạch huyết</em>.</li>
            </ul>
          `
        },
        {
          id: "b9-s3",
          heading: "3. Màng phổi & Ngách màng phổi",
          html: `
            <ul>
              <li><strong>Màng phổi tạng:</strong> Bám chặt vào nhu mô phổi và lách vào rãnh liên thùy.</li>
              <li><strong>Màng phổi thành:</strong> Gồm màng phổi sườn sống, màng phổi hoành, màng phổi cổ và màng phổi trung thất.</li>
              <li><strong>Đối chiếu đường hoành sườn (màng phổi):</strong> Xương sườn 8 đường trung đòn → Xương sườn 10 đường nách giữa → Xương sườn 12 phía sau (thấp hơn bờ dưới phổi 2 xương sườn → tạo <strong>ngách sườn hoành</strong> là nơi đọng dịch thấp nhất khi tràn dịch màng phổi).</li>
              <li><strong>Chi phối thần kinh:</strong> Màng phổi sườn & ngoại biên màng phổi hoành do <em>thần kinh liên sườn</em>; màng phổi trung thất & trung tâm cơ hoành do <em>thần kinh hoành</em>.</li>
            </ul>
          `
        }
      ]
    },

    // ------------------------------------------------------------------------
    // BÀI 3
    // ------------------------------------------------------------------------
    {
      id: "bai3",
      order: 3,
      code: "Bài 3",
      folderId: "sinh-ly",
      fileName: "bai3.pdf",
      pdfPath: "files/bai3.pdf",
      fileType: "PDF",
      pages: "11 trang",
      source: "TBUMP • Modul Hô hấp 2020-2021",
      title: "Quá trình thông khí phổi",
      summary: "Chức năng đường dẫn khí, cấu tạo 6 lớp màng hô hấp, cơ chế & ý nghĩa áp suất âm khoang màng phổi, các thể tích – dung tích hô hấp, FEV1, Tiffeneau và khoảng chết.",
      objectives: [
        "Trình bày chức năng của đường dẫn khí.",
        "Giải thích cơ chế tạo áp suất âm khoang màng phổi và ý nghĩa sinh lý của nó.",
        "Phân tích được các thông số hô hấp (thể tích, dung tích, lưu lượng và thông khí phế nang)."
      ],
      sections: [
        {
          id: "b3-s1",
          heading: "1. Đường dẫn khí & Màng hô hấp (6 lớp)",
          html: `
            <ul>
              <li><strong>4 chức năng đường dẫn khí:</strong> Dẫn khí (giảm sức cản khi hít vào, tăng khi thở ra), Bảo vệ (lông mũi cản hạt > 0,5 µm; lớp nhầy – lông chuyển), Làm ấm (37°C) & bão hòa hơi nước, và Phát âm.</li>
              <li><strong>Phế nang & Màng hô hấp:</strong> ~300 triệu phế nang, diện tích tiếp xúc 70–120 m², dày 0,2–0,6 µm, lượng máu mao mạch 60–140 ml. Cấu tạo gồm <strong>6 lớp</strong>: (1) Surfactant → (2) Biểu mô phế nang → (3) Màng đáy phế nang → (4) Khoảng kẽ → (5) Màng đáy mao mạch → (6) Nội mô mao mạch.</li>
            </ul>
          `
        },
        {
          id: "b3-s2",
          heading: "2. Áp suất âm trong khoang màng phổi",
          html: `
            <p><strong>Cơ chế tạo áp suất âm:</strong> Do hai lực đàn hồi kéo ngược chiều nhau (lồng ngực giãn/tăng trưởng nhanh kéo lá thành ra ngoài, mô phổi đàn hồi co về rốn phổi kéo lá tạng vào trong) kết hợp bơm bạch huyết hút dịch màng phổi liên tục.</p>
            <ul>
              <li>Cuối thì thở ra bình thường: <strong>−4 mmHg</strong></li>
              <li>Cuối thì hít vào bình thường: <strong>−7 mmHg</strong></li>
              <li>Hít vào hết sức: <strong>−30 mmHg</strong> &nbsp;|&nbsp; Thở ra hết sức: <strong>−1 mmHg</strong></li>
            </ul>
            <p><strong>3 ý nghĩa quan trọng:</strong> (1) Giúp phổi bám sát thành ngực và nở theo cử động lồng ngực; (2) Giúp máu tĩnh mạch về tim và lên phổi dễ dàng, nhẹ gánh cho tim; (3) Đạt hiệu suất trao đổi khí cao nhất nhờ tương đồng thông khí – tưới máu (hít vào khí nhiều nhất cũng là lúc áp suất âm nhất → máu về phổi nhiều nhất).</p>
          `
        },
        {
          id: "b3-s3",
          heading: "3. Tần số thở, Thể tích – Dung tích & Lưu lượng hô hấp",
          html: `
            <div class="table-scroll">
              <table class="med-table">
                <thead>
                  <tr><th>Thông số</th><th>Ký hiệu & Công thức</th><th>Giá trị bình thường & Ý nghĩa</th></tr>
                </thead>
                <tbody>
                  <tr><td>Thể tích khí lưu thông</td><td><strong>VT</strong></td><td>400 – 500 ml (nam > nữ, giảm ở người già)</td></tr>
                  <tr><td>Thể tích dự trữ hít vào</td><td><strong>IRV</strong></td><td>1500 – 2000 ml</td></tr>
                  <tr><td>Thể tích dự trữ thở ra</td><td><strong>ERV</strong></td><td>1100 – 1500 ml</td></tr>
                  <tr><td>Thể tích khí cặn</td><td><strong>RV</strong></td><td>1000 – 1200 ml</td></tr>
                  <tr><td><strong>Dung tích sống</strong></td><td><strong>VC = VT + IRV + ERV</strong></td><td>Nam 3,5–4 L; Nữ 2,5–3 L. Đánh giá giãn nở tối đa & khả năng lao động.</td></tr>
                  <tr><td>Dung tích cặn chức năng</td><td><strong>FRC = RV + ERV</strong></td><td>2000 – 3000 ml. FRC quá lớn làm giảm trao đổi khí (khí phế thũng, hen).</td></tr>
                  <tr><td>Dung tích toàn phổi</td><td><strong>TLC = VC + RV</strong></td><td>Đánh giá rối loạn thông khí hạn chế/ứ khí.</td></tr>
                  <tr><td><strong>Tỷ số Tiffeneau</strong></td><td><strong>FEV₁ / VC × 100%</strong></td><td>Bình thường ≥ 75%. <strong>&lt; 75% → Rối loạn thông khí tắc nghẽn.</strong></td></tr>
                </tbody>
              </table>
            </div>
            <h3>Thông khí phế nang & Khoảng chết sinh lý (140 ml)</h3>
            <div class="formula-box">Thông khí phút: V = VT × f &nbsp;&nbsp;|&nbsp;&nbsp; Thông khí phế nang: VA = (VT − 140 ml) × f</div>
            <p>Cùng mức thông khí phút 6000 ml/phút: <strong>Thở nhanh nông</strong> (200 ml × 30 lần) chỉ trao đổi được <strong>1800 ml</strong> khí phế nang, trong khi <strong>Thở chậm sâu</strong> (600 ml × 10 lần) trao đổi tới <strong>4600 ml</strong> → Tập thở sâu chậm (khí công, yoga) tiết kiệm năng lượng và tăng hiệu quả trao đổi khí vượt trội.</p>
          `
        }
      ]
    },

    // ------------------------------------------------------------------------
    // BÀI 10
    // ------------------------------------------------------------------------
    {
      id: "bai10",
      order: 10,
      code: "Bài 10",
      folderId: "sinh-ly",
      fileName: "bai10.pdf",
      pdfPath: "files/bai10.pdf",
      fileType: "PDF",
      pages: "8 trang",
      source: "TBUMP • Modul Hô hấp 2020-2021",
      title: "Sinh lý trao đổi khí và điều hòa hô hấp",
      summary: "Vận chuyển O₂ (đồ thị Barcroft, hiệu ứng Bohr, COHb/MetHb), vận chuyển CO₂ (hiệu ứng Haldane, Hamburger), định luật khuếch tán khí và các trung tâm điều hòa hô hấp.",
      objectives: [
        "Trình bày chức năng vận chuyển khí O₂ và CO₂ của máu trong hô hấp.",
        "Phân tích các yếu tố ảnh hưởng tới quá trình vận chuyển khí, khuếch tán qua màng hô hấp và điều hòa hô hấp."
      ],
      sections: [
        {
          id: "b10-s1",
          heading: "1. Máu vận chuyển O₂ từ phổi đến mô",
          html: `
            <ul>
              <li><strong>2 dạng vận chuyển:</strong> <em>Hòa tan</em> (3%, 0,3 ml/100 ml máu — dạng trao đổi trực tiếp) và <em>Kết hợp HbO₂</em> (97%, 1 g Hb gắn 1,34 ml O₂ → 15 g Hb/100 ml máu vận chuyển ~20 ml O₂).</li>
              <li><strong>Đồ thị Barcroft (hình chữ S):</strong> Đoạn PO₂ 80–100 mmHg gần nằm ngang (HbO₂ đạt 96–98%) giúp bảo vệ bão hòa oxy; đoạn PO₂ 20–40 mmHg dốc đứng giúp nhả nhanh O₂ cho mô. Hiệu suất sử dụng O₂ khi nghỉ = 5/20 = <strong>25%</strong> (khi gắng sức có thể gần 100%).</li>
              <li><strong>Yếu tố tăng phân ly HbO₂ (lệch phải):</strong> PO₂ thấp, PCO₂ tăng & pH giảm (<strong>Hiệu ứng Bohr</strong>), nhiệt độ máu tăng, 2,3-DPG tăng.</li>
              <li><strong>Phức hợp Hb bất thường:</strong>
                <ul>
                  <li><em>COHb (Ngộ độc CO):</em> Ái lực mạnh hơn O₂ <strong>200 lần</strong>, máu đỏ màu trái anh đào.</li>
                  <li><em>MetHb:</em> Fe²⁺ bị oxy hóa thành Fe³⁺ (nitrit, benzocain…), máu màu nâu.</li>
                  <li><em>SulfHb:</em> Giảm ái lực với O₂, máu màu hơi xanh.</li>
                </ul>
              </li>
            </ul>
          `
        },
        {
          id: "b10-s2",
          heading: "2. Vận chuyển CO₂ & Khuếch tán khí qua màng phổi",
          html: `
            <ul>
              <li><strong>Các dạng CO₂ trong máu:</strong> Dạng hòa tan (PCO₂ tĩnh mạch 46 mmHg), dạng kết hợp Hb (HbCO₂), kết hợp protein huyết tương, và dạng chủ yếu là muối kiềm bicarbonat (CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ nhờ enzym carbonic anhydrase; hiện tượng trao đổi Cl⁻/HCO₃⁻ <strong>Hamburger</strong>).</li>
              <li><strong>Hiệu ứng Haldane:</strong> Khi PO₂ tăng ở phổi, O₂ gắn Hb làm giảm ái lực của Hb với CO₂ → đẩy mạnh thải CO₂ ra phế nang.</li>
              <li><strong>Công thức cường độ khuếch tán:</strong></li>
            </ul>
            <div class="formula-box">D = (ΔP × A × S) / (d × √PTL) &nbsp;—&nbsp; Hệ số khuếch tán của CO₂ gấp 20 lần O₂</div>
          `
        },
        {
          id: "b10-s3",
          heading: "3. Các trung tâm & Yếu tố điều hòa hô hấp",
          html: `
            <ul>
              <li><strong>4 trung tâm hô hấp ở hành – cầu não:</strong> Nhóm neuron hô hấp lưng (phát xung hít vào tăng dần có nhịp), Nhóm neuron bụng (hoạt động khi thở gắng sức), Trung tâm điều chỉnh thở (nhân parabrachialis ở cầu não – giới hạn thì hít vào), và Vùng nhạy cảm hóa học ở hành não (nhạy cảm với H⁺ tạo ra gián tiếp từ CO₂ qua hàng rào máu–não).</li>
              <li><strong>Vai trò CO₂:</strong> Kích thích hô hấp mạnh nhất. Cấp cứu ngất dùng hỗn hợp <strong>Carbogen (95% O₂ + 5% CO₂)</strong>. Ở trẻ sơ sinh, tăng CO₂ máu kích thích nhịp thở đầu tiên.</li>
              <li><strong>Vai trò O₂:</strong> Khi PaO₂ &lt; 60 mmHg tác động receptor hóa học xoang cảnh & quai ĐM chủ gây tăng thông khí.</li>
              <li><strong>Các phản xạ khác:</strong> Phản xạ Hering–Breuer qua <strong>dây thần kinh X</strong> (căng phế nang → ức chế hít vào), receptor áp suất, dây V, thân nhiệt, trung tâm nuốt (nín thở khi nuốt) và vỏ não (điều khiển tùy ý).</li>
            </ul>
          `
        }
      ]
    },

    // ------------------------------------------------------------------------
    // BÀI 4
    // ------------------------------------------------------------------------
    {
      id: "bai4",
      order: 4,
      code: "Bài 4",
      folderId: "sinh-ly-benh",
      fileName: "bai4.pdf",
      pdfPath: "files/bai4.pdf",
      fileType: "PDF",
      pages: "11 trang",
      source: "TBUMP • Module Hô hấp 2020-2021",
      title: "Rối loạn quá trình thông khí phổi",
      summary: "Rối loạn thông khí do khí thở (độ cao, 3 giai đoạn ngạt), nguyên nhân ngoài phổi (lồng ngực, tràn dịch/khí màng phổi) và tại phổi (COPD, Hen phế quản, Viêm phổi).",
      objectives: [
        "Trình bày được nguyên nhân, đặc điểm các bệnh rối loạn thông khí.",
        "Giải thích được cơ chế các biểu hiện lâm sàng của các bệnh hô hấp thường gặp do rối loạn thông khí phổi.",
        "Phân tích hậu quả của một số bệnh thường gặp trong rối loạn thông khí phổi."
      ],
      sections: [
        {
          id: "b4-s1",
          heading: "1. Rối loạn thông khí do khí thở (Độ cao & Ngạt)",
          html: `
            <ul>
              <li><strong>Do độ cao:</strong> Tỷ lệ % khí không đổi nhưng áp suất khí quyển & phân áp O₂ giảm (0 m: 760/159 mmHg; 2000 m: 600/126 mmHg; 4000 m: 450/94 mmHg; 10000 m: 150/31,4 mmHg). Đột ngột lên 3000 m bắt đầu thiếu O₂; > 6000 m bắt buộc thở oxy nguyên chất. Sống lâu trên cao tăng tiết <em>erythropoietin</em> → đa hồng cầu, tăng độ quánh máu, dày cơ tim.</li>
              <li><strong>Do ngạt (O₂ giảm, CO₂ tăng):</strong> Ngạt nhẹ (O₂ 12–14%, CO₂ 8%), ngạt nặng gây chết (O₂ 8%, CO₂ 12%). Diễn biến qua <strong>3 giai đoạn</strong>:
                <ol>
                  <li><em>Hưng phấn:</em> Thở nhanh sâu, tim nhanh, tăng huyết áp, co giật; giải tỏa kịp tự hồi phục.</li>
                  <li><em>Ức chế:</em> CO₂ cao ức chế trung tâm hô hấp → thở chậm/ngừng, hạ huyết áp, đại tiểu tiện tự động.</li>
                  <li><em>Suy sụp:</em> Tê liệt vỏ não và hành não, mất phản xạ, thở ngáp cá và tử vong.</li>
                </ol>
              </li>
            </ul>
          `
        },
        {
          id: "b4-s2",
          heading: "2. Nguyên nhân ngoài phổi & Đường hô hấp trên",
          html: `
            <ul>
              <li><strong>Biến dạng lồng ngực:</strong> Gù vẹo cột sống, gãy xương sườn → giảm thể tích lồng ngực, giảm IRV khi gắng sức.</li>
              <li><strong>Màng phổi:</strong> <em>Tràn dịch màng phổi</em> (dịch thấm ít albumin vs dịch tiết nhiều albumin) cản trở phổi nở thì hít vào; <em>Tràn khí màng phổi có van</em> đẩy trung thất sang bên đối diện gây hội chứng trung thất.</li>
              <li><strong>Đường hô hấp trên:</strong> Tắc mũi (thở miệng gây khô họng, dễ viêm đường hô hấp dưới); tắc thanh quản (khó thở 2 thì, khàn tiếng; viêm có giả mạc dễ gây suy hô hấp cấp).</li>
            </ul>
          `
        },
        {
          id: "b4-s3",
          heading: "3. COPD, Hen phế quản & Viêm phổi",
          html: `
            <h3>Bệnh phổi tắc nghẽn mạn tính (COPD)</h3>
            <p>Đặc trưng bởi <strong>rối loạn thông khí tắc nghẽn không hồi phục hoàn toàn</strong> (FEV₁/FVC &lt; 70%). Cơ chế bệnh sinh gồm 3 trụ cột: (1) Viêm mạn tính (CD8⁺, bạch cầu trung tính, LTB4, IL-8, TNF-α); (2) Mất cân bằng protease / kháng protease (thiếu α1-antitrypsin); (3) Mất cân bằng oxy hóa – kháng oxy hóa. Lâm sàng: ho đờm sáng, thở mím môi, lồng ngực hình thùng, biến chứng suy tim phải (tâm phế mạn).</p>
            <div class="table-scroll">
              <table class="med-table">
                <thead>
                  <tr><th>Giai đoạn COPD (GOLD)</th><th>Tiêu chuẩn chức năng hô hấp</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>I: COPD nhẹ</strong></td><td>FEV₁/FVC &lt; 70% và FEV₁ &gt; 80% tham chiếu</td></tr>
                  <tr><td><strong>II: COPD vừa</strong></td><td>FEV₁/FVC &lt; 70% và 50% &lt; FEV₁ &lt; 80%</td></tr>
                  <tr><td><strong>III: COPD nặng</strong></td><td>FEV₁/FVC &lt; 70% và 30% &lt; FEV₁ &lt; 50%</td></tr>
                  <tr><td><strong>IV: COPD rất nặng</strong></td><td>FEV₁/FVC &lt; 70% và FEV₁ &lt; 30% (hoặc kèm biến chứng)</td></tr>
                </tbody>
              </table>
            </div>
            <h3>Hen phế quản & Viêm phổi</h3>
            <ul>
              <li><strong>Hen phế quản:</strong> Co thắt cơ trơn, phù nề, tăng tiết nhầy → cơn khó thở ra có tiếng cò cử, có thể hồi phục hoàn toàn. Gồm 3 cơ chế: <em>Miễn dịch</em> (IgE – dưỡng bào – histamin, SRS-A, MBP), <em>Thần kinh</em> (cường cholinergic, phong bế β2, NANC), và <em>Viêm mạn tính</em>. Đờm có bạch cầu ái toan và tinh thể Charcot–Leyden.</li>
              <li><strong>Viêm phổi:</strong> Viêm nhu mô tạo khối đông đặc (viêm phổi thùy, phế quản phế viêm). Triệu chứng: sốt, đau ngực, đờm màu gỉ sắt, ran nổ cuối thì hít vào, bạch cầu máu tăng 15–25 G/L (80–90% trung tính).</li>
            </ul>
          `
        }
      ]
    },

    // ------------------------------------------------------------------------
    // BÀI 11
    // ------------------------------------------------------------------------
    {
      id: "bai11",
      order: 11,
      code: "Bài 11",
      folderId: "sinh-ly-benh",
      fileName: "bai11.pdf",
      pdfPath: "files/bai11.pdf",
      fileType: "PDF",
      pages: "7 trang",
      source: "TBUMP • Module Hô hấp 2020-2021",
      title: "Rối loạn trao đổi khí và suy hô hấp",
      summary: "Bệnh lý ảnh hưởng khuếch tán (ứ khí phế nang, phù phổi cấp), rối loạn vận chuyển khí (thiếu máu, ngộ độc CO, shunt), phân độ suy hô hấp, thiếu oxy mô, xanh tím và cơ chế thích nghi.",
      objectives: [
        "Trình bày được định nghĩa, các yếu tố và các bệnh ảnh hưởng đến quá trình khuếch tán khí.",
        "Trình bày được định nghĩa suy hô hấp, đặc điểm của thiếu oxy ở mô và xanh tím.",
        "Giải thích cơ chế xuất hiện biểu hiện lâm sàng và phản xạ thích nghi trong suy hô hấp."
      ],
      sections: [
        {
          id: "b11-s1",
          heading: "1. Rối loạn khuếch tán khí (Ứ khí phế nang & Phù phổi cấp)",
          html: `
            <ul>
              <li><strong>Bình thường:</strong> Diện khuếch tán ~90 m², màng trao đổi dày tối đa ~4 µm, hiệu số phân áp O₂ là 60 mmHg (100 vs 40) và CO₂ là 10 mmHg (50 vs 40).</li>
              <li><strong>Ứ khí phế nang:</strong> Làm diện tích trao đổi giảm xuống 1/2 – 1/4, vách phế nang mất sợi chun và xơ hóa dày lên, chèn ép mao mạch gây bất xứng thông khí – tưới máu. Khám: rì rào phế nang giảm, gõ vang, rung thanh giảm, X-quang quá sáng.</li>
              <li><strong>Phù phổi cấp:</strong> Phế nang ngập dịch gây ngạt cấp. Do <em>suy tim trái</em> (tăng áp suất thủy tĩnh mao mạch phổi) hoặc <em>hít khí độc</em> (tổn thương nội mô). Khám: <strong>ran ẩm dâng nhanh từ đáy lên đỉnh phổi</strong>, hốt hoảng, tím tái.</li>
            </ul>
          `
        },
        {
          id: "b11-s2",
          heading: "2. Rối loạn vận chuyển khí & Hô hấp tế bào",
          html: `
            <ul>
              <li><strong>Thiếu máu số lượng & chất lượng:</strong> Mất máu cấp/mạn; Hb bất thường (HbF, HbS, HbC, HbE).</li>
              <li><strong>Ngộ độc khí CO:</strong> CO gắn Hb ái lực gấp 300 lần O₂ và bền vững gấp 3600 lần HbO₂. Chỉ 1% CO trong khí thở đủ biến 50% Hb thành HbCO; ≥ 75% tử vong nhanh chóng.</li>
              <li><strong>Rối loạn tuần hoàn & Shunt:</strong> Suy tim, sốc; mạch tắt phổi (viêm đông đặc kiểu gan hóa không trao đổi khí); bệnh tim bẩm sinh (thông liên thất, thông liên nhĩ, còn ống động mạch).</li>
              <li><strong>Rối loạn hô hấp tế bào:</strong> Thiếu cơ chất hoặc ức chế enzym hô hấp trong ty lạp thể.</li>
            </ul>
          `
        },
        {
          id: "b11-s3",
          heading: "3. Suy hô hấp, Thiếu oxy mô, Xanh tím & Thích nghi",
          html: `
            <ul>
              <li><strong>Phân loại suy hô hấp theo 4 mức độ:</strong> Độ 1 (thiếu O₂ khi lao động nặng) → Độ 2 (lao động vừa) → Độ 3 (lao động nhẹ) → Độ 4 (giảm PaO₂ ngay cả khi nghỉ ngơi).</li>
              <li><strong>4 nhóm thiếu oxy mô (Hypoxia):</strong> (1) Do cung cấp (PaO₂ giảm); (2) Do thiếu máu (PaO₂ bình thường, HbO₂ giảm); (3) Do ứ trệ tuần hoàn; (4) Do mô bị nhiễm độc không sử dụng được O₂.</li>
              <li><strong>Xanh tím:</strong> Xuất hiện khi <strong>Hb khử ở mao mạch tăng lên 30–35%</strong> (biểu hiện ở môi, đầu chi, dái tai). Nguyên nhân: thiếu O₂ ở phổi, ứ trệ tuần hoàn, đa hồng cầu, hoặc ngộ độc (MetHb, SulfHb).</li>
              <li><strong>4 con đường thích nghi bù trừ:</strong> Phổi (thở nhanh sâu) • Tuần hoàn (tăng sức hút lồng ngực, nhịp tim nhanh, tăng huyết áp) • Máu (tái phân bố về tim–não, huy động máu gan–lách, tủy xương tăng sinh hồng cầu) • Mô (tăng hoạt tính enzym & sức chịu đựng).</li>
            </ul>
          `
        }
      ]
    },

    // ------------------------------------------------------------------------
    // BÀI 5
    // ------------------------------------------------------------------------
    {
      id: "bai5",
      order: 5,
      code: "Bài 5",
      folderId: "hoa-sinh",
      fileName: "bai5.pdf",
      pdfPath: "files/bai5.pdf",
      fileType: "PDF",
      pages: "18 trang",
      source: "TBUMP • Module Hô hấp",
      title: "Khí máu và thăng bằng Acid - Base",
      summary: "Hệ đệm máu (bicarbonat, hemoglobin, protein, phosphat), vai trò điều hòa của phổi & thận, các thông số khí máu động mạch (pH, PaCO₂, HCO₃⁻, BE, PaO₂, AaDO₂) và 4+1 rối loạn acid–base.",
      objectives: [
        "Giải thích sự thay đổi của các chỉ số khí máu trong các trường hợp rối loạn thăng bằng acid – base dựa vào hoạt động của các hệ đệm, thận và vai trò của phổi."
      ],
      sections: [
        {
          id: "b5-s1",
          heading: "1. Ba cơ chế ổn định thăng bằng Acid – Base",
          html: `
            <ul>
              <li><strong>Các hệ đệm (tác dụng trong vài giây):</strong> Bicarbonat chiếm <strong>53%</strong> (35% huyết tương + 18% hồng cầu), Protein & Hemoglobin chiếm <strong>45%</strong> (Hb chiếm 35%, mạnh gấp 6 lần protein huyết tương nhờ 33 gốc histidin), Phosphat chiếm <strong>1–2%</strong> (quan trọng ở ống thận).</li>
              <li><strong>Phổi (vài phút đến vài giờ):</strong> Hệ thống mở đào thải CO₂ (10 mmol/phút ≈ 200 ml/phút). Tăng thông khí khi nhiễm acid, giảm thông khí khi nhiễm base.</li>
              <li><strong>Thận (vài giờ đến vài ngày):</strong> Chủ chốt duy trì HCO₃⁻ qua 3 cơ chế: đào thải acid không bay hơi (H₂PO₄⁻, NH₄⁺), tái hấp thu 100% HCO₃⁻ (90% ống lượn gần, 10% ống lượn xa), và tân tạo HCO₃⁻ mới.</li>
            </ul>
            <div class="formula-box">Henderson–Hasselbalch: pH = pK + log([HCO₃⁻] / (0,03 × PaCO₂))</div>
          `
        },
        {
          id: "b5-s2",
          heading: "2. Các thông số Khí máu động mạch cần nắm vững",
          html: `
            <div class="table-scroll">
              <table class="med-table">
                <thead>
                  <tr><th>Thông số</th><th>Giá trị bình thường</th><th>Ý nghĩa lâm sàng</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>pH máu ĐM</strong></td><td>7,38 – 7,42 (7,35–7,45)</td><td>&lt; 7,35: Nhiễm acid (toan) &nbsp;|&nbsp; &gt; 7,45: Nhiễm base (kiềm)</td></tr>
                  <tr><td><strong>PaCO₂</strong></td><td>35 – 45 mmHg (TB 40)</td><td>Phản ánh thông khí phế nang (&gt;45: toan hô hấp; &lt;35: kiềm hô hấp)</td></tr>
                  <tr><td><strong>AB / SB (HCO₃⁻)</strong></td><td>~25 mEq/L</td><td>AB thay đổi theo PaCO₂; SB phản ánh trực tiếp rối loạn chuyển hóa</td></tr>
                  <tr><td><strong>BB / BE (EB)</strong></td><td>BB: 46–48 mmol/L; BE = 0</td><td>BE âm: thiếu base (thừa acid); BE dương: thừa base</td></tr>
                  <tr><td><strong>PaO₂</strong></td><td>80 – 100 mmHg</td><td>Giảm O₂ nhẹ: 60–79; vừa: 40–59; nặng: &lt; 40 mmHg</td></tr>
                  <tr><td><strong>SaO₂ &amp; AaDO₂</strong></td><td>SaO₂: 95–100%; AaDO₂: 10–12 mmHg</td><td>PAO₂ = [FiO₂ × (760 − 47)] − PaCO₂ / 0,8</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          id: "b5-s3",
          heading: "3. Phân loại 4 rối loạn đơn thuần & Rối loạn hỗn hợp",
          html: `
            <div class="table-scroll">
              <table class="med-table">
                <thead>
                  <tr><th>Loại rối loạn</th><th>Thay đổi nguyên phát</th><th>Bù trừ &amp; Nguyên nhân điển hình</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Nhiễm acid hô hấp</strong></td><td>pH ↓, PaCO₂ ↑ (&gt;45)</td><td>Thận tăng giữ HCO₃⁻ (cấp: ↑1 mmol/L mỗi 10 mmHg PaCO₂; mạn: ↑3,5 mỗi 15 mmHg). Gặp: COPD, hen nặng, ức chế TKTW, liệt cơ hô hấp.</td></tr>
                  <tr><td><strong>Nhiễm base hô hấp</strong></td><td>pH ↑, PaCO₂ ↓ (&lt;35)</td><td>Thận giảm tái hấp thu HCO₃⁻. Gặp: lo âu/hysteria, thở máy quá mức, có thai, viêm phổi.</td></tr>
                  <tr><td><strong>Nhiễm acid chuyển hóa</strong></td><td>pH ↓, HCO₃⁻ ↓, BE (−)</td><td>Phổi tăng thông khí làm PaCO₂ ↓. Gặp: đái tháo đường nhiễm ceton, suy thận, tiêu chảy cấp, toan lactic.</td></tr>
                  <tr><td><strong>Nhiễm base chuyển hóa</strong></td><td>pH ↑, HCO₃⁻ ↑, BE (+)</td><td>Phổi giảm thở làm PaCO₂ ↑. Gặp: nôn kéo dài, tắc môn vị, cường aldosteron, lợi tiểu.</td></tr>
                  <tr><td><strong>Rối loạn hỗn hợp</strong></td><td>≥ 2 rối loạn tiên phát</td><td>PaCO₂ &amp; HCO₃⁻ biến đổi ngược chiều (pH lệch rất nặng) hoặc cùng chiều vượt giới hạn bù (pH bình thường giả tạo).</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    },

    // ------------------------------------------------------------------------
    // BÀI 6
    // ------------------------------------------------------------------------
    {
      id: "bai6",
      order: 6,
      code: "Bài 6",
      folderId: "hoa-sinh",
      fileName: "bai6.pdf",
      pdfPath: "files/bai6.pdf",
      fileType: "PDF",
      pages: "6 trang",
      source: "TBUMP • Modul Hô hấp 2020-2021",
      title: "Hóa sinh dịch tràn",
      summary: "Sinh lý hình thành thanh dịch khoang màng phổi theo định luật Starling, cơ chế & bảng tiêu chuẩn phân biệt dịch thấm – dịch tiết, và ý nghĩa Glucose, Lipid, pH, ADA, LDH.",
      objectives: [
        "Hiểu cơ chế hình thành thanh dịch và 4 nhóm nguyên nhân gây tràn dịch khoang cơ thể.",
        "Phân biệt chính xác dịch thấm và dịch tiết qua các chỉ số hóa sinh (Protein, LDH, Rivalta, tỷ trọng).",
        "Vận dụng các xét nghiệm hóa sinh dịch màng phổi (Glucose, Triglycerid, pH, ADA, Amylase, Acid hyaluronic) định hướng nguyên nhân."
      ],
      sections: [
        {
          id: "b6-s1",
          heading: "1. Thanh dịch & Cơ chế tràn dịch màng phổi",
          html: `
            <p>Bình thường lượng thanh dịch rất ít: khoang màng phổi <strong>&lt; 15 ml</strong> (hình thành tại lá thành với áp lực thủy tĩnh ~30 cmH₂O, 80% tái hấp thu tại lá tạng với áp lực ~11 cmH₂O theo <strong>định luật Starling</strong>), khoang màng tim 10–50 ml, khoang màng bụng &lt; 50 ml.</p>
            <ul>
              <li><strong>Tràn dịch thấm:</strong> Do <em>tăng áp suất thủy tĩnh</em> (suy tim ứ huyết, tắc TM chủ trên) hoặc <em>giảm áp suất thẩm thấu keo / giảm albumin</em> (xơ gan, hội chứng thận hư, suy dinh dưỡng).</li>
              <li><strong>Tràn dịch tiết:</strong> Do <em>tăng tính thấm mao mạch</em> (viêm nhiễm, lao, ung thư, nhồi máu phổi, viêm tụy, lupus) hoặc <em>tắc dẫn lưu bạch huyết</em> (u chèn ép, thâm nhiễm hạch).</li>
              <li><strong>Tràn dịch dưỡng trấp:</strong> Dịch trắng đục như sữa do vỡ/tắc ống ngực (chấn thương, phẫu thuật, u).</li>
            </ul>
          `
        },
        {
          id: "b6-s2",
          heading: "2. Bảng phân biệt Dịch thấm & Dịch tiết",
          html: `
            <div class="table-scroll">
              <table class="med-table">
                <thead>
                  <tr><th>Xét nghiệm</th><th>Dịch thấm (Transudate)</th><th>Dịch tiết (Exudate)</th></tr>
                </thead>
                <tbody>
                  <tr><td>Hình thái / Fibrinogen</td><td>Trong / Không đông</td><td>Đục / Cục đông</td></tr>
                  <tr><td>Tỷ trọng</td><td>&lt; 1,015</td><td>≥ 1,015</td></tr>
                  <tr><td><strong>Protein toàn phần</strong></td><td>&lt; 30 g/L</td><td>≥ 30 g/L</td></tr>
                  <tr><td><strong>Tỷ lệ Protein dịch / huyết thanh</strong></td><td>&lt; 0,5</td><td>≥ 0,5</td></tr>
                  <tr><td><strong>LDH dịch màng phổi</strong></td><td>&lt; 200 U/L</td><td>&gt; 200 U/L</td></tr>
                  <tr><td><strong>Tỷ lệ LDH dịch / huyết thanh</strong></td><td>&lt; 0,6</td><td>≥ 0,6</td></tr>
                  <tr><td>Glucose</td><td>= huyết thanh</td><td>Thường &lt; 3,3 mmol/L</td></tr>
                  <tr><td>Phản ứng Rivalta</td><td>Âm tính (−)</td><td>Dương tính (+)</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          id: "b6-s3",
          heading: "3. Các xét nghiệm hóa sinh dịch màng phổi chuyên sâu",
          html: `
            <ul>
              <li><strong>Glucose giảm (&lt; 3,33 mmol/L hoặc &lt; 0,6 g/L):</strong> Gợi ý lao màng phổi, nhiễm khuẩn, sán lá phổi, tràn dịch thấp.</li>
              <li><strong>ADA (Adenosin deaminase) &gt; 50 UI/L:</strong> Gợi ý mạnh tràn dịch màng phổi <strong>do lao</strong>.</li>
              <li><strong>LDH ≥ 550 UI/L:</strong> Thường gặp trong lao hoặc viêm phổi cấp có phản ứng tràn dịch.</li>
              <li><strong>pH dịch màng phổi:</strong> <code>pH &gt; 7,30</code> có thể tự hấp thu; <code>pH &lt; 7,20</code> → <strong>cần dẫn lưu</strong> (nguy cơ tràn mủ). pH kiềm + PCO₂ bình thường ở người &gt; 50 tuổi gợi ý ung thư.</li>
              <li><strong>Triglycerid &gt; 110 mg/dL</strong> (và có chylomicron): Khẳng định <strong>tràn dịch dưỡng trấp</strong>.</li>
              <li><strong>Amylase &amp; Lipase &gt; 1000 UI:</strong> Tràn dịch màng phổi do viêm tụy cấp.</li>
              <li><strong>Acid hyaluronic &gt; 15 mg/L:</strong> Gợi ý u trung biểu mô màng phổi ác tính (mesothelioma).</li>
            </ul>
          `
        }
      ]
    },

    // ------------------------------------------------------------------------
    // BÀI 7
    // ------------------------------------------------------------------------
    {
      id: "bai7",
      order: 7,
      code: "Bài 7",
      folderId: "giai-phau-benh",
      fileName: "bai7.pdf",
      pdfPath: "files/bai7.pdf",
      fileType: "PDF",
      pages: "13 trang",
      source: "TBUMP • Bộ môn Giải phẫu bệnh - 2022",
      title: "Bệnh khí phế quản",
      summary: "6 tổn thương cơ bản khí phế quản, đại thể – vi thể viêm phế quản cấp/mạn, giãn phế quản, hen phế quản (Curschmann, Charcot–Leyden) và ung thư phổi nguyên phát/thứ phát.",
      objectives: [
        "Mô tả được các tổn thương cơ bản của khí – phế quản.",
        "Trình bày tổn thương giải phẫu bệnh của viêm phế quản, giãn phế quản, hen phế quản và ung thư phổi.",
        "Liên hệ tổn thương giải phẫu bệnh và lâm sàng."
      ],
      sections: [
        {
          id: "b7-s1",
          heading: "1. Các tổn thương cơ bản & Viêm – Giãn – Hen phế quản",
          html: `
            <ul>
              <li><strong>6 tổn thương cơ bản:</strong> Tăng tiết (đặc/loãng), Dịch rỉ viêm (bạch hầu tạo sợi tơ huyết lấp lòng), Quá sản & phì đại tuyến nhầy, Teo, <strong>Dị sản vảy</strong> (gặp trong viêm mạn, hút thuốc lá), và Xơ hóa không hồi phục.</li>
              <li><strong>Viêm phế quản cấp vs mạn:</strong> Viêm mạn định nghĩa lâm sàng ho khạc đờm &gt; 3 tháng/năm trong ≥ 2 năm liên tiếp (90% liên quan thuốc lá); vi thể đặc trưng bởi phì đại tuyến tiết nhầy và tăng tế bào đài, giảm tế bào lông chuyển.</li>
              <li><strong>Giãn phế quản (Bronchiectasis):</strong> Phình giãn không hồi phục (gấp 5–6 lần bình thường, dạng ống/thoi/túi, hay gặp thùy dưới phổi trái) kèm <strong>phá hủy lớp cơ trơn & mô chun thay bằng tổ chức xơ</strong>. Đờm mủ hôi hàng trăm ml/ngày.</li>
              <li><strong>Hen phế quản (GPB):</strong> Phổi căng phồng, nút nhầy bít tắc chứa <strong>thể xoắn Curschmann</strong> (biểu mô bong xoắn lại), nhiều bạch cầu ái toan và <strong>tinh thể Charcot–Leyden</strong>; màng đáy dày lên, phì đại cơ trơn và tuyến nhầy.</li>
            </ul>
          `
        },
        {
          id: "b7-s2",
          heading: "2. Ung thư phổi nguyên phát & thứ phát",
          html: `
            <p>95% ung thư phổi nguyên phát xuất phát từ biểu mô trụ phế quản (u lành chỉ ~2%). Hút thuốc lá làm tăng nguy cơ 10–20 lần (chất benzopyrene gây dị sản vảy → loạn sản → ung thư tại chỗ → xâm nhập).</p>
            <div class="table-scroll">
              <table class="med-table">
                <thead>
                  <tr><th>Typ mô bệnh học</th><th>Đặc điểm vi thể nổi bật</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Ung thư biểu mô tế bào vảy</strong></td><td>Tế bào đa diện có cầu nối gian bào rõ; loại biệt hóa cao tạo <strong>“cầu sừng”</strong> đồng tâm như củ hành.</td></tr>
                  <tr><td><strong>Ung thư biểu mô tuyến</strong></td><td>Gồm typ tuyến phế quản và typ tiểu phế quản – phế nang; tế bào hình trụ/vuông, có thể tiết nhầy.</td></tr>
                  <tr><td><strong>Ung thư biểu mô tế bào nhỏ</strong></td><td>Độ ác tính rất cao (typ tế bào lúa mạch), kích thước gấp đôi lympho bào, nhân chiếm gần hết bào tương, có thể xếp giả hoa hồng; rất nhạy hóa trị.</td></tr>
                  <tr><td><strong>Ung thư biểu mô tế bào lớn</strong></td><td>Không có nét vảy/tuyến/tế bào nhỏ; tế bào lớn, bào tương rộng, có tế bào khổng lồ đa nhân.</td></tr>
                  <tr><td><strong>U carcinoid</strong></td><td>Xuất phát từ tế bào thần kinh nội tiết ưa bạc <strong>Kulchitsky</strong>, nhân tròn đều, tiết polypeptid nội tiết.</td></tr>
                </tbody>
              </table>
            </div>
            <ul>
              <li><strong>Liên hệ lâm sàng giai đoạn muộn (Hội chứng chèn ép trung thất):</strong> Khàn tiếng (chèn dây quặt ngược), nuốt nghẹn (thực quản), xẹp phổi (khí phế quản), <strong>phù áo khoác</strong> (chèn tĩnh mạch chủ trên).</li>
              <li><strong>Ung thư phổi thứ phát (di căn):</strong> Hay từ vú, thận, tiêu hóa, buồng trứng → nhiều nốt rải rác 2 phổi (<strong>hình ảnh thả bóng</strong> trên X-quang).</li>
            </ul>
          `
        }
      ],
      reviewQuestions: [
        "Kể tên và nêu đặc điểm các tổn thương cơ bản của khí – phế quản.",
        "Tại sao ung thư phổi còn được gọi là ung thư phế quản?",
        "Phân loại ung thư phổi trên đại thể và vi thể? Nêu đặc điểm của mỗi loại."
      ]
    },

    // ------------------------------------------------------------------------
    // BÀI 12
    // ------------------------------------------------------------------------
    {
      id: "bai12",
      order: 12,
      code: "Bài 12",
      folderId: "giai-phau-benh",
      fileName: "bai12.pdf",
      pdfPath: "files/bai12.pdf",
      fileType: "PDF",
      pages: "13 trang",
      source: "TBUMP • Modul Hô hấp 2020-2021",
      title: "Bệnh của nhu mô và mô kẽ phổi",
      summary: "7 loại viêm phế nang, 3 giai đoạn viêm phổi thùy, viêm phế quản phổi (hạt Charcot–Rindfleisch), khí phế thũng (trung tâm vs toàn bộ tiểu thùy) và bệnh bụi phổi (than, silic, amiăng).",
      objectives: [
        "Mô tả được 7 tổn thương cơ bản của phế nang.",
        "Trình bày tổn thương giải phẫu bệnh của viêm phổi thùy, viêm phế quản phổi, khí phế thũng và bệnh bụi phổi.",
        "Liên hệ giải phẫu bệnh – lâm sàng của các bệnh lý trên."
      ],
      sections: [
        {
          id: "b12-s1",
          heading: "1. Tổn thương phế nang & Viêm phổi thùy vs Viêm phế quản phổi",
          html: `
            <p><strong>7 hình thái viêm phế nang:</strong> Nước (phù) → Long (đại thực bào từ phế bào II) → Chảy máu (lách hóa) → Thanh tơ huyết (lao phổi) → Tơ huyết (gan hóa đỏ/xám) → Mủ → Hoại thư (vi khuẩn kỵ khí).</p>
            <div class="table-scroll">
              <table class="med-table">
                <thead>
                  <tr><th>Tiêu chí</th><th>Viêm phổi thùy</th><th>Viêm phế quản phổi (Phế quản phế viêm)</th></tr>
                </thead>
                <tbody>
                  <tr><td>Tính chất tổn thương</td><td><strong>Thuần nhất, lan rộng</strong> cả 1 thùy/phân thùy</td><td><strong>Không đồng đều</strong>, rải rác nhiều ổ (0,5–2 cm) xen kẽ mô lành, 2 bên thùy đáy</td></tr>
                  <tr><td>Giai đoạn / Hình thái điển hình</td><td>3 giai đoạn: (1) <strong>Sung huyết (lách hóa)</strong> (nổi lơ lửng); (2) <strong>Gan hóa đỏ</strong> (chìm hẳn, đờm gỉ sắt, tiếng thổi ống); (3) <strong>Gan hóa xám</strong> (quyết định khỏi hay biến chứng).</td><td><strong>Hạt quanh phế quản Charcot – Rindfleisch:</strong> giữa là phế quản viêm mủ → sát cạnh viêm phế nang nặng → ra xa nhẹ dần → mô lành.</td></tr>
                  <tr><td>Đối tượng hay gặp</td><td>Người trẻ/trưởng thành (thường do phế cầu)</td><td>Trẻ sơ sinh, nhũ nhi, người già, suy kiệt</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          id: "b12-s2",
          heading: "2. Khí phế thũng & Bệnh phổi kẽ – Bệnh bụi phổi",
          html: `
            <ul>
              <li><strong>Khí phế thũng:</strong> Giãn vĩnh viễn đường khí dưới tiểu phế quản tận do phá hủy vách phế nang, <em>không kèm xơ hóa</em>. Cơ chế: mất cân bằng <strong>elastase / α1-antitrypsin</strong>.
                <ul>
                  <li><em>Trung tâm tiểu thùy:</em> Hay ở thùy trên, liên quan hút thuốc lá, biểu hiện muộn &gt; 50 tuổi.</li>
                  <li><em>Toàn bộ tiểu thùy:</em> Hay ở thùy dưới, liên quan thiếu hụt α1-antitrypsin di truyền, biểu hiện sớm &lt; 40 tuổi.</li>
                </ul>
              </li>
              <li><strong>Bệnh phổi kẽ & Bụi phổi (tiến triển thành phổi tổ ong):</strong>
                <ul>
                  <li><em>Bụi phổi than:</em> Thể đơn thuần (hạt đen 1–2 mm, đại thực bào ứ carbon) và thể biến chứng (sẹo xơ 2–10 cm).</li>
                  <li><em>Bụi phổi silic (hạt &lt; 2 µm):</em> Gây độc giết chết đại thực bào → giải phóng yếu tố tạo sợi collagen tạo nốt xơ silic cuộn tròn (thùy trên), tăng nguy cơ lao phổi.</li>
                  <li><em>Bụi phổi Asbestos (Amiăng):</em> Sợi thẳng cứng nguy hiểm hơn sợi cong mềm; xơ hóa thùy dưới, tạo <strong>mảng sợi màng phổi</strong> và đặc trưng vi thể là <strong>thể asbestos</strong> dạng sợi – hạt màu nâu.</li>
                </ul>
              </li>
            </ul>
          `
        }
      ],
      reviewQuestions: [
        "Nêu đặc điểm các tổn thương cơ bản của phế nang?",
        "Viêm phế quản phổi có đặc điểm gì khác với viêm phổi thùy?",
        "Trình bày tổn thương giải phẫu bệnh của khí phế thũng và bệnh bụi phổi (than, silic, asbestos)?"
      ]
    },

    // ------------------------------------------------------------------------
    // BÀI 8
    // ------------------------------------------------------------------------
    {
      id: "bai8",
      order: 8,
      code: "Bài 8",
      folderId: "duoc-ly",
      fileName: "bai8.pdf",
      pdfPath: "files/bai8.pdf",
      fileType: "PDF",
      pages: "10 trang",
      source: "TBUMP • Module Hô hấp 2024-2025",
      title: "Thuốc điều trị hen",
      summary: "Dược lực học, dược động học, ADR và áp dụng lâm sàng của thuốc giãn phế quản (SABA/LABA, SAMA/LAMA, Xanthin, kháng leukotrien) và thuốc chống viêm (ICS/SCS, ổn định dưỡng bào, kháng IgE).",
      objectives: [
        "Phân tích đặc điểm dược lực học, dược động học và áp dụng điều trị của thuốc giãn phế quản trong điều trị hen.",
        "Trình bày đặc điểm dược lực học, dược động học và áp dụng điều trị của các thuốc chống viêm trong điều trị hen."
      ],
      sections: [
        {
          id: "b8-s1",
          heading: "1. Nhóm thuốc giãn phế quản",
          html: `
            <div class="table-scroll">
              <table class="med-table">
                <thead>
                  <tr><th>Nhóm thuốc</th><th>Cơ chế chính</th><th>Thuốc đại diện &amp; Áp dụng</th><th>ADR / Lưu ý quan trọng</th></tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Cường β₂ adrenergic</strong></td>
                    <td>Hoạt hóa adenylcyclase → ↑ cAMP → giãn cơ trơn PQ</td>
                    <td><strong>SABA</strong> (cắt cơn, 1–5 phút): salbutamol, terbutalin.<br><strong>LABA</strong> (kiểm soát, 12h, phối hợp ICS): salmeterol, formoterol.</td>
                    <td>Run tay, hồi hộp, nhịp nhanh, hạ K⁺ máu, quen thuốc nhanh (điều hòa giảm receptor).</td>
                  </tr>
                  <tr>
                    <td><strong>Kháng cholinergic (hệ M)</strong></td>
                    <td>Cạnh tranh gắn receptor muscarinic của acetylcholin</td>
                    <td><strong>SAMA:</strong> ipratropium (Atrovent, Berodual).<br><strong>LAMA:</strong> tiotropium (Spiriva) — ưu thế trong COPD &amp; phối hợp ICS.</td>
                    <td>Khô miệng, táo bón, nhìn mờ, bí tiểu. Chống chỉ định: tăng nhãn áp, phì đại TTL.</td>
                  </tr>
                  <tr>
                    <td><strong>Dẫn xuất Xanthin</strong></td>
                    <td>Ức chế PDE (↑ cAMP) &amp; đối kháng adenosin</td>
                    <td>Theophylin (Theostat LP), aminophylin (xu hướng hiện nay ít dùng).</td>
                    <td>Phạm vi an toàn hẹp; kích ứng tiêu hóa, loạn nhịp, co giật nặng ở trẻ em.</td>
                  </tr>
                  <tr>
                    <td><strong>Kháng leukotrien</strong></td>
                    <td>Đối kháng thụ thể LT1 hoặc ức chế 5-LOX</td>
                    <td>Montelukast (Singulair), zafirlukast, zileuton. Tốt trong hen do aspirin, hen gắng sức.</td>
                    <td>Tổn thương gan (zileuton), rối loạn tâm thần (montelukast), hội chứng Churg–Strauss.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          id: "b8-s2",
          heading: "2. Nhóm thuốc chống viêm & Liệu pháp sinh học",
          html: `
            <ul>
              <li><strong>Glucocorticoid (GC):</strong> Ức chế phospholipase A2 → giảm prostaglandin, chống viêm mạnh và <em>phục hồi đáp ứng receptor β₂</em>.
                <ul>
                  <li><em>Đường hít (ICS):</em> Budesonid, fluticason, beclometason (hoặc phối hợp Symbicort, Seretide) — nền tảng dự phòng hen. ADR tại chỗ: <strong>nấm Candida hầu họng</strong>, khản tiếng (cần súc miệng sau xịt).</li>
                  <li><em>Đường toàn thân (SCS):</em> Prednisolon, methylprednisolon, hydrocortison — dùng trong cơn hen cấp nặng. Nguy cơ ADR toàn thân: hội chứng Cushing, loãng xương, tăng đường huyết, tăng huyết áp.</li>
                </ul>
              </li>
              <li><strong>Ổn định màng tế bào mast:</strong> Cromolyn, nedocromil — hiệu quả kém ICS, không giãn phế quản, đáp ứng tốt hơn ở trẻ em.</li>
              <li><strong>Thuốc sinh học &amp; khác:</strong> Kháng IgE (<strong>Omalizumab</strong> tiêm dưới da 2–4 tuần/lần cho hen dị ứng trung bình–nặng ≥ 12 tuổi); kháng IL-5 (mepolizumab, benralizumab), kháng IL-4 (dupilumab); <strong>Magiesulfat</strong> trong cơn hen đe dọa tính mạng.</li>
            </ul>
          `
        }
      ]
    },

    // ------------------------------------------------------------------------
    // BÀI 14 (BÀI 8.1 .DOC)
    // ------------------------------------------------------------------------
    {
      id: "bai14",
      order: 14,
      code: "Bài 14 (8.1)",
      folderId: "duoc-ly",
      fileName: "bai14.doc",
      pdfPath: "files/bai14.pdf",
      downloadPath: "files/bai14.doc",
      fileType: "DOC → PDF",
      pages: "Bài 8.1",
      source: "TBUMP • Dược lý Hô hấp",
      title: "Thuốc điều chỉnh rối loạn hô hấp khác",
      summary: "3 nhóm thuốc: Làm thay đổi tiết dịch (giảm tiết, long đờm Guaifenesin, tiêu nhầy N-acetylcystein & Bromhexin/Ambroxol), Thuốc giảm ho (ngoại biên & trung ương) và Thuốc trợ hô hấp (Cafein, Nikethamid).",
      objectives: [
        "Phân loại và kể tên các thuốc điều chỉnh rối loạn hô hấp.",
        "Phân tích đặc điểm dược lực học, dược động học và áp dụng điều trị của thuốc thay đổi tiết dịch, thuốc giảm ho và thuốc trợ hô hấp."
      ],
      sections: [
        {
          id: "b14-s1",
          heading: "1. Thuốc làm thay đổi tiết dịch đường hô hấp",
          html: `
            <ul>
              <li><strong>Thuốc làm giảm tiết dịch:</strong> Kháng histamin H1, cường α-adrenergic (naphazolin, xylometazolin, pseudoephedrin). Dùng trong viêm mũi dị ứng, viêm long hô hấp trên; quá liều làm đờm đặc quánh gây xẹp phế nang.</li>
              <li><strong>Thuốc làm lỏng dịch tiết:</strong>
                <ul>
                  <li><em>Gián tiếp (kích thích niêm mạc dạ dày → phản xạ phó giao cảm):</em> <strong>Guaifenesin</strong> (đại diện duy nhất được FDA cấp phép; uống nhiều nước, không dùng quá 7 ngày, không dùng cho trẻ &lt; 4 tuổi).</li>
                  <li><em>Trực tiếp (tinh dầu bay hơi sát khuẩn):</em> Terpin, gaicol (thận trọng trẻ &lt; 30 tháng), eucalyptol.</li>
                </ul>
              </li>
              <li><strong>Thuốc làm tiêu chất nhầy:</strong>
                <ul>
                  <li><strong>N-acetylcystein (NAC):</strong> Nhóm thiol tự do cắt đứt <strong>cầu nối disulfid (-S-S-)</strong> của mucopolysaccharid. Chỉ định khác: giải độc paracetamol, khô mắt. Thận trọng người loét dạ dày, tiền sử hen. <strong>Không phối hợp với thuốc giảm ho hoặc thuốc giảm tiết dịch!</strong></li>
                  <li><strong>Bromhexin &amp; Ambroxol:</strong> Tăng xâm nhập một số kháng sinh (amoxicilin, cefuroxim, erythromycin, doxycyclin) vào dịch phế quản. Ambroxol còn kích thích sản xuất <strong>surfactant</strong>.</li>
                </ul>
              </li>
            </ul>
          `
        },
        {
          id: "b14-s2",
          heading: "2. Thuốc chữa ho (Giảm ho ngoại biên & Trung ương)",
          html: `
            <p>Chỉ dùng thuốc giảm ho khi <strong>ho khan (không đờm)</strong> làm mệt mỏi, mất ngủ; không ức chế phản xạ ho khi đang ho có đờm.</p>
            <ul>
              <li><strong>Giảm ho ngoại biên:</strong> Làm dịu họng (glycerol, mật ong, siro mía) hoặc gây tê ngọn dây thần kinh (benzonatat, menthol, lidocain).</li>
              <li><strong>Giảm ho trung ương (ức chế trung tâm ho ở hành tủy):</strong>
                <ul>
                  <li><em>Codein (methyl morphin):</em> ~10% chuyển thành morphin; gây khô/đặc dịch tiết, chống chỉ định trẻ &lt; 3 tuổi, suy hô hấp, phụ nữ có thai.</li>
                  <li><em>Dextromethorphan:</em> Đồng phân D, không gây nghiện, không giảm đau; chống chỉ định trẻ &lt; 2 tuổi, dùng cùng MAOI, suy hô hấp.</li>
                  <li><em>Kháng histamin H1 thế hệ 1:</em> Diphenhydramin, alimemazin, promethazin — dùng cho ho khan do dị ứng, nhất là ban đêm (gây ngủ gà, khô miệng).</li>
                </ul>
              </li>
            </ul>
          `
        },
        {
          id: "b14-s3",
          heading: "3. Thuốc trợ hô hấp (Cafein & Nikethamid)",
          html: `
            <ul>
              <li><strong>Cafein:</strong> Ức chế PDE (↑ cAMP) và kháng adenosin. Kích thích vỏ não, kích thích trung tâm hô hấp hành não, giãn phế quản. Chỉ định hiện nay: <strong>điều trị ngắn hạn cơn ngừng thở/suy hô hấp ở trẻ sơ sinh thiếu tháng</strong> (ống tiêm cafein citrat 60 mg/3 ml).</li>
              <li><strong>Nikethamid (Coramin):</strong> Kích thích trực tiếp trung tâm hô hấp & tuần hoàn ở hành não và qua xoang cảnh. Ít dùng hiện nay vì phạm vi an toàn hẹp, dễ gây co giật.</li>
            </ul>
          `
        }
      ]
    },

    // ------------------------------------------------------------------------
    // BÀI 13
    // ------------------------------------------------------------------------
    {
      id: "bai13",
      order: 13,
      code: "Bài 13",
      folderId: "chan-doan-hinh-anh",
      fileName: "bai13.pdf",
      pdfPath: "files/bai13.pdf",
      fileType: "PDF",
      pages: "24 trang",
      source: "TBUMP • Modul Hô hấp 2020-2021",
      title: "Hình ảnh hệ hô hấp bình thường & bất thường trên X-quang, CLVT",
      summary: "Kỹ thuật chụp & tiêu chuẩn chất lượng phim phổi, quy trình đọc phim 7 bước, tỷ trọng HU trên CLVT, 7 hội chứng X-quang hô hấp và hình ảnh các bệnh phổi thường gặp (viêm phổi, áp xe, lao, u phổi).",
      objectives: [
        "Trình bày được các kỹ thuật hình ảnh, tiêu chuẩn chất lượng phim phổi và trình tự đọc phim X-quang / CLVT.",
        "Trình bày được 7 hội chứng chính của hệ hô hấp trên phim X-quang và CLVT phổi.",
        "Phân tích được các dấu hiệu cơ bản dẫn đến chẩn đoán các bệnh lý hô hấp thường gặp."
      ],
      sections: [
        {
          id: "b13-s1",
          heading: "1. Phim phổi bình thường & Cắt lớp vi tính (CLVT)",
          html: `
            <ul>
              <li><strong>Tiêu chuẩn phim phổi thẳng tốt:</strong> Hoàn toàn thẳng (bờ trong xương đòn đối xứng), hít vào sâu (cung trước xương sườn 6–7 trên vòm hoành), đứng cân xứng (bóng hơi dạ dày có mức hơi dịch, 2 xương bả vai tách khỏi lồng ngực), độ đối quang tốt (thấy mạch máu sau tim/gan, thấy mạch cách ngoại vi 1,5 cm, thấy 3–4 đốt sống ngực trên).</li>
              <li><strong>Trình tự đọc phim theo vòng xoắn 7 bước:</strong> (1) Thủ tục → (2) Phần mềm thành ngực → (3) Cơ hoành & dưới hoành → (4) Xương lồng ngực → (5) Màng phổi → (6) Nhu mô & rốn phổi (so sánh 2 bên) → (7) Trung thất.</li>
              <li><strong>CLVT ngực (2 cửa sổ: trung thất & nhu mô):</strong> Khí ≤ −1000 HU; Nhu mô phổi −850 đến −750 HU; Mỡ −100 đến −10 HU; Dịch −10 đến +30 HU; Cấu trúc đặc +20 đến +70 HU; Xương đặc &gt; +1000 HU.</li>
            </ul>
          `
        },
        {
          id: "b13-s2",
          heading: "2. Bảy hội chứng X-quang hệ hô hấp",
          html: `
            <div class="table-scroll">
              <table class="med-table">
                <thead>
                  <tr><th>Hội chứng</th><th>Dấu hiệu X-quang / CLVT kinh điển</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>1. Màng phổi</strong></td><td>TDMP tự do: mờ đậm đáy phổi, <strong>đường cong Damoiseau</strong>, đẩy trung thất đối bên. TKMP: vùng quá sáng vô mạch, thấy lá tạng mỏng; TKMP có van là cấp cứu. Tràn dịch–khí: mức hơi dịch nằm ngang.</td></tr>
                  <tr><td><strong>2. Trung thất</strong></td><td>Bóng mờ đồng đều, bờ ngoài rõ lồi về phổi, <strong>góc tiếp xúc tù</strong>. U hay gặp: trước trên (bướu giáp), trước giữa–dưới (u tuyến ức), sau (u thần kinh), giữa (kén phế quản). Tràn khí trung thất: dấu hiệu cơ hoành liên tục.</td></tr>
                  <tr><td><strong>3. Phế nang</strong></td><td>Nốt mờ 5–10 mm bờ mờ, xu hướng hợp nhất, hình tam giác theo thùy hoặc hình cánh bướm (phù phổi cấp), có <strong>hình nhánh phế quản khí</strong>, tiến triển nhanh &lt; 48h.</td></tr>
                  <tr><td><strong>4. Tổ chức kẽ</strong></td><td>Mờ rõ nét, không hợp nhất, không phế quản khí, tiến triển chậm: <strong>đường Kerley A, B, C, D</strong>, hình kính mờ, nốt mờ nhỏ 1–7 mm (lao kê), lưới và hình tổ ong.</td></tr>
                  <tr><td><strong>5. Phế quản</strong></td><td>Trực tiếp: dày thành (hình đường ray xe lửa, súng hai nòng), giãn PQ, ứ đọng (hình ngón găng tay). Gián tiếp: <strong>xẹp phổi</strong> (co kéo về bên bệnh) hoặc <strong>căng giãn phổi</strong> (đẩy về bên lành).</td></tr>
                  <tr><td><strong>6. Mạch máu</strong></td><td>Tăng khẩu kính khu trú/lan tỏa (shunt T–P), tái phân bố đỉnh phổi (tăng áp TMP), tăng trung tâm – giảm ngoại vi (tăng áp ĐMP mạn).</td></tr>
                  <tr><td><strong>7. Nhu mô</strong></td><td>Hình mờ tròn đơn độc (&gt;3 cm, bờ gai gợi ý ác tính; vôi hóa thường lành tính), mờ tròn nhiều ổ (di căn), hình hang (áp xe có mức dịch, hang lao thùy trên ít dịch, hang K bờ trong hoa súng), bóng sáng.</td></tr>
                </tbody>
              </table>
            </div>
          `
        },
        {
          id: "b13-s3",
          heading: "3. Hình ảnh một số bệnh phổi thường gặp",
          html: `
            <ul>
              <li><strong>Viêm phổi thùy cấp:</strong> Đám mờ tam giác đỉnh hướng rốn, đáy ngoại vi, giới hạn rõ theo rãnh liên thùy, có phế quản hơi, không co kéo.</li>
              <li><strong>Áp xe phổi:</strong> Hình hang có mức dịch ngang, bờ trong nhẵn, bờ ngoài mờ.</li>
              <li><strong>Lao phổi:</strong> Lao sơ nhiễm (phức hợp nguyên thủy), Lao kê (nốt &lt; 3 mm ưu thế đỉnh/trên; PB di căn thể kê ưu thế đáy), Lao thâm nhiễm sớm (vùng hạ đòn), Lao mạn tính (lao nốt, củ lao, lao xơ hang).</li>
              <li><strong>Ung thư phổi:</strong> Thể trung tâm (xẹp phổi hình tam giác, viêm phổi tắc nghẽn) và Thể ngoại vi (khối mờ bờ tua gai hoặc hang thành dày nham nhở); Di căn phổi (thể hạt kê, nốt, lưới, thả bong bóng).</li>
            </ul>
          `
        }
      ]
    },

    // ------------------------------------------------------------------------
    // SLIDE CĐHA BẤT THƯỜNG (PPTX -> PDF)
    // ------------------------------------------------------------------------
    {
      id: "cdha-slides",
      order: 15,
      code: "Slide CĐHA",
      folderId: "chan-doan-hinh-anh",
      fileName: "PP CĐHA hệ HH Bất thường -HPET 2019.pptx",
      pdfPath: "files/cdha_bat_thuong_slides.pdf",
      fileType: "PPTX → PDF",
      pages: "56 slides",
      source: "TBUMP • TS.BS Nguyễn Ngọc Trung & ThS.BS Nguyễn Văn Hưng",
      title: "Slide: Hình ảnh XQ và CLVT phổi bất thường (kèm 11 Case lâm sàng)",
      summary: "Bài giảng trình chiếu 56 slide minh họa trực quan phim X-quang & HRCT/CLVT của cả 7 hội chứng hô hấp cùng 11 tình huống lâm sàng thực hành đọc phim.",
      objectives: [
        "Nhận diện trực quan các dấu hiệu X-quang và CLVT/HRCT của 7 hội chứng tổn thương hệ hô hấp.",
        "Thực hành phân tích 11 Case lâm sàng thực tế để chẩn đoán phân biệt dạng tổn thương (nốt, lưới, kết đặc, u, tràn dịch, tràn khí, xẹp phổi, áp xe)."
      ],
      sections: [
        {
          id: "cs-s1",
          heading: "1. Tóm tắt trọng tâm Slide 1 – 42 (7 Hội chứng minh họa phim)",
          html: `
            <p><em>Khuyến nghị chuyển sang tab <strong>“Xem tài liệu gốc (PDF)”</strong> hoặc <strong>“Chia đôi màn hình”</strong> để xem trực tiếp toàn bộ 56 slide phim X-quang và CLVT độ phân giải cao!</em></p>
            <ul>
              <li><strong>Slide 4–11 (Hội chứng màng phổi):</strong> TDMP tự do (tù góc sườn hoành, đường cong Damoiseau), TDMP rãnh liên thùy (bóng mờ hình thoi giả u mất sau điều trị), TKMP (vùng sáng vô mạch, liềm khí trên CLVT), phân biệt góc tiếp tuyến <em>u màng phổi (góc nhọn &lt; 90° / góc tù với thành ngực)</em> vs tổn thương nhu mô.</li>
              <li><strong>Slide 12–15 (Hội chứng trung thất):</strong> Sơ đồ phân chia trung thất & 5 vị trí u trung thất kinh điển, tràn khí trung thất.</li>
              <li><strong>Slide 16–18 (Hội chứng phế nang):</strong> Tổn thương chùm phế nang / tiểu thùy thứ cấp Miller, phim minh họa Viêm phổi và Phù phổi cấp.</li>
              <li><strong>Slide 19–23 (Hội chứng kẽ):</strong> 4 dạng chính (đường mờ, hình lưới, nốt, lưới–nốt), phân biệt Cyst vs mờ lưới trên HRCT, đường Kerley B (vệt ngang 1–2 cm sát màng phổi), hình ảnh tổ ong.</li>
              <li><strong>Slide 24–30 (Hội chứng phế quản):</strong> 3 mức giãn phế quản (hình trụ/ray xe lửa, hình chuỗi ngọc, hình túi), dày thành khí phế quản, case <strong>dị vật phế quản</strong> gây ứ khí thùy dưới phổi phải thì thở ra.</li>
              <li><strong>Slide 31–34 (Hội chứng mạch máu):</strong> Bình thường hình mắt kính vs tăng tuần hoàn chủ động hình dấu triện, tỷ số khẩu kính đỉnh/đáy 1/1 trong shunt trái–phải.</li>
              <li><strong>Slide 35–42 (Hội chứng nhu mô):</strong> Nốt mờ đơn độc (tua gai ác tính vs tròn đều vôi hóa lành tính), tổn thương dạng hang, bóng sáng và khí phế thũng.</li>
            </ul>
          `
        },
        {
          id: "cs-s2",
          heading: "2. Danh sách 11 Case lâm sàng thực hành đọc phim (Slide 44 – 55)",
          html: `
            <div class="table-scroll">
              <table class="med-table">
                <thead>
                  <tr><th>Case</th><th>Tình huống lâm sàng</th><th>Gợi ý phân tích / Câu hỏi trên slide</th></tr>
                </thead>
                <tbody>
                  <tr><td><strong>Case 1</strong> (Slide 45)</td><td>Nữ 40 tuổi, không triệu chứng, X-quang kiểm tra</td><td>Phân biệt: Tim to / Rốn phổi to / U phổi / Dạng lưới / U trung thất</td></tr>
                  <tr><td><strong>Case 2</strong> (Slide 46)</td><td>Nữ 57 tuổi, hút thuốc lá, ho</td><td>Phân biệt: Kết đặc / Nốt / Dạng lưới / Xẹp phổi</td></tr>
                  <tr><td><strong>Case 3</strong> (Slide 47)</td><td>Nam 58 tuổi, ho kéo dài, sụt cân</td><td>Phân biệt: Tổn thương dạng nốt (nodule pattern) / Mô kẽ / Dạng lưới</td></tr>
                  <tr><td><strong>Case 4</strong> (Slide 48)</td><td>Nữ 38 tuổi, ho, sốt, đau ngực</td><td>Mờ + Phế quản hơi = Lấp đầy phế nang + HC nhiễm trùng → Viêm (Kết đặc)</td></tr>
                  <tr><td><strong>Case 5</strong> (Slide 49)</td><td>Nam 58 tuổi, khó thở</td><td>Phân biệt: Tổn thương khối / Kết đặc / Dạng lưới (reticular) / Nốt</td></tr>
                  <tr><td><strong>Case 6</strong> (Slide 50)</td><td>Nữ 68 tuổi, thở hơi ngắn, đau ngực trái</td><td>Phân biệt: Tràn dịch màng phổi / Biến đổi dưới hoành / Xẹp phổi / U phổi</td></tr>
                  <tr><td><strong>Case 7</strong> (Slide 51)</td><td>Nam 48 tuổi, ho kéo dài và đau ngực phải</td><td>Phân biệt: U trung thất / Xẹp phổi / U phổi / Kết đặc</td></tr>
                  <tr><td><strong>Case 8</strong> (Slide 52)</td><td>Nữ 58 tuổi, sụt cân, tiền sử K tử cung</td><td>Định hướng tổn thương di căn phổi trên phim X-quang</td></tr>
                  <tr><td><strong>Case 9</strong> (Slide 53)</td><td>Nữ 52 tuổi, khó thở</td><td>Phân tích tăng sáng: Tăng khí phế nang / Bóng khí (bullae) / TKMP / Xẹp phổi</td></tr>
                  <tr><td><strong>Case 10</strong> (Slide 54)</td><td>Trẻ 13 tháng đang chơi đồ chơi, khó thở đột ngột</td><td>Định hướng dị vật đường thở / ứ khí khu trú</td></tr>
                  <tr><td><strong>Case 11</strong> (Slide 55)</td><td>Nam 29 tuổi, sốt, đau ngực phải, ho đờm mủ</td><td>Trắc nghiệm: A. Nốt • B. Đám • C. Dạng lưới • D. Abces</td></tr>
                </tbody>
              </table>
            </div>
          `
        }
      ]
    }
  ]
};
