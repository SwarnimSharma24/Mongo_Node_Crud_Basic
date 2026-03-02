const express = require("express");
const {
  handleGetAllUsers,
  handleGetUserById,
  handleUpdateUserById,
  handleDeleteUserById,
  handleCreateNewUser,
} = require("../controler/users");

const router = express.Router();

/** get & update all users */
router.route("/").get(handleGetAllUsers).post(handleCreateNewUser);

/** single router for all operation in which we are using ids*/
router
  .route("/:id")
  .get(handleGetUserById)
  .patch(handleUpdateUserById)
  .delete(handleDeleteUserById);

module.exports = router;
