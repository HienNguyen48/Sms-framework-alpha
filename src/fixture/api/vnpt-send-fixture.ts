import { test as base, expect } from "./login-fixture"
import { VNPTSendingAPI } from "../../pom/moi-truong-alpha/send-vnpt-dev-pom-sms-api";

export const test = base.extend<{ vnptSendingAPI: VNPTSendingAPI }>({
    vnptSendingAPI: async ({ request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("VNPT");
        console.log("🌐 BASE_URL_VNPT:", baseURL);
        const vnptSendingAPI = new VNPTSendingAPI(request, accessToken, baseURL);
        await use(vnptSendingAPI);
    },
});

export { expect };