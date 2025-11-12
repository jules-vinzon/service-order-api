import prisma from "../config/db.js";

export const getServiceOrders = async (req, res) => {
  const serviceOrders = await prisma.serviceOrder.findMany({
    include: { project: true },
  });
  res.json(serviceOrders);
};

export const getServiceOrder = async (req, res) => {
  const { id } = req.params;
  const serviceOrder = await prisma.serviceOrder.findUnique({
    where: { id: Number(id) },
    include: { project: true },
  });
  if (!serviceOrder) return res.status(404).json({ message: "ServiceOrder not found" });
  res.json(serviceOrder);
};

export const createServiceOrder = async (req, res) => {
  const { name, category, description, project_id, is_approved } = req.body;
  if (!name || !category || !project_id)
    return res.status(400).json({ message: "Name, category, and project_id are required" });

  const serviceOrder = await prisma.serviceOrder.create({
    data: { name, category, description, project_id: Number(project_id), is_approved },
  });
  res.status(201).json(serviceOrder);
};

export const updateServiceOrder = async (req, res) => {
  const { id } = req.params;
  const { name, category, description, is_approved, project_id } = req.body;
  const updated = await prisma.serviceOrder.update({
    where: { id: Number(id) },
    data: { name, category, description, is_approved, project_id: Number(project_id) },
  });
  res.json(updated);
};

export const deleteServiceOrder = async (req, res) => {
  const { id } = req.params;
  await prisma.serviceOrder.delete({ where: { id: Number(id) } });
  res.json({ message: "ServiceOrder deleted" });
};
