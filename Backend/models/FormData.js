const mongoose = require("mongoose");

const FormDataSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true,
  },
});

const FormDataModel = mongoose.model("Todo", FormDataSchema);

module.exports = FormDataModel;
