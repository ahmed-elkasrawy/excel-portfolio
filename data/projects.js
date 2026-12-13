/* تفاصيل إضافة مشروع أو صورة في guide-ar.html. استخدم أعمالًا مصرحًا بمشاركتها فقط. */
PORTFOLIO.categories = [
  { id: 'excel-reports', title: { ar: 'تقارير Excel', en: 'Excel Reports' } },
  { id: 'data-cleaning', title: { ar: 'تنظيف البيانات', en: 'Data Cleaning' } },
  { id: 'accounting', title: { ar: 'المحاسبة', en: 'Accounting' } },
  { id: 'customer-settlements', title: { ar: 'تصفيات العملاء', en: 'Customer Settlements' } },
  { id: 'transportation-custody', title: { ar: 'عهدة النقل', en: 'Transportation Custody' } },
  { id: 'cheques', title: { ar: 'الشيكات', en: 'Cheques' } },
];
PORTFOLIO.samples = [];

// هذه النماذج الأربعة من عناوين معرض الأعمال السابق. المعاينات رسوم مُعاد تصميمها بلا بيانات عملاء أو أرقام.
PORTFOLIO.projects = [
  {
    id: 'inventory-custody-ledger', category: 'transportation-custody', sample: true,
    title: { ar: 'سجل الجرد والعهد', en: 'Inventory & Custody Ledger' },
    description: { ar: 'سجل Excel لترتيب الأصناف ومتابعة العهدة حسب الموقع والحالة.', en: 'An Excel sample for organizing stock and tracking custody by location and condition.' },
    details: { ar: 'يوضح النموذج طريقة ترتيب سجلات الأصناف والعهدة حسب الموقع وحالة الصنف، لتسهيل الجرد والمراجعة. الصورة إعادة رسم لتخطيط التقرير، ولا تعرض بيانات فعلية.', en: 'The sample shows how to organize inventory and custody records by location and condition for easier review. The preview is a recreated layout, with no actual records.' },
    tools: ['Microsoft Excel'],
    file: 'assets/projects/Ahmed-Elkasrawy-Inventory-Ledger.pdf',
    images: [{ src: 'assets/projects/inventory.webp', alt: { ar: 'رسم لتخطيط سجل الجرد والعهد، بدون بيانات', en: 'Recreated layout of the inventory and custody ledger, with no data' } }],
  },
  {
    id: 'cheque-tracking', category: 'cheques', sample: true,
    title: { ar: 'متابعة الشيكات والاستحقاقات', en: 'Cheque Tracking & Due Dates' },
    description: { ar: 'متابعة مواعيد الاستحقاق وحالة الشيكات في سجل واحد.', en: 'An Excel sample for tracking cheque due dates and payment status in one place.' },
    details: { ar: 'يرتّب السجل الشيكات حسب الاستحقاق ويجمع حالاتها في مكان واحد للمراجعة. الصورة إعادة رسم لتخطيط التقرير، ولا تعرض بيانات فعلية.', en: 'The register organizes cheques by due date and keeps their status easy to review. The preview is a recreated layout, with no actual records.' },
    tools: ['Microsoft Excel'],
    file: 'assets/projects/Ahmed-Elkasrawy-Cheque-Tracking.pdf',
    images: [{ src: 'assets/projects/cheques.webp', alt: { ar: 'رسم لتخطيط متابعة الشيكات، بدون بيانات', en: 'Recreated layout of the cheque tracker, with no data' } }],
  },
  {
    id: 'invoicing-collections', category: 'customer-settlements', sample: true,
    title: { ar: 'الفواتير والتحصيلات', en: 'Invoicing & Collections' },
    description: { ar: 'تنظيم الفواتير والتحصيلات لتسهيل مراجعة أرصدة العملاء.', en: 'An Excel sample for organizing invoices and collections to review customer balances.' },
    details: { ar: 'يوضح النموذج طريقة ترتيب الفواتير والتحصيلات ومراجعة المتبقي. الصورة إعادة رسم لتخطيط التقرير، ولا تعرض بيانات فعلية.', en: 'The sample shows how to organize invoices and collections and review outstanding balances. The preview is a recreated layout, with no actual records.' },
    tools: ['Microsoft Excel'],
    file: 'assets/projects/Ahmed-Elkasrawy-Invoicing-Collections.pdf',
    images: [{ src: 'assets/projects/invoicing.webp', alt: { ar: 'رسم لتخطيط الفواتير والتحصيلات، بدون بيانات', en: 'Recreated layout of the invoicing and collections report, with no data' } }],
  },
  {
    id: 'monthly-expenses', category: 'excel-reports', sample: true,
    title: { ar: 'تقرير المصاريف الشهرية', en: 'Monthly Expenses Report' },
    description: { ar: 'تجميع سجلات المصروفات حسب البند والشهر لتسهيل المراجعة.', en: 'An Excel sample for grouping expense records by category and month.' },
    details: { ar: 'يعرض النموذج هيكلًا لتجميع بنود المصروفات ومراجعتها شهريًا. الصورة إعادة رسم لتخطيط التقرير، ولا تعرض بيانات فعلية.', en: 'The sample provides a structure for grouping expenses and reviewing them month by month. The preview is a recreated layout, with no actual records.' },
    tools: ['Microsoft Excel'],
    file: 'assets/projects/Ahmed-Elkasrawy-Monthly-Expenses.pdf',
    images: [{ src: 'assets/projects/expenses.webp', alt: { ar: 'رسم لتخطيط تقرير المصاريف، بدون بيانات', en: 'Recreated layout of the monthly expenses report, with no data' } }],
  },
];
