import { test as base, expect } from "../../fixture/api/login-fixture"
import { SendMedlatecSendingListAPI } from '../../pom/moi-truong-dev/send-medlatec-pom-api';

export const test = base.extend<{ sendMedlatecSendingListAPI: SendMedlatecSendingListAPI }>({
    sendMedlatecSendingListAPI: async ({ request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("MEDLATEC");
        console.log("🌐 BASE_URL_MEDLATEC:", baseURL);
        const sendMedlatecSendingListAPI = new SendMedlatecSendingListAPI(request, accessToken, baseURL);
        await use(sendMedlatecSendingListAPI);
    },
});

export { expect };