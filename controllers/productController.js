import Product from "../models/product.js";

export const createProduct = async(req,res)=>{
    const {name,description,price} = req.body;
    const image = req.file ? req.file.filename : null;

    const product = await Product.create({name,description,price,image});
    res.status(201).json({
        success:true,
        product
    });

}
export const getProducts = async(req,res)=>{
    const data = await Product.find();
    res.json(data);
};

export const updateProduct = async (req,res) => {
    const {name,description,price} = req.body;
    const image = req.file ? req.file.filename : req.body.existingImage;

    const product = await Product.findByIdAndUpdate(
        req.params.id,
        { name, description, price, image },
        { new: true }
    );
    res.json(product);
}

export const deleteProduct = async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};