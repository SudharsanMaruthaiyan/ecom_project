const express = require("express");
const { PrismaClient } = require("@prisma/client");

const app = express();
const prisma = new PrismaClient();

// get ==> for checking the server
app.get("/", (req, res) => {
  res.send("Api is working..");
});

// GET ==> /products
app.get("/products", async (req, res) => {
  try {
    // step1: Data from front-end

    // Step2: DB logic
    const productData = await prisma.product.findMany();

    // Step3: Data to front-end
    res.status(200).json({ message: "Fetch products data", data: productData });
  } catch (error) {
    console.log("Fecth data error:", error);
    res.status(500).json({ message: "Internal server error", error: error });
  }
});

// GET => /products/product_id
app.get("/products/:product_id", async (req, res) => {
  try {
    // step1: Data from front-end
    const { product_id } = req.params;
    // step2: DB logic
    const productDetailData = await prisma.product.findUnique({
      where: {
        product_id: product_id,
      },
    });

    // step3: Data to front-end
    res.status(200).json({ message: "Data fetched", data: productDetailData });
  } catch (error) {
    console.log("Fecth data error:", error);
    res.status(500).json({ message: "Internal server error", error: error });
  }
});

app.listen(3000, () => {
  console.log("Api is working...");
});
