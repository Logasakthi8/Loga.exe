async function call(path, options) {
  const res = await fetch(path, { headers: { "Content-Type": "application/json" }, ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong");
  return data;
}
export const getProjects = () => call("/api/projects");
export const chat = (message) => call("/api/ai/chat", { method: "POST", body: JSON.stringify({ message }) });

export const analyze = (requirement) =>
  call("/api/simulation/analyze", {
    method: "POST", 
    body: JSON.stringify({
      description: requirement
    })
  });

export const sendInquiry = (form) => call("/api/contact", { method: "POST", body: JSON.stringify(form) });
