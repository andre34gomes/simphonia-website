import { NextResponse } from "next/server";

// iOS Universal Links configuration (apple-app-site-association).
//
// The app ID is the Apple Developer Team ID followed by the bundle ID; the
// iOS project signs with the same team (`DEVELOPMENT_TEAM` in Xcode) and
// claims `applinks:simphonia.pt` in `Runner.entitlements`.
const APPLE_TEAM_ID = "TMZ469B3A7";
const IOS_BUNDLE_ID = "com.simphonia.app";

export function GET() {
  return NextResponse.json(
    {
      applinks: {
        apps: [],
        details: [
          {
            appID: `${APPLE_TEAM_ID}.${IOS_BUNDLE_ID}`,
            paths: ["/join", "/join?*"],
          },
        ],
      },
    },
    { headers: { "Content-Type": "application/json" } },
  );
}
