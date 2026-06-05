import { test as base } from '../envEnvironment-variables-fixture';
import { LoginAPITest } from '../../pom/moi-truong-alpha/login-pom-iris-api';


type LoginFixture = {
    loginAPI: LoginAPITest;
    accessToken: string;
};

//Khởi tạo class login
export const test = base.extend<LoginFixture>({
    loginAPI: async ({ request, envEnvironmentVariables }, use) => {
        const baseURL = envEnvironmentVariables.getBaseURL("LOGIN");
        console.log("🌐 BASE_URL_LOGIN:", baseURL);
        const loginAPI = new LoginAPITest(request, baseURL);
        await use(loginAPI);

    },

    //Gọi login & lấy token
    accessToken: async ({ loginAPI }, use) => {
        const response = await loginAPI.UserLoginMTTest('password', 'iris', 'iris@123');
        const json = await response.json();
        //1 số api trả về toke & 1 số trả về access_token
        const token = json?.access_token || json?.token;

        if (!token) {
            throw new Error('❌ Không lấy được token khi đăng nhập');
        }

        await use(token);
    },
});

export { expect } from '@playwright/test';