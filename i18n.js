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

      'nav.role': 'Full-stack Developer',
      'nav.about': 'About',
      'nav.skills': 'Skills',
      'nav.projects': 'Projects',
      'nav.experience': 'Experience',
      'nav.contact': 'Contact',
      'nav.menu': 'Menu',

      'hero.badge': 'Available for freelance & full-time',
      'hero.greeting': "Hi, I'm",
      'hero.desc':
        'A full-stack developer building modern, high-performance web products with great UX. I love clear systems, clean UI, and purposeful animation.',
      'hero.cta1': 'View My Work',
      'hero.cta2': 'Contact Me',
      'hero.stat1': 'Years building web apps & internal systems',
      'hero.stat2': 'Commercial projects, landing pages & dashboards',
      'hero.stat3': 'Commitment to optimization, clean code & on-time delivery',

      'panel.focus.label': 'Current Focus',
      'panel.focus.title': 'Scalable digital products',
      'panel.stack.label': 'Stack',
      'panel.stack.value': 'Frontend, API, Database',
      'panel.stack.desc': 'Modular UI, clear backend, secure data.',
      'panel.flow.label': 'Workflow',
      'panel.flow.value': 'Figma to production',
      'panel.flow.desc': 'From prototype to real-world deployment.',
      'panel.code.label': 'Code Style',
      'panel.code.value': 'Readable / Maintainable',

      'about.label': 'About Me',
      'about.title': 'I turn complex requirements into simple, smooth, reliable experiences.',
      'about.p1':
        "I'm a full-stack developer focused on web applications using .NET, C#, JavaScript, React and SQL Server. My strength is combining product thinking with engineering to build well-structured, scalable and maintainable systems.",
      'about.p2':
        'Outside of work, I study frontend architecture, rendering optimization, dev workflow automation and modern UI patterns.',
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
      'p1.kicker': 'Internal Dashboard',
      'p1.text': 'Internal data admin dashboard with realtime charts, role-based access and a reporting module.',
      'p2.kicker': 'Customer Portal',
      'p2.text': 'Customer self-service portal with secure login, document downloads and request status tracking.',
      'p3.kicker': 'Marketing Site',
      'p3.text': 'High-converting landing page optimized for load speed with smooth scroll-based animation.',

      'exp.label': 'Experience',
      'exp.title': 'A career focused on product quality, performance and stability.',
      'exp1.date': '2024 - Present',
      'exp1.role': 'Senior Full-stack Developer',
      'exp1.text':
        'Led internal web app development, optimized the release workflow, standardized components and reduced business processing time.',
      'exp2.date': '2022 - 2024',
      'exp2.role': 'Full-stack Developer',
      'exp2.text': 'Built dashboards, customer portals and admin systems with .NET, React, SQL Server, IIS and Docker.',
      'exp3.date': '2020 - 2022',
      'exp3.role': 'Software Engineer',
      'exp3.text': 'Focused on backend foundations, API integration, database design and web product development.',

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

      'nav.role': 'Lập trình viên Full-stack',
      'nav.about': 'Giới thiệu',
      'nav.skills': 'Kỹ năng',
      'nav.projects': 'Dự án',
      'nav.experience': 'Kinh nghiệm',
      'nav.contact': 'Liên hệ',
      'nav.menu': 'Menu',

      'hero.badge': 'Đang nhận freelance & full-time',
      'hero.greeting': 'Xin chào, tôi là',
      'hero.desc':
        'Full-stack Developer xây dựng sản phẩm web hiện đại, tối ưu hiệu năng và trải nghiệm người dùng. Tôi thích những hệ thống rõ ràng, UI tinh gọn và animation có mục đích.',
      'hero.cta1': 'Xem dự án',
      'hero.cta2': 'Liên hệ',
      'hero.stat1': 'Năm kinh nghiệm với web app & hệ thống nội bộ',
      'hero.stat2': 'Dự án thương mại, landing page và dashboard',
      'hero.stat3': 'Tinh thần tối ưu, clean code và bàn giao đúng hẹn',

      'panel.focus.label': 'Trọng tâm hiện tại',
      'panel.focus.title': 'Sản phẩm số dễ mở rộng',
      'panel.stack.label': 'Công nghệ',
      'panel.stack.value': 'Frontend, API, Database',
      'panel.stack.desc': 'UI modular, backend rõ ràng, dữ liệu an toàn.',
      'panel.flow.label': 'Quy trình',
      'panel.flow.value': 'Từ Figma đến production',
      'panel.flow.desc': 'Từ prototype đến triển khai thực tế.',
      'panel.code.label': 'Phong cách code',
      'panel.code.value': 'Dễ đọc / Dễ bảo trì',

      'about.label': 'Về tôi',
      'about.title': 'Tôi thích biến yêu cầu phức tạp thành trải nghiệm đơn giản, mượt và đáng tin cậy.',
      'about.p1':
        'Tôi là một full-stack developer tập trung vào các ứng dụng web sử dụng .NET, C#, JavaScript, React và SQL Server. Điểm mạnh của tôi là kết hợp tư duy sản phẩm với kỹ thuật để xây hệ thống có cấu trúc tốt, dễ mở rộng và dễ bảo trì.',
      'about.p2':
        'Ngoài công việc, tôi thường nghiên cứu kiến trúc frontend, tối ưu rendering, tự động hóa quy trình dev và các pattern UI hiện đại.',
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
      'p1.kicker': 'Dashboard nội bộ',
      'p1.text': 'Dashboard quản trị dữ liệu nội bộ với biểu đồ realtime, phân quyền theo vai trò và module báo cáo.',
      'p2.kicker': 'Cổng khách hàng',
      'p2.text': 'Cổng tự phục vụ cho khách hàng với đăng nhập bảo mật, tải tài liệu và theo dõi trạng thái yêu cầu.',
      'p3.kicker': 'Trang marketing',
      'p3.text': 'Landing page chuyển đổi cao, tối ưu tốc độ tải và animation nhịp nhàng theo scroll.',

      'exp.label': 'Kinh nghiệm',
      'exp.title': 'Hành trình làm việc tập trung vào chất lượng sản phẩm, hiệu năng và độ ổn định.',
      'exp1.date': '2024 - Hiện tại',
      'exp1.role': 'Senior Full-stack Developer',
      'exp1.text':
        'Dẫn dắt phát triển web app nội bộ, tối ưu quy trình release, chuẩn hóa component và giảm thời gian xử lý nghiệp vụ.',
      'exp2.date': '2022 - 2024',
      'exp2.role': 'Full-stack Developer',
      'exp2.text': 'Xây dựng dashboard, portal khách hàng và hệ thống quản trị với .NET, React, SQL Server, IIS và Docker.',
      'exp3.date': '2020 - 2022',
      'exp3.role': 'Software Engineer',
      'exp3.text': 'Tập trung nền tảng backend, tích hợp API, thiết kế cơ sở dữ liệu và phát triển sản phẩm web.',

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
