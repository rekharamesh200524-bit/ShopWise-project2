import Shop from "../Model/shopModel.js";

// Fetch all shops
export const getAllShops = async (req, res) => {
  try {
    const shops = await Shop.find(); // get all shops
    res.status(200).json(shops);
    console.log("data fetch succ");
    
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server Error" });
      console.log("data was not fetch succ");
  }
};

// Fetch items of a single shop
export const shopController = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    if (!shop) return res.status(404).json({ msg: "Shop not found" });
    console.log("data fetch succ");
    

    res.status(200).json(shop.items);
  } catch (error) {
    console.error(error);
    res.status(500).json({ msg: "Server Error" });
     console.log("data was not fetch succ");
  }
};
