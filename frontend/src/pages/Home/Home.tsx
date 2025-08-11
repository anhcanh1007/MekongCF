import { useState } from "react";

export default function Home() {
  const images = [
    "./images/together/b1.jpg",
    "./images/together/b2.jpg",
    "./images/together/b3.jpg",
    "./images/together/b4.jpg",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImg = () => {
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 200);
  };

  const prevImg = () => {
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    }, 200);
  };

  return (
    <>
      <div className="px-44 mt-6">
        <div className="relative w-full">
          <button
            onClick={prevImg}
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-[#ffc0ad] hover:cursor-pointer hover:bg-cyan-400 hover:duration-700 hover:transition rounded-2xl p-2"
          >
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
                d="M15.75 19.5 8.25 12l7.5-7.5"
              />
            </svg>
          </button>
          <div className="flex justify-center items-center">
            <img
              src={images[currentIndex]}
              alt=""
              className="block w-[1080px] h-[500px] object-cover rounded-2xl"
            />
          </div>

          <button
            onClick={nextImg}
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#ffc0ad] hover:cursor-pointer hover:bg-cyan-400 hover:duration-700 hover:transition rounded-2xl p-2"
          >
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
                d="m8.25 4.5 7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </div>
        <div className="grid grid-cols-12 mt-6 gap-4">
          <div className="col-span-5 flex flex-col justify-between shadow-2xl rounded-3xl">
            <div className="grid grid-cols-4 gap-4 p-6 justify-center items-center text-red-600 font-bold">
              <div className="col-span-2">
                <img
                  src="./images/danger/i2.jpg"
                  alt=""
                  className="rounded-4xl"
                />
              </div>
              <div className="col-span-2">
                <a href="https://www.vinmec.com/vie/bai-viet/tac-hai-cua-hut-thuoc-la-toi-suc-khoe-vi">
                  Tác hại của hút thuốc lá tới sức khỏe
                </a>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 p-6 justify-center items-center text-red-600 font-bold">
              <div className="col-span-2">
                <img
                  src="./images/danger/i3.jpg"
                  alt=""
                  className="rounded-4xl"
                />
              </div>
              <div className="col-span-2">
                <a href="https://www.vinmec.com/vie/bai-viet/cafe-tot-hay-khong-tot-vi">
                  Điều gì xảy ra với cơ thể bạn khi bạn uống cà phê hàng ngày
                </a>
              </div>
            </div>
          </div>
          <div className="col-span-2 flex justify-center items-center ">
            <img
              src="./images/danger/i1.png"
              alt=""
              className="shadow-red-700 shadow-2xl rounded-xl "
            />
          </div>
          <div className="col-span-5 flex flex-col justify-between shadow-2xl rounded-3xl">
            <div className="grid grid-cols-4 gap-4 p-6 justify-center items-center text-red-600 font-bold">
              <div className="col-span-2">
                <a href="Uống nhiều bia rượu gây bệnh gì?">
                  Uống nhiều rượu bia gây bệnh gì?
                </a>
              </div>
              <div className="col-span-2">
                <img
                  src="./images/danger/i4.jpg"
                  alt=""
                  className="rounded-4xl"
                />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-4 p-6 justify-center items-center text-red-600 font-bold">
              <div className="col-span-2">
                <a href="https://hoseiki.vn/anh-gai-cute/?srsltid=AfmBOopmwI-EXk9zO8xI42NPf749Ev0Xz2G9bcNCYD6jzlLbdPyPaQIR">
                  Thư giãn đôi mắt
                </a>
              </div>
              <div className="col-span-2">
                <img
                  src="./images/danger/i5.jpg"
                  alt=""
                  className="rounded-4xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#ebc9ae] mt-12">
        <div className="text-center font-bold py-10 text-4xl mb-8">
          <h3>MEMBER TEAM</h3>
        </div>
        <div className="px-44 grid-cols-12 grid gap-6 pb-20">
          <div className="col-span-3 flex flex-col gap-4 text-center border-1 border-amber-100 p-6 shadow-2xl rounded-3xl items-center">
            <img
              src="./images/member/anh.jpg"
              alt=""
              className="rounded-full w-[180px] h-[180px]"
            />
            <div className="mt-4">
              <p className="text-2xl font-bold mb-2">Nguyễn Quốc Dũng</p>
              <i className="text-md text-[#9656a1] font-bold text-center">
                Kỹ sư IT ăn lương QLDA
              </i>
            </div>
          </div>
          <div className="col-span-3 flex flex-col gap-4 text-center items-center  border-1 border-amber-100 py-6 px-4 shadow-2xl rounded-3xl ">
            <img
              src="./images/member/anh.jpg"
              alt=""
              className="rounded-full w-[180px] h-[180px]"
            />
            <div className="mt-4">
              <p className="text-2xl font-bold mb-2">Trà Bảo Danh</p>
              <i className="text-md text-[#9656a1] font-bold text-center">
                Máy dập Long An
              </i>
            </div>
          </div>
          <div className="col-span-3 flex flex-col gap-4 text-center items-center  border-1 border-amber-100 py-6 px-4 shadow-2xl rounded-3xl ">
            <img
              src="./images/member/anh.jpg"
              alt=""
              className="rounded-full w-[180px] h-[180px]"
            />
            <div className="mt-4">
              <p className="text-2xl font-bold mb-2">Nguyễn Khánh Hưng</p>
              <i className="text-md text-[#9656a1] font-bold text-center">
                Kế toán thống kê kiêm Kế toán trưởng Coffee
              </i>
            </div>
          </div>
          <div className="col-span-3 flex flex-col gap-4 text-center items-center  border-1 border-amber-100 p-6 shadow-2xl rounded-3xl ">
            <img
              src="./images/member/anh.jpg"
              alt=""
              className="rounded-full w-[180px] h-[180px]"
            />
            <div className="mt-4">
              <p className="text-2xl font-bold mb-2">Nguyễn Tuấn Anh</p>
              <i className="text-md text-[#9656a1] font-bold text-center">
                Anh Miệt Thứ sông nước miền Tây
              </i>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
