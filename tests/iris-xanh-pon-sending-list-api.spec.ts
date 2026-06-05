import { test, expect } from "../src/fixture/common-fixture";

let access_token: string = '';
const isCheckDuplicate: string = "1";
const templateId: string = "1";
const brandname: string = 'IRIS';
const phoneNumber: string = "84912345677";
const p2: string = "1975";
const p3: string = "24/02/2023";
const p4: string = "27 Thai Thinh";
const p5: string = "09:30";

test.describe('Xanh Pon - Sending list - HAPPY CASE', { tag: ['@xanhpon', '@happy'] }, () => {
    // ---------------- TESTCASE 01 ----------------
    test.beforeEach('Testcase 1: Get token', async ({ loginAPI, envEnvironmentVariables }) => {
        const username = envEnvironmentVariables.get("USERNAME");
        const password = envEnvironmentVariables.get("PASSWORD");

        const response = await loginAPI.UserLoginMTTest('password', username, password);

        const statusCode = response.status();
        expect(statusCode).toBe(200);
        console.log(`status code: ${response.status()}`);

        access_token = (await response.json()).access_token;
        expect(access_token).toBeDefined();
        expect(access_token.length).toBeGreaterThan(0);
        console.log(`access_token: ${access_token}`);

        //In ra 20 kí tự đầu tiên của token nếu không muốn in toàn bộ token thì sẽ dùng câu lệnh này 
        console.log(`Logged in successfully, token: ${access_token.substring(0, 20)}...`);

        console.log("\n" + "=".repeat(100) + "\n");
    });

    // ---------------- TESTCASE 02 ----------------
    test("Testcase 02: XANHPON - Sending list - Thành công", async ({ xanhPonSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const success0 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber,
                "TemplateId": templateId,
                "TemplateData": {
                    "P1": content1,
                    "P2": p2,
                    "P3": p3,
                    "P4": p4,
                    "P5": p5
                }
            }

        ]
        console.log("🚀  Testcase 02: XANHPON - SendingList - Success");
        console.log(` => SMS 2: Brandname = ${success0[0].Brandname}, SmsId = ${success0[0].SmsId}, TemplateData = ${JSON.stringify(success0[0].TemplateData)}`);

        const responses = await xanhPonSendingListAPI.XanhPonMultiSendingList(success0);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        for (const result of body.ResultList) {
            const { Code, SmsId } = result;
            console.log('📩 Response item:', { Code, SmsId });
            expect(Code).toBe("0");
        }
        console.log("✅ Testcase 02 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");
    });

});

