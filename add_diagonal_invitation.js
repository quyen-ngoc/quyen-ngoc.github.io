const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

const happyDaySection = `
        <!-- BEGIN THE WEDDING SECTION -->
        <section id="invitation" class="parallax-background bg-color-overlay padding-divider-top section-divider-bottom-1" style="background-color: #b08d97; clip-path: polygon(0 15vw, 100% 0, 100% 100%, 0 100%); margin-top: -10vw; padding: 150px 0 100px 0;">
            <div class="container">
                <div class="row">
                    <div class="col-sm-12">
                        <h1 class="section-title light" style="font-family: 'Marmelad', serif; font-size: 50px; text-shadow: 0 4px 10px rgba(0,0,0,0.2);">The Happy Day!</h1>
                    </div>
                </div>

                <div class="row">
                    <div class="col-md-12 col-lg-10 offset-lg-1 col-xl-8 offset-xl-2 center">
                        <div class="invite neela-style" data-animation-direction="from-left" data-animation-delay="100" style="background: rgba(255,255,255,0.9); backdrop-filter: blur(10px); border-radius: 20px; padding: 40px; box-shadow: 0 20px 40px rgba(0,0,0,0.15);">
                            <div class="invite_info px-2 px-lg-4">
                                <h2 class="fs-2 mb-3" style="font-family: 'Marmelad', serif; color: #555;">Xuân Nam (Nolan) <small>&</small> Kim Thơ (Jenny)</h2>

                                <div class="mb-3 fs-5" style="color: #666;">Một lời chúc của bạn chắc chắn sẽ làm cho đám cưới của chúng tôi có thêm một niềm hạnh phúc!</div>
                                <div class="date fs-4 fw-bold mb-4" style="color: #b08d97;">08 Tháng 8 2026</div>
                                <div class="count-down-clock mb-4">
		                            <div id="clock" data-date="2026-08-08" data-text-day="Ngày" data-text-hour="Giờ" data-text-minute="Phút" data-text-second="Giây"></div>
		                        </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <!-- END THE WEDDING SECTION -->
`;

// Insert before gallery section
const galleryMarker = '<section id="gallery"';
if (html.includes(galleryMarker)) {
  html = html.replace(galleryMarker, happyDaySection + '\n\n        ' + galleryMarker);
  fs.writeFileSync('index.html', html, 'utf8');
  console.log('Successfully added The Happy Day! diagonal section.');
} else {
  console.log('Gallery section marker not found.');
}
