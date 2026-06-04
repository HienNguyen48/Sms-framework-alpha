import { test as base, expect }  from "../../fixture/api/login-fixture"
import { SendOCBHOSendingListAPI } from '../../pom/moi-truong-dev/sending-list-ocb-ho-dev-pom-sms-api';

export const test = base.extend<{ sendOCBHOSendingListAPI: SendOCBHOSendingListAPI; }>({
    sendOCBHOSendingListAPI: async ({ request, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("OCB_HO");
        console.log("🌐 BASE_URL_OCB_HO:", baseURL);
        const sendOCBHOSendingListAPI = new SendOCBHOSendingListAPI(request, baseURL);
        await use(sendOCBHOSendingListAPI);
    },
});

export { expect };