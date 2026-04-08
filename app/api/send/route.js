import nodemailer from "nodemailer";

export async function POST(req) {
  const data = await req.json();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "csquarelearningacademy@gmail.com",
      pass: "mzfo rsuh vvug urgu",
    },
  });

  const mailOptions = {
    from: "csquarelearningacademy@gmail.com",
    to: "csquarelearningacademy@gmail.com",
    subject: "New Enquiry",
    text: `
      Name: ${data.name}
      Phone: ${data.phone}
      Class: ${data.className}
      Board: ${data.board}
      Subjects: ${Array.isArray(data.subject) ? data.subject.join(", ") : data.subject}
      Place: ${data.place}
    `,
  };

  try {
    await transporter.sendMail(mailOptions);

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
    });
  } catch (error) {
    return new Response(JSON.stringify({ error }), {
      status: 500,
    });
  }
}