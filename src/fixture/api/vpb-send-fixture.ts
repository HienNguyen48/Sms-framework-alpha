import { test as base, expect }  from "./login-fixture"
import { VPBSendingAPI } from "../../pom/moi-truong-alpha/send-vpb-pom-sms-api";

export const test = base.extend<{ vpbSendingAPI: VPBSendingAPI }>({
    vpbSendingAPI: async ({ request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("VPB");
        console.log("🌐 BASE_URL_VPB:", baseURL);
        const vpbSendingAPI = new VPBSendingAPI(request, accessToken, baseURL);
        await use(vpbSendingAPI);
    },
});

export { expect };