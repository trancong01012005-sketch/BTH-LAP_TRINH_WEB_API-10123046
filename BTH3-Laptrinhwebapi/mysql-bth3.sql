-- Co so du lieu bai 1
CREATE DATABASE QLBANHANG;
use	QLBANHANG;

CREATE TABLE LoaiHang (
    MaLoai INT PRIMARY KEY,
    TenLoai VARCHAR(50),
    MoTa VARCHAR(100)
);
CREATE TABLE HangHoa (
    MaHang INT PRIMARY KEY,
    MaLoai INT,
    TenHang VARCHAR(100),
    SoLuong INT,
    SoLuongCon INT,
    FOREIGN KEY (MaLoai) REFERENCES LoaiHang(MaLoai)
);
CREATE TABLE GiaBan (
    MaGB INT PRIMARY KEY,
    MaHang INT,
    Gia DECIMAL(12,2),
    DVTinh VARCHAR(20),
    NgayBD DATE,
    NgayKT DATE,
    FOREIGN KEY (MaHang) REFERENCES HangHoa(MaHang)
);

INSERT INTO LoaiHang VALUES
(1, 'Đồ uống', 'Các loại nước giải khát'),
(2, 'Bánh kẹo', 'Bánh snack, kẹo ngọt'),
(3, 'Gia vị', 'Các loại gia vị nấu ăn'),
(4, 'Mỹ phẩm', 'Sản phẩm chăm sóc cá nhân'),
(5, 'Dụng cụ học tập', 'Dụng cụ dùng trong học tập');
INSERT INTO HangHoa VALUES
(101, 1, 'Coca Cola lon', 200, 150),
(102, 2, 'Snack khoai tây', 120, 100),
(103, 3, 'Nước mắm 500ml', 80, 60),
(104, 4, 'Sữa rửa mặt', 60, 40),
(105, 5, 'Bút bi Thiên Long', 500, 480);
INSERT INTO GiaBan VALUES
(1, 101, 10000, 'Lon', '2025-01-01', '2025-12-31'),
(2, 102, 15000, 'Gói', '2025-01-01', '2025-06-30'),
(3, 103, 30000, 'Chai', '2025-02-01', '2025-12-31'),
(4, 104, 55000, 'Tuýp', '2025-03-01', '2025-12-31'),
(5, 105, 5000, 'Cây', '2025-01-15', '2025-12-30');

-- Cơ sở dữ liệu bài 2.1
CREATE DATABASE QLSinhVien1;
USE QLSinhVien1;

CREATE TABLE SinhVien (
    MASV NVARCHAR(10) PRIMARY KEY,
    HOTEN NVARCHAR(100)
);

CREATE TABLE LopHoc (
    KYHIEU NVARCHAR(10) PRIMARY KEY,
    TENMONHOC NVARCHAR(100),
    THOIGIAN NVARCHAR(50)
);

CREATE TABLE GiaoVien (
    MAGV NVARCHAR(10) PRIMARY KEY,
    TENGV NVARCHAR(100)
);
INSERT INTO SinhVien VALUES
('SV01', 'Nguyễn Văn Anh'),
('SV02', 'Trần Thị Bình'),
('SV03', 'Lê Văn Cường');
INSERT INTO LopHoc VALUES
('LH01', 'Cơ sở dữ liệu', 'Thứ 2 7h-9h'),
('LH02', 'Lập trình C', 'Thứ 3 9h-11h'),
('LH03', 'Mạng máy tính', 'Thứ 5 13h-15h');
INSERT INTO GiaoVien VALUES
('GV01', 'Thầy Nguyễn Văn Hùng'),
('GV02', 'Cô Lê Thị Mai'),
('GV03', 'Thầy Phạm Quốc Bảo');

-- Cơ sở dữ liệu bài 2.2
CREATE DATABASE QLSinhVien2;
USE QLSinhVien2;

CREATE TABLE SinhVien (
    MaSV NVARCHAR(10) PRIMARY KEY,
    Ten_SV NVARCHAR(100),
    Gioi_tinh NVARCHAR(5),
    Dia_chi NVARCHAR(200),
    Ngay_sinh DATE
);

