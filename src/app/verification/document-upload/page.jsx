"use client";
import VerificationStepper from "@/components/verification/VerificationStepper";
import { useRouter } from "next/navigation";
import { useVerificationSession } from "@/hooks/useVerificationSession";
import { useDocumentUpload } from "@/hooks/useDocumentUpload";
import { useVerificationStore } from "@/stores/verification.store";
import { useDropzone } from "react-dropzone";
import { useState, useEffect } from "react";
import { UploadCloud, CheckCircle2, AlertTriangle, ArrowRight, FileText, X, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function DocumentUploadPage() {
  const router = useRouter();
  const { verificationId } = useVerificationSession();
  const documentInfo = useVerificationStore((state) => state.document);
  const { uploadDocument, isUploading, error } = useDocumentUpload();
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (!verificationId) {
      router.replace("/dashboard");
    }
  }, [verificationId, router]);

  const onDrop = async (acceptedFiles) => {
    if (acceptedFiles.length === 0) return;
    const selectedFile = acceptedFiles[0];
    setFile(selectedFile);

    const res = await uploadDocument(selectedFile, "passport");
    if (res.success) {
      toast.success("Document uploaded successfully.");
    } else {
      toast.error(res.error || "Failed to upload document.");
      setFile(null);
    }
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024,
    accept: {
      "image/jpeg": [".jpg", ".jpeg"],
      "image/png": [".png"],
      "application/pdf": [".pdf"]
    }
  });

  const handleContinue = () => {
    router.push("/verification/document-review");
  };

  const handleRemove = () => {
    setFile(null);
  };

  if (!verificationId) return null;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030712] flex flex-col">
      <VerificationStepper activeStep="document-upload" />

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl bg-white dark:bg-[#060A13] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 lg:p-8 space-y-6 shadow-md grid md:grid-cols-12 md:gap-8 md:space-y-0">
          
          {/* Upload Left Column */}
          <div className="md:col-span-7 flex flex-col gap-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Document File Scan</h3>

            {/* Dropzone or Preview */}
            {!file ? (
              <div
                {...getRootProps()}
                className={`h-64 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all ${
                  isDragActive
                    ? "border-indigo-500 bg-indigo-50/20 dark:bg-indigo-950/10"
                    : "border-slate-250 hover:border-slate-400 dark:border-slate-800 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-[#040810]"
                }`}
              >
                <input {...getInputProps()} />
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-650 dark:text-indigo-400 mb-4 shrink-0">
                  <UploadCloud className="h-6 w-6 animate-bounce" />
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {isDragActive ? "Drop file here..." : "Select or drag document file"}
                </p>
                <p className="text-xs text-slate-455 mt-1 leading-normal pr-4">
                  Supports JPG, PNG, PDF up to 10MB.
                </p>
              </div>
            ) : (
              <div className="h-64 border border-slate-250 dark:border-slate-800 rounded-2xl p-6 bg-slate-50/50 dark:bg-[#040810] flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 flex items-center justify-center text-indigo-650 dark:text-indigo-400 shrink-0">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate max-w-[180px]">{file.name}</h4>
                      <span className="text-[10px] text-slate-400 font-medium">{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                    </div>
                  </div>
                  {!isUploading && (
                    <button
                      onClick={handleRemove}
                      className="rounded-lg p-1 text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-850 cursor-pointer"
                    >
                      <X className="h-4.5 w-4.5" />
                    </button>
                  )}
                </div>

                {isUploading ? (
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase">
                      <span>Uploading document files</span>
                      <Loader2 className="h-3 w-3 animate-spin" />
                    </div>
                    <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 transition-all duration-1000 w-full animate-pulse" />
                    </div>
                  </div>
                ) : (
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-xl border border-emerald-100 dark:border-emerald-900/50 flex items-center gap-2 text-xs font-semibold">
                    <CheckCircle2 className="h-4.5 w-4.5 shrink-0" />
                    <span>Upload completed. Ready to process.</span>
                  </div>
                )}
              </div>
            )}

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-455 text-xs font-medium border border-rose-100 dark:border-rose-900/50 flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Right Column: Upload requirements */}
          <div className="md:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-bold text-indigo-650 dark:text-indigo-400 uppercase tracking-wider block">Step 02 of 03</span>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">Upload Identity Scan</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-normal pr-4">
                  Select a government-issued photo identity document. Passports and licenses provide the highest accuracy.
                </p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-850 space-y-2 text-xs text-slate-550 dark:text-slate-400">
                <h4 className="font-bold text-slate-900 dark:text-white">Quality Guidelines:</h4>
                <ul className="list-disc pl-4 space-y-1 leading-relaxed">
                  <li>Ensure all four corners are visible in frame.</li>
                  <li>Avoid room overhead lights glares on details.</li>
                  <li>Text data parameters must be fully readable.</li>
                </ul>
              </div>
            </div>

            <div className="flex items-center gap-3 border-t border-slate-100 dark:border-slate-850 pt-4">
              <button
                onClick={() => router.push("/verification/device-check")}
                className="flex-1 text-center text-xs font-semibold text-slate-505 hover:text-slate-755 py-3 rounded-xl border border-slate-200 dark:border-slate-800 transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleContinue}
                disabled={!documentInfo || isUploading}
                className="flex-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-550 text-white font-semibold text-xs py-3 shadow-md shadow-indigo-600/10 cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
