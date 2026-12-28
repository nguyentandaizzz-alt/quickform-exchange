// ============================================================
//  NỘI DUNG CÁC TRANG CON — sửa chữ ở đây, không cần đụng code.
//  Định dạng nhỏ được hỗ trợ trong chuỗi:  **chữ đậm**   `mã / đường dẫn`
//  Danh sách sản phẩm nằm ở products.js; thông tin thương hiệu ở SITE (products.js).
// ============================================================
window.CONTENT = {
  // ---------------- GIỚI THIỆU ----------------
  about: {
    eyebrow: "Giới thiệu",
    title: "Công cụ nhỏ, bớt việc lặp lại cho dân thiết kế",
    lead:
      "QuickForm chia sẻ plugin, ứng dụng và skill AI dành cho người làm thiết kế và sáng tạo nội dung. Mỗi công cụ sinh ra từ một việc lặp đi lặp lại có thật trong công việc hằng ngày, và được chia sẻ miễn phí cho cộng đồng.",
    story: [
      "Làm thiết kế lâu, ai cũng có những thao tác lặp lại hàng trăm lần mỗi tuần: copy hiệu ứng từ layer này sang layer khác, đặt tên lại từng artboard, gõ tên khách vào từng tấm thẻ, dựng lịch âm cho mùa Tết… Từng việc thì nhỏ, nhưng cộng lại là nhiều giờ làm tay.",
      "QuickForm bắt đầu từ chính những việc đó. Khi một thao tác bị lặp lại đủ nhiều, nó được viết thành công cụ: bấm một lần thay cho mười lần. Công cụ nào dùng ổn trong công việc thật thì được đóng gói, viết hướng dẫn tiếng Việt và đưa lên đây.",
      "Tất cả đều miễn phí. Nếu công cụ giúp bạn về sớm hơn một chút, vậy là đủ.",
    ],
    values: [
      { icon: "bolt", title: "Bớt thao tác", text: "Mỗi công cụ giải quyết một việc cụ thể, gọn trong vài cú bấm hoặc một phím tắt." },
      { icon: "gift", title: "Miễn phí", text: "Không thu phí, không cần tài khoản. Tải về, cài và dùng ngay." },
      { icon: "chat", title: "Tiếng Việt", text: "Giao diện, hướng dẫn và hỗ trợ bằng tiếng Việt, viết cho người dùng Việt." },
      { icon: "shield", title: "Chạy trên máy bạn", text: "Công cụ chạy trực tiếp trong phần mềm Adobe, không gửi file thiết kế của bạn đi đâu." },
    ],
    process: [
      { title: "Gặp việc lặp lại", text: "Ghi lại thao tác tốn thời gian trong công việc thật." },
      { title: "Viết công cụ", text: "Phát triển thành plugin UXP, panel CEP hoặc script cho đúng phần mềm." },
      { title: "Dùng thử thật", text: "Chạy trên file làm việc hằng ngày, sửa đến khi ổn định." },
      { title: "Chia sẻ", text: "Đóng gói bộ cài, viết hướng dẫn tiếng Việt và đăng lên đây." },
    ],
    roadmap: [
      { status: "Đang làm", active: true, title: "NTD Panel cho After Effects", text: "Gom các thao tác dựng hay dùng vào một panel." },
      { status: "Đang làm", active: true, title: "VidNote", text: "Ứng dụng ghi chú và góp ý trực tiếp trên video theo mốc thời gian." },
      { status: "Ý tưởng", title: "FrameNote · SoundNote", text: "Góp ý trên hình ảnh và âm thanh, cùng cách làm với VidNote." },
      { status: "Ý tưởng", title: "FlowBoard", text: "Bảng theo dõi tiến độ dự án sáng tạo." },
    ],
    cta: "Có lỗi cần báo hay một việc lặp lại muốn được tự động hoá? Nhắn cho QuickForm, biết đâu nó sẽ thành công cụ tiếp theo.",
  },

  // ---------------- HƯỚNG DẪN CÀI ----------------
  install: {
    title: "Hướng dẫn cài đặt",
    lead: "Công cụ QuickForm có 4 loại, mỗi loại cài một kiểu. Xem loại của công cụ ở trang chi tiết (ví dụ: Plugin UXP, Panel CEP, ScriptUI Panel, Ứng dụng Windows), rồi làm theo phần tương ứng bên dưới.",
    before: [
      "Đa số bộ cài dành cho **Windows 10/11**. Công cụ nào có bản **Mac** thì trang chi tiết có thêm nút **Tải cho Mac**.",
      "**Tắt hẳn phần mềm Adobe** trước khi cài, rồi mở lại sau khi cài xong.",
      "Chỉ tải bộ cài từ trang này. Nếu máy báo không an toàn, xem mục **Bị cảnh báo bảo mật khi cài** bên dưới.",
    ],
    security: {
      title: "Bị cảnh báo bảo mật khi cài",
      pics: ["Windows chặn giải nén: tick Unblock", "Mac chặn file cài: bấm Open Anyway", "Windows chặn file .exe: bấm Thông tin thêm, rồi Vẫn chạy", "Windows hỏi khi mở file .bat: bấm Run"],
      lead: "File QuickForm chưa có chứng chỉ trả phí nên máy có thể cảnh báo. Chỉ làm các bước dưới đây với file bạn tải từ trang này.",
      win: [
        "**Edge chặn file:** nhấn **Ctrl+J**, bấm **⋯** cạnh file → **Keep** (Giữ lại) → **Show more** → **Keep anyway**.",
        "**Trình duyệt báo file nguy hiểm hoặc có virus:** dừng lại, đừng mở file. Chụp màn hình gửi qua trang Liên hệ.",
        "**Giải nén bị Windows chặn:** chuột phải vào file .zip → **Properties** → tick **Unblock** → **OK**, rồi giải nén lại.",
        "**Mở file .exe hiện bảng xanh \"Windows protected your PC\":** bấm **More info** (Thông tin thêm) → **Run anyway** (Vẫn chạy). Chỉ gặp với ứng dụng có file .exe, như CapCut Packer và QF Việt Hóa Font.",
        "**Bấm file .bat hiện hộp \"Open File - Security Warning\":** bấm **Run** (Chạy). Máy bật Smart App Control sẽ chặn hẳn file .bat, khi đó cài theo cách chép tay.",
        "**Phần mềm diệt virus xoá hoặc cách ly file:** đừng tắt phần mềm diệt virus. Chụp lại cảnh báo và gửi qua trang Liên hệ để kiểm tra.",
      ],
      mac: [
        "**macOS 15 trở lên:** mở file cài một lần, bấm **Done**. Vào **System Settings → Privacy & Security**, kéo xuống, bấm **Open Anyway** rồi nhập mật khẩu máy.",
        "**macOS 14 trở xuống:** chuột phải vào file cài → **Open** → **Open**.",
        "**Không thấy nút Open Anyway:** mở lại file cài một lần nữa rồi quay lại trang Privacy & Security.",
      ],
    },
    manualCopy: {
      title: "Không chạy được file .bat? Cài bằng cách chép tay",
      steps: [
        "Tắt phần mềm Adobe. Chuột phải vào file .zip vừa tải → **Extract All** (Giải nén tất cả).",
        "Bấm **Windows + R**, dán `%APPDATA%\\Adobe` rồi bấm Enter. Mở thư mục `CEP`, rồi `extensions`. Chưa có thư mục nào thì tự tạo đúng tên đó.",
        "Chép nguyên thư mục của panel vào `extensions`. Có thư mục cũ cùng tên thì xoá trước.",
        "Mở Photoshop / Illustrator → **Window → Extensions** (bản mới: **Window → Extensions (Legacy)**) → chọn tên panel.",
      ],
    },
    types: [
      {
        id: "uxp",
        name: "Plugin UXP",
        apps: ["ps"],
        summary: "Thế hệ plugin mới của Photoshop. Mở từ menu **Plugins**.",
        steps: [
          "Giải nén file .zip vừa tải.",
          "Chuột phải vào `CAI_DAT.bat` → **Run as administrator**, đợi báo cài xong.",
          "Mở Photoshop → menu **Plugins** → chọn tên công cụ để mở panel.",
          "Gán phím tắt (nếu công cụ có) theo hướng dẫn trong file `HUONG_DAN.txt` đi kèm.",
        ],
        note: "Một số plugin cần đúng phiên bản Photoshop (ví dụ Simple Copy Tool cần Photoshop Beta 27.x). Xem mục Yêu cầu ở trang chi tiết.",
        uninstall: "Chạy lại bộ cài và chọn gỡ, hoặc xoá thư mục plugin mà bộ cài đã chép vào, rồi khởi động lại Photoshop.",
      },
      {
        id: "cep",
        name: "Panel CEP",
        apps: ["ps", "ai"],
        summary: "Panel mở trong **Window → Extensions** của Photoshop / Illustrator.",
        steps: [
          "Tắt phần mềm Adobe. Chuột phải vào file .zip vừa tải → **Extract All** (Giải nén tất cả).",
          "Mở thư mục vừa giải nén, bấm đúp file `CAI DAT - bam dup vao day.bat`. Đợi hiện **DA CAI XONG!**",
          "Mở Photoshop / Illustrator → **Window → Extensions** (bản mới: **Window → Extensions (Legacy)**) → chọn tên panel.",
        ],
        note: "Đừng sửa, thêm hay đổi tên file nào bên trong thư mục panel. Chữ ký sẽ hỏng và phần mềm có thể không mở panel. Bản Mac có cách cài riêng ở trang của từng công cụ.",
        uninstall: "Xoá thư mục của panel trong thư mục `CEP\\extensions` ở trên, rồi khởi động lại phần mềm.",
      },
      {
        id: "scriptui",
        name: "ScriptUI Panel",
        apps: ["ae"],
        summary: "Script dạng panel cho After Effects, mở từ menu **Window**.",
        steps: [
          "Chép file `.jsx` / `.jsxbin` vào `C:\\Program Files\\Adobe\\Adobe After Effects <phiên bản>\\Support Files\\Scripts\\ScriptUI Panels`.",
          "Mở After Effects → **Edit → Preferences → Scripting & Expressions** → bật **Allow Scripts to Write Files and Access Network**.",
          "Khởi động lại After Effects → menu **Window** → chọn tên panel ở cuối danh sách.",
        ],
        note: "Panel có thể kéo thả, gắn vào khung giao diện như các panel khác của After Effects.",
        uninstall: "Xoá file script trong thư mục ScriptUI Panels ở trên.",
      },
      {
        id: "app",
        name: "Ứng dụng Windows",
        apps: ["cc"],
        summary: "Phần mềm chạy riêng trên Windows, không cần mở trong Photoshop hay Illustrator.",
        steps: [
          "Chuột phải vào file .zip vừa tải → **Extract All** (Giải nén tất cả).",
          "Mở thư mục vừa giải nén, bấm đúp file **.exe** để chạy.",
          "Windows hiện bảng xanh thì bấm **Thông tin thêm** → **Vẫn chạy**. Chỉ làm vậy với file tải từ trang này.",
        ],
        note: "Đừng chạy file .exe ngay trong gói .zip chưa giải nén.",
        uninstall: "Xoá file .exe là xong, trừ khi trang của ứng dụng ghi cách gỡ khác.",
      },
    ],
    troubleshoot: [
      { q: "Không thấy panel trong Window → Extensions", a: "Kiểm tra thư mục của panel nằm ngay trong `%APPDATA%\\Adobe\\CEP\\extensions`, không bị lồng thêm một lớp thư mục. Tắt hẳn phần mềm rồi mở lại." },
      { q: "Panel mở ra nhưng trắng trơn", a: "Đóng panel, khởi động lại phần mềm. Nếu vẫn trắng, kiểm tra phiên bản phần mềm có đúng mục Yêu cầu không, rồi gửi ảnh chụp qua trang Liên hệ." },
      { q: "Không thấy plugin trong menu Plugins (Photoshop)", a: "Kiểm tra bộ cài đã chạy bằng quyền admin và Photoshop đúng phiên bản yêu cầu. Khởi động lại Photoshop sau khi cài." },
      { q: "Phím tắt không ăn", a: "Phím tắt có thể đang bị phần mềm khác chiếm. Xem lại hướng dẫn gán phím tắt đi kèm, hoặc đổi sang tổ hợp khác." },
      { q: "Phần mềm diệt virus chặn bộ cài", a: "Bộ cài chưa có chữ ký số nên đôi khi bị cảnh báo. Đừng tắt phần mềm diệt virus. Làm theo mục **Bị cảnh báo bảo mật khi cài** ở trên." },
    ],
    update: "Khi có phiên bản mới (xem **Nhật ký cập nhật**), tải bộ cài mới và cài đè lên bản cũ. Thiết lập đã lưu thường được giữ lại.",
  },

  // ---------------- CÂU HỎI THƯỜNG GẶP ----------------
  faq: {
    title: "Câu hỏi thường gặp",
    lead: "Chưa thấy câu trả lời bạn cần? Gửi câu hỏi qua trang Liên hệ.",
    groups: [
      {
        name: "Chung",
        items: [
          { q: "Công cụ có thật sự miễn phí không?", a: "Có. Tất cả công cụ trên trang đều miễn phí, không cần tài khoản, không có bản trả phí ẩn." },
          { q: "Tôi có được dùng cho công việc thương mại không?", a: "Được. Bạn dùng công cụ để làm sản phẩm cho mình hay cho khách hàng đều được. Chỉ xin đừng bán lại hay đăng lại bộ cài ở nơi khác (xem Điều khoản)." },
          { q: "Ai làm ra các công cụ này?", a: "QuickForm là dự án cá nhân. Mỗi công cụ đều được dùng trong công việc thiết kế hằng ngày trước khi chia sẻ. Xem thêm ở trang Giới thiệu." },
        ],
      },
      {
        name: "Cài đặt & tương thích",
        items: [
          { q: "Có chạy trên macOS không?", a: "Auto Fill Name v3 có bản cho Mac. Các công cụ khác hiện chỉ có bộ cài Windows." },
          { q: "Cần phiên bản Adobe nào?", a: "Mỗi công cụ ghi rõ ở mục Yêu cầu trong trang chi tiết. Đa số panel CEP chạy từ bản CC 2019 trở lên; plugin UXP có thể cần bản Photoshop mới." },
          { q: "Plugin UXP, Panel CEP, ScriptUI khác nhau thế nào?", a: "Đó là 3 cách Adobe cho phép mở rộng phần mềm. Cách cài và nơi mở panel khác nhau, xem chi tiết ở trang Hướng dẫn cài." },
          { q: "Làm sao cập nhật lên bản mới?", a: "Tải bộ cài mới ở trang chi tiết và cài đè lên bản cũ. Các thay đổi được ghi ở Nhật ký cập nhật." },
        ],
      },
      {
        name: "An toàn & dữ liệu",
        items: [
          { q: "Công cụ có gửi file thiết kế của tôi đi đâu không?", a: "Không. Công cụ chạy trực tiếp trong phần mềm Adobe trên máy bạn và làm việc với file đang mở." },
          { q: "Vì sao Windows hoặc phần mềm diệt virus cảnh báo?", a: "Bộ cài QuickForm chưa có chữ ký số trả phí nên có thể bị cảnh báo. Chỉ tải từ trang này; nếu không chắc, hãy liên hệ trước khi chạy." },
          { q: "File .bat trong gói .zip làm gì?", a: "Nó chép thư mục plugin vào `%APPDATA%\\Adobe\\CEP\\extensions` và thay bản cũ của chính plugin đó. Không cần quyền admin, không đổi gì khác trên máy. Bạn có thể mở file bằng Notepad để xem, hoặc tự chép tay theo hướng dẫn." },
        ],
      },
      {
        name: "Hỗ trợ",
        items: [
          { q: "Gặp lỗi thì báo ở đâu?", a: "Qua trang Liên hệ. Ghi kèm tên công cụ, phiên bản, phần mềm Adobe đang dùng và ảnh chụp lỗi để được xử lý nhanh." },
          { q: "Tôi muốn đề xuất một công cụ mới?", a: "Rất hoan nghênh. Mô tả việc bạn đang làm tay lặp lại, càng cụ thể càng tốt. Nhiều công cụ ở đây sinh ra từ chính những đề xuất như vậy." },
        ],
      },
    ],
  },

  // ---------------- LIÊN HỆ ----------------
  contact: {
    title: "Liên hệ",
    lead: "Báo lỗi, góp ý hay đề xuất công cụ mới, chọn kênh tiện cho bạn. Tin nhắn có đủ thông tin sẽ được trả lời nhanh hơn.",
    // Kênh liên hệ lấy từ SITE.contacts trong products.js
    channelNote: {
      Facebook: "Nhắn tin trực tiếp, cập nhật công cụ mới.",
      Zalo: "Báo lỗi, gửi ảnh chụp màn hình nhanh nhất.",
      TikTok: "Video demo và mẹo dùng công cụ.",
      GitHub: "Tải bản phát hành, báo lỗi kỹ thuật.",
    },
    bugTemplate: [
      "Tên công cụ và phiên bản (ví dụ: Simple Copy Tool v2.1)",
      "Phần mềm Adobe và phiên bản (ví dụ: Photoshop Beta 27.2)",
      "Hệ điều hành (ví dụ: Windows 11)",
      "Các bước làm dẫn tới lỗi",
      "Ảnh chụp hoặc video màn hình lúc lỗi",
    ],
    ideaTips: [
      "Bạn đang làm việc gì bằng tay, lặp lại bao nhiêu lần?",
      "Trên phần mềm nào (Photoshop, Illustrator, After Effects…)?",
      "Kết quả mong muốn trông thế nào? Gửi kèm file mẫu nếu được.",
    ],
  },

  // ---------------- ỦNG HỘ ----------------
  donate: {
    eyebrow: "Ủng hộ",
    title: "Ủng hộ nhà phát triển",
    lead:
      "Mọi công cụ trên QuickForm đều miễn phí và sẽ luôn miễn phí. Nếu công cụ giúp bạn tiết kiệm thời gian, một ly cà phê sẽ giúp có thêm thời gian để viết công cụ mới, sửa lỗi và cập nhật cho các phiên bản Adobe mới.",
    uses: [
      { icon: "bolt", title: "Công cụ mới", text: "Thêm thời gian để biến những việc lặp lại thành công cụ tiếp theo." },
      { icon: "shield", title: "Bảo trì & sửa lỗi", text: "Cập nhật khi Adobe ra phiên bản mới, sửa lỗi người dùng báo." },
      { icon: "chat", title: "Hướng dẫn", text: "Video và bài hướng dẫn tiếng Việt cho từng công cụ." },
    ],
    // Điền thông tin thật của bạn vào đây. Mục nào để trống sẽ hiện "Đang cập nhật".
    //  qr:   đường dẫn ảnh QR, vd "img/qr-bank.png" (bỏ ảnh vào website/img/)
    //  link: đường dẫn trang ủng hộ (PayPal, Ko-fi, Buy Me a Coffee…)
    methods: [
      { name: "Chuyển khoản ngân hàng", note: "Quét mã VietQR bằng app ngân hàng bất kỳ.", bank: "Vietcombank", account: "1018124960", holder: "NGUYỄN TẤN ĐẠI", qr: "assets/qr-bank.png" },
      // Chưa dùng: điền thông tin rồi bỏ dấu // ở đầu dòng để hiện lại
      // { name: "Ví MoMo", note: "Quét mã hoặc chuyển tới số điện thoại.", account: "", holder: "", qr: "" },
      // { name: "PayPal / quốc tế", note: "Dành cho bạn ở nước ngoài.", link: "" },
    ],
    other: [
      "**Chia sẻ** trang này cho bạn bè, đồng nghiệp làm thiết kế.",
      "**Theo dõi** kênh Facebook / TikTok để nhận công cụ mới.",
      "**Báo lỗi và góp ý** qua trang Liên hệ, giúp công cụ tốt hơn cho mọi người.",
    ],
    thanks: "Cảm ơn bạn đã ủng hộ! Mọi đóng góp, dù nhỏ, đều rất có ý nghĩa.",
  },

  // ---------------- ĐIỀU KHOẢN & QUYỀN RIÊNG TƯ ----------------
  terms: {
    title: "Điều khoản & quyền riêng tư",
    updated: "12/2026",
    sections: [
      {
        h: "Quyền sử dụng",
        p: [
          "Bạn được tải và dùng miễn phí các công cụ trên trang này cho mục đích cá nhân và công việc, kể cả công việc thương mại (làm sản phẩm cho mình hoặc cho khách hàng).",
          "Không bán lại, đăng lại hoặc phân phối lại bộ cài ở nơi khác khi chưa được đồng ý. Hãy chia sẻ đường dẫn tới trang này thay vì chia sẻ file.",
        ],
      },
      {
        h: "Không bảo hành",
        p: [
          "Công cụ được cung cấp nguyên trạng, miễn phí. Dù đã được dùng thử trong công việc thật, không có bảo đảm công cụ luôn chạy đúng trong mọi trường hợp.",
          "Hãy lưu file trước khi chạy công cụ trên file quan trọng. QuickForm không chịu trách nhiệm cho mất mát dữ liệu phát sinh khi sử dụng.",
        ],
      },
      {
        h: "Thương hiệu",
        p: [
          "Adobe, Photoshop, Illustrator và After Effects là thương hiệu của Adobe Inc. Windows là thương hiệu của Microsoft. CapCut là thương hiệu của chủ sở hữu tương ứng. QuickForm là dự án độc lập, không liên kết và không được các hãng này bảo trợ. Các ký hiệu Ps / Ai / Ae và logo CapCut, Windows trên trang chỉ để cho biết công cụ chạy trên phần mềm nào.",
        ],
      },
      {
        h: "Quyền riêng tư",
        p: [
          "Trang web không có đăng ký tài khoản, không có form thu thập thông tin và không dùng cookie quảng cáo.",
          "Trang dùng Cloudflare Web Analytics để đếm lượt xem trang và lượt bấm tải. Số liệu chỉ ở dạng tổng hợp (trang được xem, trang giới thiệu, quốc gia, loại trình duyệt và thiết bị), không dùng cookie và không dùng để nhận diện bạn.",
          "Trang chỉ lưu một vài thiết lập nhỏ ngay trên trình duyệt của bạn (ví dụ: ngôn ngữ bạn chọn, đã xem hiệu ứng mở đầu hay chưa). Phông chữ được tải từ Google Fonts; nhà cung cấp hosting có thể ghi nhật ký truy cập cơ bản (địa chỉ IP, thời gian) theo chính sách của họ.",
          "Các công cụ chạy trên máy bạn và không gửi file thiết kế của bạn đi đâu.",
        ],
      },
      {
        h: "Thay đổi",
        p: ["Điều khoản có thể được cập nhật khi trang thay đổi. Ngày cập nhật gần nhất ghi ở đầu trang."],
      },
    ],
  },
};
