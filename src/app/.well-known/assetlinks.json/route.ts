import { NextResponse } from "next/server";

// Android App Links configuration (assetlinks.json).
//
// The fingerprints are the SHA-256 of the certificates that sign the app on
// users' phones: Play Console -> Test and release -> App integrity -> App
// signing key certificate (not the upload key). They are set per Vercel
// environment as `ANDROID_APP_SHA256_FINGERPRINTS`, comma-separated
// (`AB:CD:…`). Until one is set the file is not served at all: Android
// treats a missing file as "not verified", whereas a placeholder would be a
// file that claims an app no one can sign.
const PACKAGE_NAME = "com.simphonia.app";
const FINGERPRINT = /^([0-9A-F]{2}:){31}[0-9A-F]{2}$/;

/** Reads the configured signing-certificate fingerprints, dropping malformed ones. */
function fingerprints(): string[] {
  return (process.env.ANDROID_APP_SHA256_FINGERPRINTS ?? "")
    .split(",")
    .map((value) => value.trim().toUpperCase())
    .filter((value) => FINGERPRINT.test(value));
}

export function GET() {
  const sha256 = fingerprints();
  if (sha256.length === 0) {
    return new NextResponse(null, { status: 404 });
  }
  return NextResponse.json(
    [
      {
        relation: ["delegate_permission/common.handle_all_urls"],
        target: {
          namespace: "android_app",
          package_name: PACKAGE_NAME,
          sha256_cert_fingerprints: sha256,
        },
      },
    ],
    { headers: { "Content-Type": "application/json" } },
  );
}
