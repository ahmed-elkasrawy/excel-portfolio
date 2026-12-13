/* الملف الرئيسي: البيانات الشخصية، النصوص، والخدمات */
var PORTFOLIO = window.PORTFOLIO || {};
PORTFOLIO.profile = {
  name: { ar: 'أحمد محمد القصراوي', en: 'Ahmed Mohamed Elkasrawy' },
  nameLines: { ar: ['أحمد محمد', 'القصراوي'], en: ['Ahmed Mohamed', 'Elkasrawy'] },
  shortName: { ar: 'أحمد القصراوي', en: 'Ahmed Elkasrawy' },
  initials: 'AE',
  role: { ar: 'متخصص إدخال بيانات | محاسب | متخصص Excel', en: 'Data Entry Specialist | Accountant | Excel Specialist' },
  tagline: { ar: 'أحوّل البيانات الخام إلى معلومات دقيقة ومنظمة وقابلة للاستخدام.', en: 'Turning Raw Data into Accurate, Organized & Actionable Information.' },
  about: {
    ar: 'أنا متخصص في إدخال البيانات ومحاسب مصري. أعمل يوميًا على Microsoft Excel في تصفيات حسابات العملاء، ومراجعة عهدة النقل والشيكات، وتنظيم البيانات المالية ومطابقتها.',
    en: 'I’m an Egyptian data entry specialist and accountant. I use Microsoft Excel daily to reconcile customer accounts, review transport custody records and cheques, and organize and verify financial data.'
  },
  approach: {
    ar: 'أنظّم البيانات، وأراجع الأرقام، وأربط الشيتات بالمعادلات والجداول المحورية لتسهيل المراجعة والمتابعة.',
    en: 'I clean data, check figures, and use formulas and Pivot Tables to make spreadsheets easier to review and maintain.'
  },
  photo: 'https://elkasrawyahmed0-del.github.io/excel-portfolio/ec87b12f-c6fa-487d-a938-3604a81b66a0.jpeg',
  portfolioFile: 'assets/projects/portfolio.pdf',
  services: [
    { icon: 'clean', title: { ar: 'تنظيف وتنسيق بيانات Excel', en: 'Excel Data Cleaning & Formatting' }, description: { ar: 'إزالة التكرارات وتوحيد تنسيق الأعمدة لتسهيل الفرز والمراجعة.', en: 'Remove duplicates and standardize columns for easier sorting and review.' } },
    { icon: 'entry', title: { ar: 'إدخال بيانات احترافي', en: 'Professional Data Entry' }, description: { ar: 'إدخال البيانات بسرعة ودقة ومراجعتها قبل التسليم.', en: 'Enter data quickly and accurately, then check it before delivery.' } },
    { icon: 'formula', title: { ar: 'معادلات ودوال Excel', en: 'Excel Formulas & Functions' }, description: { ar: 'كتابة المعادلات وربط الشيتات لتقليل الحساب اليدوي.', en: 'Build formulas and link worksheets to cut down on manual calculations.' } },
    { icon: 'report', title: { ar: 'الجداول المحورية والتقارير', en: 'Pivot Tables & Reports' }, description: { ar: 'تلخيص البيانات وإعداد تقارير واضحة وسهلة القراءة.', en: 'Summarize spreadsheet data in clear, readable reports.' } },
    { icon: 'match', title: { ar: 'تسوية حسابات العملاء', en: 'Customer Account Reconciliation' }, description: { ar: 'مطابقة الأرصدة مع التحصيلات وتحديد الفروق للمراجعة.', en: 'Match balances to payments and flag differences for review.' } },
    { icon: 'truck', title: { ar: 'إدارة عهدة النقل', en: 'Transportation Custody Management' }, description: { ar: 'تنظيم سجلات النقل وتتبع العهدة والمصروفات المرتبطة بها.', en: 'Organize transport records and track advances and related expenses.' } },
    { icon: 'cheque', title: { ar: 'تنظيم الشيكات ومتابعتها', en: 'Cheque Tracking & Organization' }, description: { ar: 'ترتيب الشيكات حسب تواريخ الاستحقاق وحالة كل شيك.', en: 'Track cheques by due date and status.' } },
    { icon: 'folder', title: { ar: 'تنظيم البيانات المالية', en: 'Financial Data Organization' }, description: { ar: 'تجميع السجلات المالية وتنسيقها في جداول يسهل تحديثها.', en: 'Consolidate financial records into spreadsheets that are easy to update.' } },
  ],
};
