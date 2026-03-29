const request = require("request");
const fs = require("fs-extra");
const path = require("path");

// Output folder
const OUTPUT_DIR = path.join(__dirname, "download");

// Your file list
const files = [
        {
            "path": ".gitignore",
            "size": 253,
            "binary": false
        },
        {
            "path": "README.md",
            "size": 68,
            "binary": false
        },
        {
            "path": "bun.lock",
            "size": 163280,
            "binary": false
        },
        {
            "path": "bun.lockb",
            "size": 246885,
            "binary": false
        },
        {
            "path": "components.json",
            "size": 414,
            "binary": false
        },
        {
            "path": "eslint.config.js",
            "size": 765,
            "binary": false
        },
        {
            "path": "index.html",
            "size": 1030,
            "binary": false
        },
        {
            "path": "laravel/LARAVEL_BUILD_GUIDE.md",
            "size": 2663,
            "binary": false
        },
        {
            "path": "laravel/REACT_API_INTEGRATION.ts",
            "size": 3443,
            "binary": false
        },
        {
            "path": "laravel/README.md",
            "size": 2663,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Controllers/Api/AuthController.php",
            "size": 2081,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Controllers/Api/AuthorController.php",
            "size": 2178,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Controllers/Api/CartController.php",
            "size": 3781,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Controllers/Api/CategoryController.php",
            "size": 451,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Controllers/Api/NewsletterController.php",
            "size": 548,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Controllers/Api/OrderController.php",
            "size": 659,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Controllers/Api/PaymentController.php",
            "size": 3316,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Controllers/Api/ReviewController.php",
            "size": 2171,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Controllers/Api/SellerAnalyticsController.php",
            "size": 4232,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Controllers/Api/TemplateController.php",
            "size": 4623,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Controllers/Api/WishlistController.php",
            "size": 1101,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Middleware/CorsMiddleware.php",
            "size": 517,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Resources/CategoryResource.php",
            "size": 570,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Resources/TemplateListResource.php",
            "size": 1205,
            "binary": false
        },
        {
            "path": "laravel/app/Http/Resources/TemplateResource.php",
            "size": 2329,
            "binary": false
        },
        {
            "path": "laravel/app/Models/CartItem.php",
            "size": 338,
            "binary": false
        },
        {
            "path": "laravel/app/Models/Category.php",
            "size": 494,
            "binary": false
        },
        {
            "path": "laravel/app/Models/Newsletter.php",
            "size": 250,
            "binary": false
        },
        {
            "path": "laravel/app/Models/Order.php",
            "size": 728,
            "binary": false
        },
        {
            "path": "laravel/app/Models/OrderItem.php",
            "size": 369,
            "binary": false
        },
        {
            "path": "laravel/app/Models/Review.php",
            "size": 486,
            "binary": false
        },
        {
            "path": "laravel/app/Models/Template.php",
            "size": 3275,
            "binary": false
        },
        {
            "path": "laravel/app/Models/User.php",
            "size": 1508,
            "binary": false
        },
        {
            "path": "laravel/app/Models/Wishlist.php",
            "size": 338,
            "binary": false
        },
        {
            "path": "laravel/app/Services/StatsService.php",
            "size": 558,
            "binary": false
        },
        {
            "path": "laravel/config/cors.php",
            "size": 515,
            "binary": false
        },
        {
            "path": "laravel/database/migrations/2024_01_01_000001_create_categories_table.php",
            "size": 734,
            "binary": false
        },
        {
            "path": "laravel/database/migrations/2024_01_01_000002_create_templates_table.php",
            "size": 2056,
            "binary": false
        },
        {
            "path": "laravel/database/migrations/2024_01_01_000003_create_cart_items_table.php",
            "size": 664,
            "binary": false
        },
        {
            "path": "laravel/database/migrations/2024_01_01_000004_create_wishlists_table.php",
            "size": 662,
            "binary": false
        },
        {
            "path": "laravel/database/migrations/2024_01_01_000005_create_orders_table.php",
            "size": 1361,
            "binary": false
        },
        {
            "path": "laravel/database/migrations/2024_01_01_000006_create_reviews_table.php",
            "size": 831,
            "binary": false
        },
        {
            "path": "laravel/database/migrations/2024_01_01_000007_create_newsletters_table.php",
            "size": 553,
            "binary": false
        },
        {
            "path": "laravel/database/migrations/2024_01_01_000008_add_author_fields_to_users.php",
            "size": 995,
            "binary": false
        },
        {
            "path": "laravel/database/seeders/DatabaseSeeder.php",
            "size": 9915,
            "binary": false
        },
        {
            "path": "laravel/routes/api.php",
            "size": 3192,
            "binary": false
        },
        {
            "path": "package-lock.json",
            "size": 238357,
            "binary": false
        },
        {
            "path": "package.json",
            "size": 3025,
            "binary": false
        },
        {
            "path": "playwright-fixture.ts",
            "size": 168,
            "binary": false
        },
        {
            "path": "playwright.config.ts",
            "size": 277,
            "binary": false
        },
        {
            "path": "postcss.config.js",
            "size": 81,
            "binary": false
        },
        {
            "path": "public/favicon.ico",
            "size": 20373,
            "binary": true
        },
        {
            "path": "public/placeholder.svg",
            "size": 28625,
            "binary": true
        },
        {
            "path": "public/robots.txt",
            "size": 160,
            "binary": false
        },
        {
            "path": "src/App.css",
            "size": 606,
            "binary": false
        },
        {
            "path": "src/App.tsx",
            "size": 1995,
            "binary": false
        },
        {
            "path": "src/assets/template-blog.jpg",
            "size": 54459,
            "binary": true
        },
        {
            "path": "src/assets/template-dashboard.jpg",
            "size": 39412,
            "binary": true
        },
        {
            "path": "src/assets/template-ecommerce.jpg",
            "size": 47976,
            "binary": true
        },
        {
            "path": "src/assets/template-landing.jpg",
            "size": 38275,
            "binary": true
        },
        {
            "path": "src/assets/template-portfolio.jpg",
            "size": 47378,
            "binary": true
        },
        {
            "path": "src/assets/template-shopify.jpg",
            "size": 51093,
            "binary": true
        },
        {
            "path": "src/components/NavLink.tsx",
            "size": 751,
            "binary": false
        },
        {
            "path": "src/components/SEO.tsx",
            "size": 1664,
            "binary": false
        },
        {
            "path": "src/components/marketplace/CTASection.tsx",
            "size": 5139,
            "binary": false
        },
        {
            "path": "src/components/marketplace/CartDrawer.tsx",
            "size": 6852,
            "binary": false
        },
        {
            "path": "src/components/marketplace/CategorySection.tsx",
            "size": 3275,
            "binary": false
        },
        {
            "path": "src/components/marketplace/Footer.tsx",
            "size": 4801,
            "binary": false
        },
        {
            "path": "src/components/marketplace/HeroSection.tsx",
            "size": 7125,
            "binary": false
        },
        {
            "path": "src/components/marketplace/Navbar.tsx",
            "size": 15062,
            "binary": false
        },
        {
            "path": "src/components/marketplace/TemplateGrid.tsx",
            "size": 9947,
            "binary": false
        },
        {
            "path": "src/components/marketplace/TestimonialSection.tsx",
            "size": 2902,
            "binary": false
        },
        {
            "path": "src/components/ui/accordion.tsx",
            "size": 1976,
            "binary": false
        },
        {
            "path": "src/components/ui/alert-dialog.tsx",
            "size": 4313,
            "binary": false
        },
        {
            "path": "src/components/ui/alert.tsx",
            "size": 1546,
            "binary": false
        },
        {
            "path": "src/components/ui/aspect-ratio.tsx",
            "size": 143,
            "binary": false
        },
        {
            "path": "src/components/ui/avatar.tsx",
            "size": 1365,
            "binary": false
        },
        {
            "path": "src/components/ui/badge.tsx",
            "size": 1089,
            "binary": false
        },
        {
            "path": "src/components/ui/breadcrumb.tsx",
            "size": 2687,
            "binary": false
        },
        {
            "path": "src/components/ui/button.tsx",
            "size": 1840,
            "binary": false
        },
        {
            "path": "src/components/ui/calendar.tsx",
            "size": 2563,
            "binary": false
        },
        {
            "path": "src/components/ui/card.tsx",
            "size": 1785,
            "binary": false
        },
        {
            "path": "src/components/ui/carousel.tsx",
            "size": 6249,
            "binary": false
        },
        {
            "path": "src/components/ui/chart.tsx",
            "size": 9987,
            "binary": false
        },
        {
            "path": "src/components/ui/checkbox.tsx",
            "size": 1053,
            "binary": false
        },
        {
            "path": "src/components/ui/collapsible.tsx",
            "size": 320,
            "binary": false
        },
        {
            "path": "src/components/ui/command.tsx",
            "size": 4821,
            "binary": false
        },
        {
            "path": "src/components/ui/context-menu.tsx",
            "size": 7191,
            "binary": false
        },
        {
            "path": "src/components/ui/dialog.tsx",
            "size": 3761,
            "binary": false
        },
        {
            "path": "src/components/ui/drawer.tsx",
            "size": 2941,
            "binary": false
        },
        {
            "path": "src/components/ui/dropdown-menu.tsx",
            "size": 7260,
            "binary": false
        },
        {
            "path": "src/components/ui/form.tsx",
            "size": 4014,
            "binary": false
        },
        {
            "path": "src/components/ui/hover-card.tsx",
            "size": 1193,
            "binary": false
        },
        {
            "path": "src/components/ui/input-otp.tsx",
            "size": 2166,
            "binary": false
        },
        {
            "path": "src/components/ui/input.tsx",
            "size": 799,
            "binary": false
        },
        {
            "path": "src/components/ui/label.tsx",
            "size": 696,
            "binary": false
        },
        {
            "path": "src/components/ui/menubar.tsx",
            "size": 7863,
            "binary": false
        },
        {
            "path": "src/components/ui/navigation-menu.tsx",
            "size": 5030,
            "binary": false
        },
        {
            "path": "src/components/ui/pagination.tsx",
            "size": 2683,
            "binary": false
        },
        {
            "path": "src/components/ui/popover.tsx",
            "size": 1239,
            "binary": false
        },
        {
            "path": "src/components/ui/progress.tsx",
            "size": 765,
            "binary": false
        },
        {
            "path": "src/components/ui/radio-group.tsx",
            "size": 1447,
            "binary": false
        },
        {
            "path": "src/components/ui/resizable.tsx",
            "size": 1696,
            "binary": false
        },
        {
            "path": "src/components/ui/scroll-area.tsx",
            "size": 1608,
            "binary": false
        },
        {
            "path": "src/components/ui/select.tsx",
            "size": 5575,
            "binary": false
        },
        {
            "path": "src/components/ui/separator.tsx",
            "size": 698,
            "binary": false
        },
        {
            "path": "src/components/ui/sheet.tsx",
            "size": 4197,
            "binary": false
        },
        {
            "path": "src/components/ui/sidebar.tsx",
            "size": 22837,
            "binary": false
        },
        {
            "path": "src/components/ui/skeleton.tsx",
            "size": 234,
            "binary": false
        },
        {
            "path": "src/components/ui/slider.tsx",
            "size": 1065,
            "binary": false
        },
        {
            "path": "src/components/ui/sonner.tsx",
            "size": 877,
            "binary": false
        },
        {
            "path": "src/components/ui/switch.tsx",
            "size": 1147,
            "binary": false
        },
        {
            "path": "src/components/ui/table.tsx",
            "size": 2694,
            "binary": false
        },
        {
            "path": "src/components/ui/tabs.tsx",
            "size": 1897,
            "binary": false
        },
        {
            "path": "src/components/ui/textarea.tsx",
            "size": 751,
            "binary": false
        },
        {
            "path": "src/components/ui/toast.tsx",
            "size": 4798,
            "binary": false
        },
        {
            "path": "src/components/ui/toaster.tsx",
            "size": 730,
            "binary": false
        },
        {
            "path": "src/components/ui/toggle-group.tsx",
            "size": 1714,
            "binary": false
        },
        {
            "path": "src/components/ui/toggle.tsx",
            "size": 1416,
            "binary": false
        },
        {
            "path": "src/components/ui/tooltip.tsx",
            "size": 1155,
            "binary": false
        },
        {
            "path": "src/components/ui/use-toast.ts",
            "size": 82,
            "binary": false
        },
        {
            "path": "src/context/AuthContext.tsx",
            "size": 2859,
            "binary": false
        },
        {
            "path": "src/context/StoreContext.tsx",
            "size": 3091,
            "binary": false
        },
        {
            "path": "src/data/templates.ts",
            "size": 7005,
            "binary": false
        },
        {
            "path": "src/hooks/use-mobile.tsx",
            "size": 576,
            "binary": false
        },
        {
            "path": "src/hooks/use-toast.ts",
            "size": 3935,
            "binary": false
        },
        {
            "path": "src/index.css",
            "size": 2688,
            "binary": false
        },
        {
            "path": "src/lib/api.ts",
            "size": 3696,
            "binary": false
        },
        {
            "path": "src/lib/utils.ts",
            "size": 169,
            "binary": false
        },
        {
            "path": "src/main.tsx",
            "size": 161,
            "binary": false
        },
        {
            "path": "src/pages/BuyerOrders.tsx",
            "size": 6834,
            "binary": false
        },
        {
            "path": "src/pages/Index.tsx",
            "size": 1298,
            "binary": false
        },
        {
            "path": "src/pages/LivePreview.tsx",
            "size": 6206,
            "binary": false
        },
        {
            "path": "src/pages/LoginPage.tsx",
            "size": 4345,
            "binary": false
        },
        {
            "path": "src/pages/NotFound.tsx",
            "size": 1375,
            "binary": false
        },
        {
            "path": "src/pages/RegisterPage.tsx",
            "size": 6483,
            "binary": false
        },
        {
            "path": "src/pages/SearchResults.tsx",
            "size": 11439,
            "binary": false
        },
        {
            "path": "src/pages/SellerDashboard.tsx",
            "size": 37609,
            "binary": false
        },
        {
            "path": "src/pages/TemplateDetail.tsx",
            "size": 27175,
            "binary": false
        },
        {
            "path": "src/test/example.test.ts",
            "size": 143,
            "binary": false
        },
        {
            "path": "src/test/setup.ts",
            "size": 353,
            "binary": false
        },
        {
            "path": "src/vite-env.d.ts",
            "size": 38,
            "binary": false
        },
        {
            "path": "tailwind.config.ts",
            "size": 3330,
            "binary": false
        },
        {
            "path": "tsconfig.app.json",
            "size": 680,
            "binary": false
        },
        {
            "path": "tsconfig.json",
            "size": 396,
            "binary": false
        },
        {
            "path": "tsconfig.node.json",
            "size": 481,
            "binary": false
        },
        {
            "path": "vite.config.ts",
            "size": 576,
            "binary": false
        },
        {
            "path": "vitest.config.ts",
            "size": 395,
            "binary": false
        }
    ];

