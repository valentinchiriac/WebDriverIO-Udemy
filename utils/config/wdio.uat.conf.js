import { config as baseConfig } from "../wdio.conf";

export const config = Object.assign(baseConfig, {
    environment: "TEST",
    emil: "auto@gmail.com",
    firstName: "Sarah",
    password:"pass23",
    baseUrl: "https://automationteststore.com/"
})