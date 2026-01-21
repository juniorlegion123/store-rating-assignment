const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");
const prisma = new PrismaClient();

exports.stats = async (req, res) => {
  const users = await prisma.user.count();
  const stores = await prisma.store.count();
  const ratings = await prisma.rating.count();
  res.json({ users, stores, ratings });
};

exports.addUser = async (req, res) => {
  const { name, email, password, address, role } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: { name, email, password: hashed, address, role },
  });

  res.json(user);
};

exports.addStore = async (req, res) => {
  const { name, email, address, ownerId } = req.body;

  const store = await prisma.store.create({
    data: { name, email, address, ownerId },
  });

  res.json(store);
};
