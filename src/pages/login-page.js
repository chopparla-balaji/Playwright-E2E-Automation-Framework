
export default function loginPage(page) {
    const userName = page.getByPlaceholder('Username')
    const password = page.getByPlaceholder("Password")
    const loginButton = page.getByTestId('login-button')
    return { userName, password, loginButton }
}
