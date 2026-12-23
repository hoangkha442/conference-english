// Primary: hành động chính. Secondary: nghe / nói. Warning: cần chú ý. Error: lỗi.
// Các giá trị tương ứng được khai báo trong @theme ở index.css.
export const colors = {
  primary: '#2457d6', secondary: '#087a70', accent: '#c76a05',
  success: '#15803d', warning: '#c76a05', danger: '#dc2626',
  page: '#f3f5f8', ink: '#172b4d', muted: '#52627a', line: '#dfe5ee',
};
export const theme = {
  token: {
    colorPrimary: colors.primary, colorInfo: colors.primary,
    colorSuccess: colors.success, colorWarning: colors.warning, colorError: colors.danger,
    colorText: colors.ink, colorTextSecondary: colors.muted,
    colorBorder: '#cbd5e1', colorBorderSecondary: colors.line,
    colorBgLayout: colors.page, borderRadius: 12, borderRadiusLG: 20,
    controlHeight: 40, controlHeightLG: 48,
    fontFamily: '"Be Vietnam Pro", -apple-system, "Segoe UI", sans-serif',
    boxShadowTertiary: '0 3px 16px rgba(23, 43, 77, 0.045)',
  },
  components: {
    Button: { primaryShadow: '0 3px 10px #2457d61f', fontWeight: 600 },
    Card: { headerFontSize: 15, headerHeight: 60 },
    Collapse: { headerBg: '#ffffff', contentBg: '#ffffff' },
    Segmented: { trackBg: '#edf1f7', itemSelectedBg: '#ffffff', itemSelectedColor: colors.primary },
    Table: { headerBg: '#f5f7fb', headerColor: colors.muted, rowHoverBg: '#f0f5ff' },
    Tabs: { inkBarColor: colors.primary, itemSelectedColor: colors.primary },
  },
};
