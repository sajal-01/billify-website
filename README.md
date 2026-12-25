# Gintee product website

The home page, `/download`, and `/release-notes` read the latest published stable release from `sajal-01/billify` on GitHub. Deploy with a Next.js runtime that supports incremental static regeneration (ISR), not as a static export. Next.js revalidates the data on visits after the five-minute cache window. No GitHub credential or website redeploy is required for each product release.

Publish the product release as **Latest** (not a draft or pre-release) with the usual `vX.Y.Z` tag and `Gintee_X.Y.Z_x64-setup.exe` and `gintee-X.Y.Z-android.apk` asset names. The release description supplies the website release notes. Upload the updater assets as usual. If a platform installer is missing, the website does not offer an automatic download for it. If GitHub is unavailable, the site links visitors to the latest release page directly.

```sh
npm ci
npm run build
npm run start
```

## Release history

`/release-notes` keeps the latest stable build at the top and lists all other published builds by release date, including pre-releases. Drafts never appear. For a Patch or Debug badge, use the release workflow’s generated `# Details about patch release …` heading, add `[patch]` or `[debug]` to the GitHub release title, or use a `-debug` tag for debug builds. Other GitHub pre-releases display as Preview.
