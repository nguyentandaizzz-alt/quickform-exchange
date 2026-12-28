// ============================================================
//  DANH SÁCH SẢN PHẨM — sửa file này để thêm / bớt plugin.
//  apps:   "ps" Photoshop | "ai" Illustrator | "ae" After Effects | "cc" CapCut | "win" ứng dụng Windows dùng độc lập
//  icon:   file icon thật của app, vd "img/icon-abc.png". Không có thì web vẽ theo glyph
//  glyph:  hình trong icon: copy | rename | fill | calendar | bolt | wave
//  download: link tải (sau này trỏ tới GitHub Releases), "" hoặc "#" = sắp ra mắt
//  downloadMac: link tải bản cho Mac (tuỳ chọn), không có thì web ghi "Chỉ có Windows"
//  installMac: các bước cài trên Mac (đi kèm downloadMac)
//  demo:   video ngắn chạy lặp ở đầu trang (.mp4, kèm ảnh bìa cùng tên đuôi .jpg)
//  images: danh sách ảnh chụp màn hình, vd ["img/sct-1.png"]
//  video:  link YouTube (tuỳ chọn)
//  en:     bản tiếng Anh (tagline, description, features, requirements, install,
//          changelog = danh sách ghi chú theo đúng thứ tự changelog). Thiếu mục nào
//          thì trang tiếng Anh tự dùng tiếng Việt.
// ============================================================
window.PRODUCTS = [
  {
    id: "viet-hoa-font",
    icon: "img/icon-viet-hoa-font.png",
    name: "QF Việt Hóa Font",
    version: "1.4.0",
    apps: ["win"],
    type: "App Windows",
    exe: "QF-Viet-Hoa-Font-Setup",
    glyph: "text",
    status: "new",
    tagline: "Thêm đủ 134 chữ tiếng Việt có dấu vào font .ttf / .otf chỉ trong vài giây.",
    description:
      "Font đẹp nhưng gõ tiếng Việt ra ô vuông hoặc nhảy sang font khác? Kéo font vào app, app thêm các chữ có dấu còn thiếu, chấm điểm trên thang 100, tự sửa lỗi đặt dấu rồi cho bạn xem trước và sau. Ưng thì cài vào máy hoặc xuất ra font mới tên “Tên font VN”. File gốc luôn giữ nguyên.",
    features: [
      "Thêm đủ 134 chữ có dấu, dùng lại dấu sẵn có của font để hợp với nét chữ",
      "Chuyển font VNI-Windows và TCVN3 (ABC) đời cũ sang Unicode",
      "Kiểm 10 nhóm lỗi, chấm điểm 100 và tự sửa dấu chạm chữ, lệch tâm, bị cắt đầu",
      "Sửa tay từng dấu bằng phím mũi tên khi muốn chỉnh kỹ hơn",
      "Kéo thả một file, nhiều file hoặc cả thư mục font",
      "Cài font vào Windows ngay trong app, hoặc xuất file để dùng nơi khác",
      "Xử lý ngay trên máy bạn, không gửi font lên mạng",
    ],
    requirements: "Windows 10 / 11 64-bit",
    install: [
      "Tải file .zip (khoảng 30 MB), chuột phải → Extract All (Giải nén tất cả).",
      "Mở thư mục vừa giải nén, bấm đúp QF-Viet-Hoa-Font-Setup-1.4.0.exe rồi làm theo hướng dẫn trên màn hình. Không cần quyền admin.",
      "Windows hiện bảng xanh thì bấm Thông tin thêm → Vẫn chạy. Chỉ làm vậy với file tải từ trang này.",
    ],
    changelog: [{ v: "1.4.0", note: "Bản đầu tiên đăng trên web." }],
    en: {
      tagline: "Add all 134 Vietnamese accented letters to a .ttf / .otf font in seconds.",
      description:
        "Does a font you like show empty boxes when you type Vietnamese? Drop it into the app: it adds the missing accented letters, scores the result out of 100, fixes misplaced accents and shows you before and after. Then install it or export a new font named “Font name VN”. Your original file is never changed.",
      features: [
        "Adds all 134 accented letters, reusing the font's own accents to match its style",
        "Converts legacy VNI-Windows and TCVN3 (ABC) fonts to Unicode",
        "Checks 10 groups of errors, scores out of 100 and fixes touching, off-center or clipped accents",
        "Nudge any accent by hand with the arrow keys",
        "Drop in one file, several files or a whole folder",
        "Install the font to Windows from the app, or export a file to use elsewhere",
        "Works on your computer, your fonts are never uploaded",
      ],
      requirements: "Windows 10 / 11 64-bit · Vietnamese interface",
      install: [
        "Download the .zip (about 30 MB), then right-click → Extract All.",
        "Open the extracted folder, double-click QF-Viet-Hoa-Font-Setup-1.4.0.exe and follow the steps. No admin rights needed.",
        "If Windows shows a blue window, click More info → Run anyway. Only do this with files downloaded from this site.",
      ],
      changelog: ["First version on this site."],
    },
    download: "downloads/QF-Viet-Hoa-Font-Windows.zip",
    video: "",
    demo: "img/viet-hoa-font-demo.mp4",
    images: ["img/viet-hoa-font-1.jpg", "img/viet-hoa-font-2.jpg"],
  },
  {
    id: "capcut-packer",
    icon: "img/icon-capcut-packer.png",
    name: "CapCut Packer",
    version: "1.0.0",
    apps: ["cc"],
    type: "App Windows",
    glyph: "wave",
    status: "new",
    tagline: "Đóng gói dự án CapCut PC thành một file .zip rồi mở lại trên máy khác, đủ media và font chữ.",
    description:
      "Chuyển dự án CapCut sang máy khác hay bị báo mất file. CapCut Packer gom video, ảnh, âm thanh đang dùng trên timeline cùng font cài ngoài vào một file .zip. Trên máy mới, app giải nén và nối lại đường dẫn để bạn mở CapCut lên làm tiếp. Nhớ tắt CapCut trước khi đóng gói hoặc import.",
    features: [
      "Chỉ lấy media thật sự dùng trên timeline, kể cả trong clip ghép (compound clip)",
      "Kèm font chữ cài ngoài, hỏi bạn trước khi cài trên máy mới",
      "Báo rõ file gốc nào bị thiếu trước khi đóng gói",
      "Tự nối lại đường dẫn media khi import, trùng tên dự án thì hỏi cách xử lý",
      "Bỏ qua proxy, file tạm và tài nguyên tải từ kho CapCut cho gói nhẹ hơn",
      "Giao diện tiếng Việt và tiếng Anh",
    ],
    requirements: "Windows 10 / 11 64-bit · CapCut PC",
    install: [
      "Tải file .zip (khoảng 50 MB), chuột phải → Extract All (Giải nén tất cả).",
      "Mở thư mục vừa giải nén, bấm đúp CapCutPacker.exe. App chạy ngay, không cần cài.",
      "Windows hiện bảng xanh thì bấm Thông tin thêm → Vẫn chạy. Chỉ làm vậy với file tải từ trang này.",
    ],
    changelog: [{ v: "1.0.0", note: "Bản phát hành đầu tiên." }],
    en: {
      tagline: "Pack a CapCut PC project into one .zip and open it on another computer with its media and fonts.",
      description:
        "Moving a CapCut project to another computer often ends in missing files. CapCut Packer collects the video, images and audio used on the timeline, plus externally installed fonts, into one .zip. On the new computer it extracts everything and relinks the paths so you can carry on in CapCut. Close CapCut before packing or importing.",
      features: [
        "Takes only the media used on the timeline, including inside compound clips",
        "Includes externally installed fonts and asks before installing them on the new computer",
        "Lists missing source files before packing",
        "Relinks media on import and asks what to do when a project name already exists",
        "Skips proxies, temporary files and CapCut library assets to keep the package small",
        "Vietnamese and English interface",
      ],
      requirements: "Windows 10 / 11 64-bit · CapCut PC",
      install: [
        "Download the .zip (about 50 MB), then right-click → Extract All.",
        "Open the extracted folder and double-click CapCutPacker.exe. It runs right away, no installation needed.",
        "If Windows shows a blue window, click More info → Run anyway. Only do this with files downloaded from this site.",
      ],
      changelog: ["First release."],
    },
    download: "downloads/CapCutPacker-Windows.zip",
    video: "",
    images: ["img/capcut-packer-1.jpg", "img/capcut-packer-2.jpg"],
  },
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
    icon: "img/icon-auto-rename-artboards.png",
    name: "Auto Rename Artboards",
    version: "1.1",
    apps: ["ps"],
    type: "Panel CEP",
    glyph: "rename",
    tagline: "Đổi tên hàng loạt trang giấy / artboard Photoshop theo danh sách trong file CSV.",
    description:
      "Chuẩn bị danh sách tên trong Excel, lưu dạng CSV UTF-8, panel sẽ gán lần lượt cho các artboard theo bảng Layers từ dưới lên. Hữu ích khi file có nhiều trang cần đặt tên trước lúc xuất.",
    features: [
      "Lấy tên từ cột B của file CSV, giữ đúng tiếng Việt có dấu",
      "Đổi tên hàng loạt, không phải sửa từng trang",
      "Có sẵn file CSV mẫu và ảnh hướng dẫn ngay trong panel",
    ],
    requirements: "Photoshop CC 2019 trở lên · Windows",
    install: [
      "Tắt Photoshop. Tải file .zip, chuột phải vào file → Extract All (Giải nén tất cả).",
      "Mở thư mục vừa giải nén, bấm đúp file CAI DAT - bam dup vao day.bat. Đợi hiện DA CAI XONG!",
      "Mở Photoshop → Window → Extensions (bản mới: Extensions (Legacy)) → Auto Rename Artboards.",
    ],
    changelog: [
      { v: "1.1", note: "Thêm nút Ủng hộ và file CSV mẫu, bấm một file là tự cài, không cần quyền admin." },
    ],
    en: {
      tagline: "Batch-rename Photoshop artboards from a list in a CSV file.",
      description:
        "Prepare a list of names in Excel, save it as CSV UTF-8, and the panel assigns them to your artboards in Layers-panel order, bottom to top. Handy when a multi-page file needs names before export.",
      features: [
        "Reads names from column B of a CSV file, Vietnamese accents included",
        "Rename in bulk instead of editing pages one by one",
        "Sample CSV and a picture guide available from the panel",
      ],
      requirements: "Photoshop CC 2019 or later · Windows",
      install: [
        "Close Photoshop. Download the .zip, then right-click it → Extract All.",
        "Open the extracted folder and double-click CAI DAT - bam dup vao day.bat. Wait for DA CAI XONG! (installed).",
        "Open Photoshop → Window → Extensions (newer versions: Extensions (Legacy)) → Auto Rename Artboards.",
      ],
      changelog: ["Added a Support button and a sample CSV; one-click install, no admin rights needed."],
    },
    download: "downloads/AutoRenameArtboards-Windows.zip",
    video: "",
    images: ["img/auto-rename-artboards-1.jpg"],
  },
  {
    id: "auto-fill-name",
    oldIds: ["text-image-auto-fill"], // tên cũ trong link, giữ để link đã chia sẻ vẫn chạy
    icon: "img/icon-auto-fill-name.png",
    name: "Auto Fill Name v3",
    version: "3.0.1",
    apps: ["ai"],
    type: "Panel CEP",
    glyph: "fill",
    status: "new",
    tagline: "Điền tên, chữ và ảnh hàng loạt từ Excel, CSV hoặc Google Sheets vào mẫu Illustrator.",
    description:
      "Làm một mẫu (thiệp mời, thẻ tên, giấy chứng nhận…), nạp bảng dữ liệu, panel tự điền chữ và thay ảnh cho từng dòng. Kết quả là các artboard mới ngay cạnh mẫu, hoặc file JPG, PNG, PDF. Panel cần Internet để tải giao diện và luôn dùng bản mới nhất.",
    features: [
      "Đọc Excel, CSV hoặc dán thẳng từ Google Sheets, có file Excel mẫu",
      "Hai chế độ: Chỉ chữ, hoặc Chữ + Ảnh",
      "Xem trước từng dòng trước khi chạy",
      "Tạo artboard mới kế bên, hoặc xuất JPG, PNG, PDF",
      "Tự thu nhỏ chữ quá dài để không tràn artboard",
      "Hướng dẫn từng bước ngay trong panel",
    ],
    requirements: "Illustrator CC 2017 trở lên · Windows, macOS · cần Internet",
    install: [
      "Tắt Illustrator. Tải file .zip, chuột phải vào file → Extract All (Giải nén tất cả).",
      "Mở thư mục vừa giải nén, bấm đúp file CAI DAT - bam dup vao day.bat. Đợi hiện DA CAI XONG!",
      "Mở Illustrator → Window → Extensions (bản mới: Extensions (Legacy)) → Auto Fill Name v3.",
    ],
    installMac: [
      "Tắt Illustrator, tải AutoFillName-v3-Mac.zip và giải nén, giữ nguyên các file cạnh nhau.",
      "Mở file Cai dat Auto Fill Name v3.command. Nếu bị cảnh báo bảo mật, xem mục ngay bên dưới.",
      "Đợi cửa sổ Terminal hiện ĐÃ CÀI XONG! rồi mở Illustrator → Window → Extensions → Auto Fill Name v3.",
    ],
    changelog: [
      { v: "3.0.1", note: "Sửa lỗi Illustrator bị văng khi xem trước, thêm nút bật/tắt xem trước." },
    ],
    en: {
      tagline: "Fill names, text and images in bulk from Excel, CSV or Google Sheets into an Illustrator template.",
      description:
        "Make one template (invitations, name cards, certificates…), load your data, and the panel fills in the text and swaps the images for each row. Results are new artboards next to the template, or JPG, PNG or PDF files. The panel needs an Internet connection to load its interface and always uses the latest version.",
      features: [
        "Reads Excel and CSV, or paste straight from Google Sheets; sample Excel file included",
        "Two modes: Text only, or Text + Images",
        "Preview any row before running",
        "Creates new artboards alongside, or exports JPG, PNG, PDF",
        "Shrinks long text so it stays inside the artboard",
        "Step-by-step guide inside the panel",
      ],
      requirements: "Illustrator CC 2017 or later · Windows, macOS · Internet required",
      install: [
        "Close Illustrator. Download the .zip, then right-click it → Extract All.",
        "Open the extracted folder and double-click CAI DAT - bam dup vao day.bat. Wait for DA CAI XONG! (installed).",
        "Open Illustrator → Window → Extensions (newer versions: Extensions (Legacy)) → Auto Fill Name v3.",
      ],
      installMac: [
        "Close Illustrator, download AutoFillName-v3-Mac.zip and unzip it, keeping the files next to each other.",
        "Open Cai dat Auto Fill Name v3.command. If you get a security warning, see the section below.",
        "Wait until Terminal shows ĐÃ CÀI XONG! (installed), then open Illustrator → Window → Extensions → Auto Fill Name v3.",
      ],
      changelog: ["Fixed an Illustrator crash during preview and added a preview on/off button."],
    },
    download: "downloads/AutoFillName-v3-Windows.zip",
    downloadMac: "downloads/AutoFillName-v3-Mac.zip",
    video: "",
    demo: "img/auto-fill-name-demo.mp4",
    images: ["img/auto-fill-name-1.jpg", "img/auto-fill-name-2.jpg", "img/auto-fill-name-3.jpg"],
  },
  {
    id: "auto-calendar-vn",
    icon: "img/icon-auto-calendar-vn.png",
    name: "Auto Calendar VN",
    version: "2.4.0",
    apps: ["ai"],
    type: "Panel CEP",
    glyph: "calendar",
    status: "new",
    tagline: "Tạo lịch có âm lịch Việt Nam tự động trong Illustrator.",
    description:
      "Chọn năm, kiểu lịch, khổ giấy và màu, panel tự dựng lịch với ngày dương, ngày âm và ngày lễ Việt Nam. Dùng làm lịch tết, lịch bàn, lịch treo tường. Panel cần Internet để tải giao diện và luôn dùng bản mới nhất.",
    features: [
      "3 kiểu lịch: từng tháng, tháng có chỗ đặt ảnh, cả năm trên 1 trang",
      "Khổ A3, A4, A5, lịch bàn, lịch treo, vuông hoặc tự nhập; CMYK / RGB",
      "Âm lịch, tháng nhuận, Can Chi, 24 tiết khí",
      "Ngày lễ dương và âm, tô đỏ ngày nghỉ, tô nền mùng 1 và Rằm",
      "5 chủ đề màu, chỉnh từng màu, chọn font có trong Illustrator",
      "Xem trước lịch ngay trong panel",
    ],
    requirements: "Illustrator CC 2019 trở lên · Windows · cần Internet",
    install: [
      "Tắt Illustrator. Tải file .zip, chuột phải vào file → Extract All (Giải nén tất cả).",
      "Mở thư mục vừa giải nén, bấm đúp file CAI DAT - bam dup vao day.bat. Đợi hiện DA CAI XONG!",
      "Mở Illustrator → Window → Extensions (bản mới: Extensions (Legacy)) → Auto Calendar VN.",
    ],
    changelog: [
      { v: "2.4.0", note: "Thêm nút Cập nhật để tải lại bản mới ngay trong panel." },
      { v: "2.1", note: "Giao diện QuickForm mới, 3 kiểu lịch, ngày lễ, Can Chi, tiết khí và chủ đề màu." },
    ],
    en: {
      tagline: "Automatically build calendars with Vietnamese lunar dates in Illustrator.",
      description:
        "Pick a year, calendar type, paper size and colors, and the panel builds the calendar with solar dates, lunar dates and Vietnamese holidays. Great for Tết calendars, desk calendars and wall calendars. The panel needs an Internet connection to load its interface and always uses the latest version.",
      features: [
        "3 calendar types: monthly, monthly with photo space, full year on one page",
        "A3, A4, A5, desk, wall, square or custom sizes; CMYK / RGB",
        "Lunar dates, leap months, Can Chi names, 24 solar terms",
        "Solar and lunar holidays, days off in red, shaded 1st and full-moon days",
        "5 color themes, per-color editing, any font installed in Illustrator",
        "Preview the calendar inside the panel",
      ],
      requirements: "Illustrator CC 2019 or later · Windows · Internet required",
      install: [
        "Close Illustrator. Download the .zip, then right-click it → Extract All.",
        "Open the extracted folder and double-click CAI DAT - bam dup vao day.bat. Wait for DA CAI XONG! (installed).",
        "Open Illustrator → Window → Extensions (newer versions: Extensions (Legacy)) → Auto Calendar VN.",
      ],
      changelog: [
        "Added an Update button that reloads the latest version inside the panel.",
        "New QuickForm interface, 3 calendar types, holidays, Can Chi, solar terms and color themes.",
      ],
    },
    download: "downloads/AutoCalendarVN-Windows.zip",
    video: "",
    demo: "img/auto-calendar-vn-demo.mp4",
    images: ["img/auto-calendar-vn-1.jpg", "img/auto-calendar-vn-2.jpg", "img/auto-calendar-vn-3.jpg"],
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
  // Người làm: hiện ở trang Giới thiệu. photo để trống thì không hiện ảnh
  maker: {
    name: "Nguyễn Đại",
    role: "Người làm QuickForm · TP. Hồ Chí Minh",
    photo: "assets/nguyen-dai.jpg",
    bio: [
      "Mình là Đại, làm media creative và dựng công cụ cho chính công việc hằng ngày. Việc nào phải làm tay quá nhiều lần thì mình tìm cách để máy làm thay.",
      "QuickForm là nơi mình chia sẻ lại những công cụ đó, kèm hướng dẫn tiếng Việt. Bạn gặp lỗi hay cần thêm tính năng gì, cứ nhắn mình.",
    ],
    en: {
      role: "Maker of QuickForm · Ho Chi Minh City",
      bio: [
        "I'm Đại. I work in creative media and make tools for my own day-to-day work. When something has to be done by hand too many times, I look for a way to let the computer do it.",
        "QuickForm is where I share those tools, with guides in Vietnamese and English. If you hit a bug or need a feature, just message me.",
      ],
    },
  },
  brand: "QuickForm",
  author: "QuickForm",
  slogan: "Less friction. More creation.",
  intro: "Nền tảng chia sẻ plugin, ứng dụng và skill AI dành cho người làm thiết kế và sáng tạo nội dung. Tối ưu quy trình, tăng tốc công việc, miễn phí cho cộng đồng.",
  en: {
    intro: "A hub for plugins, apps and AI skills made for designers and content creators. Streamline your workflow, work faster, free for the community.",
  },
  contacts: [
    // url "#" = chưa có link, trang Liên hệ tự ẩn kênh đó
    { label: "Facebook", url: "https://www.facebook.com/nguyen.ai.709516" },
    { label: "Zalo", url: "https://zalo.me/0387070640" },
    { label: "TikTok", url: "https://www.tiktok.com/@funfuntest" },
    { label: "GitHub", url: "#" },
  ],
};
