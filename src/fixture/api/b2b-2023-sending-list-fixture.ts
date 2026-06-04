import { SendB2B2023SendingListAPI } from '../../pom/moi-truong-dev/sending-list-b2b-2023-pom-api';
import { test as base, expect } from '../../fixture/api/login-fixture';

export const test = base.extend<{ sendB2B2023SendingListAPI: SendB2B2023SendingListAPI }>({
    sendB2B2023SendingListAPI: async ({ request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("B2B_2023");
        console.log("🌐 BASE_URL_2023:", baseURL);
        const sendB2B2023SendAPI = new SendB2B2023SendingListAPI(request, accessToken, baseURL);
        await use(sendB2B2023SendAPI);
    },
});

export { expect };