CREATE TABLE MonHoc (
    MaMH NVARCHAR(10) PRIMARY KEY,
    Ten_mon NVARCHAR(100),
    Chuyen_nganh NVARCHAR(100),
    So_hoc_trinh INT
);

CREATE TABLE GiaoVien (
    MaGV NVARCHAR(10) PRIMARY KEY,
    Ten_GV NVARCHAR(100),
    Chuyen_nganh NVARCHAR(100),
    Dia_chi NVARCHAR(200),
    Dien_thoai NVARCHAR(15)
);

CREATE TABLE GV_DAY (
    MaGV NVARCHAR(10),
    MaMH NVARCHAR(10),
    PRIMARY KEY (MaGV, MaMH),
    FOREIGN KEY (MaGV) REFERENCES GiaoVien(MaGV),
    FOREIGN KEY (MaMH) REFERENCES MonHoc(MaMH)
);

CREATE TABLE BangDiem (
    MaSV NVARCHAR(10),
    Ma_mon NVARCHAR(10),
    Diem FLOAT,
    PRIMARY KEY (MaSV, Ma_mon),
    FOREIGN KEY (MaSV) REFERENCES SinhVien(MaSV),
    FOREIGN KEY (Ma_mon) REFERENCES MonHoc(MaMH)
);

INSERT INTO SinhVien VALUES
(N'SV01', N'Nguyễn Văn A', N'Nam', N'Hà Nội', '2003-05-10'),
(N'SV02', N'Trần Thị B', N'Nữ', N'Hải Phòng', '2004-03-22'),
(N'SV03', N'Lê Văn C', N'Nam', N'Đà Nẵng', '2003-11-15');

INSERT INTO MonHoc VALUES
(N'MH01', N'Cơ sở dữ liệu', N'CNTT', 3),
(N'MH02', N'Lập trình Java', N'CNTT', 4),
(N'MH03', N'Toán rời rạc', N'Khoa học máy tính', 3);
INSERT INTO GiaoVien VALUES
(N'GV01', N'Thầy Nguyễn Văn Hùng', N'CNTT', N'Hà Nội', N'0912345678'),
(N'GV02', N'Cô Lê Thị Mai', N'CNTT', N'Hải Phòng', N'0987654321'),
(N'GV03', N'Thầy Phạm Quốc Bảo', N'Khoa học máy tính', N'Đà Nẵng', N'0905123123');
INSERT INTO GV_DAY VALUES
(N'GV01', N'MH01'),
(N'GV02', N'MH02'),
(N'GV03', N'MH03');
INSERT INTO BangDiem VALUES
(N'SV01', N'MH01', 8.5),
(N'SV01', N'MH02', 7.0),
(N'SV02', N'MH01', 9.0),
(N'SV03', N'MH03', 6.5);

-- Cơ sở dữ liệu bài 2.3
CREATE DATABASE QuanLyNhanVien;
USE QuanLyNhanVien;
-- Bảng Phòng ban
CREATE TABLE Phongban (
    MAPB NVARCHAR(10) PRIMARY KEY,
    TENPB NVARCHAR(100)
);
-- Bảng Nhân viên
CREATE TABLE Nhanvien (
    MANV NVARCHAR(10) PRIMARY KEY,
    HOTEN NVARCHAR(100),
    NGAYSINH DATE,
    PHAI NVARCHAR(5),
    DIACHI NVARCHAR(200),
    MAPB NVARCHAR(10),
    FOREIGN KEY (MAPB) REFERENCES Phongban(MAPB)
);
-- Bảng Công trình
CREATE TABLE Congtrinh (
    MACT NVARCHAR(10) PRIMARY KEY,
    TENCT NVARCHAR(200),
    DIADIEM NVARCHAR(200),
    NGAYCAPGP DATE,
    NGAYKC DATE
);
-- Bảng Công
CREATE TABLE Cong (
    MACT NVARCHAR(10),
    MANV NVARCHAR(10),
    SLNGAYCONG INT,
    PRIMARY KEY (MACT, MANV),
    FOREIGN KEY (MACT) REFERENCES Congtrinh(MACT),
    FOREIGN KEY (MANV) REFERENCES Nhanvien(MANV)
);

