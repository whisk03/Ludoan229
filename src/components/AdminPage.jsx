import React, { useEffect, useState } from "react";

function AdminPage() {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const ADMIN_KEY = "QUAN_NHAN_229_SECURE"; // header expected by backend
  const API_BASE = "http://localhost:5000";

  const fetchRegistrations = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/api/registrations`, {
        headers: { "x-admin-key": ADMIN_KEY },
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || `HTTP ${res.status}`);
      }
      const data = await res.json();
      setRegistrations(data);
    } catch (err) {
      setError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistrations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateStatus = async (id, status, reason = "") => {
    try {
      const res = await fetch(`${API_BASE}/api/registrations/status/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, reason }),
      });
      if (!res.ok) throw new Error("Update failed");
      await fetchRegistrations();
    } catch (err) {
      alert("Không thể cập nhật trạng thái: " + err.message);
    }
  };

  const removeRegistration = async (id) => {
    if (!confirm("Xác nhận xóa bản ghi này?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/registrations/delete/${id}`);
      if (!res.ok) throw new Error("Delete failed");
      await fetchRegistrations();
    } catch (err) {
      alert("Không thể xóa: " + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/assets/img/logo_229.png"
              alt="logo"
              className="h-12 w-12"
            />
            <h1 className="text-2xl font-bold">Admin - Quản lý đăng ký</h1>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/assets/img/logo_229.png"
              download
              className="rounded bg-blue-600 px-3 py-2 text-white"
            >
              Tải logo
            </a>
            <a
              href={`${API_BASE}/api/export-excel`}
              className="rounded bg-green-600 px-3 py-2 text-white"
            >
              Xuất Excel
            </a>
            <button
              onClick={fetchRegistrations}
              className="rounded bg-slate-700 px-3 py-2 text-white"
            >
              Làm mới
            </button>
          </div>
        </header>

        {error && (
          <div className="mb-4 rounded border border-red-300 bg-red-50 p-3 text-red-700">
            Lỗi: {error}
          </div>
        )}

        {loading ? (
          <div>Đang tải...</div>
        ) : (
          <div className="overflow-x-auto rounded bg-white shadow">
            <table className="w-full table-auto text-sm">
              <thead className="bg-slate-100 text-left">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Quân nhân</th>
                  <th className="px-4 py-3">Người thăm</th>
                  <th className="px-4 py-3">SĐT</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Trạng thái</th>
                  <th className="px-4 py-3">Ghi chú</th>
                  <th className="px-4 py-3">Ngày</th>
                  <th className="px-4 py-3">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {registrations.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-6 text-center text-slate-500"
                    >
                      Không có bản ghi
                    </td>
                  </tr>
                )}

                {registrations.map((r, i) => (
                  <tr
                    key={r._id}
                    className={`border-t transition-shadow hover:shadow-lg ${
                      r.status === "approved"
                        ? "border-l-4 border-green-400 bg-green-100"
                        : r.status === "rejected"
                          ? "border-l-4 border-red-400 bg-red-100"
                          : "bg-white hover:bg-slate-50"
                    }`}
                  >
                    <td className="px-4 py-3 align-top">{i + 1}</td>
                    <td className="px-4 py-3 align-top">
                      {r.soldierName || "-"}
                    </td>
                    <td className="px-4 py-3 align-top">
                      {r.visitorName || "-"}
                    </td>
                    <td className="px-4 py-3 align-top">{r.phone || "-"}</td>
                    <td className="px-4 py-3 align-top">{r.email || "-"}</td>
                    <td className="px-4 py-3 align-top">
                      <span
                        className={`inline-block rounded px-3 py-1 ${
                          r.status === "approved"
                            ? "bg-green-300 font-semibold text-green-900"
                            : r.status === "rejected"
                              ? "bg-red-300 font-semibold text-red-900"
                              : "bg-white text-slate-800"
                        }`}
                      >
                        {r.status || "pending"}
                      </span>
                    </td>
                    <td className="px-4 py-3 align-top">{r.reason || ""}</td>
                    <td className="px-4 py-3 align-top">
                      {new Date(r.submittedAt).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 align-top">
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateStatus(r._id, "approved")}
                          className="rounded bg-green-600 px-3 py-1 text-white"
                        >
                          Duyệt
                        </button>
                        <button
                          onClick={async () => {
                            const reason = window.prompt("Lý do từ chối:");
                            if (reason === null) return; // user cancelled
                            if (reason.trim() === "") {
                              alert("Vui lòng nhập lý do từ chối.");
                              return;
                            }
                            await updateStatus(
                              r._id,
                              "rejected",
                              reason.trim(),
                            );
                          }}
                          className="rounded bg-red-600 px-3 py-1 text-white"
                        >
                          Từ chối
                        </button>
                        <button
                          onClick={() => removeRegistration(r._id)}
                          className="rounded bg-gray-500 px-3 py-1 text-white"
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPage;
