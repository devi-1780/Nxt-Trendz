export default function Login() {
  return (
    <div className="flex flex-col md:flex-row justify-around p-[10%]">
      <div className="w-[50%]">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-login-img.png"
          alt="login"
          className="w-[100%]"
        />
      </div>
      <div className="shadow p-[3em] w-[40%]">
        <form>
          <img
            src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png"
            alt="logo"
            width={200}
          />
          <div className="my-4">
            <label htmlFor="username" className="block">
              USERNAME
            </label>
            <input
              id="username"
              type="text"
              placeholder="username"
              value={""}
              className="px-4 py-2 bg-gray-200 rounded w-[80%]"
            />
          </div>
          <div className="my-4">
            <label htmlFor="password" className="block">
              PASSWORD
            </label>
            <input
              id="password"
              type="text"
              placeholder="password"
              value={""}
              className="px-4 py-2 bg-gray-200 rounded w-[80%]"
            />
          </div>
          <div className="my-4">
            <input
              type="button"
              className="px-4 py-2 bg-blue-700 rounded text-white w-[80%]"
              value="Login"
            />
          </div>
        </form>
      </div>
    </div>
  );
}
