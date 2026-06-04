import { test as base, expect } from "../../fixture/api/login-fixture"
import { VNPTSendingAPI } from '../../pom/moi-truong-dev/send-vnpt-dev-pom-sms-api';

export const test = base.extend<{ vnptSendingAPI: VNPTSendingAPI }>({
    vnptSendingAPI: async ({ request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("VNPT");
        console.log("🌐 BASE_URL_VNPT:", baseURL);
        const vnptSendingAPI = new VNPTSendingAPI(request, accessToken, baseURL);
        await use(vnptSendingAPI);
    },
});

export { expect };