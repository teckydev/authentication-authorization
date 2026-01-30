import {createTransport} from "nodemailer";

const sendMail = async ({email,subject,html}) =>{
    const transport = createTransport({
        host : "smtp.gmail.com",
        port:465,
        auth:{
            user:"ddd",
            pass:"sss"
        }
    })
await transport.sendMail({
    from: "ddd",
    to: email,
    subject,
    html,
})
}
export default sendMail;