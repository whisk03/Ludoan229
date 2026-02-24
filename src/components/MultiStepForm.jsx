import React, { useState } from "react";
import "./MultiStepForm.css";

const MultiStepForm = () => {
  const [step, setStep] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [direction, setDirection] = useState("forward"); // Track direction for animation
  const [formData, setFormData] = useState({
    soldierName: "",
    enlistmentYear: "",
    unit: "",
    visitorName: "",
    dob: "",
    idCard: "",
    phone: "",
    email: "",
    address: "",
    relationship: "",
    visitorCount: "",
    soldierDob: "",
    soldierAddress: "",
  });
  const [error, setError] = useState(false);
  const [nameWarning, setNameWarning] = useState("");

  // Cấu hình đầy đủ các bước dựa trên ảnh
  const stepsConfig = [
    {
      key: "soldierName",
      label: "Họ và tên của quân nhân",
      type: "text",
      placeholder: "Ví dụ: Nguyễn Văn A",
    },
    {
      key: "enlistmentYear",
      label: "Chiến sĩ nhập ngũ năm nào?",
      type: "radio",
      options: ["Năm 2025", "Năm 2026"],
    },
    {
      key: "unit",
      label: "Đơn vị của quân nhân",
      type: "radio",
      options: [
        "Đại đội 4, Tiểu đoàn 2",
        "Đại đội 5, Tiểu đoàn 2",
        "Đại đội 6, Tiểu đoàn 2",
      ],
    },
    {
      key: "visitorName",
      label: "Họ và tên của người đăng ký thăm",
      type: "text",
      placeholder: "Nhập họ tên người thăm...",
    },
    {
      key: "dob",
      label: "Ngày tháng năm sinh của người đăng ký thăm",
      type: "date",
    },
    {
      key: "idCard",
      label: "Số CCCD/ CĂN CƯỚC của người đăng ký thăm",
      type: "text",
      placeholder: "Ví dụ: 019200125478",
    },
    {
      key: "phone",
      label: "Số điện thoại của người đăng ký thăm",
      type: "tel",
      placeholder: "Vui lòng điền số điện thoại hợp lệ",
    },
    {
      key: "email",
      label: "Email (Không bắt buộc)",
      type: "email",
      placeholder: "nhập email để nhận thông báo...",
      required: false, // KHÔNG bắt buộc
    },
    {
      key: "address",
      label: "Địa chỉ của người đăng ký thăm",
      type: "text",
      placeholder: "Ví dụ: Quốc Oai, Hà Nội",
    },
    {
      key: "relationship",
      label: "Mối quan hệ với quân nhân",
      type: "radio",
      options: ["Bố", "Mẹ", "Anh/Chị/Em ruột", "Anh/Chị/Em họ", "Bạn bè"],
    },
    {
      key: "visitorCount",
      label: "Số lượng người thăm",
      type: "text",
      placeholder: "Ví dụ: 03",
    },
    {
      key: "soldierExtra",
      label: "Điền thông tin cá nhân của quân nhân",
      type: "multi",
      fields: [
        { key: "soldierDob", placeholder: "Ngày tháng năm sinh", type: "date" },
        {
          key: "soldierAddress",
          placeholder: "Địa chỉ nơi cư trú",
          type: "text",
        },
      ],
    },
  ];

  const handleNext = async () => {
    setDirection("forward");
    if (step < 2) {
      setStep(step + 1);
      return;
    }

    const currentConfig = stepsConfig[step - 2];

    // Validation: Kiểm tra nếu chưa nhập thông tin
    if (currentConfig.type === "multi") {
      if (!formData.soldierDob || !formData.soldierAddress) {
        setError(true);
        return;
      }
    } else if (
      currentConfig.required !== false &&
      !formData[currentConfig.key]
    ) {
      setError(true);
      return;
    }

    if (step === stepsConfig.length + 1) {
      await submitToDatabase();
    } else {
      setError(false);
      setStep(step + 1);
    }
  };

  // animation class based on navigation direction
  const animClass =
    direction === "forward" ? "slide-in-right" : "slide-in-left";

  const submitToDatabase = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/registrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) setIsSubmitted(true);
    } catch (err) {
      alert("Lỗi kết nối đến Server (Đảm bảo bạn đã chạy Node.js)");
    }
  };

  // Màn hình Thank You
  if (isSubmitted) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#a3d133] p-4">
        <div className="w-full max-w-2xl rounded-lg bg-[#fdfcf0] p-16 text-center shadow-xl">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full border-2 border-green-500 text-3xl text-green-500">
            ✔
          </div>
          <h1 className="mb-4 text-4xl font-bold text-green-800">Thank You!</h1>
          <p className="text-gray-600">Your submission has been received!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#a3d133] p-4 font-sans">
      {/* 1. Màn hình Chào mừng */}
      {step === 0 && (
        <div
          className={`${animClass} w-full max-w-lg overflow-hidden rounded-lg bg-[#fdfcf0] text-center shadow-xl`}
        >
          <div className="p-8">
            <div className="mx-auto my-3 flex items-center justify-center">
              <img
                src="/assets/img/logo_229.png"
                alt="Logo"
                className="h-16 w-16"
              />
            </div>
            <h1 className="mb-4 text-2xl font-bold text-green-800 uppercase">
              Chào mừng
            </h1>
            <p className="text-sm text-gray-600">
              Bạn đến với trang đăng ký thăm người thân Lữ đoàn 229 - Binh chủng
              Công binh
            </p>
          </div>
          <button
            onClick={handleNext}
            className="flex w-full items-center justify-center gap-2 bg-[#388e3c] py-4 font-bold text-white hover:bg-green-700"
          >
            BẮT ĐẦU →
          </button>
        </div>
      )}

      {/* 2. Màn hình Chào mừng 2 */}
      {step === 1 && (
        <div
          className={`${animClass} w-full max-w-lg overflow-hidden rounded-lg bg-[#fdfcf0] text-center shadow-xl`}
        >
          <div className="p-8">
            <h2 className="mb-4 text-xl font-semibold text-green-800">
              Đăng ký thăm người thân Lữ đoàn 229
            </h2>
            <p className="text-sm text-gray-500 italic">
              Vui lòng điền thông tin chính xác để thủ tục diễn ra nhanh chóng!
            </p>
          </div>
          <button
            onClick={handleNext}
            className="w-full bg-[#388e3c] py-4 font-bold text-white hover:bg-green-700"
          >
            TIẾP THEO →
          </button>
        </div>
      )}

      {/* 3. Các bước khảo sát */}
      {step >= 2 && step <= stepsConfig.length + 1 && (
        <div key={step} className={`${animClass} w-full max-w-2xl`}>
          <h2 className="mb-6 text-center font-semibold text-green-900">
            Đăng ký thăm người thân Lữ đoàn 229
          </h2>
          <div
            className={`${animClass} form-container relative overflow-hidden rounded-lg bg-white shadow-2xl`}
          >
            <div className="flex min-h-62.5 flex-col justify-center p-10">
              <label className="mb-6 block text-xl font-medium text-red-500">
                {stepsConfig[step - 2].label} *
              </label>

              {stepsConfig[step - 2].type === "multi" ? (
                <div className="space-y-4">
                  {stepsConfig[step - 2].fields.map((field) => (
                    <div key={field.key} className="mb-4 text-left">
                      <label className="mb-1 block text-sm font-medium text-gray-700">
                        {field.label}{" "}
                        {field.required && (
                          <span className="text-red-500">*</span>
                        )}
                      </label>

                      <input
                        type={field.type}
                        className={`input-focus w-full rounded-md border p-3 transition-all duration-300 outline-none ${
                          error && field.required && !formData[field.key]
                            ? "border-red-500 shadow-lg shadow-red-200"
                            : "border-gray-300 focus:border-blue-500 focus:shadow-lg focus:shadow-blue-200"
                        }`}
                        placeholder={field.placeholder}
                        value={formData[field.key] || ""}
                        onChange={(e) => {
                          let val = e.target.value;
                          if (field.key === "soldierName") {
                            // allow only letters (unicode) and spaces
                            const sanitized = val.replace(/[^\p{L}\s]/gu, "");
                            if (sanitized !== val) {
                              setNameWarning("Chỉ nhập chữ và khoảng trắng");
                              setTimeout(() => setNameWarning(""), 3000);
                            }
                            val = sanitized;
                          }
                          setFormData({
                            ...formData,
                            [field.key]: val,
                          });
                          setError(false);
                        }}
                        onPaste={(e) => {
                          if (field.key === "soldierName") {
                            const pasted = (
                              e.clipboardData || window.clipboardData
                            ).getData("text");
                            const sanitized = pasted.replace(
                              /[^\p{L}\s]/gu,
                              "",
                            );
                            if (sanitized !== pasted) {
                              setNameWarning("Chỉ nhập chữ và khoảng trắng");
                              setTimeout(() => setNameWarning(""), 3000);
                            }
                            e.preventDefault();
                            setFormData({
                              ...formData,
                              [field.key]: sanitized,
                            });
                          }
                        }}
                      />
                      {field.key === "soldierName" && nameWarning && (
                        <p className="warning-fade mt-1 text-xs text-red-500">
                          {nameWarning}
                        </p>
                      )}
                      {field.key === "soldierName" && (
                        <p className="mt-1 text-xs text-blue-500 italic">
                          💡 Định dạng hợp lệ: Ví dụ "Nguyễn Văn A"
                        </p>
                      )}

                      {/* CHÈN GHI CHÚ TẠI ĐÂY */}
                      {field.key === "email" && (
                        <p className="mt-1 text-xs text-blue-500 italic">
                          💡 Nhập email nếu bạn muốn nhận thông báo tự động về
                          tình trạng phê duyệt.
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : stepsConfig[step - 2].type === "radio" ? (
                <div className="space-y-3">
                  {stepsConfig[step - 2].options.map((opt) => (
                    <label
                      key={opt}
                      className={`radio-option flex cursor-pointer items-center rounded-lg border p-3 transition-all duration-300 ${
                        formData[stepsConfig[step - 2].key] === opt
                          ? "border-green-500 bg-green-50 shadow-md shadow-green-200"
                          : "border-gray-200 hover:border-green-300 hover:bg-green-50"
                      }`}
                    >
                      <input
                        type="radio"
                        className="h-4 w-4 text-green-600 transition-transform duration-300"
                        checked={formData[stepsConfig[step - 2].key] === opt}
                        onChange={() => {
                          setFormData({
                            ...formData,
                            [stepsConfig[step - 2].key]: opt,
                          });
                          setError(false);
                        }}
                      />
                      <span className="ml-3 text-gray-700">{opt}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <input
                  type={stepsConfig[step - 2].type}
                  className={`input-underline w-full border-b-2 p-3 transition-all duration-300 outline-none ${
                    error
                      ? "border-red-500 shadow-lg shadow-red-100"
                      : "border-blue-400 focus:border-blue-600 focus:shadow-lg focus:shadow-blue-100"
                  }`}
                  placeholder={stepsConfig[step - 2].placeholder}
                  value={formData[stepsConfig[step - 2].key]}
                  onChange={(e) => {
                    let val = e.target.value;
                    // If this field is the soldier name, strip any digits so user can only enter letters
                    if (stepsConfig[step - 2].key === "soldierName") {
                      val = val.replace(/\d+/g, "");
                    }
                    setFormData({
                      ...formData,
                      [stepsConfig[step - 2].key]: val,
                    });
                    setError(false);
                  }}
                  onPaste={(e) => {
                    // sanitize pasted content
                    const pasted = (
                      e.clipboardData || window.clipboardData
                    ).getData("text");
                    let val = pasted;
                    if (stepsConfig[step - 2].key === "soldierName") {
                      val = val.replace(/\d+/g, "");
                    }
                    e.preventDefault();
                    setFormData({
                      ...formData,
                      [stepsConfig[step - 2].key]: val,
                    });
                    setError(false);
                  }}
                />
              )}
            </div>

            <div className="relative flex border-t">
              <button
                onClick={() => {
                  setDirection("backward");
                  setStep(step - 1);
                }}
                className="flex-1 border-r border-green-800 bg-[#3a8b3d] py-4 font-bold text-white transition-all hover:bg-green-700"
              >
                ← TRANG TRƯỚC
              </button>

              {/* Cảnh báo đỏ khi chưa nhập */}
              {error && (
                <div className="error-shake absolute bottom-16 left-1/2 -translate-x-1/2 rounded bg-red-600 px-2 py-1 text-[10px] text-white">
                  This field is required.
                </div>
              )}

              <button
                onClick={handleNext}
                className="flex-1 bg-[#3a8b3d] py-4 font-bold text-white uppercase transition-all hover:bg-green-700"
              >
                {step === stepsConfig.length + 1
                  ? "Xác nhận đăng ký"
                  : "Trang tiếp theo →"}
              </button>
            </div>
          </div>

          {/* Progress Dots */}
          <div className="mt-12 flex flex-col items-center">
            <div className="mb-2 flex items-center gap-4">
              {[...Array(stepsConfig.length)].map((_, i) => (
                <div
                  key={i}
                  className={`h-2 w-2 rounded-full transition-all ${i === step - 2 ? "scale-150 bg-white shadow-[0_0_8px_white]" : "bg-green-200 opacity-50"}`}
                />
              ))}
            </div>
            <span className="rounded-full bg-black/20 px-3 py-1 text-xs font-bold text-white">
              {step - 1} of 12
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiStepForm;
