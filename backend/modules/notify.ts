// Emails the shop when a customer reserves a book, through Resend's HTTP API (a plain fetch, no package).
// An HTTP API rather than SMTP: free hosting plans often block the SMTP ports.

type ReservationForEmail = {
  isbn: string;
  title: string;
  author: string;
  customerName: string;
  phone: string;
  email: string | null;
};

// Plain text, no HTML: what the customer typed goes in as is, nothing to escape
function buildText(reservation: ReservationForEmail): string {
  const adminUrl = `${process.env.FRONTEND_URL ?? "http://localhost:3000"}/admin`;
  return [
    "Nouvelle réservation sur le site :",
    "",
    `Livre : ${reservation.title} — ${reservation.author}`,
    `ISBN : ${reservation.isbn}`,
    "",
    `Client : ${reservation.customerName}`,
    `Téléphone : ${reservation.phone}`,
    `Email : ${reservation.email ?? "non renseigné"}`,
    "",
    `À traiter dans l’espace libraire : ${adminUrl}`,
  ].join("\n");
}

// Returns false (and sends nothing) when the email isn't configured, e.g. on your machine.
// Throws when Resend refuses: the caller logs it, the reservation itself is already saved.
export async function notifyNewReservation(reservation: ReservationForEmail): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.RESERVATION_EMAIL_TO;
  const from = process.env.RESERVATION_EMAIL_FROM;
  if (!apiKey || !to || !from) {
    return false;
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `Nouvelle réservation : ${reservation.title}`,
      text: buildText(reservation),
      // "Répondre" in the shop's mailbox writes straight to the customer
      ...(reservation.email ? { reply_to: reservation.email } : {}),
    }),
  });

  if (!response.ok) {
    throw new Error(`Resend answered ${response.status}: ${await response.text()}`);
  }
  return true;
}
