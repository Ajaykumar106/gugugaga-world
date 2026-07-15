import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only apply to HTML document requests (not api, _next, images, etc.)
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|css|js|webp|avif)$/)
  ) {
    return NextResponse.next();
  }

  // Check if the bot cookie exists
  const isVerified = request.cookies.has('gg_verified');

  if (!isVerified) {
    // Return a custom HTML response for the verification challenge
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Just a moment...</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            background-color: #fafafa;
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
            color: #333;
        }
        .container {
            background: white;
            padding: 40px;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.05);
            max-width: 400px;
            width: 90%;
            text-align: center;
            border: 1px solid #eaeaea;
        }
        h2 {
            margin-top: 0;
            font-size: 22px;
            font-weight: 600;
        }
        p {
            color: #666;
            margin-bottom: 30px;
            line-height: 1.5;
        }
        .checkbox-container {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            padding: 15px 25px;
            background: #f8f9fa;
            border: 1px solid #ddd;
            border-radius: 8px;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .checkbox-container:hover {
            background: #f1f3f5;
            border-color: #ccc;
        }
        .checkbox {
            width: 24px;
            height: 24px;
            border: 2px solid #999;
            border-radius: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: white;
            transition: all 0.2s;
        }
        .checkbox.checked {
            background: #00A896;
            border-color: #00A896;
        }
        .checkbox.checked::after {
            content: '';
            width: 6px;
            height: 12px;
            border: solid white;
            border-width: 0 2px 2px 0;
            transform: rotate(45deg);
            margin-bottom: 2px;
        }
        .text {
            font-weight: 500;
            font-size: 16px;
            user-select: none;
        }
        .spinner {
            display: none;
            width: 20px;
            height: 20px;
            border: 3px solid rgba(0,0,0,0.1);
            border-radius: 50%;
            border-top-color: #00A896;
            animation: spin 1s ease-in-out infinite;
        }
        @keyframes spin {
            to { transform: rotate(360deg); }
        }
        .footer {
            margin-top: 30px;
            font-size: 12px;
            color: #aaa;
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>Verify you are human</h2>
        <p>Gugu Gaga World needs to review the security of your connection before proceeding.</p>
        
        <div class="checkbox-container" id="verify-btn" onclick="verifyHuman()">
            <div class="checkbox" id="check-box"></div>
            <div class="spinner" id="spinner"></div>
            <span class="text" id="check-text">Click to verify</span>
        </div>

        <div class="footer">
            Performance & security by Gugu Gaga Edge
        </div>
    </div>

    <script>
        function verifyHuman() {
            // UI changes
            document.getElementById('check-box').style.display = 'none';
            document.getElementById('spinner').style.display = 'block';
            document.getElementById('check-text').innerText = 'Verifying...';
            document.getElementById('verify-btn').style.pointerEvents = 'none';

            // Set cookie valid for 7 days, lax so it survives cross-site redirects (e.g. from Shopify checkout)
            const d = new Date();
            d.setTime(d.getTime() + (7*24*60*60*1000));
            document.cookie = "gg_verified=true; expires=" + d.toUTCString() + "; path=/; secure; samesite=lax";

            // Reload page after a short realistic delay
            setTimeout(() => {
                document.getElementById('spinner').style.display = 'none';
                document.getElementById('check-box').style.display = 'flex';
                document.getElementById('check-box').classList.add('checked');
                document.getElementById('check-text').innerText = 'Success!';
                
                setTimeout(() => {
                    window.location.reload();
                }, 400);
            }, 1200);
        }
    </script>
</body>
</html>
    `;

    return new NextResponse(html, {
      status: 200,
      headers: {
        'Content-Type': 'text/html',
        'Cache-Control': 'no-store, max-age=0',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
