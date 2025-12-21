## ⛩ **README**

### **`Bai lam 😎`**
```
Bài làm trên 2 bảng Docgia va Sach của database QuanLyThuVien
```

### **`Dinh nghia file roter/api 🚜`**
```
👤 Quản lý User
Method	API	Quyền
GET	/users	          Admin
GET	/users/:id	      User hoặc Admin
POST	/users	        Admin
PUT	/users/:id	      Admin hoặc chính mình
DELETE	/users/:id	  Admin

📚 Quản lý Sách
Method	API	Quyền
GET	/sachs	            Xem tất cả(Admin, User)
GET	/sachs/:MASH	      Xem 1 sách(Admin, User)
POST	/sach	            Tạo mới (Admin, User)
PUT	/sach/:MASH	        Sửa (Admin)
DELETE	/sach/:MASH	    Xóa(Admin)

👥 Quản lý Độc Giả
Method	API	Quyền
GET	/docgias	          Xem tất cả(Admin, User)
GET	/docgias/:MADG	    Xem 1(Admin, User)
POST	/docgias	        Tạo mới (Admin, User)
PUT	/docgias/:MADG	    Sửa (Admin)
DELETE	/docgias/:MADG	Xóa(Admin)
```