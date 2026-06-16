const prisma = require("../../config/prisma");

const createApplicant = (data) => {
  return prisma.applicant.create({ data });
};

const getApplicants = () => {
  return prisma.applicant.findMany();
};

const getApplicantById = (id) => {
  return prisma.applicant.findUnique({
    where: { id: Number(id) }
  });
};

const updateApplicant = (id, data) => {
  return prisma.applicant.update({
    where: { id: Number(id) },
    data
  });
};

const deleteApplicant = (id) => {
  return prisma.applicant.delete({
    where: { id: Number(id) }
  });
};

module.exports = {
  createApplicant,
  getApplicants,
  getApplicantById,
  updateApplicant,
  deleteApplicant
};