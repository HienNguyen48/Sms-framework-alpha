import { test as base, expect } from "../api/login-fixture"
import { SendB2B2018SendingListAPI } from "../../pom/moi-truong-alpha/sending-list-b2b-2018-pom-api";



export const test = base.extend<{ sendB2B2018SendingListAPI: SendB2B2018SendingListAPI }>({
    sendB2B2018SendingListAPI: async ({ request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("B2B_2018");
        console.log("🌐 BASE_URL_2018:", baseURL);
        const sendB2B2018SendingListAPI = new SendB2B2018SendingListAPI(request, accessToken, baseURL);
        await use(sendB2B2018SendingListAPI);
    },
});

export { expect };