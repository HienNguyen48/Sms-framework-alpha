import { test as base, expect } from '../../fixture/api/login-fixture';
import { SendB2B2023SendAPI } from '../../pom/moi-truong-dev/send-b2b-2023-pom-api';

export const test = base.extend<{ sendB2B2023SendAPI: SendB2B2023SendAPI }>({
    sendB2B2023SendAPI: async ({ request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("B2B_2023");
        console.log("🌐 BASE_URL_2023:", baseURL);
        const sendB2B2023SendAPI = new SendB2B2023SendAPI(request, accessToken, baseURL);
        await use(sendB2B2023SendAPI);
    },
});

export { expect };