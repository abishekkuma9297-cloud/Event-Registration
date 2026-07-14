const multer = require("multer");

const path = require("path");

const storage = multer.diskStorage({

    destination: function (req, file, cb) {

        cb(null, "uploads/profile");

    },

    filename: function (req, file, cb) {

        const uniqueName =
            Date.now() +
            "-" +
            Math.round(Math.random() * 1E9) +
            path.extname(file.originalname);

        cb(null, uniqueName);

    }

});

const fileFilter = (req, file, cb) => {

    const allowed = /jpg|jpeg|png/;

    const ext = path.extname(file.originalname).toLowerCase();

    if (allowed.test(ext)) {

        cb(null, true);

    } else {

        cb(new Error("Only JPG, JPEG and PNG files are allowed"));

    }

};

const upload = multer({

    storage,

    fileFilter,

    limits: {

        fileSize: 5 * 1024 * 1024

    }

});

module.exports = upload;