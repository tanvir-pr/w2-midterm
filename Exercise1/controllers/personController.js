const Person = require("../models/Person");

exports.index = async (req, res) => {
  const persons = await Person.find();
  res.render("index", { persons });
};

exports.newForm = (req, res) => {
  res.render("new");
};

exports.insert = async (req, res) => {
  try {
    await Person.create(req.body);
    res.redirect("/");
  } catch (err) {
    res.status(400).send("Error creating person: " + err.message);
  }
};

exports.editForm = async (req, res) => {
  const person = await Person.findById(req.params.id);
  if (!person) return res.status(404).send("Person not found");
  res.render("edit", { person });
};

exports.update = async (req, res) => {
  try {
    await Person.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.redirect("/");
  } catch (err) {
    res.status(400).send("Error updating person: " + err.message);
  }
};

exports.remove = async (req, res) => {
  try {
    await Person.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (err) {
    res.status(400).send("Error deleting person");
  }
};
