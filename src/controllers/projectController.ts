import { Request, Response } from "express";
import prisma from "../config/db";

export const getProjects = async (req: Request, res: Response) => {
  const projects = await prisma.project.findMany();
  res.json(projects);
};

export const getProject = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) return res.status(404).json({ message: "Project not found" });
  res.json(project);
};

export const createProject = async (req: Request, res: Response) => {
  const { name, description } = req.body;
  if (!name) return res.status(400).json({ message: "Name is required" });

  const project = await prisma.project.create({
    data: { name, description },
  });
  res.status(201).json(project);
};

export const updateProject = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { name, description } = req.body;

  const project = await prisma.project.update({
    where: { id },
    data: { name, description },
  });
  res.json(project);
};

export const deleteProject = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  await prisma.project.delete({ where: { id } });
  res.json({ message: "Project deleted" });
};
