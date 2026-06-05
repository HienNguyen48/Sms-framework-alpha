import { test, expect } from "../src/fixture/common-fixture";

let access_token: string;
const IsPrior: boolean = true;
const brandname: string = 'IRIS';
const IsCheckDuplicate: boolean = false;
const PhoneNumber: string = "84374619213";
const ContentType: string = "1";
const telco: string = "";
const RequestTime = "2024-05-08T02:15:27Z";
const grant_type = "password";
const TelcoIsInValid = "sdfssdsa";
const brandnameIsInValid: string = 'mama';
const phonenumberIsInValid: string = '0374619213366666';

const priority = [
    { "name": "Cao", "value": 10 },
    { "name": "Trung Bình", "value": 5 },
    { "name": "Thấp", "value": 1 }
]

test.describe('CHUBB - Send - Happy case', { tag: ['@chubb', '@happy'] }, () => {

    test.beforeEach('Testcase 1: Get token', async ({ loginAPI, envEnvironmentVariables }) => {
        const username = envEnvironmentVariables.get("USERNAME");
        const password = envEnvironmentVariables.get("PASSWORD");

        // loginAPITest = new LoginAPITest(request);
        const response = await loginAPI.UserLoginMTTest(grant_type, username, password);

        const statusCode = response.status();
        expect(statusCode).toBe(200);
        console.log(`status code: ${response.status()}`);

        access_token = (await response.json()).access_token;
        expect(access_token).toBeDefined();
        expect(access_token.length).toBeGreaterThan(0);
        console.log(`access_token: ${access_token}`);

        //In ra 20 kí tự đầu tiên của token nếu không muốn in toàn bộ token thì sẽ dùng câu lệnh này 
        console.log(`Logged in successfully, token: ${access_token.substring(0, 20)}...`);
    });

    const highPriority = priority.find(p => p.name === "Cao")!;
    test(`Testcase 1: CHUBB Send - Thành công - Ưu tiên cao`, async ({ sendCHUBBAPI, generateRandomData }) => {
        // const sendB2B2023SendAPI = new SendB2B2023SendAPI(request, access_token);

        for (let i = 1; i <= 1; i++) {// gửi 1 sms 
            const { smsId, content } = generateRandomData();
            console.log(`🚀 Testcase 1: CHUBB Send - Thành công - Ưu tiên cao => Gửi lần ${i}: smsId: ${smsId}, content: ${content} `);

            const Thanhcong =
            {
                "IsCheckDuplicate": IsCheckDuplicate,
                "SmsId": smsId,
                "Brandname": brandname,
                "IsPrior": IsPrior,
                "PhoneNumber": PhoneNumber,
                "Content": content,
                "ContentType": ContentType,
                "RequestTime": RequestTime,
                "Telco": telco
            }

            console.log(`🚀 Gửi SMS: ${smsId}`);
            console.log(`➡️  SMS: ${JSON.stringify(Thanhcong, null, 2)}`);

            const response = await sendCHUBBAPI.SendChubb(
                Thanhcong.IsCheckDuplicate,
                Thanhcong.SmsId,
                Thanhcong.Brandname,
                Thanhcong.IsPrior,
                Thanhcong.PhoneNumber,
                Thanhcong.Content,
                Thanhcong.ContentType,
                Thanhcong.RequestTime,
                Thanhcong.Telco
            ); Thanhcong


            const statusCode = response.status();
            const responseBody = await response.json();

            console.log(`📩 Status: ${statusCode}`)
            console.log(`📄 Body: ${JSON.stringify(responseBody, null, 2)}`);

            expect(statusCode).toBe(200);
            expect(responseBody.ResultCode).toBe("0");
            expect(responseBody.ResultMessage).toBe("Success");
            expect(responseBody.SmsId).toBe(smsId);
            expect(responseBody.PhoneNumber).toBe(PhoneNumber);
            console.log(`✅ Gửi SMS thành công: ${smsId}`);
        }
    });

});

