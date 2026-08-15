import multer from "multer";

const storage = multer.diskStorage({

  destination: function (req, file, cb) {

    cb(null, "public/");

  },

  filename: function (req, file, cb) {

    const uniqueSuffix =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9);

    cb(
      null,
      file.fieldname +
      "-" +
      uniqueSuffix
    );

  }

});

const fileFilter = (req, file, cb) => {

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp"
  ];

  if (
    allowedTypes.includes(
      file.mimetype
    )
  ) {

    cb(null, true);

  } else {

    cb(
      new Error(
        "Only jpg, png and webp files are allowed"
      )
    );

  }

};

const upload = multer({

  storage,

  fileFilter,

  limits: {
    fileSize:
      5 * 1024 * 1024
  }

});

export default upload;