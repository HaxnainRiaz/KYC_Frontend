export const MOCK_USER = {
  id: "usr_99812",
  fullName: "Jane Doe",
  email: "jane.doe@enterprise.com",
  mfaEnabled: true,
  role: "user",
  createdAt: "2026-01-15T09:30:00Z"
};

export const MOCK_DOCUMENTS = [
  {
    id: "doc_001",
    fileName: "passport_jane_doe.png",
    fileType: "png",
    previewUrl: "/mock-passport.png", // will be mocked visually in the UI
    uploadStatus: "uploaded",
    qualityStatus: "passed",
    extractedFaceUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60",
    croppedDocumentUrl: "/mock-passport.png",
    ocrConfidence: 0.98,
    ocrData: {
      fullName: "JANE DOE",
      documentNumber: "P99882231",
      nationality: "USA",
      dateOfBirth: "1994-08-22",
      expiryDate: "2031-10-12",
      sex: "F"
    }
  }
];

export const MOCK_SELFIE = {
  id: "slf_001",
  videoUrl: "/mock-selfie.mp4",
  bestFrameUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60",
  faceCropUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60",
  recordingStatus: "completed",
  livenessStatus: "passed",
  livenessScore: 0.96
};

export const MOCK_VERIFICATIONS = [
  {
    id: "vrf_001",
    userId: "usr_99812",
    status: "verified",
    createdAt: "2026-05-29T10:15:30Z",
    completedAt: "2026-05-29T10:17:00Z",
    livenessScore: 0.96,
    faceSimilarityScore: 0.98,
    documentQualityScore: 0.99,
    ocrConfidence: 0.98,
    riskFlags: [],
    document: MOCK_DOCUMENTS[0],
    selfie: MOCK_SELFIE
  },
  {
    id: "vrf_002",
    userId: "usr_99812",
    status: "rejected",
    createdAt: "2026-05-28T14:22:10Z",
    completedAt: "2026-05-28T14:24:00Z",
    livenessScore: 0.32,
    faceSimilarityScore: 0.95,
    documentQualityScore: 0.92,
    ocrConfidence: 0.95,
    riskFlags: ["Liveness failed", "Suspicious movement"],
    document: {
      id: "doc_002",
      fileName: "id_card_blurred.jpg",
      fileType: "jpg",
      previewUrl: "",
      uploadStatus: "uploaded",
      qualityStatus: "passed",
      extractedFaceUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60",
      ocrData: {
        fullName: "JANE DOE",
        documentNumber: "ID8892110",
        nationality: "USA",
        dateOfBirth: "1994-08-22",
        expiryDate: "2029-05-15",
        sex: "F"
      }
    },
    selfie: {
      id: "slf_002",
      recordingStatus: "completed",
      livenessStatus: "failed",
      livenessScore: 0.32
    }
  },
  {
    id: "vrf_003",
    userId: "usr_99812",
    status: "manual_review",
    createdAt: "2026-05-29T15:40:00Z",
    completedAt: null,
    livenessScore: 0.78,
    faceSimilarityScore: 0.81,
    documentQualityScore: 0.72,
    ocrConfidence: 0.89,
    riskFlags: ["Low document quality", "Face mismatch warning"],
    document: {
      id: "doc_003",
      fileName: "driver_license.jpg",
      fileType: "jpg",
      uploadStatus: "uploaded",
      qualityStatus: "warning",
      extractedFaceUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60",
      ocrData: {
        fullName: "JANE DOE",
        documentNumber: "DL66778811",
        nationality: "USA",
        dateOfBirth: "1994-08-22",
        expiryDate: "2032-11-20",
        sex: "F"
      }
    },
    selfie: {
      id: "slf_003",
      recordingStatus: "completed",
      livenessStatus: "passed",
      livenessScore: 0.78
    }
  }
];