INSERT INTO Phongban VALUES
(N'PB01', N'Hành chính'),
(N'PB02', N'Kế toán'),
(N'PB03', N'Kỹ thuật');
INSERT INTO Nhanvien VALUES
(N'NV01', N'Nguyễn Văn A', '1990-05-10', N'Nam', N'Hà Nội', N'PB01'),
(N'NV02', N'Trần Thị B', '1992-08-21', N'Nữ', N'Hải Phòng', N'PB02'),
(N'NV03', N'Lê Văn C', '1989-12-02', N'Nam', N'Đà Nẵng', N'PB03');
INSERT INTO Congtrinh VALUES
(N'CT01', N'Xây dựng nhà A', N'Hà Nội', '2022-01-15', '2022-03-01'),
(N'CT02', N'Sửa chữa đường B', N'Hải Phòng', '2021-09-20', '2021-10-01'),
(N'CT03', N'Làm cầu C', N'Đà Nẵng', '2023-02-05', '2023-03-10');
INSERT INTO Cong VALUES
(N'CT01', N'NV01', 20),
(N'CT01', N'NV02', 15),
(N'CT02', N'NV02', 18),
(N'CT03', N'NV03', 22);

-- Cơ sở dữ liệu bài 2.4
CREATE DATABASE QuanLyThuVien;
USE QuanLyThuVien;

-- Bảng Độc giả
CREATE TABLE Docgia (
    MADG NVARCHAR(10) PRIMARY KEY,
    HOTEN NVARCHAR(100),
    NGAYSINH DATE,
    DIACHI NVARCHAR(200),
    NGHENGHIEP NVARCHAR(100)
);
-- Bảng Sách
CREATE TABLE Sach (
    MASH NVARCHAR(10) PRIMARY KEY,
    TENSACH NVARCHAR(200),
    TACGIA NVARCHAR(100),
    NHAXB NVARCHAR(100),
    NAMXB INT
);
-- Bảng Đầu sách
CREATE TABLE Dausach (
    MADAUSACH NVARCHAR(10) PRIMARY KEY,
    BAN NVARCHAR(50),
    TAP NVARCHAR(50),
    MASH NVARCHAR(10),
    FOREIGN KEY (MASH) REFERENCES Sach(MASH)
);
-- Phiếu mượn
CREATE TABLE Phieumuon (
    SOPM NVARCHAR(10) PRIMARY KEY,
    NGAYMUON DATE,
    MADG NVARCHAR(10),
    FOREIGN KEY (MADG) REFERENCES Docgia(MADG)
);
-- Chi tiết mượn
CREATE TABLE Chitietmuon (
    SOPM NVARCHAR(10),
    MADAUSACH NVARCHAR(10),
    NGAYTRA DATE,
    PRIMARY KEY (SOPM, MADAUSACH),
    FOREIGN KEY (SOPM) REFERENCES Phieumuon(SOPM),
    FOREIGN KEY (MADAUSACH) REFERENCES Dausach(MADAUSACH)
);
INSERT INTO Docgia VALUES
(N'DG01', N'Nguyễn Văn A', '2000-05-15', N'Hà Nội', N'Sinh viên'),
(N'DG02', N'Trần Thị B', '1999-11-20', N'Hải Phòng', N'Giáo viên'),
(N'DG03', N'Lê Minh C', '2001-03-02', N'Đà Nẵng', N'Kỹ sư');
INSERT INTO Sach VALUES
(N'SH01', N'Lập trình C từ cơ bản đến nâng cao', N'Nguyễn Trung', N'NXB Giáo Dục', 2018),
(N'SH02', N'Cơ sở dữ liệu', N'Trần Hùng', N'NXB Thống Kê', 2020),
(N'SH03', N'Trí tuệ nhân tạo', N'Phạm Minh', N'NXB Khoa Học', 2021);
INSERT INTO Dausach VALUES
(N'DS01', N'Bản 1', N'Tập 1', N'SH01'),
(N'DS02', N'Bản 1', N'Tập 1', N'SH02'),
(N'DS03', N'Bản 1', N'Tập 1', N'SH03');
INSERT INTO Phieumuon VALUES
(N'PM01', '2025-01-10', N'DG01'),
(N'PM02', '2025-01-15', N'DG02');
INSERT INTO Chitietmuon VALUES
(N'PM01', N'DS01', '2025-01-20'),
(N'PM01', N'DS02', '2025-01-25'),
(N'PM02', N'DS03', '2025-01-28');

