const upload = require("../config/uploadConfig");

const uploadSingle = upload.single("profileImage");

const uploadBanner = upload.single("bannerImage");

const uploadMultiple = upload.array("files", 5);

module.exports = {
    uploadSingle,
    uploadBanner,
    uploadMultiple
};