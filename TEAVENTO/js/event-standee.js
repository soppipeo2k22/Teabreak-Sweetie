/* ============================================================================
 * Author: Hồ Thu Hằng
 * Project: TEAVENTO Catering - E-Commerce Application Development
 * Module: TEAVENTO Event Invitation Studio (Bố cục 2 mặt, 5 Chủ đề & Mã QR)
 * ============================================================================ */
(function () {
    "use strict";

    const STORAGE_KEY = "teavento_bookings_v1";

    const EVENT_THEMES = {
        corporate: {
            name: "Hội nghị & Ra mắt Sản phẩm",
            bgLight: "#FAF7F0",
            bgDark: "#14243B",
            primaryLight: "#14243B",
            primaryDark: "#E6C77A",
            accent: "#B8860B",
            subLight: "#4A5568",
            subDark: "#CBD5E1",
            boxLight: "#F2ECE1",
            boxDark: "rgba(255, 255, 255, 0.07)",
            textLight: "#1A202C",
            textDark: "#FFFFFF",
            defaultTitle: "LỄ RA MẮT SẢN PHẨM & HỘI NGHỊ KHÁCH HÀNG",
            defaultSlogan: "KIẾN TẠO GIÁ TRỊ — VƯƠN TẦM ĐẲNG CẤP",
            defaultTimeline: ["08h30|Đón khách", "09h00|Khai mạc", "10h15|Tiệc trà", "11h30|Kết thúc"],
            artType: "geometric"
        },
        gala: {
            name: "Tiệc Tất Niên & Tri Ân (Gala)",
            bgLight: "#FFF9F2",
            bgDark: "#7D0B19",
            primaryLight: "#7D0B19",
            primaryDark: "#FFE4A1",
            accent: "#C99A2E",
            subLight: "#6B3A2C",
            subDark: "#FBD38D",
            boxLight: "#FBEEDB",
            boxDark: "rgba(255, 255, 255, 0.08)",
            textLight: "#2D1610",
            textDark: "#FFFFFF",
            defaultTitle: "TIỆC TẤT NIÊN & TRI ÂN ĐỐI TÁC CUỐI NĂM",
            defaultSlogan: "GẮN KẾT HÀNH TRÌNH — RẠNG RỠ TƯƠNG LAI",
            defaultTimeline: ["18h00|Đón khách", "18h30|Khai tiệc", "19h30|Vinh danh", "21h00|Bế mạc"],
            artType: "radial"
        },
        opening: {
            name: "Khai Trương & Khánh Thành",
            bgLight: "#FFF8F1",
            bgDark: "#8C3311",
            primaryLight: "#9C3410",
            primaryDark: "#FDE68A",
            accent: "#D97706",
            subLight: "#7C3F23",
            subDark: "#FCD34D",
            boxLight: "#FDEBD3",
            boxDark: "rgba(255, 255, 255, 0.08)",
            textLight: "#33180B",
            textDark: "#FFFFFF",
            defaultTitle: "LỄ KHAI TRƯƠNG TRỤ SỞ & SHOWROOM MỚI",
            defaultSlogan: "KHỞI ĐẦU THỊNH VƯỢNG — HỢP TÁC BỀN VỮNG",
            defaultTimeline: ["08h00|Đón khách", "08h45|Cắt băng", "09h30|Tiệc nhẹ", "11h00|Kết thúc"],
            artType: "arch"
        },
        workshop: {
            name: "Workshop & Đào Tạo Chuyên Đề",
            bgLight: "#F4FAF8",
            bgDark: "#0B4A43",
            primaryLight: "#0B4A43",
            primaryDark: "#A7F3D0",
            accent: "#1D8A7E",
            subLight: "#2D6A63",
            subDark: "#D1FAE5",
            boxLight: "#E2F3EE",
            boxDark: "rgba(255, 255, 255, 0.08)",
            textLight: "#10332F",
            textDark: "#FFFFFF",
            defaultTitle: "WORKSHOP CHIA SẺ CHUYÊN ĐỀ & KẾT NỐI",
            defaultSlogan: "KHƠI NGUỒN SÁNG TẠO — NÂNG TẦM TƯ DUY",
            defaultTimeline: ["13h30|Check-in", "14h00|Chia sẻ", "15h15|Tea Break", "16h30|Tổng kết"],
            artType: "waves"
        },
        anniversary: {
            name: "Kỷ Niệm Thành Lập & Networking",
            bgLight: "#F9F6F0",
            bgDark: "#38281D",
            primaryLight: "#4A321F",
            primaryDark: "#EAD196",
            accent: "#A67C37",
            subLight: "#6E553D",
            subDark: "#DFC898",
            boxLight: "#EFE7D6",
            boxDark: "rgba(255, 255, 255, 0.07)",
            textLight: "#261A10",
            textDark: "#FFFFFF",
            defaultTitle: "LỄ KỶ NIỆM THÀNH LẬP & GẶP GỠ ĐỐI TÁC",
            defaultSlogan: "DẤU ẤN PHÁT TRIỂN — ĐỒNG HÀNH VƯƠN XA",
            defaultTimeline: ["17h30|Đón khách", "18h00|Khai mạc", "19h00|Giao lưu", "20h30|Kết thúc"],
            artType: "rings"
        }
    };

    // Nạp thư viện tạo ma trận QR thuần JS để tự vẽ vector siêu nét trên Canvas
    let qrLibReady = false;
    function ensureQrLibrary(callback) {
        if (typeof window.qrcode === "function") {
            qrLibReady = true;
            if (callback) callback();
            return;
        }
        if (document.getElementById("teaventoQrLibScript")) return;
        const script = document.createElement("script");
        script.id = "teaventoQrLibScript";
        script.src = "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js";
        script.onload = () => {
            qrLibReady = true;
            if (callback) callback();
        };
        document.head.appendChild(script);
    }
    ensureQrLibrary();

    function getBookingsList() {
        try {
            const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
            return Array.isArray(data) ? data : [];
        } catch {
            return [];
        }
    }

    // ==========================================
    // 1. MỞ THIỆP TỰ ĐỘNG KHI QUÉT MÃ QR HOẶC MỞ LINK
    // ==========================================
    function checkSharedInviteFromURL() {
        const params = new URLSearchParams(window.location.search);
        if (!params.get("iv")) return;

        const themeKey = params.get("th") || "corporate";
        const themeDef = EVENT_THEMES[themeKey] || EVENT_THEMES.corporate;
        const ms = (params.get("m") || themeDef.defaultTimeline.join(";")).split(";");

        const inviteData = {
            themeKey: themeKey,
            tone: params.get("tn") || "light",
            host: params.get("h") || "CÔNG TY CỔ PHẦN ĐẦU TƯ MOMTOBEHOUSE",
            eventTitle: params.get("e") || themeDef.defaultTitle,
            slogan: params.get("sl") || themeDef.defaultSlogan,
            guestName: params.get("g") || "",
            eventTime: params.get("d") || "08h30, Thứ Sáu ngày 25/12/2026",
            location: params.get("l") || "Tầng 5, Tòa nhà Centec Tower, Quận 3, TP.HCM",
            t1: ms[0] || themeDef.defaultTimeline[0],
            t2: ms[1] || themeDef.defaultTimeline[1],
            t3: ms[2] || themeDef.defaultTimeline[2],
            t4: ms[3] || themeDef.defaultTimeline[3],
            contact: params.get("c") || "Ban Tổ Chức • 0909 123 456"
        };

        openPublicViewerModal(inviteData);
    }

    function openPublicViewerModal(data) {
        if (!document.body) {
            window.addEventListener("DOMContentLoaded", () => openPublicViewerModal(data));
            return;
        }
        let viewer = document.getElementById("teaventoPublicQrViewer");
        if (!viewer) {
            viewer = document.createElement("div");
            viewer.id = "teaventoPublicQrViewer";
            viewer.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.88);z-index:99999;display:flex;align-items:center;justify-content:center;padding:14px;";
            viewer.innerHTML = `
                <div style="background:#fff;width:100%;max-width:880px;max-height:94vh;overflow-y:auto;border-radius:16px;padding:20px;text-align:center;position:relative;">
                    <button type="button" id="closePublicQrViewer" style="position:absolute;top:8px;right:14px;border:none;background:none;font-size:28px;cursor:pointer;color:#850D1C;">&times;</button>
                    <span style="display:inline-block;background:#FFF8EC;color:#850D1C;border:1px solid #D4AF37;padding:4px 12px;border-radius:20px;font-size:11px;font-weight:700;margin-bottom:10px;">THƯ MỜI ĐIỆN TỬ SỰ KIỆN</span>
                    <canvas id="publicQrCanvas" width="2240" height="1520" style="width:100%;max-width:780px;height:auto;border-radius:8px;box-shadow:0 8px 25px rgba(0,0,0,0.22);margin:0 auto 14px;display:block;"></canvas>
                    <button type="button" id="downloadPublicCanvasBtn" class="btn btn-primary" style="min-width:220px;">
                        <i class="fa-solid fa-download"></i> Lưu thư mời về máy
                    </button>
                </div>
            `;
            document.body.appendChild(viewer);
            document.getElementById("closePublicQrViewer").onclick = () => {
                viewer.style.display = "none";
                window.history.replaceState({}, document.title, window.location.pathname);
            };
        }
        viewer.style.display = "flex";
        const canvas = document.getElementById("publicQrCanvas");
        drawTwoPanelInvitation(canvas, data, false);

        document.getElementById("downloadPublicCanvasBtn").onclick = () => {
            const link = document.createElement("a");
            link.download = `Thu-Moi-Su-Kien-${data.themeKey}.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
        };
    }

    // ==========================================
    // 2. BANNER TRÊN TRANG CHỦ + NÚT MỞ STUDIO
    // ==========================================
    function injectPromoBanner() {
        const bookingSection = document.getElementById("booking");
        if (!bookingSection || document.getElementById("teaventoStandeePromo")) return;

        if (!document.getElementById("teaventoPromoStyles")) {
            const style = document.createElement("style");
            style.id = "teaventoPromoStyles";
            style.textContent = `
                @keyframes teaventoShimmer {
                    0% { transform: translateX(-100%) skewX(-20deg); }
                    100% { transform: translateX(250%) skewX(-20deg); }
                }
                .tv-promo-card {
                    position: relative;
                    overflow: hidden;
                    max-width: 1140px;
                    margin: 0 auto 24px auto;
                    background: radial-gradient(circle at top right, #a61426 0%, #7a0a18 60%, #4d050e 100%);
                    border: 2px solid #D4AF37;
                    border-radius: 16px;
                    padding: 20px 26px;
                    color: #fff;
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    justify-content: space-between;
                    gap: 16px;
                    box-shadow: 0 10px 26px rgba(133, 13, 28, 0.22);
                }
                .tv-promo-card::before {
                    content: "";
                    position: absolute;
                    top: 0; left: 0; width: 40%; height: 100%;
                    background: linear-gradient(90deg, transparent, rgba(255, 228, 161, 0.14), transparent);
                    animation: teaventoShimmer 4.5s infinite;
                    pointer-events: none;
                }
                .tv-gold-gradient-text {
                    background: linear-gradient(90deg, #FFE4A1 0%, #FFF7D6 45%, #D4AF37 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    font-weight: 800;
                }
                .tv-highlight-pill {
                    background: rgba(255, 228, 161, 0.16);
                    border: 1px solid rgba(212, 175, 55, 0.65);
                    color: #FFE4A1;
                    padding: 1px 8px;
                    border-radius: 6px;
                    font-weight: 700;
                }
            `;
            document.head.appendChild(style);
        }

        const promoBox = document.createElement("div");
        promoBox.id = "teaventoStandeePromo";
        promoBox.className = "tv-promo-card";

        promoBox.innerHTML = `
            <div style="flex: 1; min-width: 260px; position: relative; z-index: 1;">
                <span style="display: inline-block; background: linear-gradient(90deg, #D4AF37, #FFE4A1); color: #4d050e; font-size: 11px; font-weight: 800; padding: 4px 12px; border-radius: 20px; margin-bottom: 8px; letter-spacing: 0.5px;">
                    TIỆN ÍCH TẶNG KÈM KHI ĐẶT TIỆC
                </span>
                <h3 class="tv-gold-gradient-text" style="font-size: 20px; margin: 0 0 6px 0; line-height: 1.3;">
                    Tự Thiết Kế Thư Mời Sự Kiện 2 Mặt &amp; Mã QR Miễn Phí
                </h3>
                <p style="color: #FFF4E6; font-size: 14px; margin: 0; line-height: 1.55;">
                    Chọn ngay <span class="tv-highlight-pill">5 chủ đề sự kiện</span>, tự điền thông tin &amp; lịch trình để xuất mẫu Thư mời gập đôi kèm mã QR gửi đối tác.
                </p>
            </div>
            <div style="position: relative; z-index: 1;">
                <button type="button" id="openDirectInviteStudioBtn" class="btn btn-gold" style="font-weight: 800; padding: 12px 20px;">
                    <i class="fa-solid fa-pen-nib"></i> Tạo Thư Mời Sự Kiện Ngay
                </button>
            </div>
        `;

        const container = bookingSection.querySelector(".container") || bookingSection;
        container.insertBefore(promoBox, container.firstChild);

        document.getElementById("openDirectInviteStudioBtn").addEventListener("click", () => {
            openStudioModal(null);
        });
    }

    // ==========================================
    // 3. NÚT MỞ STUDIO TRONG LỊCH SỬ ĐẶT TIỆC
    // ==========================================
    function enhanceHistoryCards() {
        const historyContainer = document.getElementById("bookingHistory");
        if (!historyContainer) return;

        const bookings = getBookingsList();
        const cards = historyContainer.querySelectorAll(".history-card");

        cards.forEach((card, index) => {
            const booking = bookings[index];
            if (!booking || card.dataset.standeeEnhanced === "true") return;
            card.dataset.standeeEnhanced = "true";

            const actionsBox = card.querySelector(".history-actions");
            if (!actionsBox || booking.status === "cancelled") return;

            const studioBtn = document.createElement("button");
            studioBtn.type = "button";
            studioBtn.className = "btn btn-primary";
            studioBtn.innerHTML = '<i class="fa-solid fa-envelope-open-text"></i> Tạo Thư Mời Sự Kiện QR';
            studioBtn.addEventListener("click", () => openStudioModal(booking));
            actionsBox.appendChild(studioBtn);
        });
    }

    // ==========================================
    // 4. MODAL FORM ĐIỀN THÔNG TIN & XEM TRƯỚC THIỆP 2 MẶT
    // ==========================================
    function injectStudioModal() {
        if (document.getElementById("teaventoStudioModal")) return;

        const wrapper = document.createElement("div");
        wrapper.innerHTML = `
            <div id="teaventoStudioModal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.78);z-index:10060;align-items:center;justify-content:center;padding:16px;">
                <div style="background:#fff;width:100%;max-width:1180px;max-height:94vh;overflow-y:auto;border-radius:16px;padding:24px;position:relative;">
                    <button type="button" id="closeStudioModal" style="position:absolute;top:14px;right:18px;border:none;background:none;font-size:26px;cursor:pointer;color:#850D1C;">&times;</button>
                    <h2 style="color:#850D1C;font-size:23px;margin-bottom:4px;">Thiết Kế Thư Mời Sự Kiện 2 Mặt &amp; Mã QR</h2>
                    <p style="color:#666;font-size:13px;margin-bottom:16px;">Chọn chủ đề sự kiện bên trái — Giao diện bìa, bảng màu và mã QR ở bản xem trước 2 mặt bên phải sẽ tự động cập nhật theo thời gian thực.</p>

                    <div style="display:grid;grid-template-columns:repeat(auto-fit, minmax(330px, 1fr));gap:20px;align-items:start;">
                        <div style="background:#FFF8EC;border:1px solid #E8DCC8;border-radius:12px;padding:16px;">
                            <label style="display:block;font-weight:700;color:#850D1C;font-size:12px;margin-bottom:4px;">1. Chủ đề giao diện sự kiện (5 mẫu) *</label>
                            <select id="studioThemeSelect" style="width:100%;padding:9px;border:1px solid #850D1C;border-radius:8px;margin-bottom:8px;background:#fff;font-size:13px;font-weight:600;color:#850D1C;">
                                <option value="corporate">1. Hội nghị &amp; Ra mắt Sản phẩm (Navy - Vàng đồng)</option>
                                <option value="gala">2. Tiệc Tất Niên &amp; Tri Ân (Đỏ Đô - Vàng Kim)</option>
                                <option value="opening">3. Khai Trương &amp; Khánh Thành (Cam Hổ Phách)</option>
                                <option value="workshop">4. Workshop &amp; Đào Tạo (Xanh Ngọc Lục Bảo)</option>
                                <option value="anniversary">5. Kỷ Niệm Thành Lập &amp; Networking (Nâu Đồng)</option>
                            </select>

                            <label style="display:block;font-weight:700;color:#850D1C;font-size:12px;margin-bottom:4px;">2. Tông nền thiệp</label>
                            <select id="studioToneSelect" style="width:100%;padding:8px;border:1px solid #ccc;border-radius:8px;margin-bottom:10px;background:#fff;font-size:13px;">
                                <option value="light">Nền Kem Mỹ Thuật Thanh Lịch (Chuẩn thiệp in)</option>
                                <option value="dark">Nền Màu Đậm Sang Trọng (Thiệp mời VIP)</option>
                            </select>

                            <label style="display:block;font-weight:700;color:#850D1C;font-size:12px;margin-bottom:4px;">3. Đơn vị tổ chức *</label>
                            <input type="text" id="studioHostInput" style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:8px;margin-bottom:10px;background:#fff;font-size:13px;">

                            <label style="display:block;font-weight:700;color:#850D1C;font-size:12px;margin-bottom:4px;">4. Tên sự kiện chính *</label>
                            <input type="text" id="studioTitleInput" style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:8px;margin-bottom:10px;background:#fff;font-size:13px;">

                            <label style="display:block;font-weight:700;color:#850D1C;font-size:12px;margin-bottom:4px;">5. Khẩu hiệu / Slogan (Hiển thị trang bìa trái)</label>
                            <input type="text" id="studioSloganInput" style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:8px;margin-bottom:10px;background:#fff;font-size:13px;">

                            <label style="display:block;font-weight:700;color:#850D1C;font-size:12px;margin-bottom:4px;">6. Kính mời Ông/Bà (Để trống = dòng chấm viết tay)</label>
                            <input type="text" id="studioGuestInput" placeholder="VD: Quý Đối Tác / Anh Nguyễn Văn A" style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:8px;margin-bottom:10px;background:#fff;font-size:13px;">

                            <label style="display:block;font-weight:700;color:#850D1C;font-size:12px;margin-bottom:4px;">7. Thời gian tổ chức *</label>
                            <input type="text" id="studioTimeInput" style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:8px;margin-bottom:10px;background:#fff;font-size:13px;">

                            <label style="display:block;font-weight:700;color:#850D1C;font-size:12px;margin-bottom:4px;">8. Địa điểm tổ chức *</label>
                            <input type="text" id="studioLocInput" style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:8px;margin-bottom:10px;background:#fff;font-size:13px;">

                            <label style="display:block;font-weight:700;color:#850D1C;font-size:12px;margin-bottom:4px;">9. Nội dung chương trình (4 mốc giờ)</label>
                            <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:10px;">
                                <input type="text" id="studioT1" style="padding:7px;border:1px solid #ccc;border-radius:6px;font-size:12px;background:#fff;">
                                <input type="text" id="studioT2" style="padding:7px;border:1px solid #ccc;border-radius:6px;font-size:12px;background:#fff;">
                                <input type="text" id="studioT3" style="padding:7px;border:1px solid #ccc;border-radius:6px;font-size:12px;background:#fff;">
                                <input type="text" id="studioT4" style="padding:7px;border:1px solid #ccc;border-radius:6px;font-size:12px;background:#fff;">
                            </div>

                            <label style="display:block;font-weight:700;color:#850D1C;font-size:12px;margin-bottom:4px;">10. Liên hệ Ban Tổ Chức</label>
                            <input type="text" id="studioContactInput" style="width:100%;padding:8px 10px;border:1px solid #ccc;border-radius:8px;margin-bottom:14px;background:#fff;font-size:13px;">

                            <button type="button" id="downloadStudioPng" class="btn btn-primary btn-full" style="margin-bottom:8px;">
                                <i class="fa-solid fa-download"></i> Tải ảnh Thư Mời 2 Mặt (PNG)
                            </button>
                            <button type="button" id="copyQrShareLink" class="btn btn-secondary btn-full">
                                <i class="fa-solid fa-link"></i> Copy link mở thiệp từ mã QR
                            </button>

                            <div id="qrLinkPreviewBox" style="display:none;margin-top:10px;background:#fff;border:1px dashed #850D1C;border-radius:8px;padding:10px;">
                                <div style="font-size:11px;font-weight:700;color:#198754;margin-bottom:4px;">
                                    <i class="fa-solid fa-circle-check"></i> Link thư mời điện tử (Đã sẵn sàng):
                                </div>
                                <input type="text" id="qrShareUrlInput" readonly style="width:100%;padding:6px 8px;font-size:11px;border:1px solid #ddd;border-radius:6px;background:#f9f9f9;color:#333;margin-bottom:6px;">
                                <a id="openQrLinkNewTab" href="#" target="_blank" rel="noopener" style="display:inline-block;font-size:12px;font-weight:700;color:#850D1C;text-decoration:underline;">
                                    <i class="fa-solid fa-arrow-up-right-from-square"></i> Bấm vào đây để mở thiệp trong tab mới
                                </a>
                            </div>
                        </div>

                        <div style="text-align:center;background:#efeae1;padding:18px;border-radius:12px;border:1px solid #e4d4b5;overflow-x:auto;">
                            <canvas id="teaventoEventCanvas" width="2240" height="1520" style="width:100%;max-width:760px;height:auto;border-radius:6px;box-shadow:0 12px 30px rgba(0,0,0,0.2);margin:0 auto;display:block;"></canvas>
                            <div style="font-size:12px;color:#555;margin-top:10px;">
                                Mặt trái: <strong>Trang bìa Thư mời</strong> &nbsp;|&nbsp; Mặt phải: <strong>Thông tin chi tiết, Timeline chương trình &amp; Mã QR</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(wrapper);

        document.getElementById("closeStudioModal").onclick = () => {
            document.getElementById("teaventoStudioModal").style.display = "none";
        };
    }

    // ==========================================
    // 5. TẠO LINK QR SIÊU GỌN & VẼ VECTOR QR TRỰC TIẾP
    // ==========================================
    function buildInviteShareURL(data) {
        const baseUrl = window.location.origin + window.location.pathname;
        const themeDef = EVENT_THEMES[data.themeKey] || EVENT_THEMES.corporate;
        const q = new URLSearchParams();
        q.set("iv", "1");
        if (data.themeKey !== "corporate") q.set("th", data.themeKey);
        if (data.tone !== "light") q.set("tn", data.tone);
        if (data.host && data.host !== "CÔNG TY CỔ PHẦN ĐẦU TƯ MOMTOBEHOUSE") q.set("h", data.host);
        if (data.eventTitle && data.eventTitle !== themeDef.defaultTitle) q.set("e", data.eventTitle);
        if (data.slogan && data.slogan !== themeDef.defaultSlogan) q.set("sl", data.slogan);
        if (data.guestName) q.set("g", data.guestName);
        if (data.eventTime && data.eventTime !== "08h30, Thứ Sáu ngày 25/12/2026") q.set("d", data.eventTime);
        if (data.location && data.location !== "Tầng 5, Tòa nhà Centec Tower, Quận 3, TP.HCM") q.set("l", data.location);
        const ms = `${data.t1};${data.t2};${data.t3};${data.t4}`;
        if (ms !== themeDef.defaultTimeline.join(";")) q.set("m", ms);
        if (data.contact && data.contact !== "Ban Tổ Chức • 0909 123 456") q.set("c", data.contact);

        return `${baseUrl}?${q.toString()}`;
    }

    function renderSharpVectorQR(ctx, text, x, y, size) {
        // Nền trắng tinh khiết + viền an toàn (Quiet Zone)
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(x - 16, y - 16, size + 32, size + 32);

        if (typeof window.qrcode === "function") {
            const qr = window.qrcode(0, "L");
            qr.addData(text);
            qr.make();
            const count = qr.getModuleCount();
            const cellSize = size / count;

            ctx.fillStyle = "#000000";
            for (let r = 0; r < count; r++) {
                for (let c = 0; c < count; c++) {
                    if (qr.isDark(r, c)) {
                        ctx.fillRect(
                            Math.round(x + c * cellSize),
                            Math.round(y + r * cellSize),
                            Math.ceil(cellSize),
                            Math.ceil(cellSize)
                        );
                    }
                }
            }
        } else {
            // Fallback nếu thư viện CDN chưa tải xong
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.onload = function () {
                ctx.save();
                ctx.imageSmoothingEnabled = false;
                ctx.drawImage(img, x, y, size, size);
                ctx.restore();
            };
            img.src = `https://api.qrserver.com/v1/create-qr-code/?size=400x400&ecc=L&margin=0&data=${encodeURIComponent(text)}`;
        }
    }

    function fallbackCopyText(text) {
        const tempInput = document.createElement("textarea");
        tempInput.value = text;
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.focus();
        tempInput.select();
        try {
            document.execCommand("copy");
        } catch (err) {
            console.warn("Fallback copy error:", err);
        }
        document.body.removeChild(tempInput);
    }

    function openStudioModal(booking) {
        const modal = document.getElementById("teaventoStudioModal");
        modal.style.display = "flex";

        const themeSelect = document.getElementById("studioThemeSelect");
        const toneSelect = document.getElementById("studioToneSelect");
        const hostInput = document.getElementById("studioHostInput");
        const titleInput = document.getElementById("studioTitleInput");
        const sloganInput = document.getElementById("studioSloganInput");
        const guestInput = document.getElementById("studioGuestInput");
        const timeInput = document.getElementById("studioTimeInput");
        const locInput = document.getElementById("studioLocInput");
        const t1Input = document.getElementById("studioT1");
        const t2Input = document.getElementById("studioT2");
        const t3Input = document.getElementById("studioT3");
        const t4Input = document.getElementById("studioT4");
        const contactInput = document.getElementById("studioContactInput");
        const previewBox = document.getElementById("qrLinkPreviewBox");
        const urlInput = document.getElementById("qrShareUrlInput");
        const openTabLink = document.getElementById("openQrLinkNewTab");

        const applyThemeDefaults = (themeKey) => {
            const t = EVENT_THEMES[themeKey] || EVENT_THEMES.corporate;
            titleInput.value = t.defaultTitle;
            sloganInput.value = t.defaultSlogan;
            t1Input.value = t.defaultTimeline[0];
            t2Input.value = t.defaultTimeline[1];
            t3Input.value = t.defaultTimeline[2];
            t4Input.value = t.defaultTimeline[3];
        };

        themeSelect.value = "corporate";
        applyThemeDefaults("corporate");

        if (booking) {
            const dateParts = (booking.eventDate || "").split("-");
            const formattedDate = dateParts.length === 3 ? `${dateParts[2]}/${dateParts[1]}/${dateParts[0]}` : (booking.eventDate || "");
            hostInput.value = (booking.company || `CÔNG TY ${booking.fullName || ""}`).toUpperCase();
            guestInput.value = "";
            timeInput.value = `${booking.eventTime || "08h30"}, Ngày ${formattedDate}`;
            locInput.value = booking.location || "TP. Hồ Chí Minh";
            contactInput.value = `${booking.fullName || "Ban Tổ Chức"} • ${booking.phone || ""}`;
        } else {
            hostInput.value = "CÔNG TY CỔ PHẦN ĐẦU TƯ MOMTOBEHOUSE";
            guestInput.value = "";
            timeInput.value = "08h30, Thứ Sáu ngày 25/12/2026";
            locInput.value = "Tầng 5, Tòa nhà Centec Tower, Quận 3, TP.HCM";
            contactInput.value = "Ban Tổ Chức • 0909 123 456";
        }

        const getFormData = () => ({
            themeKey: themeSelect.value,
            tone: toneSelect.value,
            host: hostInput.value.trim() || "ĐƠN VỊ TỔ CHỨC SỰ KIỆN",
            eventTitle: titleInput.value.trim() || "CHƯƠNG TRÌNH HỘI NGHỊ & GIAO LƯU",
            slogan: sloganInput.value.trim() || "KIẾN TẠO GIÁ TRỊ — ĐỒNG HÀNH PHÁT TRIỂN",
            guestName: guestInput.value.trim(),
            eventTime: timeInput.value.trim() || "08h30, Ngày 25/12/2026",
            location: locInput.value.trim() || "TP. Hồ Chí Minh",
            t1: t1Input.value.trim(),
            t2: t2Input.value.trim(),
            t3: t3Input.value.trim(),
            t4: t4Input.value.trim(),
            contact: contactInput.value.trim()
        });

        const redraw = () => {
            const data = getFormData();
            const canvas = document.getElementById("teaventoEventCanvas");
            drawTwoPanelInvitation(canvas, data, true);

            const shareUrl = buildInviteShareURL(data);
            urlInput.value = shareUrl;
            openTabLink.href = shareUrl;
        };

        ensureQrLibrary(redraw);

        themeSelect.onchange = () => {
            applyThemeDefaults(themeSelect.value);
            redraw();
        };

        [toneSelect, hostInput, titleInput, sloganInput, guestInput, timeInput, locInput, t1Input, t2Input, t3Input, t4Input, contactInput].forEach((el) => {
            el.oninput = redraw;
            el.onchange = redraw;
        });

        document.getElementById("downloadStudioPng").onclick = () => {
            const canvas = document.getElementById("teaventoEventCanvas");
            const link = document.createElement("a");
            link.download = `Thu-Moi-2-Mat-${themeSelect.value}.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
        };

        document.getElementById("copyQrShareLink").onclick = () => {
            const shareUrl = buildInviteShareURL(getFormData());
            previewBox.style.display = "block";
            urlInput.value = shareUrl;
            openTabLink.href = shareUrl;

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(shareUrl).catch(() => fallbackCopyText(shareUrl));
            } else {
                fallbackCopyText(shareUrl);
            }

            urlInput.focus();
            urlInput.select();

            if (typeof showToast === "function") {
                showToast("Đã copy link thư mời! Bạn có thể dán sang tab mới hoặc bấm mở ngay bên dưới.");
            }
        };

        previewBox.style.display = "none";
        redraw();
    }

    function drawTwoPanelInvitation(canvas, data, includeQr) {
        if (!canvas || !data) return;
        const ctx = canvas.getContext("2d");

        // Tỷ lệ vẽ 2x (Canvas 2240x1520 trên hệ tọa độ chuẩn 1120x760) để chữ và QR sắc nét tuyệt đối
        ctx.save();
        ctx.scale(2, 2);

        const W = 1120;
        const H = 760;
        const halfW = W / 2;
        const theme = EVENT_THEMES[data.themeKey] || EVENT_THEMES.corporate;
        const isLight = data.tone === "light";

        const bg = isLight ? theme.bgLight : theme.bgDark;
        const primary = isLight ? theme.primaryLight : theme.primaryDark;
        const subText = isLight ? theme.subLight : theme.subDark;
        const textMain = isLight ? theme.textLight : theme.textDark;
        const boxFill = isLight ? theme.boxLight : theme.boxDark;

        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        ctx.beginPath();
        ctx.moveTo(halfW, 0);
        ctx.lineTo(halfW, H);
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 2;
        ctx.stroke();

        // ==========================================================
        // MẶT TRÁI: TRANG BÌA THƯ MỜI (x: 0 -> 560)
        // ==========================================================
        const leftCX = halfW / 2;

        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 3.5;
        ctx.strokeRect(22, 22, halfW - 44, H - 44);
        ctx.lineWidth = 1;
        ctx.strokeRect(30, 30, halfW - 60, H - 60);

        ctx.fillStyle = primary;
        ctx.fillRect(leftCX - 28, 56, 56, 56);
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(leftCX - 24, 60, 48, 48);

        const firstLetter = (data.host || "T").trim().charAt(0).toUpperCase();
        ctx.textAlign = "center";
        ctx.fillStyle = isLight ? "#FFFFFF" : theme.bgDark;
        ctx.font = "italic bold 28px Georgia, serif";
        ctx.fillText(firstLetter, leftCX, 94);

        ctx.fillStyle = primary;
        ctx.font = "bold 14px Arial, sans-serif";
        wrapText(ctx, data.host.toUpperCase(), leftCX, 140, halfW - 100, 20);

        ctx.fillStyle = primary;
        ctx.font = "bold 46px Georgia, serif";
        ctx.fillText("THƯ MỜI", leftCX, 212);

        ctx.fillStyle = textMain;
        ctx.font = "bold 17px Arial, sans-serif";
        wrapText(ctx, data.eventTitle.toUpperCase(), leftCX, 256, halfW - 100, 24);

        ctx.beginPath();
        ctx.moveTo(leftCX - 80, 322);
        ctx.lineTo(leftCX + 80, 322);
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = theme.accent;
        ctx.font = "bold 13px Arial, sans-serif";
        wrapText(ctx, data.slogan.toUpperCase(), leftCX, 350, halfW - 110, 20);

        drawCoverArt(ctx, leftCX, 540, theme.artType, primary, theme.accent, isLight);

        // ==========================================================
        // MẶT PHẢI: NỘI DUNG CHI TIẾT & TIMELINE (x: 560 -> 1120)
        // ==========================================================
        const rightCX = halfW + halfW / 2;

        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 3.5;
        ctx.strokeRect(halfW + 22, 22, halfW - 44, H - 44);
        ctx.lineWidth = 1;
        ctx.strokeRect(halfW + 30, 30, halfW - 60, H - 60);

        ctx.fillStyle = primary;
        ctx.font = "bold 14px Arial, sans-serif";
        wrapText(ctx, data.host, rightCX, 60, halfW - 100, 20);

        ctx.fillStyle = subText;
        ctx.font = "italic 15px Georgia, serif";
        ctx.fillText("Trân trọng kính mời", rightCX, 92);

        ctx.fillStyle = textMain;
        ctx.font = "bold 16px Georgia, serif";
        const guestText = data.guestName
            ? `Ông/Bà: ${data.guestName}`
            : "Ông/Bà: ....................................................";
        ctx.fillText(guestText, rightCX, 118);

        ctx.fillStyle = subText;
        ctx.font = "14px Arial, sans-serif";
        ctx.fillText("Đến tham dự", rightCX, 144);

        ctx.fillStyle = primary;
        ctx.font = "bold 18px Georgia, serif";
        wrapText(ctx, data.eventTitle.toUpperCase(), rightCX, 174, halfW - 96, 23);

        const boxX = halfW + 52;
        const boxY = 230;
        const boxW = halfW - 104;
        const boxH = 158;

        ctx.fillStyle = boxFill;
        ctx.fillRect(boxX, boxY, boxW, boxH);
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 1;
        ctx.strokeRect(boxX, boxY, boxW, boxH);

        ctx.fillStyle = primary;
        ctx.font = "bold 13.5px Arial, sans-serif";
        ctx.fillText("THỜI GIAN", rightCX, boxY + 26);

        ctx.fillStyle = textMain;
        ctx.font = "bold 14.5px Arial, sans-serif";
        ctx.fillText(data.eventTime, rightCX, boxY + 50);

        ctx.fillStyle = primary;
        ctx.font = "bold 13.5px Arial, sans-serif";
        ctx.fillText("ĐỊA ĐIỂM", rightCX, boxY + 86);

        ctx.fillStyle = textMain;
        ctx.font = "13.5px Arial, sans-serif";
        wrapText(ctx, data.location, rightCX, boxY + 108, boxW - 36, 19);

        const tlTitleY = 420;
        ctx.fillStyle = primary;
        ctx.font = "bold 13.5px Arial, sans-serif";
        ctx.fillText("NỘI DUNG CHƯƠNG TRÌNH", rightCX, tlTitleY);

        const milestones = [data.t1, data.t2, data.t3, data.t4].map((item) => {
            const parts = String(item || "").split("|");
            return { time: (parts[0] || "").trim(), label: (parts[1] || "").trim() };
        });

        const lineY = tlTitleY + 32;
        const startX = halfW + 84;
        const endX = W - 84;
        const stepX = (endX - startX) / 3;

        ctx.beginPath();
        ctx.moveTo(startX, lineY);
        ctx.lineTo(endX, lineY);
        ctx.strokeStyle = theme.accent;
        ctx.lineWidth = 2;
        ctx.stroke();

        milestones.forEach((m, idx) => {
            const cx = startX + idx * stepX;

            ctx.fillStyle = primary;
            ctx.font = "bold 12px Arial, sans-serif";
            ctx.fillText(m.time, cx, lineY - 11);

            ctx.beginPath();
            ctx.arc(cx, lineY, 5, 0, Math.PI * 2);
            ctx.fillStyle = primary;
            ctx.fill();
            ctx.strokeStyle = bg;
            ctx.lineWidth = 1.5;
            ctx.stroke();

            ctx.fillStyle = textMain;
            ctx.font = "11.5px Arial, sans-serif";
            wrapText(ctx, m.label, cx, lineY + 19, 102, 15);
        });

        // Chân trang mặt phải: Trân trọng, Liên hệ & Mã QR Vector siêu nét
        const footerY = 532;
        if (includeQr) {
            ctx.textAlign = "left";
            ctx.fillStyle = primary;
            ctx.font = "italic bold 15px Georgia, serif";
            ctx.fillText("Trân trọng,", halfW + 52, footerY + 26);

            ctx.fillStyle = textMain;
            ctx.font = "bold 12.5px Arial, sans-serif";
            ctx.fillText(`Liên hệ: ${data.contact}`, halfW + 52, footerY + 54);

            ctx.fillStyle = subText;
            ctx.font = "11px Arial, sans-serif";
            ctx.fillText("Quét mã QR để mở thiệp điện tử", halfW + 52, footerY + 80);

            const qrSize = 114;
            const qrX = W - 52 - qrSize;
            const qrY = footerY - 4;
            const shareUrl = buildInviteShareURL(data);

            renderSharpVectorQR(ctx, shareUrl, qrX, qrY, qrSize);

            ctx.strokeStyle = theme.accent;
            ctx.lineWidth = 1;
            ctx.strokeRect(qrX - 16, qrY - 16, qrSize + 32, qrSize + 32);
        } else {
            ctx.textAlign = "center";
            ctx.fillStyle = primary;
            ctx.font = "italic bold 15px Georgia, serif";
            ctx.fillText("Trân trọng đón tiếp!", rightCX, footerY + 30);

            ctx.fillStyle = textMain;
            ctx.font = "bold 12.5px Arial, sans-serif";
            ctx.fillText(`Liên hệ: ${data.contact}`, rightCX, footerY + 58);
        }

        // ==========================================================
        // DÒNG NHẬN DIỆN THƯƠNG HIỆU NHỎ Ở ĐÁY THIỆP (CẢ 2 MẶT)
        // ==========================================================
        ctx.textAlign = "center";
        ctx.fillStyle = subText;
        ctx.globalAlpha = 0.72;
        ctx.font = "600 10px Arial, sans-serif";
        ctx.fillText("TEAVENTO  •  ELEVATE EVERY EVENT", leftCX, H - 35);
        ctx.fillText("TEAVENTO  •  ELEVATE EVERY EVENT", rightCX, H - 35);
        ctx.globalAlpha = 1;

        ctx.restore();
    }

    function drawCoverArt(ctx, cx, cy, artType, primary, accent, isLight) {
        ctx.save();
        ctx.globalAlpha = isLight ? 0.16 : 0.22;
        ctx.strokeStyle = primary;
        ctx.fillStyle = accent;

        if (artType === "geometric") {
            ctx.fillRect(cx - 90, cy - 30, 42, 110);
            ctx.fillRect(cx - 35, cy - 65, 52, 145);
            ctx.fillRect(cx + 30, cy - 15, 45, 95);
            ctx.lineWidth = 2;
            ctx.strokeRect(cx - 110, cy - 80, 220, 160);
        } else if (artType === "radial") {
            for (let r = 25; r <= 95; r += 22) {
                ctx.beginPath();
                ctx.arc(cx, cy, r, 0, Math.PI * 2);
                ctx.lineWidth = 2;
                ctx.stroke();
            }
        } else if (artType === "arch") {
            for (let i = 0; i < 3; i++) {
                const w = 160 - i * 32;
                const h = 130 - i * 20;
                ctx.beginPath();
                ctx.arc(cx, cy + 10, w / 2, Math.PI, 0);
                ctx.lineTo(cx + w / 2, cy + h / 2);
                ctx.lineTo(cx - w / 2, cy + h / 2);
                ctx.closePath();
                ctx.lineWidth = 2;
                ctx.stroke();
            }
        } else if (artType === "waves") {
            for (let row = -45; row <= 45; row += 22) {
                ctx.beginPath();
                for (let x = -110; x <= 110; x += 10) {
                    const y = cy + row + Math.sin(x * 0.05) * 12;
                    if (x === -110) ctx.moveTo(cx + x, y);
                    else ctx.lineTo(cx + x, y);
                }
                ctx.lineWidth = 2.2;
                ctx.stroke();
            }
        } else {
            ctx.beginPath();
            ctx.arc(cx - 32, cy, 58, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cx + 32, cy, 58, 0, Math.PI * 2);
            ctx.lineWidth = 3;
            ctx.stroke();
        }
        ctx.restore();
    }

    function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
        const words = String(text || "").split(" ");
        let line = "";
        for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + " ";
            if (ctx.measureText(testLine).width > maxWidth && n > 0) {
                ctx.fillText(line.trim(), x, y);
                line = words[n] + " ";
                y += lineHeight;
            } else {
                line = testLine;
            }
        }
        ctx.fillText(line.trim(), x, y);
    }

    checkSharedInviteFromURL();
    window.addEventListener("load", checkSharedInviteFromURL);

    document.addEventListener("DOMContentLoaded", () => {
        injectPromoBanner();
        injectStudioModal();
        enhanceHistoryCards();
        checkSharedInviteFromURL();

        const historyContainer = document.getElementById("bookingHistory");
        if (historyContainer) {
            const observer = new MutationObserver(() => enhanceHistoryCards());
            observer.observe(historyContainer, { childList: true, subtree: true });
        }
    });
})();