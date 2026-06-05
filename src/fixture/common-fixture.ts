import { mergeTests, test as base, expect } from "@playwright/test";
import { test as logindev } from "./api/login-fixture";
import { test as b2b2018sendinglist } from "./api/b2b-2018-sending-list-fixture";
import { test as randomData } from "./api/random-data-fixture";
import { test as envEnv } from "./envEnvironment-variables-fixture"
import { test as b2b2023sendinglist } from "./api/b2b-2023-sending-list-fixture";
import { test as b2b2018send } from "./api/b2b-2023-send-fixture";
import { test as b2bmedlatecsendinglist } from "./api/medlatec-sending-list-fixture";
import { test as ocbhosend } from "./api/ocb-ho-send-fixture";
import { test as ocbhosendinglist } from "./api/ocb-ho-sendinglist-fixture";
import { test as mbbanksendinglist } from "./api/mb-sending-list-fixture";
import { test as namabank } from "./api/sending-list-nam-a-bank1-fixture";
import { test as namabank2 } from "./api/sending-list-nam-a-bank2-fixture";
import { test as stb } from "./api/send-stb-dev-pom-sms-api";
import { test as vnpt } from "./api/vnpt-send-fixture";
import { test as vpb } from "./api/vpb-send-fixture";
import { test as xanhpon } from "./api/xanh-pon-sendinglist-fixture";
import { test as chubb } from "./api/chubb-send-fixture";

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
    b2b2023sendinglist,
    b2b2018send,
    b2bmedlatecsendinglist,
    ocbhosend,
    ocbhosendinglist,
    mbbanksendinglist,
    namabank,
    stb,
    vnpt,
    vpb,
    xanhpon,
    namabank2,
    chubb

);

export { expect };