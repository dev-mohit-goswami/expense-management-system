import api from "./api";

// Download PDF Report
export const downloadPdfReport = async () => {

  const response = await api.get("/report/pdf", {
    responseType: "blob",
  });

  const url = window.URL.createObjectURL(new Blob([response.data]));

  const link = document.createElement("a");

  link.href = url;

  link.setAttribute("download", "Expense_Report.pdf");

  document.body.appendChild(link);

  link.click();

  link.remove();

  window.URL.revokeObjectURL(url);
};

// Download Excel Report
export const downloadExcelReport = async () => {

  const response = await api.get("/report/excel", {
    responseType: "blob",
  });

  const url = window.URL.createObjectURL(new Blob([response.data]));

  const link = document.createElement("a");

  link.href = url;

  link.setAttribute("download", "Expense_Report.xlsx");

  document.body.appendChild(link);

  link.click();

  link.remove();

  window.URL.revokeObjectURL(url);
};