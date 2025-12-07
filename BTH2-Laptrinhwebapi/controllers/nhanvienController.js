import { MACADDR } from "sequelize";
import { nhanvienRepo} from "../repositories/nhanvien.js";

//Lay tat nhan vien
export const getnhanvien = async (req, res) => {
  try {
    const nhanvien = await nhanvienRepo.getNhanvien();
    res.json(nhanvien);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//Lay nhan vien theo ma
export const getnhanvientheoma = async (req, res) => {
  const ma = req.params.ma;
  try {
    const nhanvien = await nhanvienRepo.getNhanvientheoma(ma);
    res.json(nhanvien);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
// Lay nhan vien theo ten, so dt
export const getnhanvientensdt = async (req, res) => {
  const { ten, sdt } = req.query;
  if (!ten && !sdt) {
    return res.status(400).json({message: "Nhap ten hoac sdt"});
  }
  try {
    const nhanvien = await nhanvienRepo.getNhanvientensdt(ten, sdt);
    res.json({soluong: nhanvien.length, data: nhanvien
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
//Lay nhan vien theo ten, so dt, gioi tinh
export const getnhanvientheotensdtgioitinh = async (req, res) => {
  const { ten, sdt, gioitinh } = req.query;
  if (!ten && !sdt && !gioitinh) {
    return res.status(400).json({message: "Nhap ten, sdt hoac gioi tinh"});
  }
  try {
    const nhanvien = await nhanvienRepo.getNhanvientheotensdtgioitinh(ten, sdt, gioitinh);
    res.json({soluong: nhanvien.length, data: nhanvien});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
//Lay nhan vien chinh xac 
export const getnhanvienchinhxac = async (req, res) => {
  const {ten, email} = req.query;
  if (!ten && !email) {
    return res.status(400).json({message: "Nhap ten hoac email"});
  }
  try {
    const nhanvien = await nhanvienRepo.getNhanvienchinhxac(ten, email);
    res.json({soluong: nhanvien.length, data: nhanvien});
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
//Them nhan vien
export const themnhanvienmoi = async (req, res) => {
  const { manv, ten, gt , ngaysinh, email, sdt } = req.body;
  if (!manv || !ten || !sdt || !email || !ngaysinh || !gt) {
    return res.status(400).json({ message: "Thieu thong tin bat buo (manv, ten, gt , ngaysinh, email, sdt)" });
  }
  try {
    const ktra = await nhanvienRepo.getNhanvientheoma(manv);
    if (ktra) {
      return res.status(400).json({ message: "Ma nhan vien da ton tai" });
    }

    const ttnhanvienmoi = {maNV : manv,TenNV : ten, GioiTinh : gt ,NgaySinh : ngaysinh, email : email, SDT : sdt};
    const kq = await nhanvienRepo.getAddnv(ttnhanvienmoi);
    res.status(201).json({ message: "Them nhan vien thanh cong", data: kq });
  } catch (err) {
    res.status(500).json({ message: err.message });
    }
}
//Sua nhan vien
export const suanhanvienn = async (req, res) => {
  const ma = req.params.ma;
  const { manv, ten, gt , ngaysinh, email, sdt } = req.body;
  if (!manv || !ten || !sdt || !email || !ngaysinh || !gt) {
    return res.status(400).json({ message: "Thieu thong tin bat buoc(manv, ten, gt , ngaysinh, email, sdt)" });
  }
  try {
    const ktra = await nhanvienRepo.getNhanvientheoma(ma);
    if (!ktra) {
      return res.status(404).json({ message: "Nhan vien khong ton tai" });
    }
    const capnhatttnv = {maNV : manv,TenNV : ten, GioiTinh : gt ,NgaySinh : ngaysinh, email : email, SDT : sdt};
    const kq = await nhanvienRepo.getSuanv(ma, capnhatttnv);
    res.status(200).json({ message: "Sua nhan vien thanh cong", data: kq });
  } catch (err) {
    res.status(500).json({ message: err.message });
    }
}
//Xoa nhan vien
export const xoanhanvienn = async (req, res) => {
  const ma = req.params.ma;
  try {
    const ktra = await nhanvienRepo.getNhanvientheoma(ma);
    if (!ktra) {
      return res.status(404).json({ message: "Nhan vien khong ton tai" });
    }
    const kq = await nhanvienRepo.getXoanv(ma);
    res.status(200).json({ message: "Xoa nhan vien thanh cong", data: kq });
  } catch (err) {
    res.status(500).json({ message: err.message });
    }
}