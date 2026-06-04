import { mergeTests, test as base, expect } from "@playwright/test";
import { test as logindev } from "./api/login-fixture";
import { test as b2b2018sendinglist } from "./api/b2b-2018-sending-list-fixture";
import { test as randomData } from "./api/random-data-fixture";
import { test as envEnv } from "./envEnvironment-variables-fixture";
// import { test as b2b2023sendinglist } from "";
// import { test as b2b2018send } from "";
// import { test as b2bmedlatecsendinglist } from "";
// import { test as ocbhosend } from "";
// import { test as ocbhosendinglist } from "";
// import { test as mbbanksendinglist } from "";
// import { test as namabank } from "";
// import { test as stb } from "";
// import { test as vnpt } from "";
// import { test as vpb } from "";
// import { test as xanhpon } from "";

export class APICommonFixture {
    logResponse(name: string, response: any) {
        console.log(`📩 Response from ${name}:`, JSON.stringify(response, null, 2));
    }

    checkStatus200(response: any) {
        expect(response.status()).toBe(200);
    }

    checkCode(responseBody: any, expectedCode: string) {
        expect(responseBody.Code).toBe(expectedCode);
    }

    checkMessage(responseBody: any, expectedMessage: string) {
        expect(responseBody.Message).toBe(expectedMessage);
    }
}

const helperFixture = base.extend<{ apiHelper: APICommonFixture }>({
    apiHelper: async ({ }, use) => {
        await use(new APICommonFixture());
    }
})

export const test = mergeTests(
    base,
    helperFixture,
    logindev,
    b2b2018sendinglist,
    randomData,
    envEnv,
    // b2b2023sendinglist,
    // b2b2018send,
    // b2bmedlatecsendinglist,
    // ocbhosend,
    // ocbhosendinglist,
    // mbbanksendinglist,
    // namabank,
    // stb,
    // vnpt,
    // vpb,
    // xanhpon,

);

export { expect };