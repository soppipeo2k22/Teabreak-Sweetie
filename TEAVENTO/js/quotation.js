/* ============================================================================
- Author: Hồ Thu Hằng
- Project: SWEETIE PARTIE - Hệ thống Tư vấn & Báo giá Tiệc Ngọt Tự Động
- Module: js/quotation.js (9 Menu Noel tự nhập SL + Lưu lịch sử + Số lẻ + VAT + Giảm giá)
- ============================================================================ */
(function () {
    "use strict";

    // Link Google Apps Script mới đã được gắn sẵn:
    const GOOGLE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbwi04CKxM8Y-Rl_vNJKgg0kZz4fffwVPpwO6VBinneBgy9YR5VrnuYU_5oK4D1gM5Cg/exec";

    // (Tùy chọn) Dán link file Google Sheets "Báo Giá Sweetie Partie" vào đây nếu muốn tự mở tab sau khi xuất:
    const GOOGLE_SHEET_FILE_URL = "";

    const SWEETIE_PACKAGES = {
        "59000": {
            label: "S1 - STANDARD (59K/PAX — 3 loại bánh)",
            price: 59000,
            drinkMode: "single",
            menus: {
                menu1: {
                    name: "S1 - 1 (59.000đ/phần)",
                    fruits: "Trái cây 4 loại theo mùa (xoài, ổi, dưa hấu, thơm, mận, táo)",
                    cakes: ["Patechaud mini", "Muffin nhiều vị", "Su kem mini"],
                    drinks: ["Trà trái cây: Đào | xoài"]
                },
                menu2: {
                    name: "S1 - 2 (59.000đ/phần)",
                    fruits: "Trái cây 4 loại theo mùa (xoài, ổi, dưa hấu, thơm, mận, táo)",
                    cakes: ["Bông lan trứng muối", "Cua phô mai", "Cupcake mini"],
                    drinks: ["Trà trái cây: Đào | xoài"]
                },
                menu3: {
                    name: "S1 - 3 (59.000đ/phần)",
                    fruits: "Trái cây 4 loại theo mùa (xoài, ổi, dưa hấu, thơm, mận, táo)",
                    cakes: ["Pen nướng nhân gà mini", "Cua bơ đường", "Rau câu mini"],
                    drinks: ["Trà trái cây: Đào | xoài"]
                }
            }
        },
        "69000": {
            label: "S2 - STANDARD (69K/PAX — 3 loại bánh)",
            price: 69000,
            drinkMode: "single",
            menus: {
                menu1: {
                    name: "S2 - 1 (69.000đ/phần)",
                    fruits: "Trái cây 4 loại theo mùa (xoài, ổi, dưa hấu, thơm, mận, táo)",
                    cakes: ["Hotdog xúc xích phô mai", "Tart trái cây mini (New)", "Su kem tròn"],
                    drinks: ["Trà trái cây: Đào | xoài"]
                },
                menu2: {
                    name: "S2 - 2 (69.000đ/phần)",
                    fruits: "Trái cây 4 loại theo mùa (xoài, ổi, dưa hấu, thơm, mận, táo)",
                    cakes: ["Chà bông cuộn xúc xích hành", "Su kem choco / vani dài", "Rau câu flan / phô mai"],
                    drinks: ["Trà trái cây: Đào | xoài"]
                },
                menu3: {
                    name: "S2 - 3 (69.000đ/phần)",
                    fruits: "Trái cây 4 loại theo mùa (xoài, ổi, dưa hấu, thơm, mận, táo)",
                    cakes: ["Sandwich vuông mini hamcheese", "Tart trái cây mini (New)", "Rau câu hoa"],
                    drinks: ["Trà trái cây: Đào | xoài"]
                }
            }
        },
        "79000": {
            label: "M1 - STANDARD (79K/PAX — 5 loại bánh)",
            price: 79000,
            drinkMode: "dual",
            menus: {
                menu1: {
                    name: "M1 - 1 (79.000đ/phần)",
                    fruits: "xoài, ổi, dưa hấu, thơm, dưa lưới, mận, lê",
                    cakes: ["Bánh cuộn xúc xích", "Pen nướng nhân thịt", "Bông lan bốn mùa", "Mom's pie việt quốc ngàn lớp", "Rau câu hỗn hợp"],
                    drinks: ["Ép trái cây Vfresh", "Trà trái cây: xoài"]
                },
                menu2: {
                    name: "M1 - 2 (79.000đ/phần)",
                    fruits: "xoài, ổi, dưa hấu, thơm, dưa lưới, mận, lê",
                    cakes: ["Pen nướng nhân gà", "Tart mặn (Jambong/Tôm/Bacon)", "Bông lan cuộn kem", "Tart trái cây mini", "Su kem mini"],
                    drinks: ["Cafe + sữa", "Trà trái cây: xoài"]
                },
                menu3: {
                    name: "M1 - 3 (79.000đ/phần)",
                    fruits: "xoài, ổi, dưa hấu, thơm, dưa lưới, mận, lê",
                    cakes: ["Patechaud mini", "Bánh ngàn lớp cuộn xúc xích", "Su kem dài vani /choco", "Pen thơm/dừa", "Cupcake mini"],
                    drinks: ["Ép trái cây Vfresh", "Trà Lipton/ Lipton sữa"]
                }
            }
        },
        "99000": {
            label: "M2 - STANDARD (99K/PAX — 5 loại bánh)",
            price: 99000,
            drinkMode: "dual",
            menus: {
                menu1: {
                    name: "M2 - 1 (99.000đ/phần)",
                    fruits: "xoài, ổi, dưa hấu, thơm, dưa lưới, mận",
                    cakes: ["Croissant trứng muối", "Ngàn lớp cuộn xúc xích", "Gato flan / Mochi ổi", "Muffin nhiều vị (choco/matcha/dâu)", "Su kem mini"],
                    drinks: ["Ép trái cây Vfresh", "Trà trái cây: xoài"]
                },
                menu2: {
                    name: "M2 - 2 (99.000đ/phần)",
                    fruits: "xoài, ổi, dưa hấu, thơm, dưa lưới, mận",
                    cakes: ["Sandwich vuông mini hamcheese", "Bông lan trứng muối", "Mousse (choco/matcha/vani/tiramisu)", "Bánh cua phô mai", "Rau câu hỗn hợp"],
                    drinks: ["Cafe + sữa", "Trà trái cây: xoài"]
                },
                menu3: {
                    name: "M2 - 3 (99.000đ/phần)",
                    fruits: "xoài, ổi, dưa hấu, thơm, dưa lưới, mận",
                    cakes: ["Hotdog xúc xích phô mai", "Pen nướng nhân thịt", "Mè đen Hàn Quốc / Gato flan", "Bánh flan", "Cupcake mini"],
                    drinks: ["Ép trái cây Vfresh", "Trà Lipton/ Lipton sữa"]
                }
            }
        },
        "119000": {
            label: "L1 - STANDARD (119K/PAX — 6 loại bánh)",
            price: 119000,
            drinkMode: "dual",
            menus: {
                menu1: {
                    name: "L1 - 1 (119.000đ/phần)",
                    fruits: "xoài, ổi, dưa hấu, thơm, dưa lưới, mận",
                    cakes: ["Chà bông cuộn xúc xích hành", "Croissant bơ mini", "Danishbacon cheese", "Tart trứng", "Panna Cotta", "Bánh bò thốt nốt hoa / Rau câu flancheese"],
                    drinks: ["Ép trái cây Vfresh", "Trà trái cây: xoài"]
                },
                menu2: {
                    name: "L1 - 2 (119.000đ/phần)",
                    fruits: "xoài, ổi, dưa hấu, thơm, dưa lưới, mận",
                    cakes: ["Bánh cuộn xúc xích", "Cua phô mai trứng muối", "Bánh bao nướng mini", "Bông lan cuộn thơm", "Bánh da lợn", "Rau câu flancheese / dừa"],
                    drinks: ["Cafe + sữa", "Trà trái cây: xoài"]
                },
                menu3: {
                    name: "L1 - 3 (119.000đ/phần)",
                    fruits: "xoài, ổi, dưa hấu, thơm, dưa lưới, mận",
                    cakes: ["Danish cream cheese", "Jambong phô mai que", "Bánh cuộn chà bông gà", "Tart trái cây mini", "Panna cotta", "Cupcake mini"],
                    drinks: ["Ép trái cây Vfresh", "Trà Lipton/ Lipton sữa"]
                }
            }
        },
        "149000": {
            label: "L2 - STANDARD (149K/PAX — 6 loại bánh)",
            price: 149000,
            drinkMode: "dual",
            menus: {
                menu1: {
                    name: "L2 - 1 (149.000đ/phần)",
                    fruits: "xoài, ổi, dưa hấu, thơm, dưa lưới, mận",
                    cakes: ["Bánh mì phô mai tan chảy", "Hamburger mini", "Croissant mặn", "Gato flan", "Bánh chuối hấp", "Tàu hủ Singapore"],
                    drinks: ["Ép trái cây Vfresh", "Trà trái cây: xoài"]
                },
                menu2: {
                    name: "L2 - 2 (149.000đ/phần)",
                    fruits: "xoài, ổi, dưa hấu, thơm, dưa lưới, mận",
                    cakes: ["Bánh mì chà bông gà cay", "Sandwich vuông mini", "Bánh cuộn xúc xích bơ tỏi", "Mousse mini (matcha/choco/tira)", "Bánh cua phô mai bơ", "Bánh flan"],
                    drinks: ["Cafe + sữa", "Trà trái cây: xoài"]
                },
                menu3: {
                    name: "L2 - 3 (149.000đ/phần)",
                    fruits: "xoài, ổi, dưa hấu, thơm, dưa lưới, mận",
                    cakes: ["Mayonnaise pate (Jambon) puff", "Bánh Bacon cuốn", "Hotdog xúc xích phô mai", "Bánh bướm", "Tart thơm lưới", "Panna Cotta hũ size lớn"],
                    drinks: ["Ép trái cây Vfresh", "Trà Lipton/ Lipton sữa"]
                }
            }
        },
        // --- 9 MENU NOEL (TỰ NHẬP SL, KHÔNG DÙNG CÔNG THỨC TỰ ĐỘNG) ---
        "noel_65000": {
            label: "NOEL 65K (Free Trang Trí — 4 loại bánh)",
            price: 65000,
            manualQty: true,
            drinkMode: "single",
            menus: {
                menu1: {
                    name: "Noel 65K - Set 1",
                    fruits: "Trái cây nhiệt đới theo mùa",
                    cakes: ["Bông lan trứng muối cup noel", "Cookie mini GS", "Muffin Giáng sinh", "Rau câu hỗn hợp"],
                    drinks: ["Trà trái cây: Đào | Xoài | Chanh dây | Mãng cầu | Vải"]
                },
                menu2: {
                    name: "Noel 65K - Set 2",
                    fruits: "Trái cây nhiệt đới theo mùa",
                    cakes: ["Bánh mì chà bông nhân phô mai", "Muffin Giáng sinh", "Bông lan cuộn mini", "Su kem tròn"],
                    drinks: ["Trà trái cây: Đào | Xoài | Chanh dây | Mãng cầu | Vải"]
                },
                menu3: {
                    name: "Noel 65K - Set 3",
                    fruits: "Trái cây nhiệt đới theo mùa",
                    cakes: ["Ngàn lớp cuộn xúc xích", "Velvet vuông Giáng sinh", "Bánh cua mini", "Hoa hồng thốt nốt mini"],
                    drinks: ["Trà trái cây: Đào | Xoài | Chanh dây | Mãng cầu | Vải"]
                }
            }
        },
        "noel_85000": {
            label: "NOEL 85K (Free Trang Trí — 5 loại bánh)",
            price: 85000,
            manualQty: true,
            drinkMode: "dual",
            menus: {
                menu1: {
                    name: "Noel 85K - Set 1",
                    fruits: "Trái cây nhiệt đới theo mùa",
                    cakes: ["Bông lan trứng muối cup noel", "Bánh cuộn xúc xích", "Velvet vuông GS", "Donut mini GS", "Su kem tròn"],
                    drinks: ["Cà phê | Cà phê sữa", "Trà trái cây: Đào | Xoài | Chanh dây | Mãng cầu | Vải"]
                },
                menu2: {
                    name: "Noel 85K - Set 2",
                    fruits: "Trái cây nhiệt đới theo mùa",
                    cakes: ["Croissant nơ đỏ", "Cua phô mai", "Cookie mini GS", "Muffin Giáng sinh", "Su kem dài choco / matcha / phô mai"],
                    drinks: ["Cà phê | Cà phê sữa", "Trà trái cây: Đào | Xoài | Chanh dây | Mãng cầu | Vải"]
                },
                menu3: {
                    name: "Noel 85K - Set 3",
                    fruits: "Trái cây nhiệt đới theo mùa",
                    cakes: ["Bánh mì bơ tỏi Hàn Quốc mini", "Velvet vuông Giáng sinh", "Mousse Trà xanh / Mint / Dâu GS", "Muffin Giáng sinh", "Rau câu flan / rau câu phô mai"],
                    drinks: ["Cà phê | Cà phê sữa", "Trà trái cây: Đào | Xoài | Chanh dây | Mãng cầu | Vải"]
                }
            }
        },
        "noel_115000": {
            label: "NOEL 115K (Free Trang Trí — 6 loại bánh)",
            price: 115000,
            manualQty: true,
            drinkMode: "dual",
            menus: {
                menu1: {
                    name: "Noel 115K - Set 1",
                    fruits: "Trái cây nhiệt đới theo mùa",
                    cakes: ["Bánh mì chà bông gà cay", "Mousse Trà xanh / Mint / Dâu GS", "Bánh mì bơ tỏi Hàn Quốc mini", "Tart trái cây mini", "Muffin Giáng sinh", "Su Bông Tuyết"],
                    drinks: ["Cà phê | Cà phê sữa", "Trà trái cây: Đào | Xoài | Chanh dây | Mãng cầu | Vải"]
                },
                menu2: {
                    name: "Noel 115K - Set 2",
                    fruits: "Trái cây nhiệt đới theo mùa",
                    cakes: ["Bông Lan Cây Thông", "Croissant mặn", "Bông lan trứng muối cup noel", "Velvet vuông Giáng sinh", "Cookie mini GS", "Rau câu flancheese"],
                    drinks: ["Cà phê | Cà phê sữa", "Trà trái cây: Đào | Xoài | Chanh dây | Mãng cầu | Vải"]
                },
                menu3: {
                    name: "Noel 115K - Set 3",
                    fruits: "Trái cây nhiệt đới theo mùa",
                    cakes: ["B.mì Xúc Xích Teriyaki Tuần Lộc", "Bánh mè đen HQ", "Cup cake Noel", "Muffin Giáng sinh", "Cookie mini GS", "Panna Cotta"],
                    drinks: ["Cà phê | Cà phê sữa", "Trà trái cây: Đào | Xoài | Chanh dây | Mãng cầu | Vải"]
                }
            }
        }
    };

    const SHIPPING_FEES = {
        q7: 300000,
        nearby: 350000,
        central: 450000,
        far: 600000
    };

    const STORAGE_KEYS = {
        logo: "sweetie_custom_logo_dataurl",
        teabreak: "sweetie_teabreak_gallery_json",
        fingerfood: "sweetie_fingerfood_gallery_json",
        partners: "sweetie_partners_banner_dataurl",
        savedQuotes: "sweetie_saved_quotes_history_v1"
    };

    const SWEETIE_BRAND_PARTNERS = [
        { short: "UEH", full: "ĐẠI HỌC KINH TẾ TP.HCM (UEH)", logoUrl: "https://www.ueh.edu.vn/images/logo-header.png", color: "#005A5B" },
        { short: "VNG", full: "CÔNG TY CỔ PHẦN VNG", logoUrl: "", customSvg: `<svg viewBox="0 0 130 46" style="height:34px; width:auto;"><path d="M12 8v21c0 8 6 12 13 12s13-4 13-12V8h-6.5v20.5c0 4-2.5 6.5-6.5 6.5s-6.5-2.5-6.5-6.5V8H12z" fill="#E3521E"/><path d="M47 41V8h18c7 0 11 4.5 11 11.5V41h-6.5V19.5c0-3.5-2-5.5-5.5-5.5H53.5v27H47z" fill="#E3521E"/><path d="M114 14H98c-4.5 0-7 3-7 8v5c0 5 2.5 8 7 8h10v-8h-9v-5.5h15.5V41H97c-8 0-12.5-5-12.5-13.5v-6C84.5 13 89 8 97 8h17v6z" fill="#E3521E"/></svg>`, color: "#E3521E" },
        { short: "TDTU", full: "ĐẠI HỌC TÔN ĐỨC THẮNG", logoUrl: "https://tdtu.edu.vn/sites/www/files/logo-dh_0.png", color: "#0D47A1" },
        { short: "HOA SEN (HSU)", full: "ĐẠI HỌC HOA SEN (HSU)", logoUrl: "https://tuyensinh.hoasen.edu.vn/wp-content/uploads/2026/12/mobile.jpg", color: "#1A237E" },
        { short: "M VILLAGE", full: "CÔNG TY CỔ PHẦN MVILLAGE", logoUrl: "", customSvg: `<svg viewBox="0 0 84 62" style="height:42px; width:auto;"><path d="M6 12h12l15 34L48 12h12v2H55v36h5v2H42v-2h5V17L32 51h-2L15 17v33h5v2H6v-2h5V14H6v-2z" fill="#111"/><rect x="61" y="3" width="14" height="42" rx="3" fill="#EE7B30"/><text x="68" y="24" fill="#111" font-family="Times New Roman, serif" font-weight="900" font-size="8.2" text-anchor="middle" transform="rotate(-90 68 24)" letter-spacing="0.8">VILLAGE</text></svg>`, color: "#EE7B30" },
        { short: "TOPCV", full: "CÔNG TY CỔ PHẦN TOPCV VIỆT NAM", logoUrl: "https://cdn-new.topcv.vn/unsafe/https://static.topcv.vn/company_logos/nSIOcC9ocENDfRVDTaFonEYgJ4mIDqn0_1786012678____5c730cc2b724614cc829c2b5dcb0829d.png", color: "#00B14F" },
        { short: "VEGA CITY", full: "CÔNG TY CỔ PHẦN VEGA CITY", logoUrl: "https://vega-city.vn/wp-content/uploads/2023/08/cropped-logo.webp", color: "#006064" },
        { short: "ĐÔNG TÂY REALTY", full: "CÔNG TY CP ĐẦU TƯ ĐÔNG TÂY REALTY", logoUrl: "https://static1.cafeland.vn/cafelandnew/hinh-anh/2020/07/13/144/Dong-Tay-Realty.png", color: "#B71C1C" },
        { short: "HÒA BÌNH", full: "CÔNG TY TNHH ĐT TM & DL QUỐC TẾ HÒA BÌNH", logoUrl: "https://cdn.hoabinhevents.com/hbt/wp-content/uploads/2024/11/01103643/cropped-1-3-8.png", color: "#0277BD" },
        { short: "BV NGUYỄN TRI PHƯƠNG", full: "BỆNH VIỆN NGUYỄN TRI PHƯƠNG", logoUrl: "https://bvnguyentriphuong.com.vn/uploads/images/avatar/bvntp.png", color: "#00796B" },
        { short: "Ý TƯỞNG VIỆT", full: "CÔNG TY TNHH THỰC PHẨM & NGK Ý TƯỞNG VIỆT", logoUrl: "https://www.yellowpages.vn/images/logo_yellowpages.png", color: "#E65100" },
        { short: "SIX STARS VN", full: "CÔNG TY TNHH SÁU NGÔI SAO VIỆT NAM", logoUrl: "https://sistar.com.vn/thumbs/150x70x2/upload/photo/a117f3f570b33dae71c4968b9a5ba78d-7855.png", color: "#4A148C" },
        { short: "FURNITURE RESOURCES", full: "CÔNG TY TNHH FURNITURE RESOURCES VIỆT NAM", logoUrl: "https://www.vfr.net.vn/images/VFR-Logo-Header.png", color: "#5D4037" },
        { short: "TEAM SYNERGY", full: "CÔNG TY TNHH TEAM SYNERGY", logoUrl: "", color: "#3949AB" },
        { short: "SKYB ACADEMY", full: "CÔNG TY TNHH SKYB ACADEMY", logoUrl: "", color: "#1565C0" },
        { short: "INSPIKE MEDIA", full: "CÔNG TY TNHH TRUYỀN THÔNG INSPIKE", logoUrl: "", color: "#AD1457" }
    ];

    let quoteMenusState = [
        {
            id: "qm_1",
            type: "preset",
            shiftLabel: "Ca Sáng / Ngày 1",
            pkgKey: "79000",
            menuKey: "menu1",
            overridePrice: 79000,
            guests: 40,
            days: 1,
            manualItemQtys: {},
            customTitle: "Menu Thiết Kế Riêng - Teabreak VIP",
            customPrice: 95000,
            customItems: [
                { group: "Trái cây", name: "Trái cây 5 loại theo mùa (Nho Mỹ, dưa lưới, xoài cát, ổi, mận)", qty: "3", unit: "kg" },
                { group: "Bánh", name: "Croissant trứng muối tan chảy", qty: "27", unit: "cái" },
                { group: "Bánh", name: "Bánh mì chà bông gà cay", qty: "27", unit: "cái" },
                { group: "Bánh", name: "Tart trái cây tươi hạnh nhân", qty: "27", unit: "cái" },
                { group: "Bánh", name: "Panna Cotta dâu tây", qty: "40", unit: "hũ" },
                { group: "Nước uống", name: "Ép trái cây Vfresh", qty: "1.5", unit: "lít" },
                { group: "Nước uống", name: "Trà đào cam sả", qty: "2", unit: "lít" }
            ]
        }
    ];

    let extraItemsState = [];
    let currentQuoteSnapshot = null;

    function parseNum(val, fallback = 0, min = 0) {
        const cleaned = String(val ?? "").replace(",", ".");
        const n = parseFloat(cleaned);
        if (isNaN(n)) return fallback;
        return Math.max(min, n);
    }

    function formatNumberVN(val) {
        const num = Number(val || 0);
        return num.toLocaleString("vi-VN", { maximumFractionDigits: 2 });
    }

    function formatVND(amount) {
        return Number(amount || 0).toLocaleString("vi-VN", { maximumFractionDigits: 2 }) + " đ";
    }

    function formatVNDate(isoDate) {
        if (!isoDate) return "Chưa chọn ngày";
        const parts = isoDate.split("-");
        if (parts.length !== 3) return isoDate;
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }

    function formatLitSingle(val) {
        return Number(val).toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
    }

    function calculateSweetieQuantities(guestCount, drinkMode) {
        const n = Math.max(0.1, parseNum(guestCount, 40, 0.1));
        return {
            guests: n,
            fruitKg: Math.max(0.1, Number((n / 13).toFixed(1))),
            cakeRegular: Math.max(0.1, Math.round((n * 2) / 3)),
            cakeLast: n,
            drinkSingleLit: formatLitSingle(n / 10),
            drink1Lit: Math.max(0.1, Number(((n * 0.1) / 3).toFixed(1))),
            drink2Lit: Math.max(0.1, Number(((n * 0.1) / 2).toFixed(1))),
            drinkMode
        };
    }

    function buildQuoteFileName() {
        const rawCust = (currentQuoteSnapshot && currentQuoteSnapshot.customerName) || "Khách hàng";
        const rawDate = (currentQuoteSnapshot && currentQuoteSnapshot.eventDateText) || "Chưa rõ ngày";
        const safeCust = rawCust.replace(/[\\/:*?"<>|]/g, "").trim() || "Khách hàng";
        const safeDate = rawDate.replace(/\//g, "-").replace(/[\\:*?"<>|]/g, "").trim();
        return `Teabreak | ${safeCust} | ${safeDate}`;
    }

    function saveSweetieQuoteAsPDF() {
        const sheet = document.getElementById("sweetieQuoteSheet");
        if (!sheet) return;
        const fileTitle = buildQuoteFileName().replace(/\|/g, "-");

        const clone = sheet.cloneNode(true);
        clone.querySelectorAll("input").forEach((inp) => {
            const span = document.createElement("span");
            span.style.fontWeight = "700";
            span.style.fontFamily = "'Times New Roman', Times, serif";
            span.style.fontSize = "14px";
            const role = inp.dataset.costRole || "";
            if (role === "unit-price" || role === "ship-price" || role === "service-price" || role === "extra-price") {
                span.textContent = formatNumberVN(inp.value);
            } else {
                span.textContent = inp.value;
            }
            inp.parentNode.replaceChild(span, inp);
        });

        const win = window.open("", "_blank", "width=1020,height=860");
        win.document.write(`
            <!DOCTYPE html>
            <html lang="vi">
            <head>
                <meta charset="UTF-8">
                <title>${fileTitle}</title>
                <style>
                    @page { size: A4 portrait; margin: 9mm; }
                    body, table, td, th, div, span, p, h2 {
                        font-family: "Times New Roman", Times, serif !important;
                        font-size: 14px;
                    }
                    body { color: #111; margin: 0; padding: 6px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                    table { width: 100%; border-collapse: collapse; }
                    img, svg { max-width: 100%; }
                    .no-print { display: none !important; }
                    .pdf-avoid-break { page-break-inside: avoid; break-inside: avoid; }
                </style>
            </head>
            <body>
                ${clone.innerHTML}
                <script>
                    document.title = ${JSON.stringify(fileTitle)};
                    window.onload = function() {
                        setTimeout(function() { window.print(); }, 450);
                    };
                <\/script>
            </body>
            </html>
        `);
        win.document.close();
    }

    async function urlOrDataToBase64(src) {
        if (!src) return "";
        if (src.startsWith("data:")) return src;
        try {
            const resp = await fetch(src);
            const blob = await resp.blob();
            return await new Promise((resolve) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result || "");
                reader.readAsDataURL(blob);
            });
        } catch (_) {
            return "";
        }
    }

    async function exportQuoteToGoogleSheets() {
        if (!currentQuoteSnapshot) return;
        const btn = document.getElementById("swExportSheetBtn");
        const oldText = btn.innerHTML;
        btn.disabled = true;
        btn.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> Đang đẩy ảnh & dữ liệu sang Sheets...`;

        const cards = Array.from(document.querySelectorAll("#swTeabreakGalleryGrid > div, #swFingerFoodGalleryGrid > div"));
        const galleryImages = [];
        for (const card of cards) {
            const img = card.querySelector("img");
            const caption = card.lastElementChild ? card.lastElementChild.textContent.trim() : "";
            const base64 = img ? await urlOrDataToBase64(img.src) : "";
            galleryImages.push({ base64, caption });
        }

        const partnersList = SWEETIE_BRAND_PARTNERS.map((b) => ({
            short: b.short,
            full: b.full,
            logoUrl: b.logoUrl || "",
            color: b.color || "#880E4F"
        }));

        const payload = Object.assign({}, currentQuoteSnapshot, {
            tabName: buildQuoteFileName(),
            fileName: buildQuoteFileName(),
            galleryImages,
            partnersList
        });

        try {
            await fetch(GOOGLE_SHEET_WEBHOOK_URL, {
                method: "POST",
                mode: "no-cors",
                headers: { "Content-Type": "text/plain;charset=utf-8" },
                body: JSON.stringify(payload)
            });

            setTimeout(() => {
                if (GOOGLE_SHEET_FILE_URL) {
                    window.open(GOOGLE_SHEET_FILE_URL, "_blank");
                } else {
                    alert("Đã tạo tab báo giá mới '" + buildQuoteFileName() + "' kèm đầy đủ hình ảnh tiệc & logo đối tác!");
                }
            }, 3500);
        } finally {
            setTimeout(() => {
                btn.disabled = false;
                btn.innerHTML = oldText;
            }, 3800);
        }
    }

    function readAndResizeImage(file, maxWidth, callback) {
        const reader = new FileReader();
        reader.onload = function (ev) {
            const img = new Image();
            img.onload = function () {
                const canvas = document.createElement("canvas");
                const scale = Math.min(1, maxWidth / img.width);
                canvas.width = Math.round(img.width * scale);
                canvas.height = Math.round(img.height * scale);
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                callback(canvas.toDataURL("image/jpeg", 0.82));
            };
            img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
    }

    function escapeHtml(str) {
        return String(str ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function renderBrandPartnersGrid() {
        const grid = document.getElementById("swPartnersBadges");
        if (!grid) return;
        grid.innerHTML = SWEETIE_BRAND_PARTNERS.map((b) => {
            let visualHtml = "";
            if (b.customSvg) {
                visualHtml = b.customSvg;
            } else if (b.logoUrl) {
                visualHtml = `
                    <img src="${escapeHtml(b.logoUrl)}"
                         alt="${escapeHtml(b.short)}"
                         style="max-height: 44px; max-width: 135px; width: auto; height: auto; object-fit: contain; display: block; margin: 0 auto;"
                         onerror="this.style.display='none'; this.nextElementSibling.style.display='inline-block';">
                    <span style="display: none; font-size: 14px; font-weight: 900; color: ${b.color}; letter-spacing: 0.5px;">${escapeHtml(b.short)}</span>
                `;
            } else {
                visualHtml = `<span style="font-size: 14px; font-weight: 900; color: ${b.color}; letter-spacing: 0.5px;">${escapeHtml(b.short)}</span>`;
            }

            return `
                <div style="display: flex; flex-direction: column; align-items: center; justify-content: space-between; padding: 10px 8px; border-radius: 8px; background: #FFFFFF; border: 1px solid #E2E8F0; text-align: center; min-height: 88px; font-family: 'Times New Roman', Times, serif;">
                    <div style="height: 46px; display: flex; align-items: center; justify-content: center; width: 100%; margin-bottom: 6px;">
                        ${visualHtml}
                    </div>
                    <div style="font-size: 11px; font-weight: 700; color: #333; line-height: 1.25;">
                        ${escapeHtml(b.full)}
                    </div>
                </div>
            `;
        }).join("");
    }

    function getSavedQuotesList() {
        try {
            const list = JSON.parse(localStorage.getItem(STORAGE_KEYS.savedQuotes) || "[]");
            return Array.isArray(list) ? list : [];
        } catch (_) {
            return [];
        }
    }

    function setSavedQuotesList(list) {
        try {
            localStorage.setItem(STORAGE_KEYS.savedQuotes, JSON.stringify(list));
        } catch (_) {}
    }

    function renderSweetieQuotationSystem() {
        const bookingSection = document.getElementById("booking");
        if (!bookingSection || document.getElementById("sweetieQuotationSection")) return;

        const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];

        const section = document.createElement("section");
        section.id = "sweetieQuotationSection";
        section.className = "section";
        section.style.cssText = "background: #FFF9FB; border-top: 1px solid #F8BBD0; padding-top: 50px; padding-bottom: 60px;";

        section.innerHTML = `
            <style>
                #sweetieQuoteSheet,
                #sweetieQuoteSheet table,
                #sweetieQuoteSheet td,
                #sweetieQuoteSheet th,
                #sweetieQuoteSheet div,
                #sweetieQuoteSheet span,
                #sweetieQuoteSheet input,
                #sweetieQuoteSheet h2 {
                    font-family: "Times New Roman", Times, serif !important;
                }
            </style>
            <div class="container" style="max-width: 1180px; margin: 0 auto;">
                <div class="section-heading">
                    <span class="section-label" style="color: #D81B60;">SWEETIE PARTIE PROPOSAL &amp; QUOTATION</span>
                    <h2 style="color: #880E4F;">Tư Vấn Menu &amp; Bảng Báo Giá Tiệc Ngọt Linh Hoạt</h2>
                    <p>Hỗ trợ 9 Menu Noel (tự nhập SL từng món), lưu lịch sử báo giá cũ, nhập SL &amp; tiền số lẻ, món lẻ ngoài menu, giảm giá (% / VNĐ), bật/tắt VAT 8%, xuất Google Sheets &amp; PDF.</p>
                </div>

                <!-- KHU VỰC LƯU & NẠP LẠI BÁO GIÁ CŨ -->
                <div style="background: #F4F6FF; border: 1.5px solid #9FA8DA; border-radius: 12px; padding: 14px 18px; margin-bottom: 18px;">
                    <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 10px;">
                        <div style="font-weight: 800; font-size: 14px; color: #2415E8;">
                            <i class="fa-solid fa-clock-rotate-left"></i> LỊCH SỬ BÁO GIÁ ĐÃ LƯU (Lưu trên trình duyệt — có thể nạp lại để sửa bất cứ lúc nào)
                        </div>
                        <button type="button" id="swSaveHistoryBtn" style="background: #2415E8; color: #fff; border: none; padding: 8px 14px; border-radius: 8px; font-weight: 700; font-size: 12.5px; cursor: pointer;">
                            <i class="fa-solid fa-floppy-disk"></i> Lưu báo giá hiện tại vào lịch sử
                        </button>
                    </div>
                    <div id="swSavedQuotesContainer" style="display: flex; flex-wrap: wrap; gap: 8px;"></div>
                </div>

                <!-- BỘ ĐIỀU KHIỂN CHÍNH -->
                <div style="background: #FFFFFF; border: 2px solid #F06292; border-radius: 14px; padding: 22px; margin-bottom: 26px; box-shadow: 0 6px 20px rgba(233, 30, 99, 0.08);">
                    <h3 style="color: #C2185B; margin: 0 0 14px 0; font-size: 17px;">
                        <i class="fa-solid fa-sliders"></i> 1. THÔNG TIN SỰ KIỆN, SỐ NGÀY, PHÍ VẬN CHUYỂN, GIẢM GIÁ &amp; VAT
                    </h3>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-bottom: 18px;">
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#880E4F; margin-bottom:5px;">Tên Khách hàng / Công ty</label>
                            <input type="text" id="swCustomerInput" placeholder="VD: Đại học Kinh tế TP.HCM (UEH)" style="width:100%; padding:9px; border-radius:8px; border:1px solid #ccc; background:#fff;">
                        </div>
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#880E4F; margin-bottom:5px;">Ngày bắt đầu tiệc *</label>
                            <input type="date" id="swEventDateInput" value="${tomorrow}" style="width:100%; padding:9px; border-radius:8px; border:1px solid #D81B60; font-weight:600; background:#fff;">
                        </div>
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#880E4F; margin-bottom:5px;">Ghi chú nhiều ngày / Ca (tùy chọn)</label>
                            <input type="text" id="swMultiDayNoteInput" placeholder="VD: 18/12 - 20/12 (3 ngày)" style="width:100%; padding:9px; border-radius:8px; border:1px solid #ccc; background:#fff;">
                        </div>
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#880E4F; margin-bottom:5px;">Giờ &amp; Địa điểm tổ chức</label>
                            <input type="text" id="swEventInfoInput" placeholder="VD: 08h30 tại Quận 7, TP.HCM" style="width:100%; padding:9px; border-radius:8px; border:1px solid #ccc; background:#fff;">
                        </div>
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#880E4F; margin-bottom:5px;">Khu vực giao tiệc (Từ bếp Q7)</label>
                            <select id="swAreaSelect" style="width:100%; padding:9px; border-radius:8px; border:1px solid #ccc; background:#fff;">
                                <option value="q7" selected>Quận 7 (300.000 đ/lượt)</option>
                                <option value="nearby">Lân cận Q7: Q4, Q1, Q8, Nhà Bè (350.000 đ/lượt)</option>
                                <option value="central">Trung tâm: Q3, Q5, Q10, BT, PN, TB, TĐ (450.000 đ/lượt)</option>
                                <option value="far">Quận xa &amp; Tỉnh: GV, Q12, Bình Tân, BD, ĐN (600.000 đ/lượt)</option>
                            </select>
                        </div>
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#2415E8; margin-bottom:5px;">Số lượt giao / ngày *</label>
                            <input type="number" step="any" id="swShipTripsInput" value="1" min="0" max="60" style="width:100%; padding:9px; border-radius:8px; border:1.5px solid #2415E8; font-weight:700; color:#2415E8; background:#F4F6FF;">
                        </div>
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#2415E8; margin-bottom:5px;">Đơn giá vận chuyển / lượt (VNĐ)</label>
                            <input type="number" step="any" id="swShipPriceInput" value="300000" min="0" style="width:100%; padding:9px; border-radius:8px; border:1.5px solid #2415E8; font-weight:700; color:#2415E8; background:#F4F6FF;">
                        </div>
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#2E7D32; margin-bottom:5px;">Loại giảm giá (trừ trước VAT)</label>
                            <select id="swDiscountTypeSelect" style="width:100%; padding:9px; border-radius:8px; border:1.5px solid #2E7D32; font-weight:700; color:#2E7D32; background:#F1F8E9; cursor:pointer;">
                                <option value="percent" selected>Theo phần trăm (%)</option>
                                <option value="amount">Theo số tiền cố định (VNĐ)</option>
                            </select>
                        </div>
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#2E7D32; margin-bottom:5px;">Giá trị giảm (% hoặc VNĐ)</label>
                            <input type="number" step="any" id="swDiscountValueInput" value="0" min="0" placeholder="VD: 5 hoặc 200000" style="width:100%; padding:9px; border-radius:8px; border:1.5px solid #2E7D32; font-weight:700; color:#2E7D32; background:#F1F8E9;">
                        </div>
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#2E7D32; margin-bottom:5px;">Ghi chú giảm giá (tùy chọn)</label>
                            <input type="text" id="swDiscountNoteInput" placeholder="VD: Ưu đãi khách hàng thân thiết" style="width:100%; padding:9px; border-radius:8px; border:1px solid #81C784; background:#fff;">
                        </div>
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#C2185B; margin-bottom:5px;">Thuế GTGT (VAT)</label>
                            <select id="swVatModeSelect" style="width:100%; padding:9px; border-radius:8px; border:1.5px solid #D81B60; font-weight:700; color:#C2185B; background:#FFF5F8; cursor:pointer;">
                                <option value="8" selected>Có VAT (8%)</option>
                                <option value="0">Không VAT (0%)</option>
                            </select>
                        </div>
                    </div>

                    <!-- KHU VỰC QUẢN LÝ DANH SÁCH MENU -->
                    <div style="border-top: 1.5px dashed #F48FB1; padding-top: 16px; margin-bottom: 18px;">
                        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 12px;">
                            <h3 style="color: #C2185B; margin: 0; font-size: 16px;">
                                <i class="fa-solid fa-utensils"></i> 2. DANH SÁCH THỰC ĐƠN (HỖ TRỢ SỐ LẺ, NHIỀU NGÀY &amp; 9 MENU NOEL)
                            </h3>
                            <div style="display: flex; gap: 8px; flex-wrap: wrap;">
                                <button type="button" id="swAddPresetMenuBtn" style="background: #E91E63; color: #fff; border: none; padding: 8px 14px; border-radius: 8px; font-weight: 700; font-size: 12.5px; cursor: pointer;">
                                    + Thêm Menu có sẵn / Noel
                                </button>
                                <button type="button" id="swAddCustomMenuBtn" style="background: #2415E8; color: #fff; border: none; padding: 8px 14px; border-radius: 8px; font-weight: 700; font-size: 12.5px; cursor: pointer;">
                                    + Thêm Menu Tự Thiết Kế
                                </button>
                            </div>
                        </div>
                        <div id="swMenusEditorContainer" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(460px, 1fr)); gap: 14px;"></div>
                    </div>

                    <!-- KHU VỰC THÊM BÁNH LẺ / NƯỚC LẺ NGOÀI MENU TEABREAK -->
                    <div style="border-top: 1.5px dashed #F48FB1; padding-top: 14px; margin-bottom: 16px;">
                        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 10px;">
                            <div style="font-weight: 700; font-size: 14px; color: #880E4F;">
                                <i class="fa-solid fa-cookie-bite"></i> 3. Bánh lẻ / Nước lẻ mua thêm ngoài menu Teabreak (Hỗ trợ số lẻ):
                            </div>
                            <button type="button" id="swAddExtraItemBtn" style="background: #00897B; color: #fff; border: none; padding: 7px 14px; border-radius: 8px; font-weight: 700; font-size: 12.5px; cursor: pointer;">
                                + Thêm món lẻ (bánh / nước)
                            </button>
                        </div>
                        <div id="swExtraItemsEditorContainer"></div>
                    </div>

                    <!-- DỊCH VỤ MỞ RỘNG (ADD-ON UPSELL) -->
                    <div style="padding-top: 14px; border-top: 1.5px dashed #F48FB1;">
                        <div style="font-weight: 700; font-size: 13px; color: #880E4F; margin-bottom: 8px;">
                            4. Dịch vụ mở rộng tùy chọn (Tự động cộng vào bảng tính chi phí):
                        </div>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 10px; font-size: 13px;">
                            <label style="display:flex; align-items:center; gap:8px; background:#FFF8FA; padding:8px 10px; border-radius:8px; border:1px solid #F8BBD0; cursor:pointer;">
                                <input type="checkbox" id="swAddonTable">
                                <span>Thuê bàn tiệc + khăn phủ (250.000đ/bàn)</span>
                                <input type="number" step="any" id="swAddonTableQty" value="2" min="0" max="50" style="width:52px; padding:3px; border:1px solid #ccc; border-radius:4px; margin-left:auto;">
                            </label>
                            <label style="display:flex; align-items:center; gap:8px; background:#FFF8FA; padding:8px 10px; border-radius:8px; border:1px solid #F8BBD0; cursor:pointer;">
                                <input type="checkbox" id="swAddonStaff">
                                <span>Nhân sự trực tiệc suốt giờ (350.000đ/lượt)</span>
                                <input type="number" step="any" id="swAddonStaffQty" value="1" min="0" max="50" style="width:52px; padding:3px; border:1px solid #ccc; border-radius:4px; margin-left:auto;">
                            </label>
                            <label style="display:flex; align-items:center; gap:8px; background:#FFF8FA; padding:8px 10px; border-radius:8px; border:1px solid #F8BBD0; cursor:pointer;">
                                <input type="checkbox" id="swAddonTag">
                                <span>In Standee &amp; Tag tên logo riêng (150.000đ)</span>
                            </label>
                            <label style="display:flex; align-items:center; gap:8px; background:#FFF8FA; padding:8px 10px; border-radius:8px; border:1px solid #F8BBD0; cursor:pointer;">
                                <input type="checkbox" id="swAddonBox">
                                <span>Đóng hộp Teabreak cá nhân (+10.000đ/phần)</span>
                            </label>
                        </div>
                    </div>

                    <!-- CHỌN ẢNH LOGO, TIỆC TEABREAK, FINGER FOOD & LOGO BRANDS -->
                    <div style="margin-top: 16px; padding-top: 14px; border-top: 1.5px dashed #F48FB1; display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px;">
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#880E4F; margin-bottom:5px;">5. Logo Sweetie Partie</label>
                            <input type="file" id="swLogoUpload" accept="image/*" style="padding:7px; border-radius:8px; border:1px dashed #D81B60; background:#FFF8FA; width:100%;">
                        </div>
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#880E4F; margin-bottom:5px;">6. Ảnh tiệc Teabreak (Tối đa 3 ảnh)</label>
                            <input type="file" id="swTeabreakUpload" accept="image/*" multiple style="padding:7px; border-radius:8px; border:1px dashed #D81B60; background:#FFF8FA; width:100%;">
                        </div>
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#880E4F; margin-bottom:5px;">7. Ảnh tiệc Finger Food (Tối đa 3 ảnh)</label>
                            <input type="file" id="swFingerFoodUpload" accept="image/*" multiple style="padding:7px; border-radius:8px; border:1px dashed #D81B60; background:#FFF8FA; width:100%;">
                        </div>
                        <div>
                            <label style="display:block; font-weight:700; font-size:12px; color:#880E4F; margin-bottom:5px;">8. Ảnh ghép Logo Đối tác thêm (tùy chọn)</label>
                            <input type="file" id="swPartnersUpload" accept="image/*" style="padding:7px; border-radius:8px; border:1px dashed #D81B60; background:#FFF8FA; width:100%;">
                        </div>
                    </div>
                </div>

                <!-- PHIẾU BÁO GIÁ CHUẨN MẪU CÔNG TY TNHH SWEETIE PARTIES (TIMES NEW ROMAN 14PX) -->
                <div id="sweetieQuoteSheet" style="background: #fff; border: 1.5px solid #bbb; border-radius: 10px; padding: 28px; box-shadow: 0 10px 28px rgba(0,0,0,0.08); font-family: 'Times New Roman', Times, serif; font-size: 14px; color: #111; overflow-x: auto;">
                    <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 12px;">
                        <tr>
                            <td style="width: 265px; font-weight: 700; padding: 2px 0;">Tên đơn vị / Company name:</td>
                            <td style="font-weight: 800; font-style: italic; color: #111;">CÔNG TY TNHH SWEETIE PARTIES</td>
                        </tr>
                        <tr>
                            <td style="font-weight: 700; padding: 2px 0;">MST / Tax registration number:</td>
                            <td style="font-style: italic;">0319715556</td>
                        </tr>
                        <tr>
                            <td style="font-weight: 700; padding: 2px 0;">Địa chỉ / Address:</td>
                            <td style="font-style: italic;">13 Đường 68 Tân Quy Đông, Phường Tân Hưng, Thành phố Hồ Chí Minh</td>
                        </tr>
                        <tr>
                            <td style="font-weight: 700; padding: 2px 0;">Email:</td>
                            <td style="font-style: italic;">sweetieparties.acc@gmail.com</td>
                        </tr>
                        <tr>
                            <td style="font-weight: 700; padding: 2px 0;">Số điện thoại:</td>
                            <td style="font-style: italic;">0981827176</td>
                        </tr>
                        <tr><td colspan="2" style="height: 6px;"></td></tr>
                        <tr>
                            <td style="font-weight: 700; padding: 2px 0;">Tên tài khoản / Bank account name:</td>
                            <td style="font-weight: 800; font-style: italic;">CÔNG TY TNHH SWEETIE PARTIES</td>
                        </tr>
                        <tr>
                            <td style="font-weight: 700; padding: 2px 0;">Số tài khoản / Bank account number:</td>
                            <td style="font-weight: 700; font-style: italic;">868696789</td>
                        </tr>
                        <tr>
                            <td style="font-weight: 700; padding: 2px 0;">Ngân hàng / Bank name:</td>
                            <td style="font-style: italic;">Techcombank - Chi nhánh Tân Qui / Techcombank - Tan Qui Branch</td>
                        </tr>
                    </table>

                    <div style="text-align: center; margin: 10px 0 16px 0;">
                        <img id="swQuoteLogoImg"
                             src="images/logo-sweetie.png"
                             alt="Logo Sweetie Partie"
                             style="max-height: 145px; width: auto; display: inline-block; margin-bottom: 6px;"
                             onerror="if(!this.dataset.triedJpg){this.dataset.triedJpg='1';this.src='images/logo-sweetie.jpg';}else{this.style.display='none';document.getElementById('swLogoFallback').style.display='inline-block';}">
                        <div id="swLogoFallback" style="display: none; font-family: 'Times New Roman', Georgia, serif; font-size: 46px; font-weight: 900; font-style: italic; color: #2415E8; text-shadow: 2px 2px 0 #FF1493; margin-bottom: 6px; line-height: 1.1;">
                            Sweetie partie
                        </div>
                        <h2 style="margin: 4px 0 0 0; font-size: 22px; font-weight: 800; letter-spacing: 0.5px; text-transform: uppercase;">
                            TƯ VẤN MENU &amp; BÁO GIÁ TIỆC NGỌT
                        </h2>
                    </div>

                    <div style="font-size: 14px; line-height: 1.8; margin-bottom: 14px;">
                        <div>Sự kiện: <strong>Teabreak / Sự kiện doanh nghiệp</strong></div>
                        <div>Ngày tổ chức tiệc: <strong id="swDisplayEventDate" style="color: #2415E8;">${formatVNDate(tomorrow)}</strong></div>
                        <div>Thời gian &amp; Địa điểm: <span id="swDisplayEventInfo" style="font-weight: 600;">Theo lịch hẹn khách hàng</span></div>
                        <div>Tổng số lượng: <strong id="swDisplayGuests" style="color: #D81B60;">40 khách</strong></div>
                        <div>Khách hàng: <strong id="swDisplayCustomer">Quý Khách Hàng</strong></div>
                    </div>

                    <div id="swMenusTablesContainer"></div>

                    <div class="no-print" style="font-size: 13px; color: #2415E8; font-weight: 700; margin-bottom: 6px;">
                        - Mẹo: Với Menu Noel, bạn gõ trực tiếp số lượng vào từng ô SL/ngày trên bảng menu. Ở bảng chi phí dưới đây, bạn sửa trực tiếp Đơn giá, SL hoặc Số ngày (hỗ trợ cả số lẻ như 1.5, 2.3...).
                    </div>
                    <table style="width: 100%; border-collapse: collapse; font-size: 14px; border: 1.5px solid #222;">
                        <thead>
                            <tr style="background: #2415E8; color: #fff; text-align: center;">
                                <th style="border: 1px solid #222; padding: 8px; width: 44px;">STT</th>
                                <th style="border: 1px solid #222; padding: 8px;">Dịch vụ</th>
                                <th style="border: 1px solid #222; padding: 8px; width: 64px;">ĐVT</th>
                                <th style="border: 1px solid #222; padding: 8px; width: 108px;">Đơn giá (đ)</th>
                                <th style="border: 1px solid #222; padding: 8px; width: 78px;">Số lượng</th>
                                <th style="border: 1px solid #222; padding: 8px; width: 72px;">Số ngày</th>
                                <th style="border: 1px solid #222; padding: 8px; width: 118px;">Thành tiền</th>
                                <th style="border: 1px solid #222; padding: 8px; width: 220px;">Ghi chú</th>
                            </tr>
                        </thead>
                        <tbody id="swCostTableBody"></tbody>
                    </table>

                    <div class="pdf-avoid-break" style="margin-top: 14px; font-size: 14px; line-height: 1.75;">
                        <div style="font-weight: 700; text-decoration: underline; font-style: italic;">Ghi chú:</div>
                        <div id="swVatNoteLine" style="font-style: italic; padding-left: 14px;">Giá trên đã bao gồm 8% thuế GTGT (thể hiện tại dòng THUẾ GTGT trong bảng)</div>
                        <div style="font-style: italic; padding-left: 14px;">
                            Vui lòng tạm ứng 50% là <strong id="swDepositAmount" style="color: #D81B60; font-size: 15px;">0 đ</strong> khi xác nhận đặt dịch vụ, thanh toán 50% còn lại và chi phí phát sinh (nếu có) ngay khi hoàn tất tiệc.
                        </div>
                    </div>

                    <div class="pdf-avoid-break" style="margin-top: 16px; background: #FFF5F8; border: 1px solid #F8BBD0; border-radius: 8px; padding: 12px 15px; font-size: 14px;">
                        <div style="font-weight: 800; color: #C2185B; margin-bottom: 6px; text-transform: uppercase;">
                            ★ CAM KẾT TIÊU CHUẨN VẬN HÀNH &amp; VỆ SINH AN TOÀN THỰC PHẨM:
                        </div>
                        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; line-height: 1.45;">
                            <div>✔ <strong>Bánh tươi 100%:</strong> Nướng mới trong ngày, không chất bảo quản.</div>
                            <div>✔ <strong>Trái cây tuyển chọn:</strong> Tươi giòn chuẩn VietGAP, gọt rửa sạch sẽ.</div>
                            <div>✔ <strong>Đúng giờ tuyệt đối:</strong> Setup hoàn thiện trước khai mạc ít nhất 30 phút.</div>
                        </div>
                    </div>

                    <div class="pdf-avoid-break" style="margin-top: 20px; border-top: 1.5px dashed #F06292; padding-top: 14px;">
                        <div style="font-weight: 800; font-size: 14.5px; color: #880E4F; text-transform: uppercase; margin-bottom: 8px;">
                            1. Hình ảnh setup Tiệc Teabreak thực tế tại Sweetie Partie
                        </div>
                        <div id="swTeabreakGalleryGrid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 14px;"></div>

                        <div style="font-weight: 800; font-size: 14.5px; color: #2415E8; text-transform: uppercase; margin-bottom: 8px;">
                            2. Hình ảnh Tiệc Finger Food &amp; Sự kiện cao cấp
                        </div>
                        <div id="swFingerFoodGalleryGrid" style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px;"></div>
                    </div>

                    <div class="pdf-avoid-break" style="margin-top: 20px; border-top: 1.5px solid #ddd; padding-top: 14px;">
                        <div style="text-align: center; font-weight: 800; font-size: 14.5px; color: #880E4F; text-transform: uppercase; letter-spacing: 0.6px; margin-bottom: 10px;">
                            ĐỐI TÁC, TRƯỜNG ĐẠI HỌC &amp; DOANH NGHIỆP TIÊU BIỂU ĐÃ TIN CHỌN SWEETIE PARTIE
                        </div>
                        <img id="swPartnersBannerImg"
                             src="images/partners-banner.png"
                             alt="Đối tác Sweetie Partie"
                             style="max-height: 90px; width: auto; margin: 0 auto 10px auto; display: block;"
                             onerror="this.style.display='none';">
                        <div id="swPartnersBadges" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;"></div>
                    </div>

                    <div class="no-print" style="margin-top: 22px; display: flex; flex-wrap: wrap; gap: 12px; justify-content: flex-end;">
                        <button type="button" id="swExportSheetBtn" class="btn btn-secondary" style="background: #107C41; color: #fff; border-color: #107C41; font-weight: 700; padding: 12px 20px;">
                            <i class="fa-solid fa-table"></i> Xuất sang Google Sheets (Kèm ảnh)
                        </button>
                        <button type="button" id="swSavePdfBtn" class="btn btn-primary" style="background: #E91E63; border-color: #E91E63; font-weight: 700; padding: 12px 24px;">
                            <i class="fa-solid fa-file-pdf"></i> Lưu Báo Giá thành File PDF
                        </button>
                    </div>
                </div>
            </div>
        `;

        bookingSection.parentNode.insertBefore(section, bookingSection.nextSibling);
        renderBrandPartnersGrid();

        const areaSelect = document.getElementById("swAreaSelect");
        const shipTripsInput = document.getElementById("swShipTripsInput");
        const shipPriceInput = document.getElementById("swShipPriceInput");
        const discountTypeSelect = document.getElementById("swDiscountTypeSelect");
        const discountValueInput = document.getElementById("swDiscountValueInput");
        const discountNoteInput = document.getElementById("swDiscountNoteInput");
        const vatModeSelect = document.getElementById("swVatModeSelect");
        const custInput = document.getElementById("swCustomerInput");
        const eventDateInput = document.getElementById("swEventDateInput");
        const multiDayNoteInput = document.getElementById("swMultiDayNoteInput");
        const eventInput = document.getElementById("swEventInfoInput");

        const addonTable = document.getElementById("swAddonTable");
        const addonTableQty = document.getElementById("swAddonTableQty");
        const addonStaff = document.getElementById("swAddonStaff");
        const addonStaffQty = document.getElementById("swAddonStaffQty");
        const addonTag = document.getElementById("swAddonTag");
        const addonBox = document.getElementById("swAddonBox");

        const logoUpload = document.getElementById("swLogoUpload");
        const logoImg = document.getElementById("swQuoteLogoImg");
        const logoFallback = document.getElementById("swLogoFallback");
        const teabreakUpload = document.getElementById("swTeabreakUpload");
        const fingerFoodUpload = document.getElementById("swFingerFoodUpload");
        const partnersUpload = document.getElementById("swPartnersUpload");

        const menusEditorContainer = document.getElementById("swMenusEditorContainer");
        const extraItemsEditorContainer = document.getElementById("swExtraItemsEditorContainer");
        const savedQuotesContainer = document.getElementById("swSavedQuotesContainer");

        let extraCostDays = {
            ship: 1,
            service: 1,
            table: 1,
            staff: 1,
            tag: 1,
            box: 1
        };

        // --- LƯU & NẠP LỊCH SỬ BÁO GIÁ ---
        function renderSavedQuotesHistory() {
            const list = getSavedQuotesList();
            if (!list.length) {
                savedQuotesContainer.innerHTML = `<span style="font-size:12.5px; color:#555; font-style:italic;">Chưa có báo giá nào được lưu. Khi làm xong 1 báo giá, bấm "Lưu báo giá hiện tại vào lịch sử" để sau này mở lại sửa nhanh.</span>`;
                return;
            }
            savedQuotesContainer.innerHTML = list.map((q) => `
                <div style="display:flex; align-items:center; gap:6px; background:#fff; border:1px solid #9FA8DA; border-radius:8px; padding:6px 10px; font-size:12.5px;">
                    <span style="font-weight:700; color:#2415E8;">${escapeHtml(q.label)}</span>
                    <span style="color:#666; font-size:11.5px;">(${formatVND(q.grandTotal)})</span>
                    <button type="button" data-load-id="${escapeHtml(q.id)}" style="background:#E8EAF6; color:#2415E8; border:1px solid #9FA8DA; border-radius:5px; padding:3px 8px; font-size:11.5px; font-weight:700; cursor:pointer;">Nạp lại</button>
                    <button type="button" data-del-id="${escapeHtml(q.id)}" style="background:#FFEBEE; color:#C62828; border:1px solid #FFCDD2; border-radius:5px; padding:3px 7px; font-size:11.5px; font-weight:700; cursor:pointer;">×</button>
                </div>
            `).join("");

            savedQuotesContainer.querySelectorAll("[data-load-id]").forEach((btn) => {
                btn.addEventListener("click", function () {
                    const id = this.dataset.loadId;
                    const found = getSavedQuotesList().find((item) => item.id === id);
                    if (!found || !found.state) return;
                    const st = found.state;
                    custInput.value = st.customerName || "";
                    eventDateInput.value = st.eventDate || tomorrow;
                    multiDayNoteInput.value = st.multiDayNote || "";
                    eventInput.value = st.eventInfo || "";
                    areaSelect.value = st.area || "q7";
                    shipTripsInput.value = st.shipTrips ?? 1;
                    shipPriceInput.value = st.shipPrice ?? 300000;
                    discountTypeSelect.value = st.discountType || "percent";
                    discountValueInput.value = st.discountValue ?? 0;
                    discountNoteInput.value = st.discountNote || "";
                    vatModeSelect.value = st.vatMode ?? "8";
                    addonTable.checked = !!st.addonTable;
                    addonTableQty.value = st.addonTableQty ?? 2;
                    addonStaff.checked = !!st.addonStaff;
                    addonStaffQty.value = st.addonStaffQty ?? 1;
                    addonTag.checked = !!st.addonTag;
                    addonBox.checked = !!st.addonBox;
                    extraCostDays = Object.assign({ ship: 1, service: 1, table: 1, staff: 1, tag: 1, box: 1 }, st.extraCostDays || {});
                    quoteMenusState = JSON.parse(JSON.stringify(st.quoteMenusState || []));
                    extraItemsState = JSON.parse(JSON.stringify(st.extraItemsState || []));
                    renderMenusEditor();
                    renderExtraItemsEditor();
                    updateQuoteTables();
                    alert("Đã nạp lại báo giá: " + found.label);
                });
            });

            savedQuotesContainer.querySelectorAll("[data-del-id]").forEach((btn) => {
                btn.addEventListener("click", function () {
                    const id = this.dataset.delId;
                    const updated = getSavedQuotesList().filter((item) => item.id !== id);
                    setSavedQuotesList(updated);
                    renderSavedQuotesHistory();
                });
            });
        }

        document.getElementById("swSaveHistoryBtn").addEventListener("click", function () {
            const labelCust = custInput.value.trim() || "Khách hàng";
            const labelDate = formatVNDate(eventDateInput.value);
            const label = `${labelCust} — ${labelDate}`;
            const list = getSavedQuotesList();
            list.unshift({
                id: "sq_" + Date.now(),
                label,
                savedAt: new Date().toLocaleString("vi-VN"),
                grandTotal: currentQuoteSnapshot ? currentQuoteSnapshot.grandTotal : 0,
                state: {
                    customerName: custInput.value,
                    eventDate: eventDateInput.value,
                    multiDayNote: multiDayNoteInput.value,
                    eventInfo: eventInput.value,
                    area: areaSelect.value,
                    shipTrips: shipTripsInput.value,
                    shipPrice: shipPriceInput.value,
                    discountType: discountTypeSelect.value,
                    discountValue: discountValueInput.value,
                    discountNote: discountNoteInput.value,
                    vatMode: vatModeSelect.value,
                    addonTable: addonTable.checked,
                    addonTableQty: addonTableQty.value,
                    addonStaff: addonStaff.checked,
                    addonStaffQty: addonStaffQty.value,
                    addonTag: addonTag.checked,
                    addonBox: addonBox.checked,
                    extraCostDays: JSON.parse(JSON.stringify(extraCostDays)),
                    quoteMenusState: JSON.parse(JSON.stringify(quoteMenusState)),
                    extraItemsState: JSON.parse(JSON.stringify(extraItemsState))
                }
            });
            setSavedQuotesList(list.slice(0, 30));
            renderSavedQuotesHistory();
            alert("Đã lưu báo giá '" + label + "' vào lịch sử!");
        });

        areaSelect.addEventListener("change", function () {
            const fee = SHIPPING_FEES[areaSelect.value] || SHIPPING_FEES.q7;
            shipPriceInput.value = fee;
            updateQuoteTables();
        });

        const savedLogo = localStorage.getItem(STORAGE_KEYS.logo);
        if (savedLogo) {
            logoImg.src = savedLogo;
            logoImg.style.display = "inline-block";
            logoFallback.style.display = "none";
        }
        logoUpload.addEventListener("change", function (e) {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            readAndResizeImage(file, 500, function (dataUrl) {
                logoImg.src = dataUrl;
                logoImg.style.display = "inline-block";
                logoFallback.style.display = "none";
                try { localStorage.setItem(STORAGE_KEYS.logo, dataUrl); } catch (_) {}
            });
        });

        function renderPhotoGrid(containerId, storageKey, defaultFiles, captions) {
            const grid = document.getElementById(containerId);
            if (!grid) return;
            let savedList = [];
            try { savedList = JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch (_) { savedList = []; }

            let html = "";
            for (let i = 0; i < 3; i++) {
                const src = savedList[i] || defaultFiles[i];
                html += `
                    <div style="border: 1px solid #F8BBD0; border-radius: 8px; overflow: hidden; background: #FFF8FA; text-align: center;">
                        <img src="${src}"
                             alt="${captions[i]}"
                             style="width: 100%; height: 140px; object-fit: cover; display: block;"
                             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <div style="display: none; height: 140px; align-items: center; justify-content: center; padding: 10px; color: #C2185B; font-size: 13px; font-weight: 600; background: #FCE4EC;">
                            Ảnh mẫu ${captions[i]}<br>(Chọn ảnh ở mục 6/7 phía trên)
                        </div>
                        <div style="padding: 6px; font-size: 13px; font-weight: 700; color: #444;">${captions[i]}</div>
                    </div>
                `;
            }
            grid.innerHTML = html;
        }

        const defaultTeabreakImgs = ["images/teabreak-1.jpg", "images/teabreak-2.jpg", "images/teabreak-3.jpg"];
        const teabreakCaptions = ["Setup Bàn Tiệc Teabreak Tổng Thể", "Khay Bánh Ngọt & Trái Cây Tươi", "Decor Bình Hoa & Tag Thương Hiệu"];
        const defaultFingerFoodImgs = ["images/fingerfood-1.jpg", "images/fingerfood-2.jpg", "images/fingerfood-3.jpg"];
        const fingerFoodCaptions = ["Tiệc Đứng Finger Food Cao Cấp", "Canapé & Bánh Mặn Sự Kiện", "Tea-break Box Hội Nghị Lớn"];

        renderPhotoGrid("swTeabreakGalleryGrid", STORAGE_KEYS.teabreak, defaultTeabreakImgs, teabreakCaptions);
        renderPhotoGrid("swFingerFoodGalleryGrid", STORAGE_KEYS.fingerfood, defaultFingerFoodImgs, fingerFoodCaptions);

        function handleMultiPhotoUpload(inputEl, storageKey, containerId, defaultImgs, captions) {
            inputEl.addEventListener("change", function (e) {
                const files = Array.from(e.target.files || []).slice(0, 3);
                if (!files.length) return;
                const results = [];
                let done = 0;
                files.forEach((f, idx) => {
                    readAndResizeImage(f, 650, function (dataUrl) {
                        results[idx] = dataUrl;
                        done++;
                        if (done === files.length) {
                            try { localStorage.setItem(storageKey, JSON.stringify(results)); } catch (_) {}
                            renderPhotoGrid(containerId, storageKey, defaultImgs, captions);
                        }
                    });
                });
            });
        }
        handleMultiPhotoUpload(teabreakUpload, STORAGE_KEYS.teabreak, "swTeabreakGalleryGrid", defaultTeabreakImgs, teabreakCaptions);
        handleMultiPhotoUpload(fingerFoodUpload, STORAGE_KEYS.fingerfood, "swFingerFoodGalleryGrid", defaultFingerFoodImgs, fingerFoodCaptions);

        const partnersBannerImg = document.getElementById("swPartnersBannerImg");
        const savedPartners = localStorage.getItem(STORAGE_KEYS.partners);
        if (savedPartners && partnersBannerImg) {
            partnersBannerImg.src = savedPartners;
            partnersBannerImg.style.display = "block";
        }
        partnersUpload.addEventListener("change", function (e) {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            readAndResizeImage(file, 900, function (dataUrl) {
                partnersBannerImg.src = dataUrl;
                partnersBannerImg.style.display = "block";
                try { localStorage.setItem(STORAGE_KEYS.partners, dataUrl); } catch (_) {}
            });
        });

        // --- XỬ LÝ THÊM BÁNH LẺ / NƯỚC LẺ NGOÀI MENU (HỖ TRỢ SỐ LẺ) ---
        document.getElementById("swAddExtraItemBtn").addEventListener("click", function () {
            extraItemsState.push({
                id: "ex_" + Date.now(),
                name: "",
                unit: "Hộp",
                price: 40000,
                qty: 1,
                days: 1,
                note: ""
            });
            renderExtraItemsEditor();
            updateQuoteTables();
        });

        function renderExtraItemsEditor() {
            if (!extraItemsState.length) {
                extraItemsEditorContainer.innerHTML = `<div style="font-size:12.5px; color:#777; font-style:italic; background:#FAFAFA; border:1px dashed #ddd; border-radius:8px; padding:8px 12px;">Chưa có món lẻ mua thêm. Bấm nút <strong>"+ Thêm món lẻ (bánh / nước)"</strong> ở góc phải nếu khách muốn đặt thêm bánh lẻ hoặc nước lẻ ngoài menu Teabreak.</div>`;
                return;
            }
            extraItemsEditorContainer.innerHTML = extraItemsState.map((it, idx) => `
                <div style="display: grid; grid-template-columns: 1.8fr 0.7fr 0.9fr 0.65fr 0.65fr 1.4fr 34px; gap: 6px; align-items: center; margin-bottom: 6px; background: #F0FAF8; border: 1px solid #B2DFDB; border-radius: 8px; padding: 7px 8px;">
                    <input type="text" data-extra-idx="${idx}" data-extra-field="name" value="${escapeHtml(it.name)}" placeholder="VD: Su kem mini, Cupcake mini, Bông lan cuộn..." style="padding:6px 8px; border-radius:6px; border:1px solid #80CBC4; font-size:12.5px; font-weight:600;">
                    <input type="text" data-extra-idx="${idx}" data-extra-field="unit" value="${escapeHtml(it.unit)}" placeholder="ĐVT" style="padding:6px; border-radius:6px; border:1px solid #80CBC4; text-align:center; font-size:12.5px;">
                    <input type="number" step="any" data-extra-idx="${idx}" data-extra-field="price" value="${it.price}" min="0" placeholder="Đơn giá" style="padding:6px; border-radius:6px; border:1px solid #80CBC4; text-align:right; font-weight:700; font-size:12.5px;">
                    <input type="number" step="any" data-extra-idx="${idx}" data-extra-field="qty" value="${it.qty}" min="0" placeholder="SL" style="padding:6px; border-radius:6px; border:1px solid #80CBC4; text-align:center; font-weight:700; font-size:12.5px;">
                    <input type="number" step="any" data-extra-idx="${idx}" data-extra-field="days" value="${it.days}" min="0" placeholder="Ngày" style="padding:6px; border-radius:6px; border:1px solid #80CBC4; text-align:center; font-weight:700; font-size:12.5px;">
                    <input type="text" data-extra-idx="${idx}" data-extra-field="note" value="${escapeHtml(it.note)}" placeholder="Ghi chú (tùy chọn)..." style="padding:6px 8px; border-radius:6px; border:1px solid #80CBC4; font-size:12.5px;">
                    <button type="button" data-extra-remove="${idx}" title="Xóa dòng này" style="background:#FFEBEE; color:#C62828; border:1px solid #FFCDD2; border-radius:6px; height:30px; cursor:pointer; font-weight:700;">×</button>
                </div>
            `).join("");

            extraItemsEditorContainer.querySelectorAll("[data-extra-field]").forEach((el) => {
                const handler = function () {
                    const idx = parseInt(this.dataset.extraIdx, 10);
                    const field = this.dataset.extraField;
                    if (!extraItemsState[idx]) return;
                    if (field === "price" || field === "qty" || field === "days") {
                        extraItemsState[idx][field] = parseNum(this.value, 0, 0);
                    } else {
                        extraItemsState[idx][field] = this.value;
                    }
                    updateQuoteTables();
                };
                el.addEventListener("input", handler);
                el.addEventListener("change", handler);
            });

            extraItemsEditorContainer.querySelectorAll("[data-extra-remove]").forEach((btn) => {
                btn.addEventListener("click", function () {
                    const idx = parseInt(this.dataset.extraRemove, 10);
                    extraItemsState.splice(idx, 1);
                    renderExtraItemsEditor();
                    updateQuoteTables();
                });
            });
        }

        document.getElementById("swAddPresetMenuBtn").addEventListener("click", function () {
            const nextIndex = quoteMenusState.length + 1;
            const defaultShift = nextIndex === 2 ? "Ca Chiều / Ngày 2" : `Ngày ${nextIndex}`;
            quoteMenusState.push({
                id: "qm_" + Date.now(),
                type: "preset",
                shiftLabel: defaultShift,
                pkgKey: "noel_85000",
                menuKey: "menu1",
                overridePrice: 85000,
                guests: 40,
                days: 1,
                manualItemQtys: {},
                customTitle: "Menu Thiết Kế Riêng",
                customPrice: 95000,
                customItems: [
                    { group: "Trái cây", name: "Trái cây 4 loại theo mùa", qty: "3", unit: "kg" },
                    { group: "Bánh", name: "Bánh tự chọn 1", qty: "27", unit: "cái" },
                    { group: "Nước uống", name: "Trà trái cây tự chọn", qty: "3", unit: "lít" }
                ]
            });
            if (parseNum(shipTripsInput.value, 1, 0) < quoteMenusState.length) {
                shipTripsInput.value = quoteMenusState.length;
            }
            renderMenusEditor();
            updateQuoteTables();
        });

        document.getElementById("swAddCustomMenuBtn").addEventListener("click", function () {
            const nextIndex = quoteMenusState.length + 1;
            const defaultShift = nextIndex === 2 ? "Ca Chiều / Ngày 2" : `Ngày ${nextIndex}`;
            quoteMenusState.push({
                id: "qm_" + Date.now(),
                type: "custom",
                shiftLabel: defaultShift,
                pkgKey: "79000",
                menuKey: "menu1",
                overridePrice: 79000,
                guests: 40,
                days: 1,
                manualItemQtys: {},
                customTitle: "Menu Tự Thiết Kế - Finger Food / Teabreak",
                customPrice: 120000,
                customItems: [
                    { group: "Trái cây", name: "Trái cây 5 loại cao cấp", qty: "3", unit: "kg" },
                    { group: "Bánh", name: "Tart cá hồi xông khói", qty: "27", unit: "cái" },
                    { group: "Bánh", name: "Mini Burger bò phô mai", qty: "27", unit: "cái" },
                    { group: "Bánh", name: "Panna Cotta chanh dây", qty: "40", unit: "hũ" },
                    { group: "Nước uống", name: "Nước ép cam tươi", qty: "2", unit: "lít" }
                ]
            });
            if (parseNum(shipTripsInput.value, 1, 0) < quoteMenusState.length) {
                shipTripsInput.value = quoteMenusState.length;
            }
            renderMenusEditor();
            updateQuoteTables();
        });

        function renderMenusEditor() {
            menusEditorContainer.innerHTML = quoteMenusState.map((m, idx) => {
                const isCustom = m.type === "custom";
                const pkg = SWEETIE_PACKAGES[m.pkgKey] || SWEETIE_PACKAGES["79000"];
                const isNoel = !isCustom && !!pkg.manualQty;

                let bodyHtml = "";
                if (!isCustom) {
                    bodyHtml = `
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(125px, 1fr)); gap: 8px;">
                            <div>
                                <label style="display:block; font-size:11px; font-weight:700; color:#555; margin-bottom:3px;">Ca / Ngày phục vụ</label>
                                <input type="text" data-idx="${idx}" data-field="shiftLabel" value="${escapeHtml(m.shiftLabel)}" placeholder="VD: Ca Sáng" style="width:100%; padding:7px; border-radius:6px; border:1px solid #D81B60; font-weight:700; font-size:12px;">
                            </div>
                            <div>
                                <label style="display:block; font-size:11px; font-weight:700; color:#555; margin-bottom:3px;">Gói tiệc chuẩn / Noel</label>
                                <select data-idx="${idx}" data-field="pkgKey" style="width:100%; padding:7px; border-radius:6px; border:1px solid #D81B60; font-weight:700; font-size:12px;">
                                    <optgroup label="Menu Thường (Tự tính SL)">
                                        <option value="59000" ${m.pkgKey === "59000" ? "selected" : ""}>S1 (59.000 đ)</option>
                                        <option value="69000" ${m.pkgKey === "69000" ? "selected" : ""}>S2 (69.000 đ)</option>
                                        <option value="79000" ${m.pkgKey === "79000" ? "selected" : ""}>M1 (79.000 đ)</option>
                                        <option value="99000" ${m.pkgKey === "99000" ? "selected" : ""}>M2 (99.000 đ)</option>
                                        <option value="119000" ${m.pkgKey === "119000" ? "selected" : ""}>L1 (119.000 đ)</option>
                                        <option value="149000" ${m.pkgKey === "149000" ? "selected" : ""}>L2 (149.000 đ)</option>
                                    </optgroup>
                                    <optgroup label="Menu Noel (Tự nhập SL)">
                                        <option value="noel_65000" ${m.pkgKey === "noel_65000" ? "selected" : ""}>Noel 65K (65.000 đ)</option>
                                        <option value="noel_85000" ${m.pkgKey === "noel_85000" ? "selected" : ""}>Noel 85K (85.000 đ)</option>
                                        <option value="noel_115000" ${m.pkgKey === "noel_115000" ? "selected" : ""}>Noel 115K (115.000 đ)</option>
                                    </optgroup>
                                </select>
                            </div>
                            <div>
                                <label style="display:block; font-size:11px; font-weight:700; color:#555; margin-bottom:3px;">Thực đơn</label>
                                <select data-idx="${idx}" data-field="menuKey" style="width:100%; padding:7px; border-radius:6px; border:1px solid #D81B60; font-weight:700; font-size:12px;">
                                    <option value="menu1" ${m.menuKey === "menu1" ? "selected" : ""}>${pkg.menus.menu1.name}</option>
                                    <option value="menu2" ${m.menuKey === "menu2" ? "selected" : ""}>${pkg.menus.menu2.name}</option>
                                    <option value="menu3" ${m.menuKey === "menu3" ? "selected" : ""}>${pkg.menus.menu3.name}</option>
                                </select>
                            </div>
                            <div>
                                <label style="display:block; font-size:11px; font-weight:700; color:#2415E8; margin-bottom:3px;">Đơn giá (đ)</label>
                                <input type="number" step="any" data-idx="${idx}" data-field="overridePrice" value="${m.overridePrice}" min="0" style="width:100%; padding:7px; border-radius:6px; border:1px solid #2415E8; font-weight:700; font-size:12px;">
                            </div>
                            <div>
                                <label style="display:block; font-size:11px; font-weight:700; color:#555; margin-bottom:3px;">SL phần/ngày</label>
                                <input type="number" step="any" data-idx="${idx}" data-field="guests" value="${m.guests}" min="0" max="2000" style="width:100%; padding:7px; border-radius:6px; border:1px solid #D81B60; font-weight:700; font-size:12px;">
                            </div>
                            <div>
                                <label style="display:block; font-size:11px; font-weight:700; color:#2415E8; margin-bottom:3px;">Số ngày</label>
                                <input type="number" step="any" data-idx="${idx}" data-field="days" value="${m.days}" min="0" max="60" style="width:100%; padding:7px; border-radius:6px; border:1px solid #2415E8; font-weight:700; font-size:12px;">
                            </div>
                        </div>
                        ${isNoel ? `<div style="margin-top:8px; font-size:12px; color:#2E7D32; font-weight:700;">🎄 Menu Noel: Kéo xuống bảng báo giá bên dưới để tự gõ số lượng từng món vào ô SL/ngày (hỗ trợ cả số lẻ).</div>` : ""}
                    `;
                } else {
                    const itemsHtml = m.customItems.map((it, itemIdx) => `
                        <div style="display: grid; grid-template-columns: 105px 1fr 65px 65px 30px; gap: 5px; align-items: center; margin-bottom: 5px;">
                            <select data-idx="${idx}" data-item-idx="${itemIdx}" data-item-field="group" style="padding:5px; border-radius:6px; border:1px solid #ccc; font-size:11.5px;">
                                <option value="Trái cây" ${it.group === "Trái cây" ? "selected" : ""}>Trái cây</option>
                                <option value="Bánh" ${it.group === "Bánh" ? "selected" : ""}>Bánh / Món</option>
                                <option value="Nước uống" ${it.group === "Nước uống" ? "selected" : ""}>Nước uống</option>
                            </select>
                            <input type="text" data-idx="${idx}" data-item-idx="${itemIdx}" data-item-field="name" value="${escapeHtml(it.name)}" placeholder="Tên món..." style="padding:5px 7px; border-radius:6px; border:1px solid #ccc; font-size:12px;">
                            <input type="text" data-idx="${idx}" data-item-idx="${itemIdx}" data-item-field="qty" value="${escapeHtml(it.qty)}" placeholder="SL" style="padding:5px; border-radius:6px; border:1px solid #ccc; text-align:center; font-weight:700; font-size:12px;">
                            <input type="text" data-idx="${idx}" data-item-idx="${itemIdx}" data-item-field="unit" value="${escapeHtml(it.unit)}" placeholder="ĐVT" style="padding:5px; border-radius:6px; border:1px solid #ccc; text-align:center; font-size:12px;">
                            <button type="button" data-action="remove-item" data-idx="${idx}" data-item-idx="${itemIdx}" title="Xóa món" style="background:#FFEBEE; color:#C62828; border:1px solid #FFCDD2; border-radius:6px; height:28px; cursor:pointer; font-weight:700;">×</button>
                        </div>
                    `).join("");

                    bodyHtml = `
                        <div style="display: grid; grid-template-columns: 1fr 1.5fr 0.9fr 0.8fr 0.7fr; gap: 7px; margin-bottom: 8px;">
                            <div>
                                <label style="display:block; font-size:11px; font-weight:700; color:#2415E8; margin-bottom:3px;">Ca / Ngày</label>
                                <input type="text" data-idx="${idx}" data-field="shiftLabel" value="${escapeHtml(m.shiftLabel)}" style="width:100%; padding:7px; border-radius:6px; border:1px solid #2415E8; font-weight:700; font-size:12px;">
                            </div>
                            <div>
                                <label style="display:block; font-size:11px; font-weight:700; color:#2415E8; margin-bottom:3px;">Tên Menu tự thiết kế</label>
                                <input type="text" data-idx="${idx}" data-field="customTitle" value="${escapeHtml(m.customTitle)}" style="width:100%; padding:7px; border-radius:6px; border:1px solid #2415E8; font-weight:700; font-size:12px;">
                            </div>
                            <div>
                                <label style="display:block; font-size:11px; font-weight:700; color:#2415E8; margin-bottom:3px;">Đơn giá (đ)</label>
                                <input type="number" step="any" data-idx="${idx}" data-field="customPrice" value="${m.customPrice}" min="0" style="width:100%; padding:7px; border-radius:6px; border:1px solid #2415E8; font-weight:700; font-size:12px;">
                            </div>
                            <div>
                                <label style="display:block; font-size:11px; font-weight:700; color:#2415E8; margin-bottom:3px;">SL phần</label>
                                <input type="number" step="any" data-idx="${idx}" data-field="guests" value="${m.guests}" min="0" max="2000" style="width:100%; padding:7px; border-radius:6px; border:1px solid #2415E8; font-weight:700; font-size:12px;">
                            </div>
                            <div>
                                <label style="display:block; font-size:11px; font-weight:700; color:#2415E8; margin-bottom:3px;">Số ngày</label>
                                <input type="number" step="any" data-idx="${idx}" data-field="days" value="${m.days}" min="0" max="60" style="width:100%; padding:7px; border-radius:6px; border:1px solid #2415E8; font-weight:700; font-size:12px;">
                            </div>
                        </div>
                        <div style="background: #fff; border: 1px solid #E0E0E0; border-radius: 8px; padding: 8px;">
                            ${itemsHtml}
                            <button type="button" data-action="add-item" data-idx="${idx}" style="margin-top: 3px; background: #E8EAF6; color: #2415E8; border: 1px dashed #2415E8; padding: 5px 10px; border-radius: 6px; font-size: 11.5px; font-weight: 700; cursor: pointer;">
                                + Thêm món vào Menu này
                            </button>
                        </div>
                    `;
                }

                return `
                    <div style="background: ${isCustom ? "#F4F6FF" : (isNoel ? "#F1F8E9" : "#FFF8FA")}; border: 1.5px solid ${isCustom ? "#9FA8DA" : (isNoel ? "#81C784" : "#F48FB1")}; border-radius: 10px; padding: 12px;">
                        <div style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 6px; margin-bottom: 8px;">
                            <div style="font-weight: 800; font-size: 13px; color: ${isCustom ? "#2415E8" : (isNoel ? "#2E7D32" : "#C2185B")};">
                                #Menu ${idx + 1} ${isCustom ? "(Tự thiết kế)" : (isNoel ? "(Noel - Tự nhập SL)" : "(Gói chuẩn)")}
                            </div>
                            <div style="display: flex; gap: 6px; align-items: center;">
                                <select data-idx="${idx}" data-field="type" style="padding: 4px 7px; border-radius: 6px; border: 1px solid #bbb; font-size: 11.5px; font-weight: 600;">
                                    <option value="preset" ${!isCustom ? "selected" : ""}>Menu có sẵn / Noel</option>
                                    <option value="custom" ${isCustom ? "selected" : ""}>Tự thiết kế món</option>
                                </select>
                                ${quoteMenusState.length > 1 ? `<button type="button" data-action="remove-menu" data-idx="${idx}" style="background: #FFCDD2; color: #B71C1C; border: none; padding: 4px 9px; border-radius: 6px; font-size: 11.5px; font-weight: 700; cursor: pointer;">Xóa</button>` : ""}
                            </div>
                        </div>
                        ${bodyHtml}
                    </div>
                `;
            }).join("");

            menusEditorContainer.querySelectorAll("[data-field]").forEach((el) => {
                const handler = function () {
                    const idx = parseInt(this.dataset.idx, 10);
                    const field = this.dataset.field;
                    if (!quoteMenusState[idx]) return;
                    if (field === "guests" || field === "customPrice" || field === "overridePrice" || field === "days") {
                        quoteMenusState[idx][field] = parseNum(this.value, 0, 0);
                    } else {
                        quoteMenusState[idx][field] = this.value;
                    }
                    if (field === "pkgKey") {
                        const newPkg = SWEETIE_PACKAGES[this.value];
                        if (newPkg) {
                            quoteMenusState[idx].overridePrice = newPkg.price;
                            quoteMenusState[idx].manualItemQtys = {};
                        }
                    }
                    if (field === "menuKey") {
                        quoteMenusState[idx].manualItemQtys = {};
                    }
                    if (field === "type" || field === "pkgKey") {
                        renderMenusEditor();
                    }
                    updateQuoteTables();
                };
                el.addEventListener("input", handler);
                el.addEventListener("change", handler);
            });

            menusEditorContainer.querySelectorAll("[data-item-field]").forEach((el) => {
                const handler = function () {
                    const idx = parseInt(this.dataset.idx, 10);
                    const itemIdx = parseInt(this.dataset.itemIdx, 10);
                    const field = this.dataset.itemField;
                    if (quoteMenusState[idx] && quoteMenusState[idx].customItems[itemIdx]) {
                        quoteMenusState[idx].customItems[itemIdx][field] = this.value;
                        updateQuoteTables();
                    }
                };
                el.addEventListener("input", handler);
                el.addEventListener("change", handler);
            });

            menusEditorContainer.querySelectorAll("[data-action]").forEach((btn) => {
                btn.addEventListener("click", function () {
                    const action = this.dataset.action;
                    const idx = parseInt(this.dataset.idx, 10);
                    if (action === "remove-menu" && quoteMenusState.length > 1) {
                        quoteMenusState.splice(idx, 1);
                        renderMenusEditor();
                        updateQuoteTables();
                    } else if (action === "add-item" && quoteMenusState[idx]) {
                        quoteMenusState[idx].customItems.push({ group: "Bánh", name: "Món bánh tự chọn", qty: "20", unit: "cái" });
                        renderMenusEditor();
                        updateQuoteTables();
                    } else if (action === "remove-item" && quoteMenusState[idx]) {
                        const itemIdx = parseInt(this.dataset.itemIdx, 10);
                        quoteMenusState[idx].customItems.splice(itemIdx, 1);
                        renderMenusEditor();
                        updateQuoteTables();
                    }
                });
            });
        }

        document.getElementById("swSavePdfBtn").addEventListener("click", saveSweetieQuoteAsPDF);
        document.getElementById("swExportSheetBtn").addEventListener("click", exportQuoteToGoogleSheets);

        const mainGuestInput = document.getElementById("guestCount");
        const mainNameInput = document.getElementById("fullName");
        const mainDateInput = document.getElementById("eventDate");
        const mainLocInput = document.getElementById("location");
        if (mainGuestInput) {
            mainGuestInput.addEventListener("input", () => {
                const val = parseNum(mainGuestInput.value, 0, 0);
                if (val > 0 && quoteMenusState[0]) {
                    quoteMenusState[0].guests = val;
                    renderMenusEditor();
                    updateQuoteTables();
                }
            });
        }
        if (mainNameInput) {
            mainNameInput.addEventListener("input", () => {
                custInput.value = mainNameInput.value;
                updateQuoteTables();
            });
        }
        if (mainDateInput) {
            mainDateInput.addEventListener("change", () => {
                if (mainDateInput.value) {
                    eventDateInput.value = mainDateInput.value;
                    updateQuoteTables();
                }
            });
        }
        if (mainLocInput) {
            mainLocInput.addEventListener("input", () => {
                eventInput.value = mainLocInput.value;
                updateQuoteTables();
            });
        }

        function resolveAllMenus() {
            return quoteMenusState.map((m, idx) => {
                const shiftText = m.shiftLabel ? `[${m.shiftLabel.trim()}] ` : "";
                const days = parseNum(m.days, 1, 0);
                if (m.type === "custom") {
                    const guests = parseNum(m.guests, 1, 0);
                    const unitPrice = parseNum(m.customPrice, 0, 0);
                    const baseTitle = m.customTitle.trim() || `Menu Tự Thiết Kế #${idx + 1}`;
                    return {
                        rawIdx: idx,
                        isManualQty: false,
                        fullTitle: `${shiftText}${baseTitle} (${formatNumberVN(unitPrice)}đ/phần)`,
                        unitPrice,
                        guests,
                        days,
                        foodTotal: unitPrice * guests * days,
                        items: m.customItems.map((it) => ({
                            group: it.group || "Bánh",
                            name: it.name || "Món tự chọn",
                            qty: it.qty || "1",
                            unit: it.unit || "phần"
                        }))
                    };
                } else {
                    const pkg = SWEETIE_PACKAGES[m.pkgKey] || SWEETIE_PACKAGES["79000"];
                    const presetMenu = pkg.menus[m.menuKey] || pkg.menus.menu1;
                    const unitPrice = m.overridePrice !== undefined ? parseNum(m.overridePrice, pkg.price, 0) : pkg.price;
                    const guests = parseNum(m.guests, 40, 0);
                    const manualQtys = m.manualItemQtys || {};
                    const isManual = !!pkg.manualQty;
                    const qty = isManual ? null : calculateSweetieQuantities(guests, pkg.drinkMode);

                    const items = [
                        {
                            key: "fruit_0",
                            group: "Trái cây",
                            name: presetMenu.fruits,
                            qty: isManual ? (manualQtys["fruit_0"] ?? "") : qty.fruitKg,
                            unit: "kg"
                        }
                    ];
                    presetMenu.cakes.forEach((cakeName, cIdx) => {
                        const isLast = cIdx === presetMenu.cakes.length - 1;
                        const k = "cake_" + cIdx;
                        items.push({
                            key: k,
                            group: "Bánh",
                            name: cakeName,
                            qty: isManual ? (manualQtys[k] ?? "") : (isLast ? qty.cakeLast : qty.cakeRegular),
                            unit: "cái"
                        });
                    });
                    if (pkg.drinkMode === "single") {
                        items.push({
                            key: "drink_0",
                            group: "Nước uống",
                            name: presetMenu.drinks[0],
                            qty: isManual ? (manualQtys["drink_0"] ?? "") : qty.drinkSingleLit,
                            unit: "lít"
                        });
                    } else {
                        presetMenu.drinks.forEach((dName, dIdx) => {
                            const k = "drink_" + dIdx;
                            items.push({
                                key: k,
                                group: "Nước uống",
                                name: dName,
                                qty: isManual ? (manualQtys[k] ?? "") : (dIdx === 0 ? qty.drink1Lit : qty.drink2Lit),
                                unit: "lít"
                            });
                        });
                    }
                    const cleanMenuName = presetMenu.name.replace(/\s*\([^)]*\)/, "");
                    return {
                        rawIdx: idx,
                        isManualQty: isManual,
                        fullTitle: `${shiftText}${cleanMenuName} (${formatNumberVN(unitPrice)}đ/phần)`,
                        unitPrice,
                        guests,
                        days,
                        foodTotal: unitPrice * guests * days,
                        items
                    };
                }
            });
        }

        function updateQuoteTables() {
            const resolvedMenus = resolveAllMenus();
            const totalGuestsPerDay = resolvedMenus.reduce((sum, item) => sum + item.guests, 0);
            const totalPortionsAllDays = resolvedMenus.reduce((sum, item) => sum + (item.guests * item.days), 0);

            const shipTrips = parseNum(shipTripsInput.value, 1, 0);
            const shipUnitPrice = parseNum(shipPriceInput.value, 0, 0);
            const shipDays = parseNum(extraCostDays.ship, 1, 0);
            const shippingTotal = shipTrips * shipUnitPrice * shipDays;

            const vatRate = parseInt(vatModeSelect.value, 10) === 8 ? 0.08 : 0;

            const baseDateText = formatVNDate(eventDateInput.value);
            const extraDateNote = multiDayNoteInput.value.trim();
            const eventDateText = extraDateNote ? `${baseDateText} — ${extraDateNote}` : baseDateText;

            const guestsSummaryText = (resolvedMenus.length > 1 || totalPortionsAllDays !== totalGuestsPerDay)
                ? `${formatNumberVN(totalPortionsAllDays)} phần (${resolvedMenus.map((m, i) => `Menu ${i + 1}: ${formatNumberVN(m.guests)} phần × ${formatNumberVN(m.days)} ngày`).join(" + ")})`
                : `${formatNumberVN(totalGuestsPerDay)} khách`;

            document.getElementById("swDisplayGuests").textContent = guestsSummaryText;
            document.getElementById("swDisplayCustomer").textContent = custInput.value.trim() || "Quý Khách Hàng";
            document.getElementById("swDisplayEventDate").textContent = eventDateText;
            document.getElementById("swDisplayEventInfo").textContent = eventInput.value.trim() || "Theo lịch hẹn khách hàng";

            const menusContainer = document.getElementById("swMenusTablesContainer");
            const isMultiColumn = resolvedMenus.length >= 2;
            menusContainer.style.cssText = isMultiColumn
                ? "display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin-bottom: 18px; align-items: start;"
                : "display: block; margin-bottom: 18px;";

            menusContainer.innerHTML = resolvedMenus.map((m) => {
                const groupsOrder = ["Trái cây", "Bánh", "Nước uống"];
                let sttCounter = 1;
                let rowsHtml = "";

                groupsOrder.forEach((grpName) => {
                    const grpItems = m.items.filter((it) => it.group === grpName);
                    if (!grpItems.length) return;
                    rowsHtml += `
                        <tr style="background: #F4DCE6; font-weight: 700; text-align: center;">
                            <td colspan="4" style="border: 1px solid #222; padding: ${isMultiColumn ? "5px" : "6px"}; font-size: ${isMultiColumn ? "13.5px" : "14px"};">${grpName}</td>
                        </tr>
                    `;
                    grpItems.forEach((it) => {
                        const qtyCell = m.isManualQty
                            ? `<input type="text" data-manual-menu-idx="${m.rawIdx}" data-manual-key="${escapeHtml(it.key)}" value="${escapeHtml(it.qty)}" placeholder="Tự nhập"
                                      style="width: ${isMultiColumn ? "52px" : "76px"}; text-align: center; font-weight: 700; font-size: 13.5px; border: 1px dashed #2E7D32; border-radius: 4px; padding: 3px; background: #F1F8E9; color: #111;">`
                            : escapeHtml(it.qty);

                        rowsHtml += `
                            <tr>
                                <td style="border: 1px solid #222; padding: ${isMultiColumn ? "5px 4px" : "7px"}; text-align: center;">${sttCounter++}</td>
                                <td style="border: 1px solid #222; padding: ${isMultiColumn ? "5px 6px" : "7px"};">${escapeHtml(it.name)}</td>
                                <td style="border: 1px solid #222; padding: ${isMultiColumn ? "4px" : "5px"}; text-align: center; font-weight: 700;">${qtyCell}</td>
                                <td style="border: 1px solid #222; padding: ${isMultiColumn ? "5px 4px" : "7px"}; text-align: center;">${escapeHtml(it.unit)}</td>
                            </tr>
                        `;
                    });
                });

                const dayTag = m.days > 1 ? ` × ${formatNumberVN(m.days)} ngày` : "";
                return `
                    <table class="pdf-avoid-break" style="width: 100%; border-collapse: collapse; font-size: ${isMultiColumn ? "13.5px" : "14px"}; border: 1.5px solid #222; margin: 0;">
                        <thead>
                            <tr style="background: ${m.isManualQty ? "#2E7D32" : "#FF1493"}; color: #fff; text-align: center;">
                                <th style="border: 1px solid #222; padding: ${isMultiColumn ? "6px 4px" : "9px"}; width: ${isMultiColumn ? "40px" : "55px"};">STT</th>
                                <th style="border: 1px solid #222; padding: ${isMultiColumn ? "6px" : "9px"};">${escapeHtml(m.fullTitle)} (${formatNumberVN(m.guests)} phần${dayTag})</th>
                                <th style="border: 1px solid #222; padding: ${isMultiColumn ? "6px 4px" : "9px"}; width: ${isMultiColumn ? "68px" : "105px"};">SL/ngày</th>
                                <th style="border: 1px solid #222; padding: ${isMultiColumn ? "6px 4px" : "9px"}; width: ${isMultiColumn ? "54px" : "85px"};">ĐVT</th>
                            </tr>
                        </thead>
                        <tbody>${rowsHtml}</tbody>
                    </table>
                `;
            }).join("");

            menusContainer.querySelectorAll("[data-manual-key]").forEach((inp) => {
                inp.addEventListener("input", function () {
                    const mIdx = parseInt(this.dataset.manualMenuIdx, 10);
                    const key = this.dataset.manualKey;
                    if (!quoteMenusState[mIdx]) return;
                    if (!quoteMenusState[mIdx].manualItemQtys) quoteMenusState[mIdx].manualItemQtys = {};
                    quoteMenusState[mIdx].manualItemQtys[key] = this.value;
                    if (currentQuoteSnapshot && currentQuoteSnapshot.resolvedMenus[mIdx]) {
                        const target = currentQuoteSnapshot.resolvedMenus[mIdx].items.find((x) => x.key === key);
                        if (target) target.qty = this.value;
                    }
                });
            });

            const allFoodTotal = resolvedMenus.reduce((sum, m) => sum + m.foodTotal, 0);

            const resolvedExtraItems = extraItemsState.map((it, idx) => {
                const price = parseNum(it.price, 0, 0);
                const qty = parseNum(it.qty, 0, 0);
                const days = parseNum(it.days, 1, 0);
                return {
                    rawIdx: idx,
                    name: (it.name || "").trim() || `Món lẻ #${idx + 1}`,
                    unit: (it.unit || "").trim() || "phần",
                    price,
                    qty,
                    days,
                    note: (it.note || "").trim(),
                    total: price * qty * days
                };
            });
            const extraItemsTotal = resolvedExtraItems.reduce((sum, it) => sum + it.total, 0);

            const serviceFeeUnit = 300000;
            const serviceQty = totalGuestsPerDay < 30 ? 1 : 0;
            const serviceDays = parseNum(extraCostDays.service, 1, 0);
            const serviceTotal = serviceFeeUnit * serviceQty * serviceDays;

            const activeAddons = [];
            if (addonTable && addonTable.checked) {
                const tQty = parseNum(addonTableQty.value, 1, 0);
                const tDays = parseNum(extraCostDays.table, 1, 0);
                activeAddons.push({ key: "table", name: "Thuê bàn tiệc kèm khăn phủ cao cấp", unit: "bàn", price: 250000, qty: tQty, days: tDays, total: 250000 * tQty * tDays, note: "Bàn chữ nhật / bàn cocktail" });
            }
            if (addonStaff && addonStaff.checked) {
                const sQty = parseNum(addonStaffQty.value, 1, 0);
                const sDays = parseNum(extraCostDays.staff, 1, 0);
                activeAddons.push({ key: "staff", name: "Nhân sự phục vụ trực tiệc suốt giờ", unit: "người", price: 350000, qty: sQty, days: sDays, total: 350000 * sQty * sDays, note: "Châm bánh, rót nước, hỗ trợ khách" });
            }
            if (addonTag && addonTag.checked) {
                const tagDays = parseNum(extraCostDays.tag, 1, 0);
                activeAddons.push({ key: "tag", name: "Thiết kế & in Standee, Tag tên logo riêng", unit: "gói", price: 150000, qty: 1, days: tagDays, total: 150000 * tagDays, note: "Đồng bộ nhận diện thương hiệu" });
            }
            if (addonBox && addonBox.checked) {
                const boxDays = parseNum(extraCostDays.box, 1, 0);
                activeAddons.push({ key: "box", name: "Đóng hộp Teabreak Box cá nhân", unit: "phần", price: 10000, qty: totalGuestsPerDay, days: boxDays, total: 10000 * totalGuestsPerDay * boxDays, note: "Hộp giấy kraft/trắng kèm muỗng nĩa" });
            }

            const addonsTotal = activeAddons.reduce((sum, item) => sum + item.total, 0);
            const subTotal = allFoodTotal + extraItemsTotal + shippingTotal + serviceTotal + addonsTotal;

            // --- TÍNH GIẢM GIÁ (TRỪ TRƯỚC VAT) ---
            const discountType = discountTypeSelect ? discountTypeSelect.value : "percent";
            const discountValue = parseNum(discountValueInput ? discountValueInput.value : 0, 0, 0);
            const discountNote = discountNoteInput ? discountNoteInput.value.trim() : "";
            const discountAmount = discountType === "percent"
                ? Math.round(subTotal * Math.min(100, discountValue) / 100)
                : Math.min(subTotal, discountValue);
            const afterDiscount = Math.max(0, subTotal - discountAmount);

            const vatAmount = vatRate > 0 ? Math.round(afterDiscount * vatRate) : 0;
            const grandTotal = afterDiscount + vatAmount;
            const deposit50 = Math.round(grandTotal * 0.5);

            let rowNumber = 1;
            let costRows = "";

            resolvedMenus.forEach((m, idx) => {
                const serviceLabel = resolvedMenus.length > 1
                    ? `Thức ăn &amp; nước uống (${escapeHtml(m.fullTitle)})`
                    : `Thức ăn &amp; nước uống`;
                const noteCell = idx === 0
                    ? `<td rowspan="${resolvedMenus.length}" style="border: 1px solid #222; padding: 8px; font-size: 13px; line-height: 1.45;">
                        <strong>Bao gồm:</strong><br>
- Đồ ăn, đồ uống, trái cây<br>
- Dụng cụ ăn &amp; uống dùng 1 lần.<br>
- Khăn trải bàn (không bao gồm bàn)<br>
- Bình hoa vải trang trí<br>
- Bày trí đầu giờ, dọn cuối giờ<br>
                        <strong>Chưa bao gồm:</strong> Bàn${vatRate > 0 ? "" : ", VAT"}
                    </td>`
                    : "";

                costRows += `
                    <tr>
                        <td style="border: 1px solid #222; padding: 7px; text-align: center;">${rowNumber++}</td>
                        <td style="border: 1px solid #222; padding: 7px;">${serviceLabel}</td>
                        <td style="border: 1px solid #222; padding: 7px; text-align: center;">phần</td>
                        <td style="border: 1px solid #222; padding: 5px; text-align: right;">
                            <input type="number" step="any" data-cost-role="unit-price" data-menu-idx="${m.rawIdx}" value="${m.unitPrice}" min="0"
                                   style="width: 90px; text-align: right; font-weight: 700; font-size: 14px; border: 1px dashed #2415E8; border-radius: 4px; padding: 4px; background: #F8FAFF; color: #111;">
                        </td>
                        <td style="border: 1px solid #222; padding: 5px; text-align: center;">
                            <input type="number" step="any" data-cost-role="menu-qty" data-menu-idx="${m.rawIdx}" value="${m.guests}" min="0" max="5000"
                                   style="width: 58px; text-align: center; font-weight: 700; font-size: 14px; border: 1px dashed #2415E8; border-radius: 4px; padding: 4px; background: #F8FAFF; color: #111;">
                        </td>
                        <td style="border: 1px solid #222; padding: 5px; text-align: center;">
                            <input type="number" step="any" data-cost-role="menu-days" data-menu-idx="${m.rawIdx}" value="${m.days}" min="0" max="60"
                                   style="width: 52px; text-align: center; font-weight: 700; font-size: 14px; border: 1px dashed #D81B60; border-radius: 4px; padding: 4px; background: #FFF5F8; color: #C2185B;">
                        </td>
                        <td style="border: 1px solid #222; padding: 7px; text-align: right; font-weight: 700;">${formatNumberVN(m.foodTotal)}</td>
                        ${noteCell}
                    </tr>
                `;
            });

            resolvedExtraItems.forEach((ex) => {
                costRows += `
                    <tr style="background: #F7FCFB;">
                        <td style="border: 1px solid #222; padding: 7px; text-align: center;">${rowNumber++}</td>
                        <td style="border: 1px solid #222; padding: 7px;">${escapeHtml(ex.name)}</td>
                        <td style="border: 1px solid #222; padding: 7px; text-align: center;">${escapeHtml(ex.unit)}</td>
                        <td style="border: 1px solid #222; padding: 5px; text-align: right;">
                            <input type="number" step="any" data-cost-role="extra-price" data-extra-idx="${ex.rawIdx}" value="${ex.price}" min="0"
                                   style="width: 90px; text-align: right; font-weight: 700; font-size: 14px; border: 1px dashed #00897B; border-radius: 4px; padding: 4px; background: #fff; color: #111;">
                        </td>
                        <td style="border: 1px solid #222; padding: 5px; text-align: center;">
                            <input type="number" step="any" data-cost-role="extra-qty" data-extra-idx="${ex.rawIdx}" value="${ex.qty}" min="0" max="5000"
                                   style="width: 58px; text-align: center; font-weight: 700; font-size: 14px; border: 1px dashed #00897B; border-radius: 4px; padding: 4px; background: #fff; color: #111;">
                        </td>
                        <td style="border: 1px solid #222; padding: 5px; text-align: center;">
                            <input type="number" step="any" data-cost-role="extra-days" data-extra-idx="${ex.rawIdx}" value="${ex.days}" min="0" max="60"
                                   style="width: 52px; text-align: center; font-weight: 700; font-size: 14px; border: 1px dashed #00897B; border-radius: 4px; padding: 4px; background: #fff; color: #00695C;">
                        </td>
                        <td style="border: 1px solid #222; padding: 7px; text-align: right; font-weight: 700;">${formatNumberVN(ex.total)}</td>
                        <td style="border: 1px solid #222; padding: 7px; font-size: 13px;">${escapeHtml(ex.note)}</td>
                    </tr>
                `;
            });

            costRows += `
                <tr>
                    <td style="border: 1px solid #222; padding: 7px; text-align: center;">${rowNumber++}</td>
                    <td style="border: 1px solid #222; padding: 7px;">Phí vận chuyển (Giao &amp; thu dọn)</td>
                    <td style="border: 1px solid #222; padding: 7px; text-align: center;">lượt</td>
                    <td style="border: 1px solid #222; padding: 5px; text-align: right;">
                        <input type="number" step="any" data-cost-role="ship-price" value="${shipUnitPrice}" min="0"
                               style="width: 90px; text-align: right; font-weight: 700; font-size: 14px; border: 1px dashed #2415E8; border-radius: 4px; padding: 4px; background: #F8FAFF; color: #111;">
                    </td>
                    <td style="border: 1px solid #222; padding: 5px; text-align: center;">
                        <input type="number" step="any" data-cost-role="ship-qty" value="${shipTrips}" min="0" max="60"
                               style="width: 58px; text-align: center; font-weight: 700; font-size: 14px; border: 1px dashed #2415E8; border-radius: 4px; padding: 4px; background: #F8FAFF; color: #111;">
                    </td>
                    <td style="border: 1px solid #222; padding: 5px; text-align: center;">
                        <input type="number" step="any" data-cost-role="ship-days" value="${shipDays}" min="0" max="60"
                               style="width: 52px; text-align: center; font-weight: 700; font-size: 14px; border: 1px dashed #D81B60; border-radius: 4px; padding: 4px; background: #FFF5F8; color: #C2185B;">
                    </td>
                    <td style="border: 1px solid #222; padding: 7px; text-align: right; font-weight: 700;">${formatNumberVN(shippingTotal)}</td>
                    <td style="border: 1px solid #222; padding: 7px; font-size: 13px;">Tùy địa điểm, số lượt &amp; số ngày.</td>
                </tr>
                <tr>
                    <td style="border: 1px solid #222; padding: 7px; text-align: center;">${rowNumber++}</td>
                    <td style="border: 1px solid #222; padding: 7px;">Phí dịch vụ</td>
                    <td style="border: 1px solid #222; padding: 7px; text-align: center;">gói</td>
                    <td style="border: 1px solid #222; padding: 7px; text-align: right;">${formatNumberVN(serviceFeeUnit)}</td>
                    <td style="border: 1px solid #222; padding: 7px; text-align: center;">${serviceQty}</td>
                    <td style="border: 1px solid #222; padding: 5px; text-align: center;">
                        <input type="number" step="any" data-cost-role="service-days" value="${serviceDays}" min="0" max="60"
                               style="width: 52px; text-align: center; font-weight: 700; font-size: 14px; border: 1px dashed #D81B60; border-radius: 4px; padding: 4px; background: #FFF5F8; color: #C2185B;">
                    </td>
                    <td style="border: 1px solid #222; padding: 7px; text-align: right;">${serviceTotal === 0 ? "FREE" : formatNumberVN(serviceTotal)}</td>
                    <td style="border: 1px solid #222; padding: 7px; font-size: 13px;">Áp dụng đơn hàng dưới 30 khách</td>
                </tr>
            `;

            activeAddons.forEach((ad) => {
                costRows += `
                    <tr>
                        <td style="border: 1px solid #222; padding: 7px; text-align: center;">${rowNumber++}</td>
                        <td style="border: 1px solid #222; padding: 7px;">${ad.name}</td>
                        <td style="border: 1px solid #222; padding: 7px; text-align: center;">${ad.unit}</td>
                        <td style="border: 1px solid #222; padding: 7px; text-align: right;">${formatNumberVN(ad.price)}</td>
                        <td style="border: 1px solid #222; padding: 7px; text-align: center;">${formatNumberVN(ad.qty)}</td>
                        <td style="border: 1px solid #222; padding: 5px; text-align: center;">
                            <input type="number" step="any" data-cost-role="addon-days" data-addon-key="${ad.key}" value="${ad.days}" min="0" max="60"
                                   style="width: 52px; text-align: center; font-weight: 700; font-size: 14px; border: 1px dashed #D81B60; border-radius: 4px; padding: 4px; background: #FFF5F8; color: #C2185B;">
                        </td>
                        <td style="border: 1px solid #222; padding: 7px; text-align: right; font-weight: 700;">${formatNumberVN(ad.total)}</td>
                        <td style="border: 1px solid #222; padding: 7px; font-size: 13px;">${ad.note}</td>
                    </tr>
                `;
            });

            costRows += `
                <tr style="background: #F5F5F5; font-weight: 700;">
                    <td style="border: 1px solid #222; padding: 8px;"></td>
                    <td colspan="5" style="border: 1px solid #222; padding: 8px;">TỔNG CỘNG</td>
                    <td style="border: 1px solid #222; padding: 8px; text-align: right;">${formatNumberVN(subTotal)}</td>
                    <td style="border: 1px solid #222; padding: 8px;"></td>
                </tr>
            `;

            if (discountAmount > 0) {
                const discountLabel = discountType === "percent"
                    ? `GIẢM GIÁ (${formatNumberVN(Math.min(100, discountValue))}%)`
                    : `GIẢM GIÁ`;
                costRows += `
                    <tr style="background: #E8F5E9; font-weight: 700; color: #2E7D32;">
                        <td style="border: 1px solid #222; padding: 8px;"></td>
                        <td colspan="5" style="border: 1px solid #222; padding: 8px;">${discountLabel}</td>
                        <td style="border: 1px solid #222; padding: 8px; text-align: right;">-${formatNumberVN(discountAmount)}</td>
                        <td style="border: 1px solid #222; padding: 8px; font-size: 13px;">${escapeHtml(discountNote)}</td>
                    </tr>
                `;
            }

            if (vatRate > 0) {
                costRows += `
                    <tr style="background: #F5F5F5; font-weight: 700;">
                        <td style="border: 1px solid #222; padding: 8px;"></td>
                        <td colspan="5" style="border: 1px solid #222; padding: 8px;">THUẾ GTGT (8%)</td>
                        <td style="border: 1px solid #222; padding: 8px; text-align: right;">${formatNumberVN(vatAmount)}</td>
                        <td style="border: 1px solid #222; padding: 8px;"></td>
                    </tr>
                `;
            }

            costRows += `
                <tr style="background: #FCE4EC; font-weight: 800;">
                    <td style="border: 1px solid #222; padding: 8px;"></td>
                    <td colspan="5" style="border: 1px solid #222; padding: 8px;">TỔNG CỘNG THANH TOÁN${vatRate > 0 ? " (ĐÃ GỒM VAT 8%)" : " (KHÔNG VAT)"}</td>
                    <td style="border: 1px solid #222; padding: 8px; text-align: right; color: #2415E8; font-size: 15px;">${formatNumberVN(grandTotal)}</td>
                    <td style="border: 1px solid #222; padding: 8px;"></td>
                </tr>
            `;

            const costTbody = document.getElementById("swCostTableBody");
            costTbody.innerHTML = costRows;
            document.getElementById("swDepositAmount").textContent = formatVND(deposit50);

            const vatNoteLine = document.getElementById("swVatNoteLine");
            if (vatNoteLine) {
                vatNoteLine.textContent = vatRate > 0
                    ? "Giá trên đã bao gồm 8% thuế GTGT (thể hiện tại dòng THUẾ GTGT trong bảng)"
                    : "Giá trên không bao gồm thuế GTGT (chưa xuất hóa đơn VAT)";
            }

            costTbody.querySelectorAll("[data-cost-role]").forEach((inp) => {
                inp.addEventListener("change", function () {
                    const role = this.dataset.costRole;
                    const val = parseNum(this.value, 0, 0);
                    if (role === "unit-price") {
                        const mIdx = parseInt(this.dataset.menuIdx, 10);
                        if (quoteMenusState[mIdx]) {
                            if (quoteMenusState[mIdx].type === "custom") {
                                quoteMenusState[mIdx].customPrice = val;
                            } else {
                                quoteMenusState[mIdx].overridePrice = val;
                            }
                            renderMenusEditor();
                            updateQuoteTables();
                        }
                    } else if (role === "menu-qty") {
                        const mIdx = parseInt(this.dataset.menuIdx, 10);
                        if (quoteMenusState[mIdx]) {
                            quoteMenusState[mIdx].guests = val;
                            renderMenusEditor();
                            updateQuoteTables();
                        }
                    } else if (role === "menu-days") {
                        const mIdx = parseInt(this.dataset.menuIdx, 10);
                        if (quoteMenusState[mIdx]) {
                            quoteMenusState[mIdx].days = val;
                            renderMenusEditor();
                            updateQuoteTables();
                        }
                    } else if (role === "extra-price") {
                        const eIdx = parseInt(this.dataset.extraIdx, 10);
                        if (extraItemsState[eIdx]) {
                            extraItemsState[eIdx].price = val;
                            renderExtraItemsEditor();
                            updateQuoteTables();
                        }
                    } else if (role === "extra-qty") {
                        const eIdx = parseInt(this.dataset.extraIdx, 10);
                        if (extraItemsState[eIdx]) {
                            extraItemsState[eIdx].qty = val;
                            renderExtraItemsEditor();
                            updateQuoteTables();
                        }
                    } else if (role === "extra-days") {
                        const eIdx = parseInt(this.dataset.extraIdx, 10);
                        if (extraItemsState[eIdx]) {
                            extraItemsState[eIdx].days = val;
                            renderExtraItemsEditor();
                            updateQuoteTables();
                        }
                    } else if (role === "ship-price") {
                        shipPriceInput.value = val;
                        updateQuoteTables();
                    } else if (role === "ship-qty") {
                        shipTripsInput.value = val;
                        updateQuoteTables();
                    } else if (role === "ship-days") {
                        extraCostDays.ship = val;
                        updateQuoteTables();
                    } else if (role === "service-days") {
                        extraCostDays.service = val;
                        updateQuoteTables();
                    } else if (role === "addon-days") {
                        const key = this.dataset.addonKey;
                        if (key) {
                            extraCostDays[key] = val;
                            updateQuoteTables();
                        }
                    }
                });
            });

            currentQuoteSnapshot = {
                customerName: custInput.value.trim() || "Quý Khách Hàng",
                eventDateText,
                eventLocation: eventInput.value.trim() || "Theo lịch hẹn khách hàng",
                totalGuests: totalPortionsAllDays,
                resolvedMenus,
                extraItems: resolvedExtraItems,
                extraItemsTotal,
                addons: activeAddons,
                shipTrips,
                shipDays,
                shipUnitPrice,
                shippingTotal,
                serviceUnitPrice: serviceFeeUnit,
                serviceQty,
                serviceDays,
                serviceTotal,
                subTotal,
                discountType,
                discountValue,
                discountNote,
                discountAmount,
                afterDiscount,
                vatRate,
                vatAmount,
                grandTotal,
                deposit50
            };
        }

        [shipTripsInput, shipPriceInput, discountTypeSelect, discountValueInput, discountNoteInput, vatModeSelect, custInput, eventDateInput, multiDayNoteInput, eventInput, addonTable, addonTableQty, addonStaff, addonStaffQty, addonTag, addonBox].forEach((el) => {
            if (!el) return;
            el.addEventListener("input", updateQuoteTables);
            el.addEventListener("change", updateQuoteTables);
        });

        renderSavedQuotesHistory();
        renderMenusEditor();
        renderExtraItemsEditor();
        updateQuoteTables();
    }

    document.addEventListener("DOMContentLoaded", renderSweetieQuotationSystem);
})();