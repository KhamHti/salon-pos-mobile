export type TranslationKey =
  | 'app.loading'
  | 'tab.home'
  | 'tab.history'
  | 'tab.reports'
  | 'tab.settings'
  | 'home.title'
  | 'home.totalVouchers'
  | 'home.sales'
  | 'home.lowStock'
  | 'home.createVoucher'
  | 'home.invalidVoucherTitle'
  | 'home.invalidVoucherBody'
  | 'home.customerName'
  | 'home.serviceName'
  | 'home.amount'
  | 'home.note'
  | 'home.saveSuccessTitle'
  | 'home.saveSuccessBody'
  | 'common.back'
  | 'common.cancel'
  | 'common.save'
  | 'history.title'
  | 'history.searchPlaceholder'
  | 'history.empty'
  | 'reports.title'
  | 'reports.startDate'
  | 'reports.endDate'
  | 'reports.download'
  | 'reports.generating'
  | 'reports.missingDateTitle'
  | 'reports.missingDateBody'
  | 'reports.noDataTitle'
  | 'reports.noDataBody'
  | 'reports.shareTitle'
  | 'reports.exportedTitle'
  | 'reports.exportFailTitle'
  | 'reports.exportFailBody'
  | 'settings.title'
  | 'settings.theme'
  | 'settings.language'
  | 'settings.light'
  | 'settings.dark'
  | 'settings.english'
  | 'settings.myanmar'
  | 'settings.servicesTitle'
  | 'settings.servicesMeta'
  | 'settings.inventoryTitle'
  | 'settings.inventoryMeta'
  | 'settings.back'
  | 'settings.signOut'
  | 'login.title'
  | 'login.email'
  | 'login.password'
  | 'login.signIn'
  | 'login.invalidTitle'
  | 'login.invalidBody'
  | 'management.create'
  | 'management.created'
  | 'management.createFailTitle'
  | 'management.createFailBody'
  | 'services.title'
  | 'services.namePlaceholder'
  | 'services.pricePlaceholder'
  | 'services.add'
  | 'services.requiredTitle'
  | 'services.requiredBody'
  | 'services.invalidPriceTitle'
  | 'services.invalidPriceBody'
  | 'services.addFailTitle'
  | 'services.addFailBody'
  | 'inventory.title'
  | 'inventory.namePlaceholder'
  | 'inventory.qtyPlaceholder'
  | 'inventory.unitPlaceholder'
  | 'inventory.add'
  | 'inventory.invalidTitle'
  | 'inventory.invalidBody'
  | 'inventory.addFailTitle'
  | 'inventory.addFailBody';

export type Language = 'en' | 'my';

