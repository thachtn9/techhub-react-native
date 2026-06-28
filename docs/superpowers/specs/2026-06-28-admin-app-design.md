# TechHub Admin App - React Native Design Spec

## 1. Mục tiêu dự án
Xây dựng một ứng dụng quản trị (Admin Dashboard) trên nền tảng di động (iOS/Android) sử dụng React Native nhằm thay thế/bổ sung cho trang Admin trên web (techhub-extension). Ứng dụng sẽ tái sử dụng lại cơ sở dữ liệu Supabase hiện tại để hiển thị và quản lý các dữ liệu cốt lõi: Thống kê tổng quan, Bài viết, Người dùng và Xếp hạng OXY.

## 2. Kiến trúc & Công nghệ
- **Framework**: Expo (React Native).
- **Ngôn ngữ**: TypeScript / JavaScript (ES6+).
- **UI Library**: React Native Paper (dựa trên Material Design, cung cấp sẵn các component chuẩn mực như Card, DataTable, Drawer, Appbar, ...).
- **Navigation**: React Navigation (sử dụng Drawer Navigation - Menu trượt ngang để tối ưu hóa không gian cho ứng dụng dạng Admin).
- **Backend/Database**: `@supabase/supabase-js` kết nối trực tiếp với backend Supabase có sẵn.
- **Icon**: Sử dụng thư viện icon đi kèm với Expo và React Native Paper (vd: MaterialCommunityIcons).

## 3. Cấu trúc thư mục (Folder Structure)
```
techhub-react-native/
├── src/
│   ├── components/      # Các component dùng chung (Loading, ErrorState, EmptyState, DataTableWrapper...)
│   ├── navigation/      # Cấu hình AppNavigator và DrawerNavigation
│   ├── screens/         # Chứa các màn hình hiển thị
│   │   ├── DashboardScreen.js  # Thống kê tổng quan và Top 10
│   │   ├── PostsScreen.js      # Quản lý bài viết và lọc
│   │   ├── UsersScreen.js      # Quản lý user và phân quyền
│   │   └── OxyScreen.js        # Thống kê xếp hạng OXY
│   ├── services/        # Logic kết nối API (supabase.js)
│   └── utils/           # Helper functions (formatDate, formatNumber,...)
├── App.js               # Entry point
└── app.json             # Cấu hình Expo project
```

## 4. Thiết kế Chi tiết các màn hình (Screens)

### 4.1. Layout Chung
- **Appbar (Header)**: Có nút Hamburger menu (≡) ở góc trái để mở Drawer. Chứa tiêu đề của màn hình hiện tại (ví dụ: "Thống kê tổng quan").
- **Drawer (Sidebar)**: Liệt kê 4 chức năng chính với các icon tương ứng (Chart, Document, Users, Diamond).

### 4.2. DashboardScreen (Thống kê)
- **Mục đích**: Xem các số liệu tổng quan về hoạt động trên hệ thống.
- **Giao diện**:
  - Dạng Grid 2 cột chứa 4 `Card` hiển thị:
    - Tổng số người dùng.
    - Tổng bài viết.
    - Tổng tương tác (All time).
    - Tương tác (Hôm nay).
  - Phía dưới chứa một danh sách (`FlatList` hoặc `DataTable`) hiển thị Top 10 thành viên tích cực nhất (Gồm: Tên, Số bài, Số tương tác).
- **Data flow**: Gọi các aggregate queries từ Supabase để lấy tổng (count).

### 4.3. PostsScreen (Quản lý bài viết)
- **Mục đích**: Theo dõi danh sách bài viết được đồng bộ, sắp xếp và lọc.
- **Giao diện**:
  - `Searchbar` (React Native Paper) để tìm kiếm theo tiêu đề bài viết.
  - Sử dụng `DataTable` (có khả năng vuốt ngang - ScrollView ngang nếu thông tin quá nhiều) hiển thị: Tiêu đề, Tác giả, Feed, Vote, CMT, Trạng thái (Open/Close).
  - Component phân trang ở cuối bảng (Pagination).
- **Data flow**: Query bảng posts, kết hợp logic filter theo tác giả và search text.

### 4.4. UsersScreen (Quản lý người dùng)
- **Mục đích**: Quản lý danh sách thành viên, cập nhật quyền hạn.
- **Giao diện**:
  - `Searchbar` tìm theo Tên / Username.
  - Bảng danh sách: Tên, Bài viết, Bài chờ duyệt, Tương tác hôm nay.
  - Cột thao tác hiển thị các `Switch` toggle (Bật/tắt quyền admin, trạng thái ẩn).
- **Data flow**: Query bảng users, gọi API cập nhật khi trigger Switch.

### 4.5. OxyScreen (Thống kê OXY)
- **Mục đích**: Xem bảng xếp hạng điểm OXY (điểm thưởng) theo Quý và Năm.
- **Giao diện**:
  - Có các component Modal Dropdown hoặc Picker để chọn **Năm** và **Quý**.
  - Một danh sách (FlatList/DataTable) hiển thị Hạng (1,2,3...), Người dùng, Đơn vị (Phòng ban), và Điểm OXY.
- **Data flow**: Gọi hàm RPC (nếu có trên Supabase) hoặc query join tương ứng để tính tổng điểm theo thời gian lọc.

## 5. Xử lý Trạng thái & Lỗi (Error Handling)
- **Loading State**: Mỗi screen sẽ có state `isLoading`. Nếu `true`, hiển thị `ActivityIndicator` căn giữa màn hình.
- **Error State**: Nếu fetch lỗi, hiển thị text báo lỗi và một nút "Thử lại" (Retry).
- **Empty State**: Nếu bảng không có dữ liệu (ví dụ chọn Quý không có điểm OXY), hiển thị thông báo "Không có dữ liệu".
- Mạng: Do là app di động, cần bắt lỗi kết nối mạng chập chờn khi gọi Supabase và thông báo qua `Snackbar`.

## 6. Các bước triển khai tiếp theo
1. Dùng `npx create-expo-app` để khởi tạo template chuẩn.
2. Cài đặt các thư viện: `react-native-paper`, `@react-navigation/native`, `@react-navigation/drawer`, `@supabase/supabase-js`.
3. Xây dựng Layout (Navigation & Appbar).
4. Thiết lập kết nối Supabase và chuyển đổi code từ `admin.js` cũ sang React Native services.
5. Code giao diện chi tiết cho từng màn hình.
6. Kết nối dữ liệu vào giao diện và xử lý phân trang/tìm kiếm.