// Create file from API
function downloadFile(file) {
    const token = "Bearer ..";
    const projectId = "b2c9edc6-43ff-45cc-ae88-fa87c65bd9ba";
    const cookie = "";
    const ref = "8f9c6ea2771107cc5e91e02525f182d3ca84e20c";

  return new Promise((resolve, reject) => {
    const url = `https://api.lovable.dev/projects/${projectId}/git/file?path=${file.path}&ref=${ref}`;
    // const url = `${BASE_URL}?path=${encodeURIComponent(file.path)}`;

    request(
      {
        url,
        method: "GET",
        encoding: file.binary ? null : "utf8", // important!
        'headers': {
            'accept': '*/*',
            'accept-language': 'en-GB,en-US;q=0.9,en;q=0.8',
            'authorization': token,
            'origin': 'https://lovable.dev',
            'priority': 'u=1, i',
            'referer': 'https://lovable.dev/',
            'sec-ch-ua': '"Chromium";v="146", "Not-A.Brand";v="24", "Brave";v="146"',
            'sec-ch-ua-mobile': '?0',
            'sec-ch-ua-platform': '"macOS"',
            'sec-fetch-dest': 'empty',
            'sec-fetch-mode': 'cors',
            'sec-fetch-site': 'same-site',
            'sec-gpc': '1',
            'user-agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/146.0.0.0 Safari/537.36',
            'Cookie': cookie
        }
      },
      async (err, res, body) => {
        if (err) return reject(err);

        try {
            const filePath = path.join(OUTPUT_DIR, file.path);

          // ensure directory exists
          await fs.ensureDir(path.dirname(filePath));

          // save directly (NO JSON parsing)
          await fs.writeFile(filePath, body);

          console.log("Downloaded:", file.path);
          resolve();
        } catch (e) {
          reject(e);
        }
      }
    );
  });
}

// Run all downloads
async function run() {
  for (const file of files) {
    try {
      await downloadFile(file);
    } catch (err) {
      console.error("Failed:", file.path, err.message);
    }
  }

  console.log("✅ All files downloaded");
}

run();