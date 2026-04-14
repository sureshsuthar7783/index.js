



/// this is the  process of using the package

// const catMe = require("cat-me")
// console.log(catMe());


const express = require("express")   // this is accessing the package
const app = express()  // this is calling the server so the seerver id created

app.get('/ ', (req, res) => {
    res.send("hello worldsss")

}
)


app.get('/about', (req, res) => {
    res.send("this is the about page")

})

app.get('/home', (req, res) => {
    res.send("this is the home page")

})





app.get('/mc', (req, res) => {
    res.send("you are madarchod")

})

app.listen(3000)  // starting the server








