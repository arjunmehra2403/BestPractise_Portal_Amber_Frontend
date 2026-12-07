// const api = new URL(process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000")
//   .origin;
// const csp = `default-src 'self'; script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' ${api}; frame-ancestors 'none'; base-uri 'self'; form-action 'self'`;
// module.exports = {
//   poweredByHeader: false,
//   reactStrictMode: true,
//   async headers() {
//     return [
//       {
//         source: "/(.*)",
//         headers: [
//           { key: "Content-Security-Policy", value: csp },
//           { key: "X-Frame-Options", value: "DENY" },
//           { key: "X-Content-Type-Options", value: "nosniff" },
//           { key: "Referrer-Policy", value: "same-origin" },
//           {
//             key: "Strict-Transport-Security",
//             value: "max-age=63072000; includeSubDomains; preload",
//           },
//           {
//             key: "Permissions-Policy",
//             value: "camera=(), microphone=(), geolocation=()",
//           },
//         ],
//       },
//     ];
//   },
// };




















// // FOR PRODUCTION


const raw = process.env.NEXT_PUBLIC_API_URL || '';
const api = raw.startsWith('http') ? new URL(raw).origin : '';
const csp = `default-src 'self'; script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === 'production' ? '' : " 'unsafe-eval'"}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' ${api}; frame-ancestors 'none'; base-uri 'self'; form-action 'self'`;

module.exports = {
  poweredByHeader: false,
  reactStrictMode: true,
  // /api/... ki saari requests Vercel se Render backend par jayengi
  async rewrites() {
    return [{ source: '/api/:path*', destination: `${process.env.BACKEND_URL}/api/:path*` }];
  },
  async headers() {
    return [{ source: '/(.*)', headers: [
      { key: 'Content-Security-Policy', value: csp },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'same-origin' },
      { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
    ] }];
  },
};
