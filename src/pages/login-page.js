
export default function loginPage(page) {
    const userName = page.getByRole("textbox", { name: 'user-name' })
    const password = page.getByRole("textbox", { name: 'password' })
    const loginButton = page.getByRole("textbox", { name: 'login-button' })
    return { userName, password, loginButton }
}
