// Token antd — cùng giá trị với @theme trong index.css để antd và Tailwind khớp màu.
// primary: hành động · success: đã xong · warning: hôm nay / ngày kiểm tra · error: câu sai
export const theme = {
  token: {
    colorPrimary: '#1677ff',
    colorInfo: '#1677ff',
    colorSuccess: '#52c41a',
    colorWarning: '#fa8c16',
    colorError: '#ff4d4f',
    colorBgLayout: '#f5f7fa',
    borderRadius: 8,
    fontFamily: '"Be Vietnam Pro", -apple-system, "Segoe UI", Roboto, sans-serif',
  },
  components: {
    Layout: { headerBg: '#ffffff', headerHeight: 56, headerPadding: '0 16px', bodyBg: '#f5f7fa' },
    Collapse: { headerBg: '#ffffff', contentBg: '#ffffff' },
    Menu: { itemBg: 'transparent' },
    Card: { headerFontSize: 16 },
  },
};
