import { test as base, expect } from "../../fixture/api/login-fixture"
import { SendMBSendingListAPI } from '../../pom/moi-truong-dev/sending-list-mb-pom-sms-api';

export const test = base.extend<{ sendMBSendingListAPI: SendMBSendingListAPI }>({
    sendMBSendingListAPI: async ({ request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("MB");
        console.log("🌐 BASE_URL_MB:", baseURL);
        const sendMBSendingListAPI = new SendMBSendingListAPI(request, accessToken, baseURL);
        await use(sendMBSendingListAPI);
    },
});

export { expect };