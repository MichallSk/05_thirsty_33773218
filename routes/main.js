// Create a new router

const express = require("express");
const router = express.Router();
var shopData = {
    shopName: "Hydration Station",
    productCategories: ["Beer", "Wine", "Soft Drinks", "Hot Drinks"],
    locations: [
        {
            name: "Hydration Station New Cross",
            manager: "Donna Noble",
            address: "123 New Cross Road, London"
        },
        {
            name: "Hydration Station Peckham",
            manager: "Clara Oswin Oswald",
            address: "45 Rye Lane, London"
        },
        {
            name: "Hydration Station Greenwich",
            manager: "Rose Tyler",
            address: "89 Greenwich High Road, London"
        },
        {
            name: "Hydration Station Leicester Square",
            manager: "Amy Pond",
            address: "10 Leicester Square, London"
        },
        {
            name: "Hydration Station Battersea",
            manager: "Martha Jones",
            address: "77 Battersea Park Road, London"
        },
        {
            name: "Hydration Station Camden",
            manager: "Bill Potts",
            address: "32 Camden High Street, London"
        }
    ]
};
// Handle the main routes
router.get("/", (req, res) => {
    res.render("index.ejs", shopData)
}); 

router.get("/about", (req, res) => {
    res.render("about.ejs", shopData)
});

router.get("/search", (req, res) => {
    res.render("search.ejs", shopData)
}); 

router.get('/search_result', function (req, res) {
    //search in the database
    res.send("You searched for " + req.query.search_text + " in " + req.query.category);
});
// Display the registration form
router.get("/register", (req,res) => { 
    res.render("register.ejs",  shopData); 
}); 
 // Extracts the contents of the form from the body of the request
router.post("/registered", (req,res) => { 
  res.send(' Hello '+ req.body.first + ' '+ req.body.last +' you are now registered!'+'We will send you a confirmation email to: ' + req.body.email);   
});

// Survey routes
router.get("/survey", (req, res) => {
    res.render("survey.ejs", shopData);
});

router.post("/survey-results", (req, res) => {
    const surveyData = {
        ...shopData,
        survey: req.body
    };
    res.render("survey-results.ejs", surveyData);
});

// Export the router object so index.js can access it
module.exports = router;