test.describe('Xanh Pon - Sending list - UNHAPPY CASE', { tag: ['@xanhpon', '@unhappy'] }, () => {
    // ---------------- TESTCASE 01 ----------------
    test.beforeEach('Testcase 1: Get token', async ({ loginAPI, envEnvironmentVariables }) => {
        const username = envEnvironmentVariables.get("USERNAME");
        const password = envEnvironmentVariables.get("PASSWORD");

        const response = await loginAPI.UserLoginMTTest('password', username, password);

        const statusCode = response.status();
        expect(statusCode).toBe(200);
        console.log(`status code: ${response.status()}`);

        access_token = (await response.json()).access_token;
        expect(access_token).toBeDefined();
        expect(access_token.length).toBeGreaterThan(0);
        console.log(`access_token: ${access_token}`);

        //In ra 20 kí tự đầu tiên của token nếu không muốn in toàn bộ token thì sẽ dùng câu lệnh này 
        console.log(`Logged in successfully, token: ${access_token.substring(0, 20)}...`);

        console.log("\n" + "=".repeat(100) + "\n");
    });

    // ---------------- TESTCASE 03 ----------------
    test("Testcase 03: XANHPON - Sending list - Mã 2,3_Lỗi do Brandname rỗng hoặc bị bỏ trống/ Brandname không hợp lệ", async ({ xanhPonSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();
        const brandnameInvalid = "mama";
        const success0 = [
            {
                "Brandname": "",
                "IsCheckDuplicate": isCheckDuplicate,
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber,
                "TemplateId": templateId,
                "TemplateData": {
                    "P1": content1,
                    "P2": p2,
                    "P3": p3,
                    "P4": p4,
                    "P5": p5
                }
            },
            {
                "Brandname": brandnameInvalid,
                "IsCheckDuplicate": isCheckDuplicate,
                "SmsId": smsId2,
                "PhoneNumber": phoneNumber,
                "TemplateId": templateId,
                "TemplateData": {
                    "P1": content2,
                    "P2": p2,
                    "P3": p3,
                    "P4": p4,
                    "P5": p5
                }
            }

        ]
        console.log("🚀  Testcase 03: XANHPON - SendingList - Mã 2,3_Lỗi do Brandname rỗng hoặc bị bỏ trống/ Brandname không hợp lệ");
        console.log(` => SMS 3: Brandname = ${success0[0].Brandname}, SmsId = ${success0[0].SmsId}, TemplateData = ${JSON.stringify(success0[0].TemplateData)}`);

        const responses = await xanhPonSendingListAPI.XanhPonMultiSendingList(success0);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        expect(body.ResultList[0].SmsId).toBe(smsId1);
        expect(body.ResultList[0].Code).toBe("2");

        expect(body.ResultList[1].SmsId).toBe(smsId2);
        expect(body.ResultList[1].Code).toBe("3");

        console.log("✅ Testcase 03 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");
    });

    // ---------------- TESTCASE 04 ----------------
    test("Testcase 04: XANHPON - Sending list - Mã 5,6_Lỗi do SmsId không hợp lệ: rỗng, bị bỏ trống, quá độ dài/ Lỗi do SĐT rỗng hoặc bị bỏ trống", async ({ xanhPonSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();
        const success0 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "SmsId": "",
                "PhoneNumber": phoneNumber,
                "TemplateId": templateId,
                "TemplateData": {
                    "P1": content1,
                    "P2": p2,
                    "P3": p3,
                    "P4": p4,
                    "P5": p5
                }
            },
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "SmsId": smsId2,
                "PhoneNumber": "",
                "TemplateId": templateId,
                "TemplateData": {
                    "P1": content2,
                    "P2": p2,
                    "P3": p3,
                    "P4": p4,
                    "P5": p5
                }
            }

        ]
        console.log("🚀  Testcase 04: XANHPON - SendingList - Mã 5,6_Lỗi do SmsId không hợp lệ: rỗng, bị bỏ trống, quá độ dài/ Lỗi do SĐT rỗng hoặc bị bỏ trống");
        console.log(` => SMS 4: Brandname = ${success0[0].Brandname}, SmsId = ${success0[0].SmsId}, TemplateData = ${JSON.stringify(success0[0].TemplateData)}`);

        const responses = await xanhPonSendingListAPI.XanhPonMultiSendingList(success0);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        // expect(body.ResultList[0].SmsId).toBe(smsId1);
        expect(body.ResultList[0].Code).toBe("5");

        expect(body.ResultList[1].SmsId).toBe(smsId2);
        expect(body.ResultList[1].Code).toBe("6");

        console.log("✅ Testcase 04 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");
    });

    // ---------------- TESTCASE 05 ----------------
    test("Testcase 05: XANHPON - Sending list - Mã 7, 8_Lỗi do Số điện thoại không đúng định dạng/Lỗi do TemplateId không hợp lệ", async ({ xanhPonSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();
        const invalidPhoneNumber = "09755526122222222222222222222222222222"
        const success0 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "SmsId": smsId1,
                "PhoneNumber": invalidPhoneNumber,
                "TemplateId": templateId,
                "TemplateData": {
                    "P1": content1,
                    "P2": p2,
                    "P3": p3,
                    "P4": p4,
                    "P5": p5
                }
            },
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "SmsId": smsId2,
                "PhoneNumber": phoneNumber,
                "TemplateId": "",
                "TemplateData": {
                    "P1": content2,
                    "P2": p2,
                    "P3": p3,
                    "P4": p4,
                    "P5": p5
                }
            }

        ]
        console.log("🚀  Testcase 05: XANHPON - SendingList - Mã 7,8_Lỗi do Số điện thoại không đúng định dạng/Lỗi do TemplateId không hợp lệ");
        console.log(` => SMS 4: Brandname = ${success0[0].Brandname}, SmsId = ${success0[0].SmsId}, TemplateData = ${JSON.stringify(success0[0].TemplateData)}`);

        const responses = await xanhPonSendingListAPI.XanhPonMultiSendingList(success0);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        expect(body.ResultList[0].SmsId).toBe(smsId1);
        expect(body.ResultList[0].Code).toBe("7");

        expect(body.ResultList[1].SmsId).toBe(smsId2);
        expect(body.ResultList[1].Code).toBe("8");

        console.log("✅ Testcase 05 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");
    });

    // ---------------- TESTCASE 06 ----------------
    test("Testcase 06: XANHPON - Sending list - Mã 9, 12_Lỗi do TemplateData không hợp lệ/ Mesage is rejected", async ({ xanhPonSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();
        const { content } = generateRandomData();
        const insertPos = Math.floor(Math.random() * content.length);
        const contentWithQC = content.slice(0, insertPos) + "<QC>" + content.slice(insertPos);

        const success0 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber,
                "TemplateId": templateId,
                "TemplateData": {
                    "P1": content1,
                    "P2": p2
                }
            },
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "SmsId": smsId2,
                "PhoneNumber": phoneNumber,
                "TemplateId": templateId,
                "TemplateData": {
                    "P1": contentWithQC,
                    "P2": p2,
                    "P3": p3,
                    "P4": p4,
                    "P5": p5
                }
            }

        ]
        console.log("🚀  Testcase 06: XANHPON - SendingList - Mã 9,12_Lỗi do TemplateData không hợp lệ/Mesage is rejected");
        console.log(` => SMS 6: Brandname = ${success0[0].Brandname}, SmsId = ${success0[0].SmsId}, TemplateData = ${JSON.stringify(success0[0].TemplateData)}`);

        const responses = await xanhPonSendingListAPI.XanhPonMultiSendingList(success0);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        expect(body.ResultList[0].SmsId).toBe(smsId1);
        expect(body.ResultList[0].Code).toBe("9");

        expect(body.ResultList[1].SmsId).toBe(smsId2);
        expect(body.ResultList[1].Code).toBe("24");

        console.log("✅ Testcase 06 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");
    });

    // ---------------- TESTCASE 07 ----------------
    test("Testcase 07: XANHPON - Sending list - Mã 22: _Lỗi do SMS bị trùng lặp (cùng 1 nội dung gửi từ cùng 1 Brandname tới cùng 1 thuê bao trong khoảng thời gian ngắn)", async ({ xanhPonSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();
        const uniqueTime = Date.now();
        const smsDuplicate = `DuplicateSmsId_${uniqueTime}`;

        const success2223 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber,
                "TemplateId": templateId,
                "TemplateData": {
                    "P1": smsDuplicate,
                    "P2": p2,
                    "P3": p3,
                    "P4": p4,
                    "P5": p5
                }
            },
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "SmsId": smsId2,
                "PhoneNumber": phoneNumber,
                "TemplateId": templateId,
                "TemplateData": {
                    "P1": smsDuplicate,
                    "P2": p2,
                    "P3": p3,
                    "P4": p4,
                    "P5": p5
                }
            }
        ]

        for (let i = 0; i < 2; i++) {
            const responses = await xanhPonSendingListAPI.XanhPonMultiSendingList([success2223[i]]);

            console.log(`👉 Status thực tế gửi lần thứ ${i + 1}:`, responses.status());
            expect(responses.status()).toBe(200);

            const body = await responses.json();
            console.log("📩 Response:", JSON.stringify(body, null, 2));

            expect(body).toHaveProperty("ResultList");
            expect(Array.isArray(body.ResultList)).toBe(true);

            if (i === 0) {
                expect(body.ResultList[0].Code).toBe("0");
                console.log(" Lần 1 gửi SMS thành công");
            }
            if (i === 1) {
                expect(body.ResultList[0].Code).toBe("22");
                console.log(` Lần 2 gửi SMS bị lỗi do trùng lặp: ${body.ResultList[0].Code}`);
            }
        }
        console.log("✅ Testcase 07 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");
    });

    // ---------------- TESTCASE 08 ----------------
    test("Testcase 08: XANHPON - Sending list - Mã 23:Lỗi do SmsId trùng lặp trong vòng 24h", async ({ xanhPonSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();
        const uniqueTime = Date.now();
        const smsIdDuplicate = `DuplicateSmsId_${uniqueTime}`;

        const success23 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "SmsId": smsIdDuplicate,
                "PhoneNumber": phoneNumber,
                "TemplateId": templateId,
                "TemplateData": {
                    "P1": content1,
                    "P2": p2,
                    "P3": p3,
                    "P4": p4,
                    "P5": p5
                }
            },
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "SmsId": smsIdDuplicate,
                "PhoneNumber": phoneNumber,
                "TemplateId": templateId,
                "TemplateData": {
                    "P1": content2,
                    "P2": p2,
                    "P3": p3,
                    "P4": p4,
                    "P5": p5
                }
            }
        ]

        for (let i = 0; i < 2; i++) {
            const responses = await xanhPonSendingListAPI.XanhPonMultiSendingList([success23[i]]);

            console.log(`👉 Status thực tế gửi lần thứ ${i + 1}:`, responses.status());
            expect(responses.status()).toBe(200);

            const body = await responses.json();
            console.log("📩 Response:", JSON.stringify(body, null, 2));

            expect(body).toHaveProperty("ResultList");
            expect(Array.isArray(body.ResultList)).toBe(true);

            if (i === 0) {
                expect(body.ResultList[0].Code).toBe("0");
            }
            if (i === 1) {
                expect(body.ResultList[0].Code).toBe("23");
            }
        }
        console.log("✅ Testcase 08 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");
    });

    // ---------------- TESTCASE 09 ----------------
    // test("Testcase 09: XANHPON - Sending list - Mã 99: Timeout", async ({ xanhPonSendingListAPI, generateRandomData }) => {
    //     const { smsId: smsId1, content: content1 } = generateRandomData();
    //     const { smsId: smsId2, content: content2 } = generateRandomData();

    //     const success99 = [
    //         {
    //             "Brandname": brandname,
    //             "IsCheckDuplicate": isCheckDuplicate,
    //             "SmsId": smsId1,
    //             "PhoneNumber": phoneNumber,
    //             "TemplateId": templateId,
    //             "TemplateData": {
    //                 "P1": content1,
    //                 "P2": p2,
    //                 "P3": p3,
    //                 "P4": p4,
    //                 "P5": p5
    //             }
    //         },
    //         {
    //             "Brandname": brandname,
    //             "IsCheckDuplicate": isCheckDuplicate,
    //             "SmsId": smsId2,
    //             "PhoneNumber": phoneNumber,
    //             "TemplateId": templateId,
    //             "TemplateData": {
    //                 "P1": content2,
    //                 "P2": p2,
    //                 "P3": p3,
    //                 "P4": p4,
    //                 "P5": p5
    //             }
    //         }

    //     ]
    //     console.log("🚀  Testcase 09: XANHPON - SendingList - Mã 99: Timeout");
    //     console.log(` => SMS 9: Brandname = ${success99[0].Brandname}, SmsId = ${success99[0].SmsId}, TemplateData = ${JSON.stringify(success99[0].TemplateData)}`);

    //     const responses = await xanhPonSendingListAPI.XanhPonMultiSendingList(success99);

    //     console.log("👉 Status thực tế:", responses.status());
    //     expect(responses.status()).toBe(200);

    //     const body = await responses.json();
    //     console.log("📩 Response:", JSON.stringify(body, null, 2));

    //     expect(body).toHaveProperty("ResultList");
    //     expect(Array.isArray(body.ResultList)).toBe(true);

    //     expect(body.ResultList[0].SmsId).toBe(smsId1);
    //     expect(body.ResultList[0].Code).toBe("99");

    //     expect(body.ResultList[1].SmsId).toBe(smsId2);
    //     expect(body.ResultList[1].Code).toBe("99");

    //     console.log("✅ Testcase 09 passed — Response hợp lệ! — Code: 200");
    //     console.log("\n" + "=".repeat(100) + "\n");
    // });
});