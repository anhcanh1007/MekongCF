export default function Login() {
  return (
    <div className="grid grid-cols-9 px-44">
      <div className="col-span-4 h-screen py-8">
        <img
          src="./images/login/bg4.jpg"
          alt=""
          className="w-full h-full object-cover rounded-tl-xl rounded-bl-xl"
        />
      </div>
      <div className="col-span-5 py-8 h-screen">
        <div className="p-12 bg-linear-to-b/oklch from-[#412615] to-[#ba5a21] rounded-tr-xl rounded-br-xl  w-full h-full">
          <form className="bg-[#e7c8b2]/15 w-full h-full rounded-3xl flex flex-col px-20 text-[#f5d0a7]">
            <div className="mt-14 text-center text-3xl font-bold ">
              <h1>Khai báo danh tính</h1>
            </div>
            <div className="mt-12 text-2xl flex flex-col gap-7">
              <div className="flex flex-col gap-3">
                <p>Tên đăng nhập</p>
                <input
                  type="text"
                  placeholder="Nhập tên zô..."
                  className="border-1 px-2 py-2 text-xl rounded-md hover:cursor-pointer hover:border-amber-600 hover:transition hover:duration-500 focus:text-white"
                />
              </div>
              <div className="flex flex-col gap-3">
                <p>Mật khẩu</p>
                <input
                  className="border-1 px-2 py-2 text-xl rounded-md hover:border-amber-600 hover:transition hover:duration-500 focus:text-white"
                  type="password"
                  placeholder="*******"
                />
              </div>
            </div>
            <div className="mt-12 text-center">
              <button className="w-full h-full py-4 rounded-2xl text-2xl bg-linear-to-r from-[#9a3d1b] to-[#ebc9ad] hover:cursor-pointer hover:bg-linear-90 hover:from-[#ebc9ad] hover:to-[#9a3d1b] hover:transition hover:text-white hover:duration-700 hover:ease-in-out">
                Géc Go
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
