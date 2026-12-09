// ============================================================
//  DANH SÁCH SẢN PHẨM — sửa file này để thêm / bớt plugin.
//  apps:   "ps" Photoshop | "ai" Illustrator | "ae" After Effects
//  glyph:  hình trong icon: copy | rename | fill | calendar | bolt
//  download: link tải (sau này trỏ tới GitHub Releases), "" = sắp ra mắt
//  images: danh sách ảnh chụp màn hình, vd ["img/sct-1.png"]
//  video:  link YouTube (tuỳ chọn)
//  en:     bản tiếng Anh (tagline, description, features, requirements, install,
//          changelog = danh sách ghi chú theo đúng thứ tự changelog). Thiếu mục nào
//          thì trang tiếng Anh tự dùng tiếng Việt.
// ============================================================
window.PRODUCTS = [
  {
    id: "simple-copy-tool",
    name: "Simple Copy Tool",
    version: "2.1",
    apps: ["ps"],
    type: "Plugin UXP",
    glyph: "copy",
    featured: true,
    status: "new",
    tagline: "Copy thuộc tính layer rồi dán sang layer khác, giống Shift+Ctrl+C / V của CapCut.",
    description:
      "Chọn layer nguồn, bấm Shift+Ctrl+C. Chọn một hoặc nhiều layer đích, bấm Shift+Ctrl+V. Hộp thoại chỉ hiện những nhóm thuộc tính mà layer nguồn thật sự có, bạn tick chọn rồi dán. Cả lần dán gói trong một bước Undo.",
    features: [
      "Layer Style (FX), Opacity, Fill, Blend Mode",
      "Font chữ: font, cỡ, màu, tracking, leading, canh lề",
      "Smart Object + Filter: chạy lại filter nguồn trên đích",
      "Biến đổi Ctrl+T: xoay, nghiêng, lật",
      "Kích thước, vị trí (khớp tâm), khoá layer, màu nhãn, clipping mask",
      "Nhớ lựa chọn cho lần dán sau",
    ],
    requirements: "Photoshop Beta 27.x trở lên · Windows",
    install: [
      "Tải file .zip và giải nén.",
      "Chạy CAI_DAT.bat (chuột phải → Run as administrator).",
      "Mở Photoshop Beta → Plugins → Simple Copy Tool.",
    ],
    shortcut: "Shift+Ctrl+C · Shift+Ctrl+V",
    changelog: [
      { v: "2.1", note: "Hộp thoại chỉ hiện nhóm thuộc tính layer nguồn có; nhớ lựa chọn lần trước." },
      { v: "2.0", note: "Viết lại bằng UXP, thêm phím tắt Shift+Ctrl+C / V." },
    ],
    en: {
      tagline: "Copy a layer's properties and paste them onto other layers, like CapCut's Shift+Ctrl+C / V.",
      description:
        "Select the source layer and press Shift+Ctrl+C. Select one or more target layers and press Shift+Ctrl+V. The dialog only lists the property groups the source layer actually has: tick what you want and paste. The whole paste is a single Undo step.",
      features: [
        "Layer Style (FX), Opacity, Fill, Blend Mode",
        "Text: font, size, color, tracking, leading, alignment",
        "Smart Object + Filters: re-runs the source filters on the target",
        "Ctrl+T transform: rotate, skew, flip",
        "Size, position (center-matched), layer lock, label color, clipping mask",
        "Remembers your choices for the next paste",
      ],
      requirements: "Photoshop Beta 27.x or later · Windows",
      install: [
        "Download the .zip file and unzip it.",
        "Run CAI_DAT.bat (right-click → Run as administrator).",
        "Open Photoshop Beta → Plugins → Simple Copy Tool.",
      ],
      changelog: [
        "The dialog only shows property groups the source layer has; remembers your last choices.",
        "Rewritten in UXP, added Shift+Ctrl+C / V shortcuts.",
      ],
    },
    download: "#",
    video: "",
    images: [],
  },
  {
    id: "auto-rename-artboards",
    name: "Auto Rename Artboards",
    version: "1.0",
    apps: ["ps", "ai"],
    type: "Panel CEP",
    glyph: "rename",
    tagline: "Đổi tên hàng loạt trang giấy / artboard theo quy tắc của bạn chỉ với một cú bấm.",
    description:
      "Panel giúp đặt lại tên toàn bộ artboard trong file theo số thứ tự, tiền tố, hậu tố. Hữu ích khi xuất file in ấn, bộ hình mạng xã hội hay file nhiều trang.",
    features: [
      "Chạy được trên cả Photoshop và Illustrator",
      "Đặt tên theo số thứ tự, tiền tố, hậu tố",
      "Đổi tên hàng loạt, không phải sửa từng trang",
    ],
    requirements: "Photoshop / Illustrator CC 2019 trở lên · Windows",
    install: [
      "Tải file .zip và giải nén.",
      "Chạy file cài đặt (hoặc chép thư mục vào CEP/extensions).",
      "Mở phần mềm → Window → Extensions → Auto Rename Artboards.",
    ],
    en: {
      tagline: "Batch-rename pages and artboards with your own naming rule in a single click.",
      description:
        "A panel that renames every artboard in a file by sequence number, prefix and suffix. Handy for print exports, social media sets and multi-page files.",
      features: [
        "Works in both Photoshop and Illustrator",
        "Name by sequence number, prefix and suffix",
        "Rename in bulk instead of editing pages one by one",
      ],
      requirements: "Photoshop / Illustrator CC 2019 or later · Windows",
      install: [
        "Download the .zip file and unzip it.",
        "Run the installer (or copy the folder into CEP/extensions).",
        "Open the app → Window → Extensions → Auto Rename Artboards.",
      ],
    },
    download: "#",
    video: "",
    images: [],
  },
  {
    id: "text-image-auto-fill",
    name: "Text & Image Auto Fill",
    version: "2.0",
    apps: ["ai"],
    type: "Panel CEP",
    glyph: "fill",
    tagline: "Đổ tên, chữ và hình ảnh từ file CSV vào mẫu thiết kế, xuất hàng loạt.",
    description:
      "Làm một mẫu (thẻ tên, giấy chứng nhận, bảng tên…), chọn file CSV, panel tự điền chữ và thay hình cho từng dòng dữ liệu rồi xuất ra file hoàn chỉnh. Tiết kiệm hàng giờ làm tay.",
    features: [
      "Đọc dữ liệu từ file CSV (Excel lưu ra)",
      "Điền chữ và thay hình theo từng dòng",
      "Xuất hàng loạt file hoàn thiện",
    ],
    requirements: "Illustrator CC 2019 trở lên · Windows",
    install: [
      "Tải bộ cài và chạy file Setup.",
      "Mở Illustrator → Window → Extensions → Text Image Auto Fill.",
    ],
    en: {
      tagline: "Fill names, text and images from a CSV file into a design template and export in bulk.",
      description:
        "Make one template (name cards, certificates, badges…), pick a CSV file, and the panel fills in the text and swaps the images for each data row, then exports finished files. Saves hours of manual work.",
      features: [
        "Reads data from CSV files (saved from Excel)",
        "Fills text and replaces images row by row",
        "Exports finished files in bulk",
      ],
      requirements: "Illustrator CC 2019 or later · Windows",
      install: [
        "Download the package and run the Setup file.",
        "Open Illustrator → Window → Extensions → Text Image Auto Fill.",
      ],
    },
    download: "#",
    video: "",
    images: [],
  },
  {
    id: "auto-calendar-vn",
    name: "Auto Calendar VN",
    version: "1.0",
    apps: ["ai"],
    type: "Panel CEP",
    glyph: "calendar",
    tagline: "Tạo lịch có âm lịch Việt Nam tự động trong Illustrator.",
    description:
      "Chọn năm và kiểu bố cục, panel tự dựng các tháng với ngày dương và ngày âm, đánh dấu ngày lễ. Dùng làm lịch tết, lịch bàn, lịch treo tường.",
    features: [
      "Ngày âm lịch Việt Nam theo từng năm",
      "Tự dựng lưới 12 tháng",
      "Chỉnh font, màu sau khi tạo như vật thể bình thường",
    ],
    requirements: "Illustrator CC 2019 trở lên · Windows",
    install: [
      "Tải bộ cài và chạy file Setup.",
      "Mở Illustrator → Window → Extensions → Auto Calendar VN.",
    ],
    en: {
      tagline: "Automatically build calendars with Vietnamese lunar dates in Illustrator.",
      description:
        "Pick a year and a layout, and the panel builds every month with both solar and lunar dates and marks the holidays. Great for Tết calendars, desk calendars and wall calendars.",
      features: [
        "Vietnamese lunar dates for any year",
        "Builds the 12-month grid automatically",
        "Change fonts and colors afterwards like any regular object",
      ],
      requirements: "Illustrator CC 2019 or later · Windows",
      install: [
        "Download the package and run the Setup file.",
        "Open Illustrator → Window → Extensions → Auto Calendar VN.",
      ],
    },
    download: "#",
    video: "",
    images: [],
  },
  {
    id: "ntd-panel-ae",
    name: "NTD Panel",
    version: "1.0",
    apps: ["ae"],
    type: "ScriptUI Panel",
    glyph: "bolt",
    status: "soon",
    tagline: "Bộ phím tắt và thao tác nhanh cho After Effects.",
    description:
      "Panel gom các thao tác hay dùng trong After Effects vào một chỗ, bấm là chạy, giúp dựng nhanh hơn.",
    features: ["Thao tác nhanh một chạm", "Gắn vào giao diện After Effects như panel thường"],
    requirements: "After Effects CC 2019 trở lên · Windows",
    install: [
      "Chép file .jsx vào thư mục Scripts/ScriptUI Panels của After Effects.",
      "Mở After Effects → Window → NTD Panel.",
    ],
    en: {
      tagline: "Shortcuts and quick actions for After Effects.",
      description:
        "A panel that gathers the actions you use most in After Effects in one place. Click and it runs, so you edit faster.",
      features: ["One-click quick actions", "Docks into the After Effects workspace like a regular panel"],
      requirements: "After Effects CC 2019 or later · Windows",
      install: [
        "Copy the .jsx file into After Effects' Scripts/ScriptUI Panels folder.",
        "Open After Effects → Window → NTD Panel.",
      ],
    },
    download: "",
    video: "",
    images: [],
  },
];

// Thông tin thương hiệu / liên hệ — sửa tại đây
window.SITE = {
  brand: "QuickForm",
  author: "QuickForm",
  slogan: "Less friction. More creation.",
  intro: "Plugin và công cụ đồ hoạ tự build cho Photoshop, Illustrator, After Effects. Miễn phí cho cộng đồng.",
  en: {
    intro: "Self-built design plugins and tools for Photoshop, Illustrator and After Effects. Free for the community.",
  },
  contacts: [
    { label: "Facebook", url: "#" },
    { label: "TikTok", url: "#" },
    { label: "GitHub", url: "#" },
  ],
};
