// Gọi máy chủ cục bộ. Mọi lỗi đều thành Error có nội dung cho người dùng đọc, theo tiếng đang chọn.
import { t, tr } from "./i18n.js";

async function request(path, options) {
  let response;
  try {
    response = await fetch(path, options);
  } catch {
    throw new Error(t("Chương trình đã dừng. Hãy mở lại bằng run_app.bat rồi tải lại trang."));
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(tr(data.error) || t("Máy chủ báo lỗi {code}", { code: response.status }));
  return data;
}

export function get(name, params = {}) {
  const query = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== "" && v != null));
  return request(`/api/${name}?${query}`);
}

export function post(name, body = {}) {
  return request(`/api/${name}`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
}

export function uploadCsv(file) {
  return request("/api/import", { method: "POST", headers: { "Content-Type": "text/csv" }, body: file });
}
