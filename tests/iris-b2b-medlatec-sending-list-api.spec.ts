import { test, expect } from "../src/fixture/common-fixture";

let access_token: string = '';
const isCheckDuplicate: string = "1";
const isCheckDuplicate1: string = "0";
const messageType: string = "30";
const brandname: string = 'IRIS';
const brandnameInvalid: string = "hihihi";
const phoneNumber: string = "84374619213";
const phoneNumber2: string = "374619213";
const contentType: string = "1";
const unitId: string = "TEST";
const unitIdInvalid: string = "Unit001";
const telco: string = "";



test.describe('B2B Medlatec - SendingList - UnHappy case', { tag: ['@b2bmedlatec', '@unhappy'] }, () => {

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
    test("Testcase 02: MEDLATEC - SendingList -  Lỗi do UnitId không hợp lệ", async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();

        const success0 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": unitIdInvalid,
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber,
                "Content": content1,
                "ContentType": contentType,
                "Telco": telco
            },
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": unitIdInvalid,
                "SmsId": smsId2,
                "PhoneNumber": phoneNumber,
                "Content": content2,
                "ContentType": contentType,
                "Telco": telco
            }

        ]
        console.log("🚀  Testcase 02: MB - SendingList -  Lỗi do UnitId không hợp lệ");
        console.log(` => SMS 1: Brandname = ${success0[0].Brandname}, SmsId = ${success0[0].SmsId}, Content = ${success0[0].Content}`);
        console.log(` => SMS 2: Brandname = ${success0[1].Brandname}, SmsId = ${success0[1].SmsId}, Content = ${success0[1].Content}`);

        const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success0);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        for (const result of body.ResultList) {
            const { Code, SmsId } = result;
            console.log('📩 Response item:', { Code, SmsId });
            expect(Code).toBe("5");
        }

        console.log("✅ Testcase 01 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");

    });

    // ---------------- TESTCASE 03 ----------------
    test(`Testcase 03: MEDLATEC - SendingList -  UnitId rỗng hoặc bị bỏ trống`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();

        const success03 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": "",
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber,
                "Content": content1,
                "ContentType": contentType,
                "Telco": telco
            }

        ]
        console.log("🚀  Testcase 03: MEDLATEC - SendingList -  UnitId rỗng hoặc bị bỏ trống");
        console.log(` => SMS 1: Brandname = ${success03[0].Brandname}, SmsId = ${success03[0].SmsId}, Content = ${success03[0].Content}`);

        const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success03);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        for (const result of body.ResultList) {
            const { Code, SmsId } = result;
            console.log('📩 Response item:', { Code, SmsId });
            expect(Code).toBe("4");
        }

        console.log("✅ Testcase 03 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");

    });

    // ---------------- TESTCASE 04 ----------------
    test(`Testcase 04: MEDLATEC - SendingList -  SĐT không bắt đầu bằng số 0 hoặc 84`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();

        const success04 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": "",
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber2,
                "Content": content1,
                "ContentType": contentType,
                "Telco": telco
            }
        ]
        console.log("🚀  Testcase 04: MEDLATEC - SendingList -  SĐT không bắt đầu bằng số 0 hoặc 84");
        console.log(` => SMS 1: Brandname = ${success04[0].Brandname}, SmsId = ${success04[0].SmsId}, Content = ${success04[0].Content}`);

        const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success04);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        for (const result of body.ResultList) {
            const { Code, SmsId } = result;
            console.log('📩 Response item:', { Code, SmsId });
            expect(Code).toBe("9");
        }

        console.log("✅ Testcase 04 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");

    });

    // // ---------------- TESTCASE 05 ----------------
    // test(`Testcase 05: MEDLATEC - SendingList -  Lỗi do Tài khoản gửi tin không hợp lệ`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
    //     const { smsId: smsId1, content: content1 } = generateRandomData();
    //     const { smsId: smsId2, content: content2 } = generateRandomData();

    //     const success05 = [
    //         {
    //             "Brandname": brandname,
    //             "IsCheckDuplicate": isCheckDuplicate,
    //             "UnitId": unitId,
    //             "SmsId": smsId1,
    //             "PhoneNumber": phoneNumber,
    //             "Content": content1,
    //             "ContentType": contentType,
    //             "Telco": telco
    //         }
    //     ]
    //     console.log("🚀  Testcase 04: MEDLATEC - SendingList -  SĐT không bắt đầu bằng số 0 hoặc 84");
    //     console.log(` => SMS 1: Brandname = ${success05[0].Brandname}, SmsId = ${success05[0].SmsId}, Content = ${success05[0].Content}`);

    //     const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success05);

    //     console.log("👉 Status thực tế:", responses.status());
    //     expect(responses.status()).toBe(200);

    //     const body = await responses.json();
    //     console.log("📩 Response:", JSON.stringify(body, null, 2));

    //     expect(body).toHaveProperty("ResultList");
    //     expect(Array.isArray(body.ResultList)).toBe(true);

    //     for (const result of body.ResultList) {
    //         const { Code, SmsId } = result;
    //         console.log('📩 Response item:', { Code, SmsId });
    //         expect(Code).toBe("1");
    //     }

    //     console.log("✅ Testcase 05 passed — Response hợp lệ! — Code: 200");
    //     console.log("\n" + "=".repeat(100) + "\n");

    // });

    // ---------------- TESTCASE 06 ----------------
    test(`Testcase 06: MEDLATEC - SendingList -  Lỗi do Brandname rỗng hoặc bị bỏ trống`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();

        const success06 = [
            {
                "Brandname": "",
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": unitId,
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber,
                "Content": content1,
                "ContentType": contentType,
                "Telco": telco
            }
        ]
        console.log("🚀  Testcase 06: MEDLATEC - SendingList -  Brandname rỗng hoặc bị bỏ trống");
        console.log(` => SMS 1: Brandname = ${success06[0].Brandname}, SmsId = ${success06[0].SmsId}, Content = ${success06[0].Content}`);

        const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success06);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        for (const result of body.ResultList) {
            const { Code, SmsId } = result;
            console.log('📩 Response item:', { Code, SmsId });
            expect(Code).toBe("2");
        }

        console.log("✅ Testcase 06 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");

    });

    // ---------------- TESTCASE 07 ----------------
    test(`Testcase 07: MEDLATEC - SendingList -  Lỗi do Brandname không hợp lệ`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();

        const success07 = [
            {
                "Brandname": "brandnameInvalid",
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": unitId,
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber,
                "Content": content1,
                "ContentType": contentType,
                "Telco": telco
            }
        ]
        console.log("🚀  Testcase 07: MEDLATEC - SendingList -  Brandname không hợp lệ");
        console.log(` => SMS 1: Brandname = ${success07[0].Brandname}, SmsId = ${success07[0].SmsId}, Content = ${success07[0].Content}`);

        const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success07);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        for (const result of body.ResultList) {
            const { Code, SmsId } = result;
            console.log('📩 Response item:', { Code, SmsId });
            expect(Code).toBe("3");
        }

        console.log("✅ Testcase 07 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");

    });

    // ---------------- TESTCASE 08 ----------------
    test(`Testcase 08: MEDLATEC - SendingList -  Lỗi do Số điện thoại rỗng hoặc bị bỏ trống`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();

        const success08 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": unitId,
                "SmsId": smsId1,
                "PhoneNumber": "",
                "Content": content1,
                "ContentType": contentType,
                "Telco": telco
            }
        ]
        console.log("🚀  Testcase 08: MEDLATEC - SendingList -  Lỗi do Số điện thoại rỗng hoặc bị bỏ trống");
        console.log(` => SMS 1: Brandname = ${success08[0].Brandname}, SmsId = ${success08[0].SmsId}, Content = ${success08[0].Content}`);

        const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success08);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        for (const result of body.ResultList) {
            const { Code, SmsId } = result;
            console.log('📩 Response item:', { Code, SmsId });
            expect(Code).toBe("8");
        }

        console.log("✅ Testcase 08 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");

    });

    // ---------------- TESTCASE 09 ----------------
    test(`Testcase 09: MEDLATEC - SendingList -  Lỗi do Số điện thoại không đúng định dạng`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();

        const success09 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": unitId,
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber2,
                "Content": content1,
                "ContentType": contentType,
                "Telco": telco
            }
        ]
        console.log("🚀  Testcase 09: MEDLATEC - SendingList -  Lỗi do Số điện thoại không đúng định dạng");
        console.log(` => SMS 1: Brandname = ${success09[0].Brandname}, SmsId = ${success09[0].SmsId}, Content = ${success09[0].Content}`);

        const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success09);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        for (const result of body.ResultList) {
            const { Code, SmsId } = result;
            console.log('📩 Response item:', { Code, SmsId });
            expect(Code).toBe("9");
        }

        console.log("✅ Testcase 09 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");

    });

    // ---------------- TESTCASE 10 ----------------
    test(`Testcase 10: MEDLATEC - SendingList -  Lỗi do Nội dung tin rỗng hoặc bị bỏ trống`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();

        const success10 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": unitId,
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber,
                "Content": "",
                "ContentType": contentType,
                "Telco": telco
            }
        ]
        console.log("🚀  Testcase 10: MEDLATEC - SendingList -  Lỗi do Nội dung tin rỗng hoặc bị bỏ trống");
        console.log(` => SMS 1: Brandname = ${success10[0].Brandname}, SmsId = ${success10[0].SmsId}, Content = ${success10[0].Content}`);

        const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success10);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        for (const result of body.ResultList) {
            const { Code, SmsId } = result;
            console.log('📩 Response item:', { Code, SmsId });
            expect(Code).toBe("10");
        }

        console.log("✅ Testcase 10 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");

    });

    // ---------------- TESTCASE 11 ----------------
    test(`Testcase 11: MEDLATEC - SendingList -  Lỗi do Nội dung tin vượt quá độ dài quy định`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();
        let longContent = generateRandomData().content + "A".repeat(1001);

        const success11 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": unitId,
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber,
                "Content": longContent,
                "ContentType": contentType,
                "Telco": telco
            }
        ]
        console.log("🚀  Testcase 11: MEDLATEC - SendingList -  Lỗi do Nội dung tin vượt quá độ dài quy định");
        console.log(` => SMS 1: Brandname = ${success11[0].Brandname}, SmsId = ${success11[0].SmsId}, Content = ${success11[0].Content}`);

        const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success11);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        for (const result of body.ResultList) {
            const { Code, SmsId } = result;
            console.log('📩 Response item:', { Code, SmsId });
            expect(Code).toBe("11");
        }

        console.log("✅ Testcase 11 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");

    });

    // ---------------- TESTCASE 12 ----------------
    test(`Testcase 12: MEDLATEC - SendingList -  Lỗi do Nội dung tin có chứa từ khóa bị chặn`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();

        const { content } = generateRandomData();
        const insertPos = Math.floor(Math.random() * content.length);
        const contentWithQC = content.slice(0, insertPos) + "<QC>" + content.slice(insertPos);

        const success12 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": unitId,
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber,
                "Content": contentWithQC,
                "ContentType": contentType,
                "Telco": telco
            }
        ]
        console.log("🚀  Testcase 12: MEDLATEC - SendingList -  Lỗi do Nội dung tin có chứa từ khóa bị chặn");
        console.log(` => SMS 1: Brandname = ${success12[0].Brandname}, SmsId = ${success12[0].SmsId}, Content = ${success12[0].Content}`);

        const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success12);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        for (const result of body.ResultList) {
            const { Code, SmsId } = result;
            console.log('📩 Response item:', { Code, SmsId });
            expect(Code).toBe("24");
        }

        console.log("✅ Testcase 12 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");

    });

    // ---------------- TESTCASE 13 ----------------
    test(`Testcase 13: MEDLATEC - SendingList -  Lỗi do SMS bị trùng lặp (cùng 1 nội dung gửi từ cùng 1 Brandname tới cùng 1 thuê bao trong khoảng thời gian ngắn)`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();

        const smsidDuplicate: string = "duplicatemsg";

        const success22 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": unitId,
                "SmsId": smsidDuplicate,
                "PhoneNumber": phoneNumber,
                "Content": content1,
                "ContentType": contentType,
                "Telco": telco
            }
        ]
        console.log("🚀  Testcase 13: MEDLATEC - SendingList -  Lỗi do SMS bị trùng lặp (cùng 1 nội dung gửi từ cùng 1 Brandname tới cùng 1 thuê bao trong khoảng thời gian ngắn)");
        console.log(` => SMS 1: Brandname = ${success22[0].Brandname}, SmsId = ${success22[0].SmsId}, Content = ${success22[0].Content}`);

        const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success22);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        for (const result of body.ResultList) {
            const { Code, SmsId } = result;
            console.log('📩 Response item:', { Code, SmsId });
            expect(Code).toBe("23");
        }

        console.log("✅ Testcase 13 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");

    });

    // ---------------- TESTCASE 14 ----------------
    test(`Testcase 14: MEDLATEC - SendingList -  Lỗi do SmsId trùng lặp trong vòng 24h`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();

        const smsidDuplicate: string = "duplicatemsg";

        const success23 = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": unitId,
                "SmsId": smsidDuplicate,
                "PhoneNumber": phoneNumber,
                "Content": content1,
                "ContentType": contentType,
                "Telco": telco
            }
        ]
        console.log("🚀  Testcase 14: MEDLATEC - SendingList -  Lỗi do SmsId trùng lặp trong vòng 24h");
        console.log(` => SMS 1: Brandname = ${success23[0].Brandname}, SmsId = ${success23[0].SmsId}, Content = ${success23[0].Content}`);

        const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success23);

        console.log("👉 Status thực tế:", responses.status());
        expect(responses.status()).toBe(200);

        const body = await responses.json();
        console.log("📩 Response:", JSON.stringify(body, null, 2));

        expect(body).toHaveProperty("ResultList");
        expect(Array.isArray(body.ResultList)).toBe(true);

        for (const result of body.ResultList) {
            const { Code, SmsId } = result;
            console.log('📩 Response item:', { Code, SmsId });
            expect(Code).toBe("23");
        }

        console.log("✅ Testcase 14 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");

    });


    // // ---------------- TESTCASE 15 ----------------
    // test(`Testcase 15: MEDLATEC - SendingList -  Timeout`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
    //     const { smsId: smsId1, content: content1 } = generateRandomData();
    //     const { smsId: smsId2, content: content2 } = generateRandomData();


    //     const success99 = [
    //         {
    //             "Brandname": brandname,
    //             "IsCheckDuplicate": isCheckDuplicate,
    //             "UnitId": unitId,
    //             "SmsId": smsidDuplicate,
    //             "PhoneNumber": phoneNumber,
    //             "Content": content1,
    //             "ContentType": contentType,
    //             "Telco": telco
    //         }
    //     ]
    //     console.log("🚀  Testcase 15: MEDLATEC - SendingList -  Timeout");
    //     console.log(` => SMS 1: Brandname = ${success99[0].Brandname}, SmsId = ${success99[0].SmsId}, Content = ${success99[0].Content}`);

    //     const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success99);

    //     console.log("👉 Status thực tế:", responses.status());
    //     expect(responses.status()).toBe(200);

    //     const body = await responses.json();
    //     console.log("📩 Response:", JSON.stringify(body, null, 2));

    //     expect(body).toHaveProperty("ResultList");
    //     expect(Array.isArray(body.ResultList)).toBe(true);

    //     for (const result of body.ResultList) {
    //         const { Code, SmsId } = result;
    //         console.log('📩 Response item:', { Code, SmsId });
    //         expect(Code).toBe("99");
    //     }

    //     console.log("✅ Testcase 15 passed — Response hợp lệ! — Code: 200");
    //     console.log("\n" + "=".repeat(100) + "\n");

    // });

    // // ---------------- TESTCASE 16 ----------------
    // test(`Testcase 16: MEDLATEC - SendingList -  Lỗi hệ thống khác`, async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
    //     const { smsId: smsId1, content: content1 } = generateRandomData();
    //     const { smsId: smsId2, content: content2 } = generateRandomData();

    //     const success100 = [
    //         {
    //             "Brandname": brandname,
    //             "IsCheckDuplicate": isCheckDuplicate,
    //             "UnitId": unitId,
    //             "SmsId": smsId1,
    //             "PhoneNumber": phoneNumber,
    //             "Content": content1,
    //             "ContentType": contentType,
    //             "Telco": telco
    //         }
    //     ]
    //     console.log("🚀  Testcase 15: MEDLATEC - SendingList -  Timeout");
    //     console.log(` => SMS 1: Brandname = ${success100[0].Brandname}, SmsId = ${success100[0].SmsId}, Content = ${success100[0].Content}`);

    //     const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success100);

    //     console.log("👉 Status thực tế:", responses.status());
    //     expect(responses.status()).toBe(200);

    //     const body = await responses.json();
    //     console.log("📩 Response:", JSON.stringify(body, null, 2));

    //     expect(body).toHaveProperty("ResultList");
    //     expect(Array.isArray(body.ResultList)).toBe(true);

    //     for (const result of body.ResultList) {
    //         const { Code, SmsId } = result;
    //         console.log('📩 Response item:', { Code, SmsId });
    //         expect(Code).toBe("100");
    //     }

    //     console.log("✅ Testcase 16 passed — Response hợp lệ! — Code: 100");
    //     console.log("\n" + "=".repeat(100) + "\n");

    // });

});