const en: Record<TranslationKey, string> = {
  'app.loading': 'Preparing local data...',
  'tab.home': 'Home',
  'tab.history': 'History',
  'tab.reports': 'Reports',
  'tab.settings': 'Settings',
  'home.title': 'Salon POS Dashboard',
  'home.totalVouchers': 'Total Vouchers',
  'home.sales': 'Sales',
  'home.lowStock': 'Low Stock Items',
  'home.createVoucher': 'Create Voucher',
  'home.invalidVoucherTitle': 'Invalid voucher',
  'home.invalidVoucherBody': 'Please enter customer, service, and valid amount.',
  'home.customerName': 'Customer name',
  'home.serviceName': 'Service (e.g. Hair Cut)',
  'home.amount': 'Amount',
  'home.note': 'Note (optional)',
  'home.saveSuccessTitle': 'Saved',
  'home.saveSuccessBody': 'Voucher created successfully.',
  'common.back': 'Back',
  'common.cancel': 'Cancel',
  'common.save': 'Save',
  'history.title': 'Voucher History',
  'history.searchPlaceholder': 'Search customer or service',
  'history.empty': 'No vouchers yet.',
  'reports.title': 'Reporting',
  'reports.startDate': 'Start Date (YYYY-MM-DD)',
  'reports.endDate': 'End Date (YYYY-MM-DD)',
  'reports.download': 'Download Excel Report',
  'reports.generating': 'Generating...',
  'reports.missingDateTitle': 'Missing dates',
  'reports.missingDateBody': 'Please provide start and end dates (YYYY-MM-DD).',
  'reports.noDataTitle': 'No data',
  'reports.noDataBody': 'No vouchers found for this date range.',
  'reports.shareTitle': 'Share Voucher Report',
  'reports.exportedTitle': 'Exported',
  'reports.exportFailTitle': 'Export failed',
  'reports.exportFailBody': 'Unable to create report file.',
  'settings.title': 'Settings',
  'settings.theme': 'Theme',
  'settings.language': 'Language',
  'settings.light': 'Light',
  'settings.dark': 'Dark',
  'settings.english': 'English',
  'settings.myanmar': 'Myanmar',
  'settings.servicesTitle': 'Service Management',
  'settings.servicesMeta': 'Manage services like Hair Cut, Wash, Piercing.',
  'settings.inventoryTitle': 'Inventory Management',
  'settings.inventoryMeta': 'Track stocks like Shampoo and Facial Cream.',
  'settings.back': 'Back to settings',
  'settings.signOut': 'Sign Out',
  'login.title': 'Login',
  'login.email': 'Email',
  'login.password': 'Password',
  'login.signIn': 'Sign In',
  'login.invalidTitle': 'Invalid login',
  'login.invalidBody': 'Please enter email and password.',
  'management.create': 'Create',
  'management.created': 'Created',
  'management.createFailTitle': 'Unable to create',
  'management.createFailBody': 'Item may already exist.',
  'services.title': 'Service Management',
  'services.namePlaceholder': 'Service name',
  'services.pricePlaceholder': 'Price',
  'services.add': 'Add Service',
  'services.requiredTitle': 'Required fields',
  'services.requiredBody': 'Please enter a service name and price.',
  'services.invalidPriceTitle': 'Invalid price',
  'services.invalidPriceBody': 'Price must be greater than zero.',
  'services.addFailTitle': 'Unable to add',
  'services.addFailBody': 'Service might already exist.',
  'inventory.title': 'Inventory Management',
  'inventory.namePlaceholder': 'Item name',
  'inventory.qtyPlaceholder': 'Quantity',
  'inventory.unitPlaceholder': 'Unit (bottle/jar)',
  'inventory.add': 'Add Item',
  'inventory.invalidTitle': 'Invalid input',
  'inventory.invalidBody': 'Please provide valid name, unit, and quantity.',
  'inventory.addFailTitle': 'Unable to add',
  'inventory.addFailBody': 'Inventory item might already exist.',
};

