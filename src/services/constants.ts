export const constant = {
  publicKey: `-----BEGIN PUBLIC KEY-----
  MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEArPKa1PZvH4zUnkzH8EEp
  GdmJTOvMLEGGrTHjX3jm5u4uZmjFSn+85zyPt+ZebFQR85l+2RbraM8u9B5X4g7x
  H0EcNuxi8OAV+CJSD5HHohbTFk7QuOtLKCEw9/YIR6542ZEbgIZSjn5ElBJNQK8g
  tr2hrUriuq56b75NiXO5v5mJbGeA7H8xXCQZ3fR09X+dmxtw8V9gN3nTqmXct7nt
  HOP92INeqGSmtjp0NVtB3p72DoOEPKiYKPzPX05H6gAeysj3N6f/ydQMYM4RPxVz
  GJSa6/c2vpDrRqv5ktGJ+SMcniTTqYLN3zNKOGE+EMFZtqHVQQhl5Da+eee1DfDZ
  ZpxwRBuqTBrsRPhvSKgXVA5GEgYJj+G0ZH26cB0hgWGqvq0tqGl44iPNyIYbAs2z
  ICYiIADT9a9HdxMS86Y1TjEsvglM4LZGv1nJ2yQxxRAT3/M1nZJr43AhE2mphexG
  gmtctI/WeWSeWwFL1Dl0eLD2bWu2ZcKUjqUAVCPmXdghPD99MslVeEVNV9IW/7+i
  P9XMtlWEn2yC3PdDHLoNg6hD7xxg/1NBHpM5a8H4au5hMMnUtKw9O26PpFGkYZTl
  FaRN9wgvA/zLiisuvAiCgCoj5QyNM4Th4yz/OAOshnSotMiI7sQGTSpM/A9zYfuc
  EJ5IbkA6v/y0QIOFqqSQMEMCAwEAAQ==
  -----END PUBLIC KEY-----`,

  en: {
    firstDayOfWeek: 0,
    dayNames: [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ],
    dayNamesShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    dayNamesMin: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
    monthNames: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
    monthNamesShort: [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ],
    today: 'Today',
    clear: 'Clear',
    dateFormat: 'mm/dd/yy',
    weekHeader: 'Wk',
  },
  ar: {
    firstDayOfWeek: 0,
    dayNames: [
      'الأحد',
      'الإثنين',
      'الثلاثاء',
      'الأربعاء',
      'الخميس',
      'الجمعة',
      'السبت',
    ],
    dayNamesShort: [
      'الأحد',
      'الإثنين',
      'الثلاثاء',
      'الأربعاء',
      'الخميس',
      'الجمعة',
      'السبت',
    ],
    dayNamesMin: [
      'الأحد',
      'الإثنين',
      'الثلاثاء',
      'الأربعاء',
      'الخميس',
      'الجمعة',
      'السبت',
    ],
    monthNames: [
      'يناير',
      'فبراير',
      'مارس',
      'إبريل',
      'مايو',
      'يونيو',
      'يوليو',
      'أغسطس',
      'سبتمبر',
      'أكتوبر',
      'نوفمبر',
      'ديسمبر',
    ],
    monthNamesShort: [
      'يناير',
      'فبراير',
      'مارس',
      'إبريل',
      'مايو',
      'يونيو',
      'يوليو',
      'أغسطس',
      'سبتمبر',
      'أكتوبر',
      'نوفمبر',
      'ديسمبر',
    ],
    today: 'اليوم',
    clear: 'خالي',
    dateFormat: 'mm/dd/yy',
    weekHeader: 'Wk',
  },
  AUTH: {
    LOGIN: 'auth/login',
    sendOTP: 'auth/send-otp',
    verifyOTP: 'auth/verify-otp',
    CHANGE_PASSWORD: 'auth/resetpassword',
    REVALIDATE_LOGIN: 'auth/reValidatelogin',
    ANTI_FORGERY_TOKEN: 'auth/token',
  },
  SERVICE: {
    POST_REQUEST: 'service/post',
    REPORT_REQUEST: 'service/render-report',
    PORTAL_REPORT_REQUEST: 'report/render',
    HOLDING_REPORT_REQUEST: 'report/holding-report',
    TNC_REQUEST: 'service/fund-tnc',
    SYS_CONFIG: 'service/system-config',
    FATCA_DECLARATION: 'report/fatca',
    POST_DOCUMENT_REQUEST: 'service/postDocument',
  },
  ELM: {
    REQUEST: 'elm/ashmore-request',
  },
};
