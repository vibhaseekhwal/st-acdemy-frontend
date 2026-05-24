import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateResultPdf = (resultData) => {
  if (!resultData?.user || !resultData?.exam) {
    console.error("Incomplete result data");
    return;
  }

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 15;
  let y = 12;

  // ─── Header Bar ───────────────────────────────────────
  doc.setFillColor(25, 85, 140);
  doc.rect(0, 0, pageWidth, 38, 'F');

  doc.setTextColor(255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.text("ST ACADEMY", pageWidth / 2, 22, { align: "center" });

  doc.setFontSize(13);
  doc.setFont("helvetica", "normal");
  doc.text(`Course/Batch - ${resultData.exam.batchName}`, pageWidth / 2, 32, { align: "center" });

  y = 48;

  const leftCol = margin + 8;
  const rightCol = pageWidth / 2 + 15;

  // ─── Student Info Box ─────────────────────────────────
  doc.setDrawColor(60, 60, 60);
  doc.setLineWidth(0.2);
  doc.rect(margin, y, pageWidth - margin * 2, 38, 'S');

  doc.setTextColor(30);
  doc.setFontSize(13);
  doc.setFont("helvetica", "bold");



  doc.text("Name :", leftCol, y + 12);
  doc.text("Application ID :", leftCol, y + 22);

  doc.setFont("helvetica", "normal");
  doc.text(resultData.user.name?.toUpperCase() || "—", leftCol + 38, y + 12);
  doc.text(resultData.user.applicationId || "—", leftCol + 38, y + 22);

  doc.setFont("helvetica", "bold");
  doc.text("Phone :", rightCol -5, y + 12);
  doc.text("Email :", rightCol -5, y + 22);

  doc.setFont("helvetica", "normal");
  doc.text(resultData.user.phone || "—", rightCol + 13, y + 12);
  doc.text(resultData.user.email || "—", rightCol + 13, y + 22);

  y += 52;

  // ─── SCORE TABLE (EXAM PERFORMANCE) ────────────────────────────────
  doc.setFontSize(16);
  doc.setTextColor(25, 85, 140);
  doc.setFont("helvetica", "bold");
  doc.text("EXAM PERFORMANCE", margin, y);
  y += 8;

  doc.setLineWidth(0.4);
  doc.setDrawColor(100);
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;

  const examColumns = [
    "Total Questions",
    "Attempted",
    "Correct",
    "Result"
  ];

  const wrong = (resultData.exam.attemptedQuestions || 0) - (resultData.exam.correctAnswers || 0);
  const totalMarks = (resultData.exam.totalQuestions || 0) * 4;
  const obtained = (resultData.exam.correctAnswers || 0) * 4 - wrong * 1;
  const percentage = totalMarks > 0 ? ((obtained / totalMarks) * 100).toFixed(1) : "0.0";

  const examRows = [[
    resultData.exam.totalQuestions || 0,
    resultData.exam.attemptedQuestions || 0,
    resultData.exam.correctAnswers || 0,
    resultData.exam.isPass ? "PASS" : "FAIL"
  ]];

  autoTable(doc, {
    startY: y,
    head: [examColumns],
    body: examRows,
    theme: 'grid',
    styles: {
      fontSize: 12,
      cellPadding: 6,
      textColor: [30, 30, 30],
      lineColor: [140, 140, 140],
      lineWidth: 0.1
    },
    headStyles: {
      fillColor: [25, 85, 140],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'center'
    },
    columnStyles: {
      0: { cellWidth: 45, halign: 'center' },
      1: { cellWidth: 45, halign: 'center' },
      2: { cellWidth: 45, halign: 'center' },
      3: { 
        cellWidth: 45, 
        halign: 'center', 
        fontStyle: 'bold',
        textColor: resultData.exam.isPass ? [0, 120, 0] : [180, 0, 0]
      }
    },
    margin: { left: margin, right: margin }
  });

  y = doc.lastAutoTable.finalY + 20;

  // ─── INTERVIEW STATUS TABLE ──────────────────────────────────────
  doc.setFontSize(16);
  doc.setTextColor(25, 85, 140);
  doc.setFont("helvetica", "bold");
  doc.text("INTERVIEW STATUS", margin, y);
  y += 8;

  doc.setLineWidth(0.4);
  doc.setDrawColor(100);
  doc.line(margin, y, pageWidth - margin, y);
  y += 6;

  const interviewColumns = [
    "Interview Schedule Status",
    "Interview Clear Status"
  ];

  const scheduleStatus = resultData.interview?.status || "PROCESSING";
  const clearStatus = resultData.interview?.clearStatus || "PENDING";

  // Color logic for schedule status
  const scheduleTextColor = 
    scheduleStatus === "SCHEDULED" ? [0, 128, 0] :
    scheduleStatus === "NOT_SCHEDULED" ? [200, 0, 0] :
    [100, 100, 100]; // grey for PROCESSING

  // Color logic for clear status
  const clearTextColor = 
    clearStatus === "CLEARED" ? [0, 128, 0] :
    clearStatus === "NOT_CLEARED" ? [200, 0, 0] :
    [160, 120, 0]; // orange for PENDING

  const interviewRows = [[scheduleStatus, clearStatus]];

  autoTable(doc, {
    startY: y,
    head: [interviewColumns],
    body: interviewRows,
    theme: 'grid',
    styles: {
      fontSize: 12,
      cellPadding: 8,
      textColor: [30, 30, 30],
      lineColor: [140, 140, 140],
      lineWidth: 0.1,
      halign: 'center',
      valign: 'middle'
    },
    headStyles: {
      fillColor: [25, 85, 140],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      halign: 'center'
    },
    columnStyles: {
      0: { 
        cellWidth: (pageWidth - margin * 2) / 2,
        textColor: scheduleTextColor,
        fontStyle: 'bold',
        fillColor: [245, 250, 245] // very light green tint
      },
      1: { 
        cellWidth: (pageWidth - margin * 2) / 2,
        textColor: clearTextColor,
        fontStyle: 'bold',
        fillColor: [250, 245, 245] // very light red tint
      }
    },
    margin: { left: margin, right: margin },
    rowPageBreak: 'avoid'
  });

  y = doc.lastAutoTable.finalY + 18;

  // ─── FINAL TRAINING STATUS ───────────────────────────────────────
  const trainingStatus = resultData.training?.status || "NOT_SELECTED";

  if (trainingStatus === "SELECTED") {
    doc.setFillColor(0, 128, 0);
    doc.setTextColor(255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.roundedRect(margin, y, pageWidth - margin * 2, 25, 6, 6, 'F');
    doc.text("CONGRATULATIONS! You are SELECTED for Training", 
             pageWidth / 2, y + 15, { align: "center" });
    y += 35;
  } else {
    doc.setFillColor(180, 0, 0);
    doc.setTextColor(255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.roundedRect(margin, y, pageWidth - margin * 2, 25, 6, 6, 'F');
    doc.text("NOT SELECTED for Training Program", 
             pageWidth / 2, y + 15, { align: "center" });
    y += 35;
  }

  // Footer
  const pageHeight = doc.internal.pageSize.getHeight();
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(
    "ST Academy • Official Document • Generated on " + new Date().toLocaleDateString('en-IN'),
    pageWidth / 2,
    pageHeight - 15,
    { align: "center" }
  );

  doc.save(`ST-Academy-Result-${resultData.user?.applicationId || "student"}.pdf`);
};