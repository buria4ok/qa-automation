import { test } from "../../fixtures/app.fixture";
import { userFactory } from "entities/users/user.factory";


test("Dashboard loads successfully", async ({ ui, api }) => {
    const user = userFactory.createUser();
    await api.users.create(user);
    await ui.dashboard.openAndVerify();
});
