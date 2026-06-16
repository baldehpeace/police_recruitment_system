const userDb = require("./users.db");

const createUser = async (req, res) => {
  const user = await userDb.createUser(req.body);
  res.status(201).json(user);
};

const getUsers = async (req, res) => {
  const users = await userDb.getUsers();
  res.json(users);
};

const getUserById = async (req, res) => {
  const user = await userDb.getUserById(req.params.id);
  res.json(user);
};

const updateUser = async (req, res) => {
  const user = await userDb.updateUser(
    req.params.id,
    req.body
  );

  res.json(user);
};

const deleteUser = async (req, res) => {
  await userDb.deleteUser(req.params.id);

  res.json({
    message: "User deleted successfully"
  });
};

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
};