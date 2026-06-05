import { APIRequestContext } from "@playwright/test";

export class VPBSendingAPI {
    request: APIRequestContext;
    baseURL: string;
    endPoint: string = '/api/sms';
    access_token: string;


    constructor(request: APIRequestContext, access_token: string, baseURL: string) {
        this.request = request;
        this.access_token = access_token;
        this.baseURL = baseURL;
    }

    async VPBSending(from: string, to: string, text: string, unicode: string, dlr: string, smsid: string, contentid: string) {
        const url: string = `${this.baseURL}${this.endPoint}`
        const response = await this.request.post(url, {
            headers: {
                Authorization: `Bearer ${this.access_token}`,
                'Content-Type': 'application/json'
            },
            data: {
                "from": from,
                "to": to,
                "text": text,
                "unicode": unicode,
                "dlr": dlr,
                "smsid": smsid,
                "contentid": contentid
            }
        })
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