test.describe('B2B Medlatec - SendingList - Happy case', { tag: ['@b2bmedlatec', '@happy'] }, () => {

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

    // ---------------- TESTCASE 17 ----------------
    test("Testcase 17: MEDLATEC - SendingList -  Thành công", async ({ sendMedlatecSendingListAPI, generateRandomData }) => {
        const { smsId: smsId1, content: content1 } = generateRandomData();
        const { smsId: smsId2, content: content2 } = generateRandomData();

        const success = [
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": unitId,
                "SmsId": smsId1,
                "PhoneNumber": phoneNumber,
                "Content": content1,
                "ContentType": contentType,
                "Telco": telco
            },
            {
                "Brandname": brandname,
                "IsCheckDuplicate": isCheckDuplicate,
                "UnitId": unitId,
                "SmsId": smsId2,
                "PhoneNumber": phoneNumber,
                "Content": content2,
                "ContentType": contentType,
                "Telco": telco
            }

        ]
        console.log("🚀  Testcase 17: MB - SendingList -  Thành công");
        console.log(` => SMS 1: Brandname = ${success[0].Brandname}, SmsId = ${success[0].SmsId}, Content = ${success[0].Content}`);
        console.log(` => SMS 2: Brandname = ${success[1].Brandname}, SmsId = ${success[1].SmsId}, Content = ${success[1].Content}`);

        const responses = await sendMedlatecSendingListAPI.SendMedlatecMultiSendingList(success);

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

        console.log("✅ Testcase 17 passed — Response hợp lệ! — Code: 200");
        console.log("\n" + "=".repeat(100) + "\n");

    });
});