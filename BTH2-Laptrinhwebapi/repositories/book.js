import { pool } from "../services/mysql.js";

//Lay tat sach
export const bookRepo = {
    getBook: async () => {
        const db = pool; 
        const ketqua = db.query("SELECT * FROM SACH"); 
        return ketqua;
    },
    getSachtheotensach: async (tensach) => {
        const db = pool;
        const query = "SELECT * FROM SACH WHERE TENSACH LIKE ?";
        const [kq] = await db.query(query, [`%${tensach}%`]);
        return kq;
    },
    getSachtheotentacgia: async (tentacgia) => {
        const db = pool;
        const query = "SELECT * FROM SACH WHERE TACGIA LIKE ?";
        const [kq] = await db.query(query, [`%${tentacgia}%`]);
        return kq;
    },
    getSachtheonxb: async (nxb) => {
        const db = pool;
        const query = "SELECT * FROM SACH WHERE NHAXB LIKE ?";
        const [kq] = await db.query(query, [`%${nxb}%`]);
        return kq;
    },
    getSachtheonamxb: async () => {
        const db = pool;
        const namht = new Date().getFullYear();
        const namxb = namht - 15;
        const query = "SELECT * FROM SACH WHERE NAMXB >= ?";
        const [kq] = await db.query(query, [namxb]);
        return kq;
    }
};
