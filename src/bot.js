const { request, expect } = require("@playwright/test");
const config = require("./config");

async function runApiBot() {
    console.log("---BOT STARTING---");
    const apiContext = await request.newContext({
        baseURL: config.baseURL,
    });
    console.log("Connection created. no browser opened");
    try {
        const loginResponse = await apiContext.post(config.endpoints.login, {
            data: {
                username: config.credentials.username,
                password: config.credentials.password
            }
        });
        console.log(`Login Status: ${loginResponse.status()}`);
        expect(loginResponse.status()).toBe(200);
        const loginData = await loginResponse.json();
        const accessToken = loginData.accessToken;
        expect (accessToken).toBeTruthy();
        expect(loginData.username).toBe(config.credentials.username);

        console.log(`Logged in as: ${loginData.firstName} ${loginData.lastName}`);
        console.log(`Access Token: ${accessToken.substring(0, 25)}...`);
        const profileResponse = await apiContext.get(config.endpoints.profile, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });
        expect(profileResponse.status()).toBe(200);
        const profileData = await profileResponse.json();
        expect(profileData.email).toBe(loginData.email);
        console.log(`Server confirmed session for: ${profileData.email}`);
        const newTodo = {
            todo: "Learn API testing with Playwright",
            completed: false,
            userId: loginData.id
        };
        const createResponse = await apiContext.post(config.endpoints.createTodo, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            },
            data: newTodo
        });
        console.log(`Create todo status: ${createResponse.status()}`);
        expect(createResponse.status()).toBe(201);
        const createTodo = await createResponse.json();
            expect(createTodo.todo).toBe(newTodo.todo);
            expect(createTodo.completed).toBe(false);
            expect(createTodo.userId).toBe(loginData.id);
        console.log(`Server create todo:`, createTodo);
        const updateResponse = await apiContext.put(config.endpoints.updateTodo, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            },
            data: {
                completed: true
            }
        });
        console.log(`Update todo status: ${updateResponse.status()}`);
        expect(updateResponse.status()).toBe(200);
        const updateTodo = await updateResponse.json();
        expect(updateTodo.id).toBe(1);
        expect(updateTodo.completed).toBe(true);
        console.log("Server updated todo:", updateTodo);
    } catch (error) {
        console.error(`BOT ERROR:`, error.message);
        process.exitCode = 1;
    } finally {
        await apiContext.dispose();
        console.log("Connection closed.");
    }
}   
    runApiBot();