import dotenv from "dotenv"

dotenv.config()

const baseUrl = process.env.BASE_URL
const userName = process.env.TEST_USERNAME
const password = process.env.PASSWORD

export {baseUrl, userName, password}
