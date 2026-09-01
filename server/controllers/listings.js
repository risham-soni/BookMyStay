const Listing = require("../models/listing.js");

module.exports.index = async (req, res) => {
    const { category, q } = req.query;
    let filter = {};

    if (category && category !== "All" && category !== "Trending") {
        filter.category = category;
    }

    if (q && q.trim() !== "") {
        const regex = new RegExp(q.trim(), "i");
        filter.$or = [
            { title: regex },
            { location: regex },
            { country: regex },
            { description: regex }
        ];
    }

    const listings = await Listing.find(filter).sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: listings.length, listings });
};

module.exports.showListing = async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author",
                select: "username email",
            },
        })
        .populate("owner", "username email");

    if (!listing) {
        return res.status(404).json({ success: false, message: "Listing you requested does not exist!" });
    }

    res.status(200).json({ success: true, listing });
};

module.exports.createListing = async (req, res) => {
    const listingData = { ...req.body.listing };

    if (req.file) {
        listingData.image = {
            url: req.file.path,
            filename: req.file.filename,
        };
    } else if (typeof listingData.image === "string" && listingData.image.trim() !== "") {
        listingData.image = {
            url: listingData.image,
            filename: "custom_image"
        };
    }

    const newListing = new Listing(listingData);
    newListing.owner = req.user._id;
    await newListing.save();

    const populatedListing = await Listing.findById(newListing._id).populate("owner", "username email");

    res.status(201).json({
        success: true,
        message: "New listing created successfully!",
        listing: populatedListing,
    });
};

module.exports.updateListing = async (req, res) => {
    const { id } = req.params;
    const listingData = { ...req.body.listing };

    const listing = await Listing.findById(id);
    if (!listing) {
        return res.status(404).json({ success: false, message: "Listing does not exist!" });
    }

    Object.assign(listing, listingData);

    if (req.file) {
        listing.image = {
            url: req.file.path,
            filename: req.file.filename,
        };
    } else if (typeof listingData.image === "string" && listingData.image.trim() !== "") {
        listing.image = {
            url: listingData.image,
            filename: "custom_image"
        };
    }

    await listing.save();
    const updatedListing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: { path: "author", select: "username email" }
        })
        .populate("owner", "username email");

    res.status(200).json({
        success: true,
        message: "Listing updated successfully!",
        listing: updatedListing,
    });
};

module.exports.destroyListing = async (req, res) => {
    const { id } = req.params;
    const deletedListing = await Listing.findByIdAndDelete(id);
    if (!deletedListing) {
        return res.status(404).json({ success: false, message: "Listing not found!" });
    }
    res.status(200).json({
        success: true,
        message: "Listing deleted successfully!",
        deletedId: id,
    });
};
