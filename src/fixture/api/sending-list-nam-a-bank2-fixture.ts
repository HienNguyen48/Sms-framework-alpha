import { test as base, expect } from "./login-fixture"
import { NamABankSendingListAPI } from "../../pom/moi-truong-alpha/nam-a-bank-sending-list-pom-sms-api";

export const test = base.extend<{ namABankSendingListAPI2: NamABankSendingListAPI }>({
    namABankSendingListAPI2: async ({ request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("NAMABANK2");
        console.log("🌐 BASE_URL_NAMABANK:", baseURL);
        const namABankSendingListAPI2 = new NamABankSendingListAPI(request, accessToken, baseURL);
        await use(namABankSendingListAPI2);
    },
});

export { expect };