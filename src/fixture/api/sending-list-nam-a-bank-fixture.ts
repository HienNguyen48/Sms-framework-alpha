import { test as base, expect } from "../../fixture/api/login-fixture"
import { NamABankSendingListAPI } from '../../pom/moi-truong-dev/nam-a-bank-sending-list-pom-sms-api';

export const test = base.extend<{ namABankSendingListAPI: NamABankSendingListAPI }>({
    namABankSendingListAPI: async ({ request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("NAMABANK");
        console.log("🌐 BASE_URL_NAMABANK:", baseURL);
        const namABankSendingListAPI = new NamABankSendingListAPI(request, accessToken, baseURL);
        await use(namABankSendingListAPI);
    },
});

export { expect };