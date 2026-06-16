const prisma = require("../../config/prisma");

const createUser = (data) => {
  return prisma.user.create({ data });
};

const getUsers = () => {
  return prisma.user.findMany();
};

const getUserById = (id) => {
  return prisma.user.findUnique({
    where: { id: Number(id) }
  });
};

const updateUser = (id, data) => {
  return prisma.user.update({
    where: { id: Number(id) },
    data
  });
};

const deleteUser = (id) => {
  return prisma.user.delete({
    where: { id: Number(id) }
  });
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
};