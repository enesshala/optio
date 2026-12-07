/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: "standalone", // for create docker image
  async redirects() {
    return [
      // The October–December 2026 cohort is closed; send old links to the current call.
      { source: "/bootcamp/2026", destination: "/bootcamp/2027", permanent: false },
      { source: "/:lang/bootcamp/2026", destination: "/:lang/bootcamp/2027", permanent: false },
      // Albanian is the bootcamp's default language and lives at the unprefixed URL.
      { source: "/sq/bootcamp/:year", destination: "/bootcamp/:year", permanent: true },
    ];
  },
};

export default nextConfig;
