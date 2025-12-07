export class CreateNhanvienDTO {
  constructor({ MasoNV, Hodem, Ten, Ngaysinh, DiaChi, Luong, Gioitinh, MasoNGS, MasoDV}) {
    this.MasoNV = MasoNV;
    this.Hodem = Hodem;
    this.Ten = Ten;
    this.Ngaysinh = Ngaysinh;
    this.DiaChi = DiaChi;
    this.Luong = Luong;
    this.Gioitinh = Gioitinh;
    this.MasoNGS = MasoNGS;
    this.MasoDV = MasoDV;
  }
}
