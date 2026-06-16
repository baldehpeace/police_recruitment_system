const applicantDb = require("./applicants.db");

const createApplicant = async (req, res) => {
  const applicant = await applicantDb.createApplicant(req.body);
  res.status(201).json(applicant);
};

const getApplicants = async (req, res) => {
  const applicants = await applicantDb.getApplicants();
  res.json(applicants);
};

const getApplicantById = async (req, res) => {
  const applicant = await applicantDb.getApplicantById(req.params.id);
  res.json(applicant);
};

const updateApplicant = async (req, res) => {
  const applicant = await applicantDb.updateApplicant(
    req.params.id,
    req.body
  );

  res.json(applicant);
};

const deleteApplicant = async (req, res) => {
  await applicantDb.deleteApplicant(req.params.id);

  res.json({
    message: "Applicant deleted successfully"
  });
};

module.exports = {
  createApplicant,
  getApplicants,
  getApplicantById,
  updateApplicant,
  deleteApplicant
};