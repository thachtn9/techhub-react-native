# Dashboard Material Design 3 & Dark Mode Upgrade

## 1. Mục tiêu
Nâng cấp giao diện của ứng dụng React Native thành phong cách hiện đại hơn sử dụng Material Design 3 (MD3) thông qua thư viện `react-native-paper`, đồng thời hỗ trợ chế độ Dark Mode tự động theo hệ thống.

## 2. Các thay đổi chính

### 2.1. Kiến trúc Theme (Cơ sở hạ tầng)
- File thay đổi: `App.js`
- Chi tiết:
  - Sử dụng hook `useColorScheme` của React Native để phát hiện chế độ sáng/tối của hệ thống.
  - Cấu hình `PaperProvider` với `MD3LightTheme` hoặc `MD3DarkTheme` tương ứng.
  - Tùy chỉnh màu chủ đạo (Primary Color) thành tông màu Xanh dương đậm (Indigo) cho phù hợp với ứng dụng quản trị.
  - Bọc ứng dụng trong `ThemeProvider` (React Navigation) và `PaperProvider` để đồng bộ theme giữa 2 thư viện.

### 2.2. Màn hình Dashboard (Giao diện)
- File thay đổi: `src/screens/DashboardScreen.js`
- Chi tiết:
  - Bổ sung biểu tượng `MaterialCommunityIcons` cho các thẻ (Cards).
  - Sử dụng màu nền background từ `useTheme()` của Paper.
  - Trình bày thông số với phông chữ (typography) lớn, in đậm và rõ ràng.
  - Loader (`ActivityIndicator`) sử dụng màu chính (Primary) của theme.
  - Dàn trang linh hoạt (flexbox) để các khối thông tin hiển thị cân đối.

## 3. Rủi ro & Kiểm thử
- Đảm bảo sự đồng bộ giữa Theme của React Navigation và React Native Paper.
- Đảm bảo màu chữ hiển thị rõ trên nền tối ở chế độ Dark Mode.
