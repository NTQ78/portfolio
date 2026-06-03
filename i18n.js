// i18n.js — Chuyển đổi song ngữ EN/VI cho toàn bộ trang.
// Cách hoạt động:
//   - Mỗi phần tử cần dịch gắn data-i18n="key" (đổi textContent theo key).
//   - Ô input/textarea cần dịch placeholder gắn data-i18n-ph="key".
//   - Từ điển nằm trong I18N.en / I18N.vi bên dưới.
//   - Mặc định Tiếng Anh; lựa chọn được lưu trong localStorage để giữ giữa các lần mở.
// Thêm nội dung mới: thêm key tương ứng vào CẢ en và vi.
(function () {
  const I18N = {
    en: {
      loading: 'Initializing portfolio',

      'nav.role': 'Software Engineer',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.experience': 'Experience',
      'nav.contact': 'Contact',
      'nav.menu': 'Menu',

      'hero.badge': 'Available for freelance & full-time',
      'hero.greeting': "Hi, I'm",
      'hero.desc':
        'Software Engineer with 2+ years of experience building and maintaining internal web systems end-to-end. I work across the whole stack — UI, frontend, backend, database, and deployment. I actively bring AI tools like Claude and GitHub Copilot into my workflow to ship faster with higher code quality.',
      'hero.cta1': 'View My Work',
      'hero.cta2': 'Contact Me',
      'hero.stat1': 'Years building & maintaining internal web systems',
      'hero.stat2': 'Commercial projects, landing pages & dashboards',
      'hero.stat3': 'Commitment to optimization, clean code & on-time delivery',

      'panel.focus.label': 'Current Focus',
      'panel.focus.title': 'Internal web systems',
      'panel.stack.label': 'Stack',
      'panel.stack.value': 'Frontend, API, Database',
      'panel.stack.desc': 'Modular UI, clear backend, secure data.',
      'panel.flow.label': 'Workflow',
      'panel.flow.value': 'Figma to production',
      'panel.flow.desc': 'From prototype to real-world deployment.',
      'panel.code.label': 'Code Style',
      'panel.code.value': 'Readable / Maintainable',

      'about.label': 'About Me',
      'about.title': 'Engineer by craft, AI-native by habit.',
      'about.p1':
        'I build and maintain internal web systems end-to-end — from UI and frontend with Vue.js and Nuxt.js, to backend APIs with Node.js & .NET and data with SQL Server, through to deployment. My strength is owning the whole stack and shipping reliable, maintainable systems.',
      'about.p2':
        "I leverage AI tools like Claude and GitHub Copilot daily to enhance productivity and streamline development. While AI helps me move faster, I rely on solid engineering fundamentals, critical thinking, and hands-on expertise to drive decisions, design solutions, and maintain code quality.",
      'about.style.k': 'Style',
      'about.style.v': 'Minimal, futuristic',
      'about.mindset.k': 'Mindset',
      'about.mindset.v': 'Stable under pressure',
      'about.goal.k': 'Goal',
      'about.goal.v': 'Ship value fast',
      'about.snap.label': 'About Snapshot',
      'about.snap.text': 'Building durable web products with a focus on performance, UX and maintainability.',

      'skills.label': 'Skills',
      'skills.title': 'The tech stack I use to build apps from UI to the data layer.',

      'projects.label': 'Projects',
      'projects.title': 'A few highlighted products — clean, fast and purposeful.',
      'proj.demo': 'Demo',
      'proj.internal': 'Internal system — no public access',
      'p1.kicker': 'Logistics Platform',
      'p1.text': 'A full-featured 3PL logistics & supply chain platform — online quote requests, real-time shipment tracking, a service catalog for air & ocean freight, a content/blog module and secure customer accounts.',
      'p2.kicker': 'Internal · Transportation',
      'p2.text': 'An internal transportation management system used by the dispatch team — managing Loads, Trips, Tractors, Trailers and Customers across the full flow from order intake to warehouse dispatch and final delivery, with operational dashboards for revenue, driver and equipment availability.',
      'p3.kicker': 'Brand & Marketing Site',
      'p3.text': 'A product marketing website for the Son fish sauce brand — showcasing brand heritage, the product range and retailers, with clear calls to action for customers to get in touch and order.',
      'p4.kicker': 'Internal · HR System',
      'p4.text': 'An internal company HR system covering the full employee lifecycle — employee records, time & attendance tracking, leave and day-off requests, work scheduling and payroll calculation, all in one place.',

      'exp.label': 'Experience',
      'exp.title': 'A career focused on product quality, performance and stability.',
      'exp1.date': '2024 - Present',
      'exp1.role': 'Software Engineer',
      'exp1.text':
        'Build and maintain internal web systems end-to-end — UI, frontend, backend, database and deployment — with Vue.js, Nuxt.js, Node.js and SQL Server, using AI tools to ship faster.',
      'exp2.date': '2023 - 2024',
      'exp2.role': 'Junior Software Engineer',
      'exp2.text': 'Developed internal dashboards and tools, integrated APIs and worked across frontend and backend with Vue.js and Node.js.',

      'contact.label': 'Contact',
      'contact.title': 'If you need a developer who works seriously and communicates clearly, drop me a message.',
      'contact.desc':
        'I respond quickly about freelance projects, full-time roles or collaboration on ambitious web products.',
      'contact.name': 'Full name',
      'contact.name.ph': 'John Doe',
      'contact.email': 'Email',
      'contact.email.ph': 'you@email.com',
      'contact.subject': 'Subject',
      'contact.subject.ph': "I'd like to discuss...",
      'contact.message': 'Message',
      'contact.message.ph': 'Briefly describe your goal...',
      'contact.note': 'The form opens your default email client to send quickly.',
      'contact.send': 'Send Message',
      'contact.social': 'Social Links',
      'contact.notes': 'Quick Notes',
      'contact.n1': '• Available for web apps, dashboards, portals and landing pages.',
      'contact.n2': '• Prioritize clean code, good performance and documented handover.',
      'contact.n3': '• Direct communication, clear scope, clear timeline.',

      'footer.rights': 'All rights reserved.',
      'footer.top': 'Back to top',
    },

    vi: {
      loading: 'Đang khởi tạo portfolio',

      'nav.role': 'Kỹ sư phần mềm',
      'nav.about': 'Giới thiệu',
      'nav.skills': 'Kỹ năng',
      'nav.projects': 'Dự án',
      'nav.experience': 'Kinh nghiệm',
      'nav.contact': 'Liên hệ',
      'nav.menu': 'Menu',

      'hero.badge': 'Đang nhận freelance & full-time',
      'hero.greeting': 'Xin chào, tôi là',
      'hero.desc':
        'Kỹ sư phần mềm với hơn 2 năm kinh nghiệm xây dựng và vận hành các hệ thống web nội bộ từ đầu đến cuối. Tôi làm việc trên toàn bộ stack — UI, frontend, backend, database và triển khai. Tôi chủ động đưa các công cụ AI như Claude và GitHub Copilot vào quy trình để xử lý nhanh hơn với chất lượng code cao hơn.',
      'hero.cta1': 'Xem dự án',
      'hero.cta2': 'Liên hệ',
      'hero.stat1': 'Năm xây dựng & vận hành hệ thống web nội bộ',
      'hero.stat2': 'Dự án thương mại, landing page và dashboard',
      'hero.stat3': 'Tinh thần tối ưu, clean code và bàn giao đúng hẹn',

      'panel.focus.label': 'Trọng tâm hiện tại',
      'panel.focus.title': 'Hệ thống web nội bộ',
      'panel.stack.label': 'Công nghệ',
      'panel.stack.value': 'Frontend, API, Database',
      'panel.stack.desc': 'UI modular, backend rõ ràng, dữ liệu an toàn.',
      'panel.flow.label': 'Quy trình',
      'panel.flow.value': 'Từ Figma đến production',
      'panel.flow.desc': 'Từ prototype đến triển khai thực tế.',
      'panel.code.label': 'Phong cách code',
      'panel.code.value': 'Dễ đọc / Dễ bảo trì',

      'about.label': 'Về tôi',
      'about.title': 'Kỹ sư trong tay nghề, AI trong thói quen.',
      'about.p1':
        'Tôi xây dựng và vận hành các hệ thống web nội bộ từ đầu đến cuối — từ UI và frontend với Vue.js và Nuxt.js, đến backend API với Node.js & .NET và dữ liệu với SQL Server, cho tới khâu triển khai. Điểm mạnh của tôi là làm chủ toàn bộ stack và ship ra hệ thống ổn định, dễ bảo trì.',
      'about.p2':
        'Tôi tận dụng các công cụ AI như Claude và GitHub Copilot mỗi ngày để tăng năng suất và tối ưu quá trình phát triển. AI giúp tôi làm nhanh hơn, nhưng tôi vẫn dựa trên nền tảng kỹ thuật vững chắc, tư duy phản biện và kinh nghiệm thực chiến để ra quyết định, thiết kế giải pháp và đảm bảo chất lượng code.',
      'about.style.k': 'Phong cách',
      'about.style.v': 'Tối giản, hiện đại',
      'about.mindset.k': 'Tư duy',
      'about.mindset.v': 'Vững vàng dưới áp lực',
      'about.goal.k': 'Mục tiêu',
      'about.goal.v': 'Tạo giá trị nhanh',
      'about.snap.label': 'Tóm tắt',
      'about.snap.text': 'Xây dựng sản phẩm web bền vững, ưu tiên performance, UX và khả năng bảo trì.',

      'skills.label': 'Kỹ năng',
      'skills.title': 'Bộ công nghệ tôi dùng để build ứng dụng từ giao diện tới hạ tầng dữ liệu.',

      'projects.label': 'Dự án',
      'projects.title': 'Một vài sản phẩm tiêu biểu, theo phong cách clean, nhanh và rõ mục tiêu.',
      'proj.demo': 'Demo',
      'proj.internal': 'Hệ thống nội bộ — không truy cập công khai',
      'p1.kicker': 'Nền tảng Logistics',
      'p1.text': 'Nền tảng logistics & chuỗi cung ứng 3PL đầy đủ tính năng — yêu cầu báo giá trực tuyến, theo dõi đơn hàng thời gian thực, danh mục dịch vụ vận tải hàng không & đường biển, module blog/nội dung và tài khoản khách hàng bảo mật.',
      'p2.kicker': 'Nội bộ · Vận tải',
      'p2.text': 'Hệ thống quản lý vận tải nội bộ do bộ phận điều phối sử dụng — quản lý Loads, Trips, Tractor, Trailer và Customer xuyên suốt từ khâu nhận đơn, điều phối từ kho cho đến khi giao tới người nhận, kèm dashboard vận hành theo dõi doanh thu, tình trạng tài xế và đầu kéo/rơ-moóc.',
      'p3.kicker': 'Trang thương hiệu & marketing',
      'p3.text': 'Website quảng bá sản phẩm cho thương hiệu nước mắm Son — giới thiệu câu chuyện thương hiệu, dòng sản phẩm và hệ thống phân phối, kèm kêu gọi hành động để khách hàng liên hệ và đặt mua.',
      'p4.kicker': 'Nội bộ · Hệ thống nhân sự',
      'p4.text': 'Hệ thống nhân sự nội bộ của công ty, bao quát toàn bộ vòng đời nhân viên — hồ sơ nhân viên, chấm công, đăng ký nghỉ phép/ngày nghỉ, lên lịch làm việc và tính lương, tất cả trong một nơi.',

      'exp.label': 'Kinh nghiệm',
      'exp.title': 'Hành trình làm việc tập trung vào chất lượng sản phẩm, hiệu năng và độ ổn định.',
      'exp1.date': '2024 - Hiện tại',
      'exp1.role': 'Kỹ sư phần mềm',
      'exp1.text':
        'Xây dựng và vận hành hệ thống web nội bộ từ đầu đến cuối — UI, frontend, backend, database và triển khai — với Vue.js, Nuxt.js, Node.js và SQL Server, kết hợp công cụ AI để ship nhanh hơn.',
      'exp2.date': '2023 - 2024',
      'exp2.role': 'Kỹ sư phần mềm (Junior)',
      'exp2.text': 'Phát triển dashboard và công cụ nội bộ, tích hợp API, làm việc cả frontend lẫn backend với Vue.js và Node.js.',

      'contact.label': 'Liên hệ',
      'contact.title': 'Nếu bạn đang cần một developer làm việc nghiêm túc và giao tiếp rõ ràng, hãy để lại lời nhắn.',
      'contact.desc':
        'Tôi phản hồi nhanh về dự án freelance, cơ hội full-time hoặc collaboration cho sản phẩm web có tham vọng.',
      'contact.name': 'Họ tên',
      'contact.name.ph': 'Nguyễn Văn A',
      'contact.email': 'Email',
      'contact.email.ph': 'you@email.com',
      'contact.subject': 'Chủ đề',
      'contact.subject.ph': 'Tôi muốn trao đổi về...',
      'contact.message': 'Nội dung',
      'contact.message.ph': 'Mô tả ngắn về mục tiêu của bạn...',
      'contact.note': 'Form sẽ mở email client mặc định để gửi nhanh.',
      'contact.send': 'Gửi tin nhắn',
      'contact.social': 'Mạng xã hội',
      'contact.notes': 'Ghi chú nhanh',
      'contact.n1': '• Sẵn sàng nhận dự án web app, dashboard, portal và landing page.',
      'contact.n2': '• Ưu tiên code sạch, hiệu năng tốt và bàn giao có tài liệu.',
      'contact.n3': '• Giao tiếp thẳng, rõ scope, rõ timeline.',

      'footer.rights': 'Bảo lưu mọi quyền.',
      'footer.top': 'Lên đầu trang',
    },
  };

  const STORAGE_KEY = 'portfolio-lang';
  const toggle = document.getElementById('lang-toggle');

  // Áp dụng ngôn ngữ: cập nhật text + placeholder + thuộc tính lang + nhãn nút.
  function applyLang(lang) {
    const dict = I18N[lang] || I18N.en;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] != null) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
      const key = el.getAttribute('data-i18n-ph');
      if (dict[key] != null) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.documentElement.lang = lang;
    // Nút hiển thị ngôn ngữ mà người dùng SẼ chuyển sang khi bấm.
    if (toggle) {
      toggle.textContent = lang === 'en' ? 'VI' : 'EN';
    }

    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (error) {
      /* localStorage có thể bị chặn — bỏ qua, không ảnh hưởng chức năng */
    }
  }

  // Ngôn ngữ khởi đầu: lấy từ localStorage, mặc định Tiếng Anh ('en').
  let current = 'en';
  try {
    current = localStorage.getItem(STORAGE_KEY) || 'en';
  } catch (error) {
    current = 'en';
  }
  applyLang(current);

  // Bấm nút để đảo ngôn ngữ.
  toggle?.addEventListener('click', () => {
    current = document.documentElement.lang === 'en' ? 'vi' : 'en';
    applyLang(current);
  });
})();
