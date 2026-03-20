// src/lib/file-parser.ts
// Extract text from PDF and DOCX files

/**
 * Extract plain text from a PDF buffer
 */
export async function parsePDF(buffer: Buffer): Promise<string> {
  try {
    // Dynamic import to avoid SSR issues
    const pdfParse = (await import("pdf-parse")).default;
    const data = await pdfParse(buffer);
    return cleanText(data.text);
  } catch (error) {
    console.error("PDF parse error:", error);
    throw new Error("Failed to parse PDF. Please ensure it is a valid, non-encrypted PDF file.");
  }
}

/**
 * Extract plain text from a DOCX buffer
 */
export async function parseDOCX(buffer: Buffer): Promise<string> {
  try {
    const mammoth = await import("mammoth");
    const result = await mammoth.extractRawText({ buffer });
    return cleanText(result.value);
  } catch (error) {
    console.error("DOCX parse error:", error);
    throw new Error("Failed to parse DOCX. Please ensure it is a valid Word document.");
  }
}

/**
 * Route to the correct parser based on MIME type / file extension
 */
export async function parseFile(
  buffer: Buffer,
  mimeType: string,
  fileName: string
): Promise<string> {
  const ext = fileName.toLowerCase().split(".").pop() || "";

  if (mimeType === "application/pdf" || ext === "pdf") {
    return parsePDF(buffer);
  }

  if (
    mimeType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    mimeType === "application/msword" ||
    ext === "docx" ||
    ext === "doc"
  ) {
    return parseDOCX(buffer);
  }

  // Plain text fallback
  if (mimeType.startsWith("text/") || ext === "txt") {
    return cleanText(buffer.toString("utf-8"));
  }

  throw new Error(`Unsupported file type: ${mimeType}. Please upload a PDF or DOCX file.`);
}

/**
 * Clean extracted text: remove excessive whitespace and normalize
 */
function cleanText(text: string): string {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

/**
 * Validate file before processing
 */
export function validateFile(
  fileName: string,
  mimeType: string,
  size: number
): { valid: boolean; error?: string } {
  const maxSize = parseInt(process.env.MAX_FILE_SIZE_MB || "10") * 1024 * 1024;

  if (size > maxSize) {
    return {
      valid: false,
      error: `File too large. Maximum size is ${process.env.MAX_FILE_SIZE_MB || 10}MB.`,
    };
  }

  const allowedMimes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/msword",
    "text/plain",
  ];

  const allowedExts = ["pdf", "docx", "doc", "txt"];
  const ext = fileName.toLowerCase().split(".").pop() || "";

  if (!allowedMimes.includes(mimeType) && !allowedExts.includes(ext)) {
    return {
      valid: false,
      error: "Invalid file type. Please upload a PDF, DOCX, or TXT file.",
    };
  }

  return { valid: true };
}
