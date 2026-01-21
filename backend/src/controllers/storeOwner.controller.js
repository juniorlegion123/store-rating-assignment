const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

exports.myStoreRatings = async (req, res) => {
  const store = await prisma.store.findUnique({
    where: { ownerId: req.user.id },
    include: { ratings: { include: { user: true } } },
  });

  const avg =
    store.ratings.reduce((a, b) => a + b.value, 0) /
    (store.ratings.length || 1);

  res.json({ ratings: store.ratings, avg });
};
