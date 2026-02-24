import React from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  return (
    <>
      <meta charSet="UTF-8" />
      <link rel="icon" type="image/png" href="/assets/img/logo_229.png" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Lữ đoàn 229</title>
      <div id="app" />
      <div id="container">
        <div className="">
          <div className="css-dfrnoq css-tiz6eh css-9lfs0e banner-v2-container">
            <div className="css-jz9nkp">
              <svg width={24} height={24} fill="none" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M13.992 12a.5.5 0 0 1 .5.507l-.002.172c-.049 1.564-.265 2.983-.598 4.064-.189.615-.425 1.149-.71 1.54-.276.38-.67.717-1.182.717-.513 0-.906-.337-1.183-.717-.284-.391-.52-.925-.71-1.54l-.055-.185c-.09-.322.175-.626.508-.605a.52.52 0 0 1 .467.375l.036.121c.173.561.369.98.563 1.246.2.276.333.305.374.305s.172-.028.374-.305c.194-.266.39-.685.562-1.246.3-.977.507-2.304.554-3.799l.002-.158a.5.5 0 0 1 .5-.492M7.44 10.054c.322-.091.625.173.606.506a.52.52 0 0 1-.374.467l-.122.037c-.56.172-.98.368-1.246.562-.277.202-.304.335-.304.374 0 .04.027.172.304.374.267.194.685.39 1.246.563.977.3 2.304.506 3.8.553l.157.002a.5.5 0 0 1-.015 1l-.171-.003c-1.564-.049-2.983-.264-4.065-.596-.614-.19-1.148-.426-1.54-.71C5.336 12.906 5 12.513 5 12s.336-.906.716-1.183c.392-.284.926-.52 1.54-.71zm5.238-.543c1.564.048 2.983.264 4.065.596.615.19 1.149.426 1.54.71.38.277.717.67.717 1.183s-.337.906-.717 1.183c-.391.284-.925.52-1.54.71q-.09.027-.185.053c-.322.09-.625-.174-.605-.508a.52.52 0 0 1 .374-.465l.122-.037c.561-.172.98-.368 1.246-.562.277-.202.305-.335.305-.374 0-.04-.028-.172-.305-.374-.267-.194-.685-.39-1.246-.562-.977-.301-2.304-.508-3.799-.554l-.158-.002a.5.5 0 0 1 .015-1zM12 5c.512 0 .906.337 1.182.717.285.391.521.925.71 1.54q.028.09.054.183a.484.484 0 0 1-.508.606.52.52 0 0 1-.467-.375l-.035-.12c-.172-.561-.368-.98-.562-1.246C12.172 6.028 12.039 6 12 6c-.04 0-.174.029-.374.305-.194.266-.39.685-.563 1.246-.31 1.01-.52 2.393-.558 3.949A.51.51 0 0 1 10 12a.49.49 0 0 1-.495-.5c.038-1.634.257-3.12.602-4.243.19-.615.426-1.149.71-1.54.277-.38.67-.717 1.183-.717"
                ></path>
              </svg>
            </div>
            <div className="">
              <div className="tailwind css-uwf2km css-10v5rb">
                <div className="min-h-screen">
                  <header className="fixed top-0 right-0 left-0 z-50 border-b border-slate-700 bg-slate-900/95 backdrop-blur-md">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                      <div className="flex h-16 items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img
                            src="/assets/img/logo_229.png"
                            alt="Huy hiệu Đoàn Công Binh Sông Đà"
                            className="h-12 w-12 object-contain"
                            style={{ backgroundColor: "transparent" }}
                          />
                          <h1 className="text-xl font-bold text-white">
                            Lữ đoàn 229 - Binh chủng Công binh
                          </h1>
                        </div>
                        <nav className="hidden space-x-8 md:flex">
                          <button className="text-gray-300 transition-colors hover:text-white">
                            Trang chủ
                          </button>
                          <button className="text-gray-300 transition-colors hover:text-white">
                            Sứ mệnh
                          </button>
                          <button className="text-gray-300 transition-colors hover:text-white">
                            Đơn vị
                          </button>
                          <button className="text-gray-300 transition-colors hover:text-white">
                            Giá trị cốt lõi
                          </button>
                          <button className="text-gray-300 transition-colors hover:text-white">
                            Tuyển dụng
                          </button>
                          <button className="text-gray-300 transition-colors hover:text-white">
                            Liên hệ
                          </button>
                        </nav>
                        <div className="hidden md:block">
                          <button
                            onClick={() => navigate("/form")}
                            data-slot="button"
                            className="focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-md bg-red-600 px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition-all outline-none hover:bg-red-700 focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 has-[>svg]:px-3 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                          >
                            Đăng ký thăm người thân
                          </button>
                        </div>
                        <div className="md:hidden">
                          <button className="text-gray-300 hover:text-white">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width={24}
                              height={24}
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="lucide lucide-menu"
                            >
                              <line x1={4} x2={20} y1={12} y2={12} />
                              <line x1={4} x2={20} y1={6} y2={6} />
                              <line x1={4} x2={20} y1={18} y2={18} />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </header>
                  <main>
                    <section id="home">
                      {/* class="pt-16" */}
                      <div className="relative h-175 overflow-hidden">
                        <img
                          src="/assets/img/anh_cong_binh_2.jpg"
                          alt="Lực lượng công binh Việt Nam"
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-linear-to-r from-slate-900/95 via-slate-900/80 to-slate-900/60"></div>
                        <div className="relative mx-auto flex h-full max-w-7xl items-center p-3 px-4 sm:px-6 lg:px-8">
                          <div className="max-w-3xl text-white">
                            <div className="mb-6 flex items-center gap-3">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={48}
                                height={48}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-shield text-red-500"
                              >
                                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                              </svg>
                              <div className="h-12 w-1 bg-red-500"></div>
                              <span className="font-semibold tracking-wider text-red-500 uppercase">
                                Bảo vệ Tổ quốc
                              </span>
                            </div>
                            <h2 className="mb-6 text-5xl md:text-6xl">
                              Đoàn công binh sông Đà. Mở đường thắng lợi
                            </h2>
                            <p className="mb-8 text-xl leading-relaxed text-gray-200 md:text-2xl">
                              Phục vụ đất nước với sự tận tâm không ngừng nghỉ.
                              Bảo vệ các giá trị của chúng ta, bảo vệ tự do, và
                              đảm bảo hòa bình cho các thế hệ mai sau.
                            </p>
                            <div className="flex flex-col gap-4 sm:flex-row">
                              <button
                                onClick={() => navigate("/form")}
                                data-slot="button"
                                className="focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md bg-red-600 px-8 text-lg font-medium whitespace-nowrap text-white transition-all outline-none hover:bg-red-700 focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 has-[>svg]:px-4 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                              >
                                Đăng ký thăm người thân
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={20}
                                  height={20}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-arrow-right ml-2"
                                >
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                              <button
                                data-slot="button"
                                className="focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md border border-white bg-transparent px-8 text-lg font-medium whitespace-nowrap text-white transition-all outline-none hover:bg-white/10 focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 has-[>svg]:px-4 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                              >
                                Tìm hiểu thêm
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
                    <section id="mission" className="bg-white py-20">
                      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid items-center gap-12 md:grid-cols-2">
                          <div>
                            <div className="mb-4 inline-block rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-700">
                              SỨ MỆNH CỦA CHÚNG TÔI
                            </div>
                            <h2 className="mb-6 text-4xl text-slate-900 md:text-5xl">
                              Bảo vệ Tổ quốc và Nhân dân
                            </h2>
                            <p className="mb-6 text-lg leading-relaxed text-slate-600">
                              Lữ đoàn 229 - Binh chủng Công binh là một đơn vị
                              chiến đấu tinh nhuệ, luôn sẵn sàng thực hiện mọi
                              nhiệm vụ được giao, bảo vệ độc lập, chủ quyền và
                              toàn vẹn lãnh thổ của Tổ quốc.
                            </p>
                            <p className="mb-8 text-lg leading-relaxed text-slate-600">
                              Với tinh thần cách mạng kiên cường, kỷ luật nghiêm
                              minh và bản lĩnh chiến đấu cao, chúng tôi luôn nỗ
                              lực hoàn thành xuất sắc nhiệm vụ được giao, góp
                              phần xây dựng nền quốc phòng toàn dân vững mạnh.
                            </p>
                            <div className="grid grid-cols-3 gap-6">
                              <div className="text-center">
                                <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-lg bg-slate-900">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={28}
                                    height={28}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-shield text-red-500"
                                  >
                                    <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                                  </svg>
                                </div>
                                <div className="mb-1 text-2xl font-bold text-slate-900">
                                  70+
                                </div>
                                <div className="text-sm text-slate-600">
                                  Năm lịch sử
                                </div>
                              </div>
                              <div className="text-center">
                                <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-lg bg-slate-900">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={28}
                                    height={28}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-users text-red-500"
                                  >
                                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                                    <circle cx={9} cy={7} r={4} />
                                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                  </svg>
                                </div>
                                <div className="mb-1 text-2xl font-bold text-slate-900">
                                  1000+
                                </div>
                                <div className="text-sm text-slate-600">
                                  Cán bộ chiến sĩ
                                </div>
                              </div>
                              <div className="text-center">
                                <div className="mb-3 inline-flex h-16 w-16 items-center justify-center rounded-lg bg-slate-900">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={28}
                                    height={28}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-globe text-red-500"
                                  >
                                    <circle cx={12} cy={12} r={10} />
                                    <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
                                    <path d="M2 12h20" />
                                  </svg>
                                </div>
                                <div className="mb-1 text-2xl font-bold text-slate-900">
                                  100+
                                </div>
                                <div className="text-sm text-slate-600">
                                  Nhiệm vụ
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="relative">
                            <img
                              src="/assets/img/anh_PCCC.jpg"
                              alt="Quân đội nhân dân Việt Nam"
                              className="h-112.5 w-full rounded-lg object-cover shadow-2xl"
                            />
                            <div className="absolute -right-6 -bottom-6 -z-10 h-48 w-48 rounded-lg bg-slate-900"></div>
                          </div>
                        </div>
                      </div>
                    </section>
                    <section id="branches" className="bg-slate-50 py-20">
                      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-16 text-center">
                          <div className="mb-4 inline-block rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-700">
                            CÁC ĐƠN VỊ TRỰC THUỘC
                          </div>
                          <h2 className="mb-4 text-4xl text-slate-900 md:text-5xl">
                            Đoàn kết - Chiến đấu - Thắng lợi
                          </h2>
                          <p className="mx-auto max-w-3xl text-lg text-slate-600">
                            Các đơn vị trực thuộc của Lữ đoàn với những chức
                            năng nhiệm vụ khác nhau, cùng nhau xây dựng một lực
                            lượng công binh tinh nhuệ, hiện đại.
                          </p>
                        </div>
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                          <div
                            data-slot="card"
                            className="bg-card text-card-foreground group flex cursor-pointer flex-col gap-6 rounded-xl border border-slate-200 transition-all duration-300 hover:shadow-xl"
                          >
                            <div
                              data-slot="card-header"
                              className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6"
                            >
                              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-green-700 transition-transform group-hover:scale-110">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={32}
                                  height={32}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-hammer text-white"
                                >
                                  <path d="m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9" />
                                  <path d="m18 15 4-4" />
                                  <path d="m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5" />
                                </svg>
                              </div>
                              <h4
                                data-slot="card-title"
                                className="mb-2 text-2xl text-slate-900"
                              >
                                Tiểu đoàn 1
                              </h4>
                              <div className="mb-3 text-sm font-semibold text-red-600 italic">
                                "Kiên cường chiến đấu"
                              </div>
                              <p
                                data-slot="card-description"
                                className="text-base text-slate-600"
                              >
                                Chuyên thực hiện các nhiệm vụ công binh chiến
                                trường, phá dỡ công sự địch.
                              </p>
                            </div>
                          </div>
                          <div
                            data-slot="card"
                            className="bg-card text-card-foreground group flex cursor-pointer flex-col gap-6 rounded-xl border border-slate-200 transition-all duration-300 hover:shadow-xl"
                          >
                            <div
                              data-slot="card-header"
                              className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6"
                            >
                              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-blue-900 transition-transform group-hover:scale-110">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={32}
                                  height={32}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-wrench text-white"
                                >
                                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                                </svg>
                              </div>
                              <h4
                                data-slot="card-title"
                                className="mb-2 text-2xl text-slate-900"
                              >
                                Tiểu đoàn 2
                              </h4>
                              <div className="mb-3 text-sm font-semibold text-red-600 italic">
                                "Xây dựng vững chắc"
                              </div>
                              <p
                                data-slot="card-description"
                                className="text-base text-slate-600"
                              >
                                Thi công các công trình quân sự, cầu đường, hầm
                                hào phục vụ chiến đấu.
                              </p>
                            </div>
                          </div>
                          <div
                            data-slot="card"
                            className="bg-card text-card-foreground group flex cursor-pointer flex-col gap-6 rounded-xl border border-slate-200 transition-all duration-300 hover:shadow-xl"
                          >
                            <div
                              data-slot="card-header"
                              className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6"
                            >
                              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-sky-600 transition-transform group-hover:scale-110">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={32}
                                  height={32}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-truck text-white"
                                >
                                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                                  <path d="M15 18H9" />
                                  <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                                  <circle cx={17} cy={18} r={2} />
                                  <circle cx={7} cy={18} r={2} />
                                </svg>
                              </div>
                              <h4
                                data-slot="card-title"
                                className="mb-2 text-2xl text-slate-900"
                              >
                                Tiểu đoàn 3
                              </h4>
                              <div className="mb-3 text-sm font-semibold text-red-600 italic">
                                "Cơ động nhanh nhạy"
                              </div>
                              <p
                                data-slot="card-description"
                                className="text-base text-slate-600"
                              >
                                Bảo đảm cơ động cho lực lượng, vận chuyển vật tư
                                phục vụ chiến đấu.
                              </p>
                            </div>
                          </div>
                          <div
                            data-slot="card"
                            className="bg-card text-card-foreground group flex cursor-pointer flex-col gap-6 rounded-xl border border-slate-200 transition-all duration-300 hover:shadow-xl"
                          >
                            <div
                              data-slot="card-header"
                              className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6"
                            >
                              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-red-700 transition-transform group-hover:scale-110">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={32}
                                  height={32}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-radio text-white"
                                >
                                  <path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9" />
                                  <path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5" />
                                  <circle cx={12} cy={12} r={2} />
                                  <path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5" />
                                  <path d="M19.1 4.9C23 8.8 23 15.1 19.1 19" />
                                </svg>
                              </div>
                              <h4
                                data-slot="card-title"
                                className="mb-2 text-2xl text-slate-900"
                              >
                                Đại đội Thông tin
                              </h4>
                              <div className="mb-3 text-sm font-semibold text-red-600 italic">
                                "Liên lạc thông suốt"
                              </div>
                              <p
                                data-slot="card-description"
                                className="text-base text-slate-600"
                              >
                                Đảm bảo thông tin liên lạc thông suốt trong mọi
                                điều kiện tác chiến.
                              </p>
                            </div>
                          </div>
                          <div
                            data-slot="card"
                            className="bg-card text-card-foreground group flex cursor-pointer flex-col gap-6 rounded-xl border border-slate-200 transition-all duration-300 hover:shadow-xl"
                          >
                            <div
                              data-slot="card-header"
                              className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6"
                            >
                              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-orange-600 transition-transform group-hover:scale-110">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={32}
                                  height={32}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-map text-white"
                                >
                                  <path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"></path>
                                  <path d="M15 5.764v15" />
                                  <path d="M9 3.236v15" />
                                </svg>
                              </div>
                              <h4
                                data-slot="card-title"
                                className="mb-2 text-2xl text-slate-900"
                              >
                                Trung đội Trinh sát
                              </h4>
                              <div className="mb-3 text-sm font-semibold text-red-600 italic">
                                "Mắt thần tai thánh"
                              </div>
                              <p
                                data-slot="card-description"
                                className="text-base text-slate-600"
                              >
                                Thu thập tình báo, trinh sát địch tình phục vụ
                                chỉ huy tác chiến.
                              </p>
                            </div>
                          </div>
                          <div
                            data-slot="card"
                            className="bg-card text-card-foreground group flex cursor-pointer flex-col gap-6 rounded-xl border border-slate-200 transition-all duration-300 hover:shadow-xl"
                          >
                            <div
                              data-slot="card-header"
                              className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6"
                            >
                              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-lg bg-indigo-900 transition-transform group-hover:scale-110">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={32}
                                  height={32}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-hard-hat text-white"
                                >
                                  <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
                                  <path d="M14 6a6 6 0 0 1 6 6v3" />
                                  <path d="M4 15v-3a6 6 0 0 1 6-6" />
                                  <rect
                                    x={2}
                                    y={15}
                                    width={20}
                                    height={4}
                                    rx={1}
                                  />
                                </svg>
                              </div>
                              <h4
                                data-slot="card-title"
                                className="mb-2 text-2xl text-slate-900"
                              >
                                Đại đội Sửa chữa
                              </h4>
                              <div className="mb-3 text-sm font-semibold text-red-600 italic">
                                "Kỹ thuật tinh thông"
                              </div>
                              <p
                                data-slot="card-description"
                                className="text-base text-slate-600"
                              >
                                Bảo đảm kỹ thuật vũ khí trang bị, phương tiện
                                cho đơn vị.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
                    <section
                      id="values"
                      className="bg-slate-900 py-20 text-white"
                    >
                      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-16 text-center">
                          <div className="mb-4 inline-block rounded-full bg-red-600 px-4 py-2 text-sm font-semibold text-white">
                            GIÁ TRỊ CỐT LÕI
                          </div>
                          <h2 className="mb-4 text-4xl md:text-5xl">
                            Nền tảng của sự xuất sắc
                          </h2>
                          <p className="mx-auto max-w-3xl text-lg text-gray-300">
                            Những giá trị cốt lõi này định hướng mọi quyết định
                            và hành động của chúng tôi. Chúng xác định con người
                            chúng tôi với tư cách là người chiến sĩ và người bảo
                            vệ Tổ quốc.
                          </p>
                        </div>
                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                          <div className="group text-center">
                            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-red-600 transition-transform group-hover:scale-110">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={36}
                                height={36}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-medal"
                              >
                                <path d="M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15"></path>
                                <path d="M11 12 5.12 2.2" />
                                <path d="m13 12 5.88-9.8" />
                                <path d="M8 7h8" />
                                <circle cx={12} cy={17} r={5} />
                                <path d="M12 18v-2h-.5" />
                              </svg>
                            </div>
                            <h3 className="mb-4 text-2xl font-bold">
                              Trung thành
                            </h3>
                            <p className="leading-relaxed text-gray-300">
                              Trung thành tuyệt đối với Đảng, với Tổ quốc và
                              nhân dân, sẵn sàng hy sinh vì độc lập tự do của
                              dân tộc.
                            </p>
                          </div>
                          <div className="group text-center">
                            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-red-600 transition-transform group-hover:scale-110">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={36}
                                height={36}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-heart"
                              >
                                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path>
                              </svg>
                            </div>
                            <h3 className="mb-4 text-2xl font-bold">
                              Dũng cảm
                            </h3>
                            <p className="leading-relaxed text-gray-300">
                              Không sợ gian khổ, hy sinh, kiên quyết chiến đấu,
                              bảo vệ từng tấc đất của Tổ quốc.
                            </p>
                          </div>
                          <div className="group text-center">
                            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-red-600 transition-transform group-hover:scale-110">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={36}
                                height={36}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-target"
                              >
                                <circle cx={12} cy={12} r={10} />
                                <circle cx={12} cy={12} r={6} />
                                <circle cx={12} cy={12} r={2} />
                              </svg>
                            </div>
                            <h3 className="mb-4 text-2xl font-bold">Kỷ luật</h3>
                            <p className="leading-relaxed text-gray-300">
                              Nghiêm chỉnh chấp hành mệnh lệnh, luật lệnh, điều
                              lệnh quân đội, xây dựng đơn vị vững mạnh toàn
                              diện.
                            </p>
                          </div>
                          <div className="group text-center">
                            <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-full bg-red-600 transition-transform group-hover:scale-110">
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={36}
                                height={36}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-users-round"
                              >
                                <path d="M18 21a8 8 0 0 0-16 0" />
                                <circle cx={10} cy={8} r={5} />
                                <path d="M22 20c0-3.37-2-6.5-4-8a5 5 0 0 0-.45-8.3" />
                              </svg>
                            </div>
                            <h3 className="mb-4 text-2xl font-bold">
                              Đoàn kết
                            </h3>
                            <p className="leading-relaxed text-gray-300">
                              Đoàn kết, gắn bó, yêu thương giúp đỡ lẫn nhau,
                              cùng nhau vượt qua mọi khó khăn thử thách.
                            </p>
                          </div>
                        </div>
                        <div className="relative mt-16">
                          <img
                            src="/assets/img/anh_cong_binh_5.jpg"
                            alt="Lễ diễu hành quân đội"
                            className="h-150 w-full rounded-lg object-cover shadow-2xl"
                          />
                        </div>
                      </div>
                    </section>
                    <section id="careers" className="bg-white py-20">
                      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-16 grid gap-12 lg:grid-cols-2">
                          <div>
                            <div className="mb-4 inline-block rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-700">
                              THAM GIA QUÂN ĐỘI
                            </div>
                            <h2 className="mb-6 text-4xl text-slate-900 md:text-5xl">
                              Phục vụ Tổ quốc
                            </h2>
                            <p className="mb-6 text-lg leading-relaxed text-slate-600">
                              Nghề nghiệp quân nhân không chỉ là một công
                              việc—đó là lời kêu gọi phục vụ một điều gì đó lớn
                              lao hơn bản thân. Dù bạn đang tìm kiếm những thử
                              thách mới, cơ hội học tập, hay một cách để tạo ra
                              sự khác biệt thực sự, quân đội mang đến những cơ
                              hội sẽ rèn luyện và biến đổi bạn.
                            </p>
                            <p className="mb-8 text-lg leading-relaxed text-slate-600">
                              Hãy gia nhập đội ngũ hàng nghìn cán bộ, chiến sĩ
                              đã lựa chọn cống hiến cuộc đời mình để bảo vệ đất
                              nước và phục vụ đồng bào.
                            </p>
                            <div className="flex flex-col gap-4 sm:flex-row">
                              <button
                                data-slot="button"
                                className="focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md bg-red-600 px-6 text-sm font-medium whitespace-nowrap text-white transition-all outline-none hover:bg-red-700 focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 has-[>svg]:px-4 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                              >
                                Bắt đầu hành trình
                              </button>
                              <button
                                data-slot="button"
                                className="focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-background text-foreground hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50 inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md border border-slate-300 px-6 text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 has-[>svg]:px-4 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                              >
                                Tìm hiểu thêm
                              </button>
                            </div>
                          </div>
                          <div className="relative">
                            <img
                              src="/assets/img/anh_cong_binh_4.jpg"
                              alt="Huấn luyện quân sự"
                              className="h-125 w-full rounded-lg object-cover shadow-2xl"
                            />
                          </div>
                        </div>
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                          <div
                            data-slot="card"
                            className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border border-slate-200 transition-shadow hover:shadow-lg"
                          >
                            <div
                              data-slot="card-header"
                              className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6"
                            >
                              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-900">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={24}
                                  height={24}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-graduation-cap text-red-500"
                                >
                                  <path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
                                  <path d="M22 10v6" />
                                  <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
                                </svg>
                              </div>
                              <h4
                                data-slot="card-title"
                                className="mb-2 text-lg"
                              >
                                Đào tạo và Học tập
                              </h4>
                              <p
                                data-slot="card-description"
                                className="text-slate-600"
                              >
                                Được đào tạo chuyên môn nghiệp vụ, nâng cao
                                trình độ văn hóa và kỹ năng lãnh đạo.
                              </p>
                            </div>
                          </div>
                          <div
                            data-slot="card"
                            className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border border-slate-200 transition-shadow hover:shadow-lg"
                          >
                            <div
                              data-slot="card-header"
                              className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6"
                            >
                              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-900">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={24}
                                  height={24}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-briefcase text-red-500"
                                >
                                  <path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                                  <rect
                                    width={20}
                                    height={14}
                                    x={2}
                                    y={6}
                                    rx={2}
                                  />
                                </svg>
                              </div>
                              <h4
                                data-slot="card-title"
                                className="mb-2 text-lg"
                              >
                                Phát triển nghề nghiệp
                              </h4>
                              <p
                                data-slot="card-description"
                                className="text-slate-600"
                              >
                                Có cơ hội thăng tiến, phát triển sự nghiệp quân
                                ngũ với nhiều bậc cấp bậc quân hàm.
                              </p>
                            </div>
                          </div>
                          <div
                            data-slot="card"
                            className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border border-slate-200 transition-shadow hover:shadow-lg"
                          >
                            <div
                              data-slot="card-header"
                              className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6"
                            >
                              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-900">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={24}
                                  height={24}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-trending-up text-red-500"
                                >
                                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                  <polyline points="16 7 22 7 22 13" />
                                </svg>
                              </div>
                              <h4
                                data-slot="card-title"
                                className="mb-2 text-lg"
                              >
                                Lương và phụ cấp
                              </h4>
                              <p
                                data-slot="card-description"
                                className="text-slate-600"
                              >
                                Nhận lương, phụ cấp theo quy định, được hưởng
                                các chế độ ưu đãi của người lính.
                              </p>
                            </div>
                          </div>
                          <div
                            data-slot="card"
                            className="bg-card text-card-foreground flex flex-col gap-6 rounded-xl border border-slate-200 transition-shadow hover:shadow-lg"
                          >
                            <div
                              data-slot="card-header"
                              className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 pt-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6"
                            >
                              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-900">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={24}
                                  height={24}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-heart text-red-500"
                                >
                                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                                </svg>
                              </div>
                              <h4
                                data-slot="card-title"
                                className="mb-2 text-lg"
                              >
                                Chăm sóc sức khỏe
                              </h4>
                              <p
                                data-slot="card-description"
                                className="text-slate-600"
                              >
                                Được khám chữa bệnh miễn phí, chăm sóc sức khỏe
                                toàn diện cho bản thân và gia đình.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
                    <section id="contact" className="bg-slate-50 py-20">
                      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mb-16 text-center">
                          <div className="mb-4 inline-block rounded-full bg-red-100 px-4 py-2 text-sm font-semibold text-red-700">
                            LIÊN HỆ VỚI CHÚNG TÔI
                          </div>
                          <h2 className="mb-4 text-4xl text-slate-900 md:text-5xl">
                            Sẵn sàng phục vụ?
                          </h2>
                          <p className="mx-auto max-w-2xl text-lg text-slate-600">
                            Hãy bước đầu tiên hướng tới một sự nghiệp phi
                            thường. Liên hệ với chúng tôi ngay hôm nay để tìm
                            hiểu về các cơ hội trong Lữ đoàn 229.
                          </p>
                        </div>
                        <div className="grid gap-12 md:grid-cols-2">
                          <div>
                            <h3 className="mb-6 text-2xl font-bold text-slate-900">
                              Thông tin liên hệ
                            </h3>
                            <div className="space-y-6">
                              <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-900">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={24}
                                    height={24}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-map-pin text-red-500"
                                  >
                                    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                                    <circle cx={12} cy={10} r={3} />
                                  </svg>
                                </div>
                                <div className="flex">
                                  <h4 className="mb-1 font-semibold text-slate-900">
                                    Địa chỉ
                                  </h4>
                                  <p className="text-slate-600">
                                    Lữ đoàn 229 - Binh chủng Công binh
                                    <br />
                                    Khu vực phòng thủ
                                    <br />
                                    Việt Nam
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-900">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={24}
                                    height={24}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-phone text-red-500"
                                  >
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                                  </svg>
                                </div>
                                <div>
                                  <h4 className="mb-1 font-semibold text-slate-900">
                                    Điện thoại
                                  </h4>
                                  <p className="text-slate-600">
                                    024.xxxx.xxxx
                                  </p>
                                  <p className="text-slate-600">
                                    Thứ Hai - Thứ Sáu: 8:00 - 17:00
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-900">
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={24}
                                    height={24}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-mail text-red-500"
                                  >
                                    <rect
                                      width={20}
                                      height={16}
                                      x={2}
                                      y={4}
                                      rx={2}
                                    />
                                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                                  </svg>
                                </div>
                                <div>
                                  <h4 className="mb-1 font-semibold text-slate-900">
                                    Email
                                  </h4>
                                  <p className="text-slate-600">
                                    luudoan229@mod.gov.vn
                                  </p>
                                </div>
                              </div>
                            </div>
                            <div className="mt-8">
                              <img
                                src="/assets/img/anh_cong_binh_6.jpg"
                                alt="Lực lượng quân đội"
                                className="h-64 w-full rounded-lg object-cover shadow-lg"
                              />
                            </div>
                          </div>
                          <div className="rounded-lg bg-white p-8 shadow-lg">
                            <h3 className="mb-6 text-2xl font-bold text-slate-900">
                              Đăng ký thông tin
                            </h3>
                            <form className="space-y-6">
                              <div>
                                <label
                                  data-slot="label"
                                  className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
                                  htmlFor="name"
                                >
                                  Họ và tên *
                                </label>
                                <input
                                  type="text"
                                  data-slot="input"
                                  className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input bg-input-background focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive mt-1 flex h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                                  id="name"
                                  name="name"
                                  required=""
                                  placeholder="Nguyễn Văn A"
                                  defaultValue=""
                                />
                              </div>
                              <div>
                                <label
                                  data-slot="label"
                                  className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
                                  htmlFor="email"
                                >
                                  Địa chỉ Email *
                                </label>
                                <input
                                  type="email"
                                  data-slot="input"
                                  className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input bg-input-background focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive mt-1 flex h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                                  id="email"
                                  name="email"
                                  required=""
                                  placeholder="email@example.com"
                                  defaultValue=""
                                />
                              </div>
                              <div>
                                <label
                                  data-slot="label"
                                  className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
                                  htmlFor="phone"
                                >
                                  Số điện thoại *
                                </label>
                                <input
                                  type="tel"
                                  data-slot="input"
                                  className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input bg-input-background focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive mt-1 flex h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-[3px] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                                  id="phone"
                                  name="phone"
                                  required=""
                                  placeholder={"0912345678"}
                                  defaultValue=""
                                />
                              </div>
                              <div>
                                <label
                                  data-slot="label"
                                  className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
                                  htmlFor="unit"
                                >
                                  Đơn vị quan tâm *
                                </label>
                                <button
                                  type="button"
                                  role="combobox"
                                  aria-controls="radix-:r0:"
                                  aria-expanded="false"
                                  aria-autocomplete="none"
                                  dir="ltr"
                                  data-state="closed"
                                  data-placeholder=""
                                  data-slot="select-trigger"
                                  data-size="default"
                                  className="border-input data-placeholder:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 bg-input-background mt-1 flex w-full items-center justify-between gap-2 rounded-md border px-3 py-2 text-sm whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                                >
                                  <span
                                    data-slot="select-value"
                                    style={{ pointerEvents: "none" }}
                                  >
                                    Chọn đơn vị
                                  </span>
                                  <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width={24}
                                    height={24}
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="lucide lucide-chevron-down size-4 opacity-50"
                                    aria-hidden="true"
                                  >
                                    <path d="m6 9 6 6 6-6" />
                                  </svg>
                                </button>
                                <select
                                  aria-hidden="true"
                                  tabIndex={-1}
                                  style={{
                                    position: "absolute",
                                    border: 0,
                                    width: 1,
                                    height: 1,
                                    padding: 0,
                                    margin: "-1px",
                                    overflow: "hidden",
                                    clip: "rect(0px, 0px, 0px, 0px)",
                                    whiteSpace: "nowrap",
                                    overflowWrap: "normal",
                                  }}
                                >
                                  <option value="tieudoan1">Tiểu đoàn 1</option>
                                  <option value="tieudoan2">Tiểu đoàn 2</option>
                                  <option value="tieudoan3">Tiểu đoàn 3</option>
                                  <option value="thongtin">
                                    Đại đội Thông tin
                                  </option>
                                  <option value="trinhsat">
                                    Đại đội Trinh sát
                                  </option>
                                  <option value="kythuat">
                                    Đại đội Kỹ thuật
                                  </option>
                                </select>
                              </div>
                              <div>
                                <label
                                  data-slot="label"
                                  className="flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
                                  htmlFor="message"
                                >
                                  Thông tin bổ sung
                                </label>
                                <textarea
                                  data-slot="textarea"
                                  className="border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 bg-input-background mt-1 flex field-sizing-content min-h-16 w-full resize-none rounded-md border px-3 py-2 text-base transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                                  id="message"
                                  name="message"
                                  placeholder="Cho chúng tôi biết thêm về bạn..."
                                  rows={4}
                                  defaultValue={""}
                                />
                              </div>
                              <button
                                data-slot="button"
                                className="focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive text-primary-foreground inline-flex h-10 w-full shrink-0 items-center justify-center gap-2 rounded-md bg-red-600 px-6 text-sm font-medium whitespace-nowrap text-amber-50 transition-all outline-none hover:bg-red-700 focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 has-[>svg]:px-4 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                                type="submit"
                              >
                                Gửi thông tin
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width={18}
                                  height={18}
                                  viewBox="0 0 24 24"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="lucide lucide-send ml-2"
                                >
                                  <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
                                  <path d="m21.854 2.147-10.94 10.939" />
                                </svg>
                              </button>
                              <p className="text-center text-xs text-slate-500">
                                Bằng cách gửi biểu mẫu này, bạn đồng ý để được
                                liên hệ. Thông tin của bạn sẽ được giữ bí mật.
                              </p>
                            </form>
                          </div>
                        </div>
                      </div>
                    </section>
                  </main>
                  <footer className="bg-slate-900 py-12 text-white">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                      <div className="mb-8 grid gap-8 md:grid-cols-4">
                        <div>
                          <div className="mb-4 flex items-center gap-3">
                            <img
                              src="/assets/img/logo_229.png"
                              alt="Huy hiệu Đoàn Công Binh Sông Đà"
                              className="h-10 w-10 object-contain"
                              style={{ backgroundColor: "transparent" }}
                            />
                            <h3 className="text-xl font-bold">LỮ ĐOÀN 229</h3>
                          </div>
                          <p className="leading-relaxed text-gray-400">
                            Bảo vệ Tổ quốc, phục vụ nhân dân với tinh thần trung
                            thành và dũng cảm từ năm 1951.
                          </p>
                        </div>
                        <div>
                          <h4 className="mb-4 font-semibold">Liên kết nhanh</h4>
                          <ul className="space-y-2 text-gray-400">
                            <li>
                              <a
                                href="#mission"
                                className="transition-colors hover:text-white"
                              >
                                Sứ mệnh
                              </a>
                            </li>
                            <li>
                              <a
                                href="#branches"
                                className="transition-colors hover:text-white"
                              >
                                Đơn vị
                              </a>
                            </li>
                            <li>
                              <a
                                href="#values"
                                className="transition-colors hover:text-white"
                              >
                                Giá trị cốt lõi
                              </a>
                            </li>
                            <li>
                              <a
                                href="#careers"
                                className="transition-colors hover:text-white"
                              >
                                Tuyển dụng
                              </a>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="mb-4 font-semibold">Tài nguyên</h4>
                          <ul className="space-y-2 text-gray-400">
                            <li>
                              <a
                                href="#"
                                className="transition-colors hover:text-white"
                              >
                                Cựu chiến binh
                              </a>
                            </li>
                            <li>
                              <a
                                href="#"
                                className="transition-colors hover:text-white"
                              >
                                Hỗ trợ gia đình
                              </a>
                            </li>
                            <li>
                              <a
                                href="#"
                                className="transition-colors hover:text-white"
                              >
                                Đào tạo
                              </a>
                            </li>
                            <li>
                              <a
                                href="#"
                                className="transition-colors hover:text-white"
                              >
                                Tin tức
                              </a>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <h4 className="mb-4 font-semibold">
                            Kết nối với chúng tôi
                          </h4>
                          <div className="mb-4 flex gap-4">
                            <a
                              href="#"
                              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-red-600"
                              aria-label="Facebook"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={20}
                                height={20}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-facebook"
                              >
                                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                              </svg>
                            </a>
                            <a
                              href="#"
                              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-red-600"
                              aria-label="Twitter"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={20}
                                height={20}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-twitter"
                              >
                                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                              </svg>
                            </a>
                            <a
                              href="#"
                              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-red-600"
                              aria-label="Instagram"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={20}
                                height={20}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-instagram"
                              >
                                <rect
                                  width={20}
                                  height={20}
                                  x={2}
                                  y={2}
                                  rx={5}
                                  ry={5}
                                />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                              </svg>
                            </a>
                            <a
                              href="#"
                              className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 transition-colors hover:bg-red-600"
                              aria-label="YouTube"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width={20}
                                height={20}
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-youtube"
                              >
                                <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                                <path d="m10 15 5-3-5-3z" />
                              </svg>
                            </a>
                          </div>
                          <p className="text-sm text-gray-400">
                            Đường dây nóng:
                            <br />
                            <span className="font-semibold text-white">
                              024.xxxx.xxxx
                            </span>
                          </p>
                        </div>
                      </div>
                      <div className="border-t border-slate-800 pt-8">
                        <div className="flex flex-col items-center justify-between gap-4 text-sm text-gray-400 md:flex-row">
                          <p>
                            © 2026 Lữ đoàn 229 - Binh chủng Công binh. Bản quyền
                            thuộc về Bộ Quốc phòng Việt Nam.
                          </p>
                          <div className="flex gap-6">
                            <a
                              href="#"
                              className="transition-colors hover:text-white"
                            >
                              Chính sách bảo mật
                            </a>
                            <a
                              href="#"
                              className="transition-colors hover:text-white"
                            >
                              Điều khoản sử dụng
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  </footer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default HomePage;