-- Cở sở dữ liệu bài 2.5
CREATE DATABASE QL_NHANVIEN;
USE QL_NHANVIEN;

CREATE TABLE DONVI (
    MasoDV NVARCHAR(10) PRIMARY KEY,
    TenDV NVARCHAR(100),
    MasoNQL NVARCHAR(10),
    Ngaybatdau DATE
);
CREATE TABLE DUAN (
    MaDA NVARCHAR(10) PRIMARY KEY,
    TenDA NVARCHAR(100),
    DiaDiemDA NVARCHAR(200),
    MasoDV NVARCHAR(10),
    FOREIGN KEY (MasoDV) REFERENCES DONVI(MasoDV)
);
CREATE TABLE DONVI_DIADIEM (
    MasoDV NVARCHAR(10),
    DiaiemDV NVARCHAR(200),
    PRIMARY KEY (MasoDV, DiaiemDV),
    FOREIGN KEY (MasoDV) REFERENCES DONVI(MasoDV)
);
CREATE TABLE NHANVIEN (
    MasoNV NVARCHAR(10) PRIMARY KEY,
    Hodem NVARCHAR(50),
    Ten NVARCHAR(50),
    Ngaysinh DATE,
    DiaChi NVARCHAR(200),
    Luong FLOAT,
    Gioitinh NVARCHAR(5),
    MasoNGS NVARCHAR(10),  
    MasoDV NVARCHAR(10),  
    FOREIGN KEY (MasoNGS) REFERENCES NHANVIEN(MasoNV),
    FOREIGN KEY (MasoDV) REFERENCES DONVI(MasoDV)
);
CREATE TABLE PHUTHUOC (
    MasoNV NVARCHAR(10),
    Tencon NVARCHAR(50),
    Gioitinh NVARCHAR(5),
    Ngaysinh DATE,
    PRIMARY KEY (MasoNV, Tencon),
    FOREIGN KEY (MasoNV) REFERENCES NHANVIEN(MasoNV)
);
CREATE TABLE NHANVIEN_DUAN (
    MasoNV NVARCHAR(10),
    MasoDA NVARCHAR(10),
    Sogio INT,
    PRIMARY KEY (MasoNV, MasoDA),
    FOREIGN KEY (MasoNV) REFERENCES NHANVIEN(MasoNV),
    FOREIGN KEY (MasoDA) REFERENCES DUAN(MaDA)
);

-- Thêm dữ liệu vào bảng DONVI
INSERT INTO DONVI (MasoDV, TenDV, MasoNQL, Ngaybatdau) VALUES
('DV01', N'Phòng Kế hoạch', 'NV01', '2020-01-15'),
('DV02', N'Phòng Nhân sự', 'NV02', '2019-03-20'),
('DV03', N'Phòng Kỹ thuật', 'NV03', '2021-06-10'),
('DV04', N'Phòng Kinh doanh', 'NV04', '2018-11-05'),
('DV05', N'Phòng Tài chính', 'NV05', '2022-02-28');

-- Thêm dữ liệu vào bảng DUAN
INSERT INTO DUAN (MaDA, TenDA, DiaDiemDA, MasoDV) VALUES
('DA001', N'Dự án Xây dựng hệ thống ERP', N'Tầng 5 - Tòa nhà A', 'DV03'),
('DA002', N'Dự án Tuyển dụng nhân sự', N'Tầng 3 - Tòa nhà B', 'DV02'),
('DA003', N'Dự án Phát triển sản phẩm mới', N'Tầng 7 - Tòa nhà C', 'DV01'),
('DA004', N'Dự án Mở rộng thị trường', N'Chi nhánh Hà Nội', 'DV04'),
('DA005', N'Dự án Nâng cấp hạ tầng', N'Trung tâm Dữ liệu', 'DV03'),
('DA006', N'Dự án Tiết kiệm năng lượng', N'Nhà máy Sản xuất', 'DV01');

