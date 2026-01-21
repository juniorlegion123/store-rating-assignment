const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.getStores = async (req, res) => {
  const stores = await prisma.store.findMany({
    include: { ratings: true },
  });

  const formatted = stores.map(s => ({
    id: s.id,
    name: s.name,
    address: s.address,
    rating:
      s.ratings.reduce((a, b) => a + b.value, 0) / (s.ratings.length || 1),
  }));

  res.json(formatted);
};

exports.rateStore = async (req, res) => {
  const { storeId, value } = req.body;

  const rating = await prisma.rating.upsert({
    where: {
      userId_storeId: {
        userId: req.user.id,
        storeId,
      },
    },
    update: { value },
    create: {
      value,
      userId: req.user.id,
      storeId,
    },
  });

  res.json(rating);
};
