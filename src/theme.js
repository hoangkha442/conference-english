// Primary: hành động chính. Secondary: nghe / nói. Accent: nhắc ôn.
// Các giá trị tương ứng được khai báo trong @theme ở index.css.
export const colors = {
  primary: '#277969', secondary: '#8370b4', accent: '#bd713b',
  success: '#36836a', warning: '#bd713b', danger: '#c45f65',
  page: '#f7f8fa', ink: '#263b37', muted: '#73817d', line: '#e9eeeb',
};
export const theme = {
  token: {
    colorPrimary: colors.primary, colorInfo: colors.primary,
    colorSuccess: colors.success, colorWarning: colors.warning, colorError: colors.danger,
    colorText: colors.ink, colorTextSecondary: colors.muted,
    colorBorder: '#e1e8e4', colorBorderSecondary: colors.line,
    colorBgLayout: colors.page, borderRadius: 12, borderRadiusLG: 20,
    controlHeight: 40, controlHeightLG: 48,
    fontFamily: '"Be Vietnam Pro", -apple-system, "Segoe UI", sans-serif',
    boxShadowTertiary: '0 4px 24px rgba(38, 59, 55, 0.035)',
  },
  components: {
    Button: { primaryShadow: '0 4px 12px #27796918', fontWeight: 500 },
    Card: { headerFontSize: 15, headerHeight: 60 },
    Collapse: { headerBg: '#ffffff', contentBg: '#ffffff' },
    Segmented: { trackBg: '#f1f4f2', itemSelectedBg: '#ffffff', itemSelectedColor: colors.primary },
    Table: { headerBg: '#f7f9f8', headerColor: '#73817d', rowHoverBg: '#f4f9f6' },
    Tabs: { inkBarColor: colors.primary, itemSelectedColor: colors.primary },
  },
};
