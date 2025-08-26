
const generateReservationMails = async (reservation, user) => {
  let reservationType, subjectAdmin, subjectUser, textContent, htmlContent;

  if (!reservation.type) {
    throw new Error("Reservation must have a type");
  }
  switch (reservation.type) {
    case "excursion":
      reservationType = "Excursion";
      subjectAdmin = "Nouvelle réservation Excursion (Admin)";
      subjectUser = "Confirmation de votre réservation d'excursion";

      textContent = `
Nouvelle réservation d'excursion
Type d'excursion: ${reservation.excursionType}
Nombre de personnes: ${reservation.peopleCount}
Date de départ: ${reservation.startDate}
Email de l'utilisateur: ${user.email}
Téléphone de l'utilisateur: ${user.phone}
      `;

      htmlContent = `
<h2>Nouvelle réservation d'excursion</h2>
<p><strong>Type d'excursion:</strong> ${reservation.excursionType}</p>
<p><strong>Nombre de personnes:</strong> ${reservation.peopleCount}</p>
<p><strong>Date de départ:</strong> ${reservation.startDate}</p>
<p><strong>Email de l'utilisateur:</strong> ${user.email}</p>
<p><strong>Téléphone de l'utilisateur:</strong> ${user.phone}</p>
      `;
      break;

    case "vehicule":
      reservationType = "Véhicule";
      subjectAdmin = "Nouvelle réservation Véhicule (Admin)";
      subjectUser = "Confirmation de votre réservation de véhicule";

      textContent = `
Nouvelle réservation de véhicule
Nombre de places: ${reservation.seatCount}
Date: ${reservation.date}
Heure: ${reservation.time}
De: ${reservation.from}
À: ${reservation.to}
Email de l'utilisateur: ${user.email}
Téléphone de l'utilisateur: ${user.phone}
      `;

      htmlContent = `
<h2>Nouvelle réservation de véhicule</h2>
<p><strong>Nombre de places:</strong> ${reservation.seatCount}</p>
<p><strong>Date:</strong> ${reservation.date}</p>
<p><strong>Heure:</strong> ${reservation.time}</p>
<p><strong>De:</strong> ${reservation.from}</p>
<p><strong>À:</strong> ${reservation.to}</p>
<p><strong>Email de l'utilisateur:</strong> ${user.email}</p>
<p><strong>Téléphone de l'utilisateur:</strong> ${user.phone}</p>
      `;
      break;

    default:
      throw new Error("Invalid reservation type");
  }

  const adminMailOptions = {
    from: `Nino <${process.env.NODEMAILER_MAIL}>`,
    to: process.env.NINO_ADMIN_MAIL,
    subject: subjectAdmin,
    text: textContent,
    html: htmlContent,
  };

  const userMailOptions = {
    from: `Nino <${process.env.NODEMAILER_MAIL}>`,
    to: user.email,
    subject: subjectUser,
    text: textContent,
    html: htmlContent,
  };

  return {userMailOptions, adminMailOptions};
};

module.exports = generateReservationMails;