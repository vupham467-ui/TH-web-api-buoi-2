import { sinhvienRepo } from "../repositories/sinhvien.js";

export const getAllSV = async (req, res) => {
  const data = await sinhvienRepo.getAll();
  res.json(data);
};

export const getSV_ByDiaChi = async (req, res) => {
  const { diachi } = req.params;
  const data = await sinhvienRepo.getByDiaChi(diachi);
  res.json(data);
};

export const getSV_ByTen = async (req, res) => {
  const { tensv } = req.params;
  const data = await sinhvienRepo.getByTenSV(tensv);
  res.json(data);
};

export const getSV_Tuoi20 = async (req, res) => {
  const data = await sinhvienRepo.getSV_Tuoi20();
  res.json(data);
};

export const postSV = async (req, res) => {
  const sv = req.body;
  const ok = await sinhvienRepo.addSV(sv);
  res.json({ success: ok });
};

export const putSV = async (req, res) => {
  const sv = req.body;
  const ok = await sinhvienRepo.updateSV(sv);
  res.json({ success: ok });
};

export const deleteSV = async (req, res) => {
  const { id } = req.params;
  const ok = await sinhvienRepo.deleteSV(id);
  res.json({ success: ok });
};
