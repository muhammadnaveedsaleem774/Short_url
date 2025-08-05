const express = require('express');
const path =require("path");
const {restrictToLoggedInUserOnly,checkAuth} = require('./middlewares/auth');
const cookieParser = require("cookie-parser");
const staticRoute=require('./routes/staticRouter');
const urlRoute = require('./routes/url');
const userRoute = require("./routes/user");
const {connectToMongoDb} = require('./connect');
const URL=require('./models/url');
const app =express();
const PORT=8001;
app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

app.get('/test', async(req,res)=>{
      const allUrls=await URL.find({});
return res.render('home',{
  urls:allUrls,
});
})

connectToMongoDb('mongodb://localhost:27017/short-url').then(()=>console.log("Mongodb connected"));
app.use('/',checkAuth,staticRoute);
app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(cookieParser());
app.use("/url",restrictToLoggedInUserOnly,urlRoute);
app.use("/user",userRoute);
app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;

  const enrtry = await URL.findOneAndUpdate(
    { shortId },
    {
      $push: {
        visitHistory: {
          timestamps: Date.now(),
        },
      },
    }
  );

  if (!enrtry) {
    return res.status(404).send("Short URL not found");
  }

  res.redirect(enrtry.redirectId);
});

app.listen(PORT,()=>console.log(`The server run on http://localhost:${PORT}`));