-- Thêm dữ liệu vào bảng DONVI_DIADIEM
INSERT INTO DONVI_DIADIEM (MasoDV, DiaiemDV) VALUES
('DV01', N'Tầng 2 - Tòa nhà chính'),
('DV02', N'Tầng 3 - Tòa nhà chính'),
('DV02', N'Tầng 4 - Tòa nhà chính'),
('DV03', N'Tầng 5 - Tòa nhà chính'),
('DV03', N'Tòa nhà Kỹ thuật'),
('DV04', N'Tầng 6 - Tòa nhà chính'),
('DV05', N'Tầng 7 - Tòa nhà chính');

-- Thêm dữ liệu vào bảng NHANVIEN
INSERT INTO NHANVIEN (MasoNV, Hodem, Ten, Ngaysinh, DiaChi, Luong, Gioitinh, MasoNGS, MasoDV) VALUES
('NV01', N'Nguyễn Văn', N'Minh', '1985-05-15', N'Hà Nội', 25000000, N'Nam', NULL, 'DV01'),
('NV02', N'Trần Thị', N'Hương', '1990-08-22', N'Hải Phòng', 18000000, N'Nữ', 'NV01', 'DV02'),
('NV03', N'Lê Hoàng', N'Nam', '1988-03-10', N'Đà Nẵng', 22000000, N'Nam', 'NV01', 'DV03'),
('NV04', N'Phạm Thanh', N'Hà', '1992-11-05', N'Hà Nội', 16000000, N'Nữ', 'NV01', 'DV04'),
('NV05', N'Hoàng Đức', N'Anh', '1987-07-30', N'Hồ Chí Minh', 28000000, N'Nam', 'NV01', 'DV05'),
('NV06', N'Đỗ Thị', N'Lan', '1993-04-18', N'Hà Nội', 12000000, N'Nữ', 'NV02', 'DV02'),
('NV07', N'Vũ Minh', N'Tú', '1991-09-25', N'Hải Dương', 15000000, N'Nam', 'NV03', 'DV03'),
('NV08', N'Bùi Văn', N'Hùng', '1994-12-08', N'Bắc Ninh', 11000000, N'Nam', 'NV03', 'DV03'),
('NV09', N'Nguyễn Thị', N'Mai', '1995-06-14', N'Hà Nội', 10000000, N'Nữ', 'NV04', 'DV04'),
('NV10', N'Trần Văn', N'Long', '1989-02-28', N'Hồ Chí Minh', 17000000, N'Nam', 'NV05', 'DV05');

-- Thêm dữ liệu vào bảng PHUTHUOC
INSERT INTO PHUTHUOC (MasoNV, Tencon, Gioitinh, Ngaysinh) VALUES
('NV01', N'Nguyễn Minh Anh', N'Nữ', '2015-03-10'),
('NV01', N'Nguyễn Đức Minh', N'Nam', '2018-07-22'),
('NV02', N'Trần Quốc Khánh', N'Nam', '2019-11-05'),
('NV03', N'Lê Hoàng Long', N'Nam', '2016-05-18'),
('NV04', N'Phạm Ngọc Hà', N'Nữ', '2020-01-30'),
('NV05', N'Hoàng Minh Anh', N'Nữ', '2017-08-14'),
('NV06', N'Đỗ Thành Công', N'Nam', '2021-04-25'),
('NV07', N'Vũ Thảo My', N'Nữ', '2019-09-12');

-- Thêm dữ liệu vào bảng NHANVIEN_DUAN
INSERT INTO NHANVIEN_DUAN (MasoNV, MasoDA, Sogio) VALUES
('NV01', 'DA001', 120),
('NV01', 'DA003', 80),
('NV02', 'DA002', 150),
('NV03', 'DA001', 200),
('NV03', 'DA005', 100),
('NV04', 'DA004', 180),
('NV05', 'DA006', 90),
('NV06', 'DA002', 120),
('NV07', 'DA001', 160),
('NV07', 'DA005', 140),
('NV08', 'DA001', 110),
('NV08', 'DA005', 130),
('NV09', 'DA004', 170),
('NV10', 'DA006', 95);