import{ test as base, expect}  from "../api/login-fixture"
import { SendCHUBBAPI } from "../../pom/moi-truong-alpha/sending-list-chubb-pom-sms-api";

export const test = base.extend<{ sendCHUBBAPI : SendCHUBBAPI}>({
    sendCHUBBAPI: async ({request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("CHUBB");
        console.log("🌐 BASE_URL_CHUBB:", baseURL);
        const sendCHUBBAPI = new SendCHUBBAPI(request,accessToken, baseURL);
        await use(sendCHUBBAPI);
    },
});

export {expect};