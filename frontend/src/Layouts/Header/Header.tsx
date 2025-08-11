export default function Header() {
  return (
    <div className="h-20 w-screen px-44 ">
      <div className="bg-[#55423d] h-full grid grid-cols-12 text-[#fffffe]">
        <div className="col-span-3 flex justify-center items-center p-2 gap-1">
          <img
            src="./images/coffee/cf4.png"
            className="object-cover h-16 rounded-full "
            alt=""
          />
          <div>
            <h2 className="text-2xl font-bold">Team Coffee</h2>
          </div>
        </div>
        <div className="col-span-5 px-4 py-5 flex">
          <input
            type="text"
            placeholder="What are you find ?"
            className="w-full h-full border-1 px-2 py-1 rounded-tl-md rounded-bl-md hover:cursor-pointer"
          />
          <button className="bg-[#ffc0ad] p-2 rounded-tr-md rounded-br-md hover:cursor-pointer hover:bg-[#271c19] hover:transition hover:duration-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              className="size-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
              />
            </svg>
          </button>
        </div>
        <div className="col-span-2 flex justify-center items-center gap-5 text-2xl font-black">
          <p className="hover:cursor-pointer hover:text-[#ffc0ad] hover:transition hover:duration-700">
            Coffee
          </p>
          <p className="hover:cursor-pointer hover:text-[#ffc0ad] hover:transition hover:duration-700">
            Beer
          </p>
        </div>
        <div className="col-span-2 flex justify-center items-center text-sm gap-4 px-3">
          <div className=" flex flex-col justify-center items-center gap-2 hover:text-[#ffc0ad] hover:transition hover:duration-700 hover:cursor-pointer font-bold">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              className="size-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
              />
            </svg>
            <p>Anh Miet Thu</p>
          </div>
          <div className="flex flex-col justify-center items-center gap-2 hover:text-[#ffc0ad] hover:transition hover:duration-700 hover:cursor-pointer font-bold">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              className="size-6"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15M12 9l3 3m0 0-3 3m3-3H2.25"
              />
            </svg>

            <p>Logout</p>
          </div>
        </div>
      </div>
    </div>
  );
}
