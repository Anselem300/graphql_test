const router = require("express").Router();
const { graphqlHTTP } = require("express-graphql")
const schema = require("../schema/schema")


//This route will be used as an endpoint to interact with Graphql, 
//All queries will go through this route. 
router.use("/graphql", graphqlHTTP({
    //directing express-graphql to use this schema to map out the graph 
    schema,

     //directing express-graphql to use graphiql when goto '/graphql' address in the browser
    //which provides an interface to make GraphQl queries
    graphiql:true

}))

router.use("/", (req, res) => {
    res.send("Welcome to my Graphql home.")
})

module.exports = router;