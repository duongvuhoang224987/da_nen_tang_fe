# Đi Chợ Tiện Lợi (Smart Grocery Assistant) 🛒

Ứng dụng di động giúp quản lý thực phẩm, lên kế hoạch ăn uống và mua sắm thông minh, được xây dựng bằng React Native và Expo.

## 🌟 Tính Năng Chính

### 1. 🏠 Màn Hình Chính (Home)
- **Kế hoạch ăn uống**: Lên thực đơn cho Sáng, Trưa, Tối theo ngày.
- **Quản lý thực phẩm**: Danh sách thực phẩm có sẵn, thêm mới/sửa/xóa thực phẩm.
    - Hỗ trợ chọn ảnh từ thư viện thiết bị.
    - Phân loại thực phẩm (Rau củ, Thịt, Hải sản, v.v.).
- **Công thức nấu ăn**: Quản lý kho công thức món ăn của riêng bạn.
    - Thêm công thức với nguyên liệu chi tiết.
    - Đính kèm hình ảnh món ăn.

### 2. 📝 Danh sách Mua sắm (Shopping List)
- Tạo nhiều danh sách mua sắm.
- Thêm món cần mua, số lượng.
- Đánh dấu đã mua.
- Phân công người mua & ngày cần mua.

### 3. ❄️ Quản lý Tủ lạnh (Fridge)
- Xem nhanh các thực phẩm đang có trong tủ lạnh.
- Theo dõi số lượng và trạng thái.

### 4. ⚙️ Quản Trị Hệ Thống (Admin)
- Truy cập qua icon ⚙️ ở Header màn hình Home.
- **Quản lý Phân loại**: Tùy chỉnh danh mục thực phẩm (Thêm/Sửa/Xóa tên và icon).
- **Quản lý Đơn vị**: Tùy chỉnh đơn vị đo lường (kg, gram, bó, hộp...).

## 🛠️ Cài Đặt & Chạy Dự Án

### Yêu cầu
- Node.js (LTS recommended)
- Thiết bị thật (có cài Expo Go) hoặc Máy ảo (Android/iOS)

### Cài đặt
1. Clone dự án (hoặc tải source code về).
2. Mở terminal tại thư mục gốc dự án.
3. Cài đặt các thư viện:
   ```bash
   npm install
   ```
   *Lưu ý: Nếu gặp lỗi quyền trên Windows PowerShell, hãy dùng Command Prompt (cmd) hoặc chạy với quyền Admin.*

4. Cài đặt thư viện chọn ảnh (nếu chưa có):
   ```bash
   npx expo install expo-image-picker
   ```

### Chạy ứng dụng
```bash
npx expo start
```
- Quét mã QR bằng ứng dụng **Expo Go** trên điện thoại.
- Hoặc bấm `a` để chạy trên máy ảo Android, `i` cho iOS simulator.

## 📁 Cấu Trúc Dự Án

```
DiChoTienLoi/
├── src/
│   ├── components/     # Các component tái sử dụng
│   ├── constants/      # Màu sắc, font chữ, cấu hình chung
│   ├── navigation/     # Cấu hình điều hướng (Stack, Tab)
│   ├── screens/        # Các màn hình chính (Home, Shop, Admin...)
│   └── services/       # Xử lý API/Mock data (foodApi, recipeApi...)
├── App.js              # Entry point
└── ...
```

## 🤝 Đóng Góp
Dự án đang trong giai đoạn phát triển. Mọi ý kiến đóng góp đều được hoan nghênh!

