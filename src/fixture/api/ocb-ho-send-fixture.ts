import { test as base, expect } from "../../fixture/api/login-fixture"
import { SendOCBHOSendAPI } from '../../pom/moi-truong-dev/send-ocb-ho-dev-pom-sms-api';

export const test = base.extend<{ sendOCBHOSendAPI: SendOCBHOSendAPI; }>({
    sendOCBHOSendAPI: async ({ request, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("OCB_HO");
        console.log("🌐 BASE_URL_OCB_HO:", baseURL);
        const sendOCBHOSendAPI = new SendOCBHOSendAPI(request, baseURL);
        await use(sendOCBHOSendAPI);
    },
})
export { expect };