test.describe('CHUBB - Send - UnHappy case', { tag: ['@chubb', '@unhappy'] }, () => {

    test.beforeEach('Testcase 1: Get token', async ({ loginAPI, envEnvironmentVariables }) => {
        const username = envEnvironmentVariables.get("USERNAME");
        const password = envEnvironmentVariables.get("PASSWORD");

        // loginAPITest = new LoginAPITest(request);
        const response = await loginAPI.UserLoginMTTest(grant_type, username, password);

        const statusCode = response.status();
        expect(statusCode).toBe(200);
        console.log(`status code: ${response.status()}`);

        access_token = (await response.json()).access_token;
        expect(access_token).toBeDefined();
        expect(access_token.length).toBeGreaterThan(0);
        console.log(`access_token: ${access_token}`);

        //In ra 20 kí tự đầu tiên của token nếu không muốn in toàn bộ token thì sẽ dùng câu lệnh này 
        console.log(`Logged in successfully, token: ${access_token.substring(0, 20)}...`);
    });

    const highPriority = priority.find(p => p.name === "Cao")!;
    test(`Testcase 2: CHUBB Send - Mã 1: BrandnameOrTelcoInvalid(Lỗi do Tài khoản gửi tin không hợp lệ)`, async ({ sendCHUBBAPI, generateRandomData }) => {
        // const sendB2B2023SendAPI = new SendB2B2023SendAPI(request, access_token);

        for (let i = 1; i <= 1; i++) {// gửi 1 sms 
            const { smsId, content } = generateRandomData();
            console.log(`🚀 Testcase 2: CHUBB Send - Thất bại => Gửi lần ${i}: smsId: ${smsId}, content: ${content} `);

            const MaLoi1 =
            {
                "IsCheckDuplicate": IsCheckDuplicate,
                "SmsId": smsId,
                "Brandname": brandname,
                "IsPrior": IsPrior,
                "PhoneNumber": PhoneNumber,
                "Content": content,
                "ContentType": ContentType,
                "RequestTime": RequestTime,
                "Telco": TelcoIsInValid
            }

            console.log(`🚀 Gửi SMS: ${smsId}`);
            console.log(`➡️  SMS: ${JSON.stringify(MaLoi1, null, 2)}`);

            const response = await sendCHUBBAPI.SendChubb(
                MaLoi1.IsCheckDuplicate,
                MaLoi1.SmsId,
                MaLoi1.Brandname,
                MaLoi1.IsPrior,
                MaLoi1.PhoneNumber,
                MaLoi1.Content,
                MaLoi1.ContentType,
                MaLoi1.RequestTime,
                MaLoi1.Telco
            ); MaLoi1


            const statusCode = response.status();
            const responseBody = await response.json();

            console.log(`📩 Status: ${statusCode}`)
            console.log(`📄 Body: ${JSON.stringify(responseBody, null, 2)}`);

            expect(statusCode).toBe(200);
            expect(responseBody.ResultCode).toBe("1");
            expect(responseBody.ResultMessage).toBe("Brandname or telco is invalid");
            expect(responseBody.SmsId).toBe(smsId);
            expect(responseBody.PhoneNumber).toBe(PhoneNumber);
            console.log(`✅ Gửi SMS thất bại: ${smsId}`);
        }
    });

    test(`Testcase 3: CHUBB Send - Mã 1: BrandnameOrTelcoInvalid(Lỗi do Tài khoản gửi tin không hợp lệ)`, async ({ sendCHUBBAPI, generateRandomData }) => {
        // const sendB2B2023SendAPI = new SendB2B2023SendAPI(request, access_token);

        for (let i = 1; i <= 1; i++) {// gửi 1 sms 
            const { smsId, content } = generateRandomData();
            console.log(`🚀 Testcase 3: CHUBB Send - Thất bại => Gửi lần ${i}: smsId: ${smsId}, content: ${content} `);

            const MaLoi1 =
            {
                "IsCheckDuplicate": IsCheckDuplicate,
                "SmsId": smsId,
                "Brandname": brandnameIsInValid,
                "IsPrior": IsPrior,
                "PhoneNumber": PhoneNumber,
                "Content": content,
                "ContentType": ContentType,
                "RequestTime": RequestTime,
                "Telco": telco
            }

            console.log(`🚀 Gửi SMS: ${smsId}`);
            console.log(`➡️  SMS: ${JSON.stringify(MaLoi1, null, 2)}`);

            const response = await sendCHUBBAPI.SendChubb(
                MaLoi1.IsCheckDuplicate,
                MaLoi1.SmsId,
                MaLoi1.Brandname,
                MaLoi1.IsPrior,
                MaLoi1.PhoneNumber,
                MaLoi1.Content,
                MaLoi1.ContentType,
                MaLoi1.RequestTime,
                MaLoi1.Telco
            ); MaLoi1


            const statusCode = response.status();
            const responseBody = await response.json();

            console.log(`📩 Status: ${statusCode}`)
            console.log(`📄 Body: ${JSON.stringify(responseBody, null, 2)}`);

            expect(statusCode).toBe(200);
            expect(responseBody.ResultCode).toBe("1");
            expect(responseBody.ResultMessage).toBe("Brandname or telco is invalid");
            expect(responseBody.SmsId).toBe(smsId);
            expect(responseBody.PhoneNumber).toBe(PhoneNumber);
            console.log(`✅ Gửi SMS thất bại: ${smsId}`);
        }
    });

    test(`Testcase 4: CHUBB Send - Mã 7: InvalidSmsId(Lỗi do SmsId không hợp lệ)`, async ({ sendCHUBBAPI, generateRandomData }) => {
        for (let i = 1; i <= 1; i++) {// gửi 1 sms 
            const { smsId, content } = generateRandomData();
            console.log(`🚀 Testcase 4: CHUBB Send - Thất bại => Gửi lần ${i}: smsId: ${smsId}, content: ${content} `);

            const MaLoi7 =
            {
                "IsCheckDuplicate": IsCheckDuplicate,
                "SmsId": "",
                "Brandname": brandname,
                "IsPrior": IsPrior,
                "PhoneNumber": PhoneNumber,
                "Content": content,
                "ContentType": ContentType,
                "RequestTime": RequestTime,
                "Telco": telco
            }

            console.log(`🚀 Gửi SMS: ${smsId}`);
            console.log(`➡️  SMS: ${JSON.stringify(MaLoi7, null, 2)}`);

            const response = await sendCHUBBAPI.SendChubb(
                MaLoi7.IsCheckDuplicate,
                MaLoi7.SmsId,
                MaLoi7.Brandname,
                MaLoi7.IsPrior,
                MaLoi7.PhoneNumber,
                MaLoi7.Content,
                MaLoi7.ContentType,
                MaLoi7.RequestTime,
                MaLoi7.Telco
            ); MaLoi7


            const statusCode = response.status();
            const responseBody = await response.json();

            console.log(`📩 Status: ${statusCode}`)
            console.log(`📄 Body: ${JSON.stringify(responseBody, null, 2)}`);

            expect(statusCode).toBe(200);
            expect(responseBody.ResultCode).toBe("7");
            expect(responseBody.ResultMessage).toBe("SmsId is invalid");
            expect(responseBody.PhoneNumber).toBe(PhoneNumber);
            console.log(`✅ Gửi SMS thất bại: ${smsId}`);
        }
    });

    test(`Testcase 5: CHUBB Send - Mã 8: MissingPhoneNumber(Lỗi do Số điện thoại rỗng hoặc bị bỏ trống)`, async ({ sendCHUBBAPI, generateRandomData }) => {
        for (let i = 1; i <= 1; i++) {// gửi 1 sms 
            const { smsId, content } = generateRandomData();
            console.log(`🚀 Testcase 5: CHUBB Send - Thất bại => Gửi lần ${i}: smsId: ${smsId}, content: ${content} `);

            const MaLoi8 =
            {
                "IsCheckDuplicate": IsCheckDuplicate,
                "SmsId": smsId,
                "Brandname": brandname,
                "IsPrior": IsPrior,
                "PhoneNumber": "",
                "Content": content,
                "ContentType": ContentType,
                "RequestTime": RequestTime,
                "Telco": telco
            }

            console.log(`🚀 Gửi SMS: ${smsId}`);
            console.log(`➡️  SMS: ${JSON.stringify(MaLoi8, null, 2)}`);

            const response = await sendCHUBBAPI.SendChubb(
                MaLoi8.IsCheckDuplicate,
                MaLoi8.SmsId,
                MaLoi8.Brandname,
                MaLoi8.IsPrior,
                MaLoi8.PhoneNumber,
                MaLoi8.Content,
                MaLoi8.ContentType,
                MaLoi8.RequestTime,
                MaLoi8.Telco
            ); MaLoi8


            const statusCode = response.status();
            const responseBody = await response.json();

            console.log(`📩 Status: ${statusCode}`)
            console.log(`📄 Body: ${JSON.stringify(responseBody, null, 2)}`);

            expect(statusCode).toBe(200);
            expect(responseBody.ResultCode).toBe("8");
            expect(responseBody.ResultMessage).toBe("PhoneNumber is missing");
            expect(responseBody.SmsId).toBe(smsId);
            console.log(`✅ Gửi SMS thất bại: ${smsId}`);
        }
    });

    test(`Testcase 6: CHUBB Send - Mã 9: InvalidPhoneNumber(Lỗi do Số điện thoại không đúng định dạng)`, async ({ sendCHUBBAPI, generateRandomData }) => {
        for (let i = 1; i <= 1; i++) {// gửi 1 sms 
            const { smsId, content } = generateRandomData();
            console.log(`🚀 Testcase 5: CHUBB Send - Thất bại => Gửi lần ${i}: smsId: ${smsId}, content: ${content} `);

            const MaLoi9 =
            {
                "IsCheckDuplicate": IsCheckDuplicate,
                "SmsId": smsId,
                "Brandname": brandname,
                "IsPrior": IsPrior,
                "PhoneNumber": phonenumberIsInValid,
                "Content": content,
                "ContentType": ContentType,
                "RequestTime": RequestTime,
                "Telco": telco
            }

            console.log(`🚀 Gửi SMS: ${smsId}`);
            console.log(`➡️  SMS: ${JSON.stringify(MaLoi9, null, 2)}`);

            const response = await sendCHUBBAPI.SendChubb(
                MaLoi9.IsCheckDuplicate,
                MaLoi9.SmsId,
                MaLoi9.Brandname,
                MaLoi9.IsPrior,
                MaLoi9.PhoneNumber,
                MaLoi9.Content,
                MaLoi9.ContentType,
                MaLoi9.RequestTime,
                MaLoi9.Telco
            ); MaLoi9


            const statusCode = response.status();
            const responseBody = await response.json();

            console.log(`📩 Status: ${statusCode}`)
            console.log(`📄 Body: ${JSON.stringify(responseBody, null, 2)}`);

            expect(statusCode).toBe(200);
            expect(responseBody.ResultCode).toBe("9");
            expect(responseBody.ResultMessage).toBe("PhoneNumber is invalid");
            expect(responseBody.SmsId).toBe(smsId);
            console.log(`✅ Gửi SMS thất bại: ${smsId}`);
        }
    });

    test(`Testcase 7: CHUBB Send - Mã 10: MissingContent(Lỗi do Nội dung tin rỗng hoặc bị bỏ trống)`, async ({ sendCHUBBAPI, generateRandomData }) => {
        for (let i = 1; i <= 1; i++) {// gửi 1 sms 
            const { smsId } = generateRandomData();
            console.log(`🚀 Testcase 7: CHUBB Send - Thất bại => Gửi lần ${i}: smsId: ${smsId}`);

            const MaLoi10 =
            {
                "IsCheckDuplicate": IsCheckDuplicate,
                "SmsId": smsId,
                "Brandname": brandname,
                "IsPrior": IsPrior,
                "PhoneNumber": PhoneNumber,
                "Content": "",
                "ContentType": ContentType,
                "RequestTime": RequestTime,
                "Telco": telco
            }

            console.log(`🚀 Gửi SMS: ${smsId}`);
            console.log(`➡️  SMS: ${JSON.stringify(MaLoi10, null, 2)}`);

            const response = await sendCHUBBAPI.SendChubb(
                MaLoi10.IsCheckDuplicate,
                MaLoi10.SmsId,
                MaLoi10.Brandname,
                MaLoi10.IsPrior,
                MaLoi10.PhoneNumber,
                MaLoi10.Content,
                MaLoi10.ContentType,
                MaLoi10.RequestTime,
                MaLoi10.Telco
            ); MaLoi10


            const statusCode = response.status();
            const responseBody = await response.json();

            console.log(`📩 Status: ${statusCode}`)
            console.log(`📄 Body: ${JSON.stringify(responseBody, null, 2)}`);

            expect(statusCode).toBe(200);
            expect(responseBody.ResultCode).toBe("10");
            expect(responseBody.ResultMessage).toBe("Content is missing");
            expect(responseBody.SmsId).toBe(smsId);
            expect(responseBody.PhoneNumber).toBe(PhoneNumber);
            console.log(`✅ Gửi SMS thất bại: ${smsId}`);
        }
    });

    test(`Testcase 8: CHUBB Send - Mã 11: InvalidContent (Lỗi do Nội dung tin vượt quá độ dài quy định)`, async ({ sendCHUBBAPI, generateRandomData }) => {
        for (let i = 1; i <= 1; i++) {// gửi 1 sms 
            const { smsId, content } = generateRandomData();
            let longContent = generateRandomData().content + "A".repeat(1001);
            console.log(`🚀 Testcase 8: CHUBB Send - Thất bại => Gửi lần ${i}: smsId: ${smsId}, content: ${content} `);

            const MaLoi11 =
            {
                "IsCheckDuplicate": IsCheckDuplicate,
                "SmsId": smsId,
                "Brandname": brandname,
                "IsPrior": IsPrior,
                "PhoneNumber": PhoneNumber,
                "Content": longContent,
                "ContentType": ContentType,
                "RequestTime": RequestTime,
                "Telco": telco
            }

            console.log(`🚀 Gửi SMS: ${smsId}`);
            console.log(`➡️  SMS: ${JSON.stringify(MaLoi11, null, 2)}`);

            const response = await sendCHUBBAPI.SendChubb(
                MaLoi11.IsCheckDuplicate,
                MaLoi11.SmsId,
                MaLoi11.Brandname,
                MaLoi11.IsPrior,
                MaLoi11.PhoneNumber,
                MaLoi11.Content,
                MaLoi11.ContentType,
                MaLoi11.RequestTime,
                MaLoi11.Telco
            ); MaLoi11


            const statusCode = response.status();
            const responseBody = await response.json();

            console.log(`📩 Status: ${statusCode}`)
            console.log(`📄 Body: ${JSON.stringify(responseBody, null, 2)}`);

            expect(statusCode).toBe(200);
            expect(responseBody.ResultCode).toBe("11");
            expect(responseBody.ResultMessage).toBe("Content is invalid");
            expect(responseBody.SmsId).toBe(smsId);
            expect(responseBody.PhoneNumber).toBe(PhoneNumber);
            console.log(`✅ Gửi SMS thất bại: ${smsId}`);
        }
    });

    test(`Testcase 9: CHUBB Send - Mã 12: Message is rejected (Lỗi do nội dung có chứa từ khóa không hợp lệ)`, async ({ sendCHUBBAPI, generateRandomData }) => {
        for (let i = 1; i <= 1; i++) {// gửi 1 sms 
            const { smsId } = generateRandomData();
            const { content } = generateRandomData();
            const insertPos = Math.floor(Math.random() * content.length);
            const contentWithQC = content.slice(0, insertPos) + "<QC>" + content.slice(insertPos);

            console.log(`🚀 Testcase 9: CHUBB Send - Thất bại => Gửi lần ${i}: smsId: ${smsId}, content: ${content} `);

            const MaLoi12 =
            {
                "IsCheckDuplicate": IsCheckDuplicate,
                "SmsId": smsId,
                "Brandname": brandname,
                "IsPrior": IsPrior,
                "PhoneNumber": PhoneNumber,
                "Content": contentWithQC,
                "ContentType": ContentType,
                "RequestTime": RequestTime,
                "Telco": telco
            }

            console.log(`🚀 Gửi SMS: ${smsId}`);
            console.log(`➡️  SMS: ${JSON.stringify(MaLoi12, null, 2)}`);

            const response = await sendCHUBBAPI.SendChubb(
                MaLoi12.IsCheckDuplicate,
                MaLoi12.SmsId,
                MaLoi12.Brandname,
                MaLoi12.IsPrior,
                MaLoi12.PhoneNumber,
                MaLoi12.Content,
                MaLoi12.ContentType,
                MaLoi12.RequestTime,
                MaLoi12.Telco
            ); MaLoi12


            const statusCode = response.status();
            const responseBody = await response.json();

            console.log(`📩 Status: ${statusCode}`)
            console.log(`📄 Body: ${JSON.stringify(responseBody, null, 2)}`);

            expect(statusCode).toBe(200);
            expect(responseBody.ResultCode).toBe("12");
            expect(responseBody.ResultMessage).toBe("Message is rejected");
            expect(responseBody.SmsId).toBe(smsId);
            expect(responseBody.PhoneNumber).toBe(PhoneNumber);
            console.log(`✅ Gửi SMS thất bại: ${smsId}`);
        }
    });

    test(`Testcase 10: CHUBB Send - Mã 22: DupplicateMessage (Lỗi do SMS bị trùng lặp (cùng 1 nội dung gửi từ cùng 1 Brandname tới cùng 1 thuê bao trong khoảng thời gian ngắn))`, async ({ sendCHUBBAPI, generateRandomData }) => {
        for (let i = 1; i <= 3; i++) {// gửi 1 sms 
            const { smsId, content } = generateRandomData();
            const duplicateMessageContent = "Tin nhắn trùng lặp"

            console.log(`🚀 Testcase 10: CHUBB Send - Thất bại => Gửi lần ${i}: smsId: ${smsId}, content: ${content} `);

            const MaLoi22 =
            {
                "IsCheckDuplicate": IsCheckDuplicate,
                "SmsId": smsId,
                "Brandname": brandname,
                "IsPrior": IsPrior,
                "PhoneNumber": PhoneNumber,
                "Content": duplicateMessageContent,
                "ContentType": ContentType,
                "RequestTime": RequestTime,
                "Telco": telco
            }

            console.log(`🚀 Gửi SMS: ${smsId}`);
            console.log(`➡️  SMS: ${JSON.stringify(MaLoi22, null, 2)}`);

            const response = await sendCHUBBAPI.SendChubb(
                MaLoi22.IsCheckDuplicate,
                MaLoi22.SmsId,
                MaLoi22.Brandname,
                MaLoi22.IsPrior,
                MaLoi22.PhoneNumber,
                MaLoi22.Content,
                MaLoi22.ContentType,
                MaLoi22.RequestTime,
                MaLoi22.Telco
            ); MaLoi22


            const statusCode = response.status();
            const responseBody = await response.json();

            console.log(`📩 Status: ${statusCode}`)
            console.log(`📄 Body: ${JSON.stringify(responseBody, null, 2)}`);

            expect(statusCode).toBe(200);
            expect(responseBody.ResultCode).toBe("22");
            expect(responseBody.ResultMessage).toBe("Message is duplicated");
            expect(responseBody.SmsId).toBe(smsId);
            expect(responseBody.PhoneNumber).toBe(PhoneNumber);
            console.log(`✅ Gửi SMS thất bại: ${smsId}`);
        }
    });

    test(`Testcase 11: CHUBB Send - Mã 23: DupplicateSmsId (Lỗi do SmsId trùng lặp trong vòng 24h)`, async ({ sendCHUBBAPI, generateRandomData }) => {
        for (let i = 0; i <= 2; i++) {// gửi 1 sms 
            const { content } = generateRandomData();
            const duplicateSmsId = "SmsIdtrung";

            console.log(`🚀 Testcase 11: CHUBB Send - Thất bại => Gửi lần ${i}: smsId: ${duplicateSmsId}, content: ${content} `);

            const MaLoi23 =
            {
                "IsCheckDuplicate": IsCheckDuplicate,
                "SmsId": duplicateSmsId,
                "Brandname": brandname,
                "IsPrior": IsPrior,
                "PhoneNumber": PhoneNumber,
                "Content": content,
                "ContentType": ContentType,
                "RequestTime": RequestTime,
                "Telco": telco
            }

            console.log(`🚀 Gửi SMS: ${duplicateSmsId}`);
            console.log(`➡️  SMS: ${JSON.stringify(MaLoi23, null, 2)}`);

            const response = await sendCHUBBAPI.SendChubb(
                MaLoi23.IsCheckDuplicate,
                MaLoi23.SmsId,
                MaLoi23.Brandname,
                MaLoi23.IsPrior,
                MaLoi23.PhoneNumber,
                MaLoi23.Content,
                MaLoi23.ContentType,
                MaLoi23.RequestTime,
                MaLoi23.Telco
            ); MaLoi23


            const statusCode = response.status();
            const responseBody = await response.json();

            console.log(`📩 Status: ${statusCode}`)
            console.log(`📄 Body: ${JSON.stringify(responseBody, null, 2)}`);

            expect(statusCode).toBe(200);
            expect(responseBody.ResultCode).toBe("23");
            expect(responseBody.ResultMessage).toBe("SmsId is duplicated");
        }
    });

    // test(`Testcase 12: CHUBB Send - Mã 99: Timeout`, async ({ sendCHUBBAPI, generateRandomData }) => {
    //     for (let i = 0; i <= 2; i++) {// gửi 1 sms 
    //         const { smsId, content } = generateRandomData();

    //         console.log(`🚀 Testcase 12: CHUBB Send - Thất bại => Gửi lần ${i}: smsId: ${smsId}, content: ${content} `);

    //         const MaLoi99 =
    //         {
    //             "IsCheckDuplicate": IsCheckDuplicate,
    //             "SmsId": smsId,
    //             "Brandname": brandname,
    //             "IsPrior": IsPrior,
    //             "PhoneNumber": PhoneNumber,
    //             "Content": content,
    //             "ContentType": ContentType,
    //             "RequestTime": RequestTime,
    //             "Telco": telco
    //         }

    //         console.log(`🚀 Gửi SMS: ${smsId}`);
    //         console.log(`➡️  SMS: ${JSON.stringify(MaLoi99, null, 2)}`);

    //         const response = await sendCHUBBAPI.SendChubb(
    //             MaLoi99.IsCheckDuplicate,
    //             MaLoi99.SmsId,
    //             MaLoi99.Brandname,
    //             MaLoi99.IsPrior,
    //             MaLoi99.PhoneNumber,
    //             MaLoi99.Content,
    //             MaLoi99.ContentType,
    //             MaLoi99.RequestTime,
    //             MaLoi99.Telco
    //         ); MaLoi99


    //         const statusCode = response.status();
    //         const responseBody = await response.json();

    //         console.log(`📩 Status: ${statusCode}`)
    //         console.log(`📄 Body: ${JSON.stringify(responseBody, null, 2)}`);

    //         expect(statusCode).toBe(200);
    //         expect(responseBody.ResultCode).toBe("99");
    //         expect(responseBody.ResultMessage).toBe("Timeout");
    //     }
    // });

    // test(`Testcase 13: CHUBB Send - Mã 100: SystemError`, async ({ sendCHUBBAPI, generateRandomData }) => {
    //     for (let i = 0; i <= 2; i++) {// gửi 1 sms 
    //         const { smsId, content } = generateRandomData();

    //         console.log(`🚀 Testcase 13: CHUBB Send - Thất bại => Gửi lần ${i}: smsId: ${smsId}, content: ${content} `);

    //         const MaLoi100 =
    //         {
    //             "IsCheckDuplicate": IsCheckDuplicate,
    //             "SmsId": smsId,
    //             "Brandname": brandname,
    //             "IsPrior": IsPrior,
    //             "PhoneNumber": PhoneNumber,
    //             "Content": content,
    //             "ContentType": ContentType,
    //             "RequestTime": RequestTime,
    //             "Telco": telco
    //         }

    //         console.log(`🚀 Gửi SMS: ${smsId}`);
    //         console.log(`➡️  SMS: ${JSON.stringify(MaLoi100, null, 2)}`);

    //         const response = await sendCHUBBAPI.SendChubb(
    //             MaLoi100.IsCheckDuplicate,
    //             MaLoi100.SmsId,
    //             MaLoi100.Brandname,
    //             MaLoi100.IsPrior,
    //             MaLoi100.PhoneNumber,
    //             MaLoi100.Content,
    //             MaLoi100.ContentType,
    //             MaLoi100.RequestTime,
    //             MaLoi100.Telco
    //         ); MaLoi100


    //         const statusCode = response.status();
    //         const responseBody = await response.json();

    //         console.log(`📩 Status: ${statusCode}`)
    //         console.log(`📄 Body: ${JSON.stringify(responseBody, null, 2)}`);

    //         expect(statusCode).toBe(200);
    //         expect(responseBody.ResultCode).toBe("100");
    //         expect(responseBody.ResultMessage).toBe("SystemError");
    //     }
    // });


});




