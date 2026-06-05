import { test as base, expect } from "../api/login-fixture"
import { NamABankSendingListAPI } from "../../pom/moi-truong-alpha/nam-a-bank-sending-list-pom-sms-api";

export const test = base.extend<{ namABankSendingListAPI: NamABankSendingListAPI }>({
    namABankSendingListAPI: async ({ request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("NAMABANK1");
        console.log("🌐 BASE_URL_NAMABANK:", baseURL);
        const namABankSendingListAPI = new NamABankSendingListAPI(request, accessToken, baseURL);
        await use(namABankSendingListAPI);
    },
});

export { expect };