import { test as base, expect }from "../../fixture/api/login-fixture"
import { SendSTBSendingAPI } from '../../pom/moi-truong-dev/send-stb-dev-pom-sms-api';

export const test = base.extend<{ sendSTBSendingAPI: SendSTBSendingAPI }>({
    sendSTBSendingAPI: async ({ request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("SACOMBANK");
        console.log("🌐 BASE_URL_SACOMBANK:", baseURL);
        const sendSTBSendingAPI = new SendSTBSendingAPI(request, accessToken, baseURL);
        await use(sendSTBSendingAPI);
    },
});

export { expect };