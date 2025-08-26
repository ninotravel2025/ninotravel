var express = require("express");
var router = express.Router();
const VehiculeReservation = require("../models/vehiculeReservation.js");
const ExcursionReservation = require("../models/excursionReservation.js");
const User = require("../models/user.js");
const transporter = require("../utils/mailing/index.js");
const generateReservationMails = require("../utils/mailing/mails.js");

/* GET users listing. */
router.post("/excursions", async (req, res) => {
  try {
    const { excursionType, peopleCount, startDate } = req.body;

    // Validate input
    if (!excursionType || !peopleCount || !startDate) {
      return res.status(400).json({ success: false,  message: "All fields are required." });
    }

    const newExcursion = new ExcursionReservation({
      excursionType,
      peopleCount,
      startDate,
      userId: req.user.id,
    });

    await newExcursion.save();
    const user = await User.findOne({_id: req.user.id}).select({email: 1, phone: 1, _id: 0});


    // Send mails
    const {adminMailOptions, userMailOptions} = await generateReservationMails({...newExcursion._doc, type: "excursion"}, user)
    const mailsToSend = [transporter.sendMail(adminMailOptions), transporter.sendMail(userMailOptions)];
    const mailsSent = await Promise.all(mailsToSend);
    
    res.status(201).json({success: true, message: "Reservation created successfully"});
  } catch (error) {
    console.error("Error creating excursion:", error);
    res
      .status(500)
      .json({ success: false,  message: "Failed to create excursion reservation." });
  }
});

router.post("/vehicules", async (req, res) => {
  try {
    const { seatCount, date, time, from, to } = req.body;

    // Validate input
    if (!seatCount || !date || !time || !from || !to) {
      return res.status(400).json({ success: false,  message: "All fields are required." });
    }

    const newReservation = new VehiculeReservation({
      seatCount,
      date,
      time,
      from,
      to,
      userId: req.user.id,
    });

    await newReservation.save();
    const user = await User.findOne({_id: req.user.id}).select({email: 1, phone: 1, _id: 0});
    
    // Send mails
    const {adminMailOptions, userMailOptions} = await generateReservationMails({...newReservation._doc, type: "vehicule"}, user)
    const mailsToSend = [transporter.sendMail(adminMailOptions), transporter.sendMail(userMailOptions)];
    const mailsSent = await Promise.all(mailsToSend);
    
    res.status(201).send({success: true, message: "Reservation created successfully"});
  } catch (error) {
    console.error("Error creating vehicule reservation:", error);
    res.status(500).json({ success: false,  message: "Failed to create vehicule reservation." });
  }
});

module.exports = router;