const my: Record<TranslationKey, string> = {
  'app.loading': 'Local data ကို ပြင်ဆင်နေသည်...',
  'tab.home': 'ပင်မ',
  'tab.history': 'ဘောက်ချာမှတ်တမ်း',
  'tab.reports': 'အစီရင်ခံစာ',
  'tab.settings': 'ဆက်တင်',
  'home.title': 'Salon POS Dashboard',
  'home.totalVouchers': 'ဘောက်ချာစုစုပေါင်း',
  'home.sales': 'ရောင်းအား',
  'home.lowStock': 'Stock နည်းသည့်ပစ္စည်း',
  'home.createVoucher': 'ဘောက်ချာဖန်တီးရန်',
  'home.invalidVoucherTitle': 'ဘောက်ချာအချက်အလက် မှားနေသည်',
  'home.invalidVoucherBody': 'Customer, service နဲ့ amount ကို မှန်ကန်စွာဖြည့်ပါ။',
  'home.customerName': 'Customer အမည်',
  'home.serviceName': 'Service (ဥပမာ: Hair Cut)',
  'home.amount': 'ပမာဏ',
  'home.note': 'မှတ်ချက် (optional)',
  'home.saveSuccessTitle': 'သိမ်းပြီးပါပြီ',
  'home.saveSuccessBody': 'ဘောက်ချာ ဖန်တီးပြီးပါပြီ။',
  'common.back': 'နောက်သို့',
  'common.cancel': 'မလုပ်တော့ပါ',
  'common.save': 'သိမ်းမည်',
  'history.title': 'ဘောက်ချာမှတ်တမ်း',
  'history.searchPlaceholder': 'Customer သို့ Service ဖြင့် ရှာပါ',
  'history.empty': 'ဘောက်ချာမရှိသေးပါ။',
  'reports.title': 'အစီရင်ခံစာ',
  'reports.startDate': 'စတင်ရက်စွဲ (YYYY-MM-DD)',
  'reports.endDate': 'ပြီးဆုံးရက်စွဲ (YYYY-MM-DD)',
  'reports.download': 'Excel Report ဒေါင်းလုတ်',
  'reports.generating': 'ဖိုင်ထုတ်နေသည်...',
  'reports.missingDateTitle': 'ရက်စွဲ မပြည့်စုံပါ',
  'reports.missingDateBody': 'Start date နှင့် end date ကို ဖြည့်ပါ (YYYY-MM-DD)।',
  'reports.noDataTitle': 'ဒေတာမရှိပါ',
  'reports.noDataBody': 'ဒီရက်အတွင်း voucher မရှိပါ။',
  'reports.shareTitle': 'Voucher Report မျှဝေရန်',
  'reports.exportedTitle': 'ထုတ်ပြီးပါပြီ',
  'reports.exportFailTitle': 'Export မအောင်မြင်ပါ',
  'reports.exportFailBody': 'Report ဖိုင်ထုတ်မရပါ။',
  'settings.title': 'ဆက်တင်',
  'settings.theme': 'အပြင်အဆင်',
  'settings.language': 'ဘာသာစကား',
  'settings.light': 'Light',
  'settings.dark': 'Dark',
  'settings.english': 'English',
  'settings.myanmar': 'မြန်မာ',
  'settings.servicesTitle': 'Service စီမံခန့်ခွဲမှု',
  'settings.servicesMeta': 'Hair Cut, Wash, Piercing စသော service များကို စီမံပါ။',
  'settings.inventoryTitle': 'Inventory စီမံခန့်ခွဲမှု',
  'settings.inventoryMeta': 'Shampoo, Facial Cream စသော stock များကို စောင့်ကြည့်ပါ။',
  'settings.back': 'ဆက်တင်သို့ ပြန်သွားမည်',
  'settings.signOut': 'ထွက်မည်',
  'login.title': 'အကောင့်ဝင်ရန်',
  'login.email': 'အီးမေးလ်',
  'login.password': 'စကားဝှက်',
  'login.signIn': 'ဝင်မည်',
  'login.invalidTitle': 'အကောင့်ဝင်မရပါ',
  'login.invalidBody': 'Email နှင့် password ဖြည့်ပါ။',
  'management.create': 'Create',
  'management.created': 'Created',
  'management.createFailTitle': 'မဖန်တီးနိုင်ပါ',
  'management.createFailBody': 'ရှိပြီးသား ဖြစ်နိုင်သည်။',
  'services.title': 'Service စီမံခန့်ခွဲမှု',
  'services.namePlaceholder': 'Service အမည်',
  'services.pricePlaceholder': 'ဈေးနှုန်း',
  'services.add': 'Service ထည့်မည်',
  'services.requiredTitle': 'လိုအပ်သည့်အချက်အလက်',
  'services.requiredBody': 'Service အမည်နှင့် ဈေးနှုန်းဖြည့်ပါ။',
  'services.invalidPriceTitle': 'ဈေးနှုန်း မှားနေသည်',
  'services.invalidPriceBody': 'ဈေးနှုန်းသည် 0 ထက်ကြီးရမည်။',
  'services.addFailTitle': 'ထည့်မရပါ',
  'services.addFailBody': 'Service ရှိပြီးသား ဖြစ်နိုင်သည်။',
  'inventory.title': 'Inventory စီမံခန့်ခွဲမှု',
  'inventory.namePlaceholder': 'ပစ္စည်းအမည်',
  'inventory.qtyPlaceholder': 'အရေအတွက်',
  'inventory.unitPlaceholder': 'ယူနစ် (bottle/jar)',
  'inventory.add': 'ပစ္စည်းထည့်မည်',
  'inventory.invalidTitle': 'Input မှားနေသည်',
  'inventory.invalidBody': 'အမည်, ယူနစ်, အရေအတွက်ကို မှန်ကန်စွာဖြည့်ပါ။',
  'inventory.addFailTitle': 'ထည့်မရပါ',
  'inventory.addFailBody': 'ပစ္စည်းရှိပြီးသား ဖြစ်နိုင်သည်။',
};

export const translations: Record<Language, Record<TranslationKey, string>> = {
  en,
  my,
};