export const MOCK_ADMIN_CASES = [
  {
    id: "case_001",
    verificationId: "vrf_003",
    userName: "Jane Doe",
    email: "jane.doe@enterprise.com",
    status: "pending",
    riskFlags: ["Low document quality", "Face mismatch warning"],
    submittedAt: "2026-05-29T15:40:00Z",
    faceSimilarityScore: 0.81,
    livenessScore: 0.78,
    documentQualityScore: 0.72,
    ocrConfidence: 0.89,
    document: {
      fileName: "driver_license.jpg",
      previewUrl: "https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=500&auto=format&fit=crop&q=60",
      extractedFaceUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60",
      ocrData: {
        fullName: "JANE DOE",
        documentNumber: "DL66778811",
        nationality: "USA",
        dateOfBirth: "1994-08-22",
        expiryDate: "2032-11-20",
        sex: "F"
      }
    },
    selfie: {
      bestFrameUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60",
      videoUrl: ""
    },
    notes: []
  },
  {
    id: "case_002",
    verificationId: "vrf_002",
    userName: "John Smith",
    email: "john.smith@gmail.com",
    status: "rejected",
    riskFlags: ["Liveness failed", "Multiple faces detected"],
    submittedAt: "2026-05-28T14:22:10Z",
    faceSimilarityScore: 0.95,
    livenessScore: 0.32,
    documentQualityScore: 0.92,
    ocrConfidence: 0.95,
    document: {
      fileName: "id_card.jpg",
      previewUrl: "https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=500&auto=format&fit=crop&q=60",
      extractedFaceUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60",
      ocrData: {
        fullName: "JOHN SMITH",
        documentNumber: "ID1122334",
        nationality: "USA",
        dateOfBirth: "1988-12-05",
        expiryDate: "2030-04-12",
        sex: "M"
      }
    },
    selfie: {
      bestFrameUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=60",
      videoUrl: ""
    },
    notes: [
      { author: "System AI", content: "Liveness score failed threshold of 0.70", createdAt: "2026-05-28T14:23:00Z" }
    ]
  }
];

export const MOCK_AUDIT_LOGS = [
  {
    id: "log_001",
    action: "USER_LOGIN",
    user: "jane.doe@enterprise.com",
    ipAddress: "192.168.1.15",
    status: "SUCCESS",
    timestamp: "2026-05-29T16:50:00Z",
    details: "User logged in with email + MFA verification"
  },
  {
    id: "log_002",
    action: "VERIFICATION_START",
    user: "jane.doe@enterprise.com",
    ipAddress: "192.168.1.15",
    status: "SUCCESS",
    timestamp: "2026-05-29T16:51:12Z",
    details: "Verification session started: vrf_003"
  },
  {
    id: "log_003",
    action: "DOCUMENT_UPLOAD",
    user: "jane.doe@enterprise.com",
    ipAddress: "192.168.1.15",
    status: "SUCCESS",
    timestamp: "2026-05-29T16:52:45Z",
    details: "File driver_license.jpg uploaded (Size: 4.2MB)"
  },
  {
    id: "log_004",
    action: "DOCUMENT_OCR_PROCESSED",
    user: "System AI",
    ipAddress: "N/A",
    status: "WARNING",
    timestamp: "2026-05-29T16:53:10Z",
    details: "OCR processing warning: Brightness level too low in image borders"
  },
  {
    id: "log_005",
    action: "SELFIE_RECORDING_COMPLETED",
    user: "jane.doe@enterprise.com",
    ipAddress: "192.168.1.15",
    status: "SUCCESS",
    timestamp: "2026-05-29T16:55:01Z",
    details: "Selfie video recorded successfully (Length: 7.2s)"
  },
  {
    id: "log_006",
    action: "BIOMETRIC_CHECK_FAILED",
    user: "System AI",
    ipAddress: "N/A",
    status: "FAILED",
    timestamp: "2026-05-28T14:23:00Z",
    details: "Liveness score failed threshold of 0.70"
  },
  {
    id: "log_007",
    action: "CASE_APPROVED",
    user: "admin@verifyid.com",
    ipAddress: "192.168.1.2",
    status: "SUCCESS",
    timestamp: "2026-05-28T15:10:00Z",
    details: "Admin approved case vrf_002 manually after detail review"
  }
];

export const MOCK_ANALYTICS_STATS = {
  totalVerifications: 1420,
  pendingReviews: 12,
  failedVerifications: 185,
  livenessFailures: 94,
  faceMismatchCases: 56,
  averageProcessingTime: "12.4s",
  modelConfidenceDrift: "0.94 -> 0.91 (-3%)",
  verificationsOverview: [
    { date: "May 23", verified: 120, rejected: 10, review: 4 },
    { date: "May 24", verified: 135, rejected: 12, review: 5 },
    { date: "May 25", verified: 140, rejected: 8, review: 3 },
    { date: "May 26", verified: 110, rejected: 15, review: 8 },
    { date: "May 27", verified: 155, rejected: 9, review: 6 },
    { date: "May 28", verified: 165, rejected: 20, review: 11 },
    { date: "May 29", verified: 172, rejected: 14, review: 12 }
  ],
  failureReasons: [
    { name: "Liveness Failure", value: 94 },
    { name: "Face Mismatch", value: 56 },
    { name: "Low Doc Quality", value: 35 }
  ],
  accuracyDistribution: [
    { score: "0.0-0.2", count: 12 },
    { score: "0.2-0.4", count: 42 },
    { score: "0.4-0.6", count: 120 },
    { score: "0.6-0.8", count: 320 },
    { score: "0.8-1.0", count: 926 }
  ]
};
