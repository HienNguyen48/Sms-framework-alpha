import { APIRequestContext } from "@playwright/test";

export class SendCHUBBAPI {
    request: APIRequestContext;
    baseURL: string;
    endPoint: string = '/chubb/api/sms';
    access_token: string;

    constructor(request: APIRequestContext, access_token: string, baseURL: string) {
        this.request = request;
        this.access_token = access_token;
        this.baseURL = baseURL;
    }

    async SendChubb(IsCheckDuplicate: boolean, SmsId: string, Brandname: string, IsPrior: boolean, PhoneNumber: string, Content: string, ContentType: string, RequestTime: string, Telco?: string) {
        const url: string = `${this.baseURL}${this.endPoint}`
        const response = await this.request.post(url, {
            headers: {
                Authorization: `Bearer ${this.access_token}`,
                'Content-Type': 'application/json'
            },
            data: {
                "IsCheckDuplicate": IsCheckDuplicate,
                "SmsId": SmsId,
                "Brandname": Brandname,
                "IsPrior": IsPrior,
                "PhoneNumber": PhoneNumber,
                "Content": Content,
                "ContentType": ContentType,
                "RequestTime": RequestTime,
                "Telco": Telco
            },

        });
        return response;
    }

    async checkPhoneNumber(PhoneNumber: string) {
        switch (true) {
            case PhoneNumber.startsWith("0"):
                console.log(`✅ ${PhoneNumber} hợp lệ (đầu 0)`);
                return "valid_0";

            case PhoneNumber.startsWith("84"):
                console.log(`✅ ${PhoneNumber} hợp lệ (đầu 84)`);
                return "valid_84";

            default:
                console.log(`❌ ${PhoneNumber} không hợp lệ (không bắt đầu bằng 0 hoặc 84)`);
                return "invalid";
        }

    }


}