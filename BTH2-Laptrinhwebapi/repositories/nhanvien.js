import { pool } from "../services/mysql.js";
//Ham xu ly du lieu vs mysql
export const nhanvienRepo = {
    getNhanvien: async () => {
        const db = pool; 
        const ketqua = db.query("SELECT * FROM NHANVIEN"); 
        return ketqua;
    },
    getNhanvientheoma: async (id) => {
        const db = pool;
        const query = "SELECT * FROM NHANVIEN WHERE maNV = ?";
        const [kq] = await db.query(query, [id]);
        return kq;
    },
    getNhanvientensdt: async (ten, sdt) => {
        const db = pool;
        const query = "SELECT * FROM NHANVIEN WHERE TenNV LIKE ? OR SDT LIKE ?";
        const [kq] = await db.query(query, [`%${ten}%`, `%${sdt}%`]);
        return kq;
    },
    getNhanvientheotensdtgioitinh: async (ten, sdt, gioitinh) => {
        const db = pool;
        const query = "SELECT * FROM NHANVIEN WHERE TenNV LIKE ? OR SDT LIKE ? OR GioiTinh = ?";
        const [kq] = await db.query(query, [`%${ten}%`, `%${sdt}%`, gioitinh]);
        return kq;
    },
    getNhanvienchinhxac: async (ten, email) => {
        const db = pool;
        const query = "SELECT * FROM NHANVIEN WHERE TenNV = ? OR email = ?";
        const [kq] = await db.query(query, [ten, email]);
        return kq;
    },
    getAddnv: async (nhanvien) => {
        const db = pool;
        const query = "INSERT INTO NHANVIEN (maNV, TenNV, GioiTinh,NgaySinh, email, SDT) VALUES (?, ?, ?, ?, ?, ?)";
        const values = [nhanvien.maNV, nhanvien.TenNV, nhanvien.GioiTinh, nhanvien.NgaySinh, nhanvien.email, nhanvien.SDT];    
        const [kq] = await db.query(query, values);
        return kq;
    },
    getSuanv: async (ma, nhanvien) => {
        const db = pool;
        const query = "UPDATE NHANVIEN SET TenNV = ?, GioiTinh = ?,NgaySinh = ?, email = ?, SDT = ? WHERE maNV = ?";
        const values = [nhanvien.TenNV, nhanvien.GioiTinh, nhanvien.NgaySinh, nhanvien.email, nhanvien.SDT, ma];    
        const [kq] = await db.query(query, values);
        return kq;
    },
    getXoanv: async (ma) => {
        const db = pool;
        const query = "DELETE FROM NHANVIEN WHERE maNV = ?";
        const [kq] = await db.query(query, [ma]);
        return kq;
    }
};
