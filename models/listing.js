const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const listingSchema = new Schema({
    title: {
        type: String,
        require: true
    },
    description: String,

    image: {
    filename: String,
    url:String,
   },
    price: Number,
    location: String,
    country: String,
});
//Set: (v )=>v===""?link:v
const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;