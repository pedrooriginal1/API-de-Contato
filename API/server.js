import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import nodemailer from "nodemailer";

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("API DevRise Rodando");
});

app.post("/enviar", async (req, res) => {
  const { nome, email, mensagem } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "ph7205544@gmail.com", 
        pass: "jrql fcuu swuw bgwr",      
      },
    });

    const mailOptions = {
      from: `"${nome}" <${email}>`,
      to: "ph7205544@gmail.com",
      subject: "Nova mensagem do site DevRise",
      text: `Nome: ${nome}\nEmail: ${email}\nMensagem: ${mensagem}`,
    };

 
    await transporter.sendMail(mailOptions);

    console.log(" E-mail enviado com sucesso!");
    res.status(200).json({ success: true, message: "Mensagem enviada!" });
  } catch (error) {
    console.error(" Erro ao enviar e-mail:", error);
    res.status(500).json({ success: false, message: "Erro ao enviar e-mail." });
  }
});

app.listen(3000, () => console.log(" Servidor rodando em http://localhost:3000"));
