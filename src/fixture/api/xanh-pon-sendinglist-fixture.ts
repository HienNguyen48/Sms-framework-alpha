import{ test as base, expect} from "../../fixture/api/login-fixture"
import { XanhPonSendingListAPI }from '../../pom/moi-truong-dev/sending-list-xanh-pon-pom-sms-iris-api';

export const test = base.extend<{ xanhPonSendingListAPI: XanhPonSendingListAPI}>({
    xanhPonSendingListAPI: async ({request, accessToken, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("XANHPON");
        console.log("🌐 BASE_URL_XANHPON:", baseURL);
        const xanhPonSendingListAPI = new XanhPonSendingListAPI(request,accessToken, baseURL);
        await use(xanhPonSendingListAPI);
    },
});

export {expect};