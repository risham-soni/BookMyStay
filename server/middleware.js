const jwt = require("jsonwebtoken");
const User = require("./models/user.js");
const Listing = require("./models/listing.js");
const Review = require("./models/review.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema, reviewSchema } = require("./schema.js");

const JWT_SECRET = process.env.JWT_SECRET || process.env.SECRET || "BookMyStaySecretKey2026";

module.exports.authenticateToken = async (req, res, next) => {
    try {
        const authHeader = req.headers["authorization"];
        const token = authHeader && authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

        if (!token) {
            return res.status(401).json({ success: false, message: "Unauthorized. Please log in first." });
        }

        const decoded = jwt.verify(token, JWT_SECRET);
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(401).json({ success: false, message: "User not found or session expired." });
        }

        req.user = user;
        next();
    } catch (err) {
        return res.status(401).json({ success: false, message: "Invalid or expired authentication token." });
    }
};

module.exports.optionalAuth = async (req, res, next) => {
    try {
        const authHeader = req.headers["authorization"];
        const token = authHeader && authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

        if (token) {
            const decoded = jwt.verify(token, JWT_SECRET);
            const user = await User.findById(decoded.id);
            if (user) {
                req.user = user;
            }
        }
    } catch (err) {
        // Continue even if token is invalid in optionalAuth
    }
    next();
};

module.exports.isOwner = async (req, res, next) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        return res.status(404).json({ success: false, message: "Listing does not exist!" });
    }
    if (!listing.owner || !listing.owner.equals(req.user._id)) {
        return res.status(403).json({ success: false, message: "You are not authorized as the owner of this listing." });
    }
    next();
};

module.exports.isReviewAuthor = async (req, res, next) => {
    const { id, reviewId } = req.params;
    const review = await Review.findById(reviewId);
    if (!review) {
        return res.status(404).json({ success: false, message: "Review does not exist!" });
    }
    if (!review.author || !review.author.equals(req.user._id)) {
        return res.status(403).json({ success: false, message: "You are not authorized to delete this review." });
    }
    next();
};

module.exports.validateListing = (req, res, next) => {
    // If sent as multipart form-data, req.body.listing might be nested or direct
    let listingData = req.body.listing;
    if (!listingData && req.body.title) {
        listingData = {
            title: req.body.title,
            description: req.body.description,
            price: Number(req.body.price),
            location: req.body.location,
            country: req.body.country,
            category: req.body.category || "Trending"
        };
        req.body.listing = listingData;
    }

    const { error } = listingSchema.validate({ listing: listingData });
    if (error) {
        const errMsg = error.details.map((el) => el.message).join(", ");
        return res.status(400).json({ success: false, message: errMsg });
    }
    next();
};

module.exports.validateReview = (req, res, next) => {
    let reviewData = req.body.review;
    if (!reviewData && (req.body.comment || req.body.rating)) {
        reviewData = {
            rating: Number(req.body.rating),
            comment: req.body.comment,
        };
        req.body.review = reviewData;
    }

    const { error } = reviewSchema.validate({ review: reviewData });
    if (error) {
        const errMsg = error.details.map((el) => el.message).join(", ");
        return res.status(400).json({ success: false, message: errMsg });
    }
    next();
};
