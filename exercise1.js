import express from 'express'

const app = express()

const getProductsDb = async () => {
    let [data] = await pool.query('SELECT * FROM products.shopleft;')
    return data
}
console.log(await getProductsDb());

app.get('/products',async (req, res) => {
res.json({planets: "This is the GET product path"})
await getProductsDb()
}) 

app.get('/users', async (req, res) => {
  try {
    res.json({ message: "this is the GET user path" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
