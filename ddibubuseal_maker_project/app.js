const imageLoader = document.getElementById('imageLoader');
const canvas = document.getElementById('stickerCanvas');
const ctx = canvas.getContext('2d');
const stickerNameInput = document.getElementById('stickerName');
const stickerNoInput = document.getElementById('stickerNo');
const bgColorInput = document.getElementById('bgColor');
const downloadBtn = document.getElementById('downloadBtn');

let uploadedImage = null;

// 초기화 가이드라인 화면 구성
function initCanvas() {
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.strokeStyle = '#808080';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);
    ctx.setLineDash([]);

    ctx.fillStyle = '#404040';
    ctx.font = 'bold 15px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('위의 [이미지 업로드] 버튼을 눌러', canvas.width / 2, canvas.height / 2 - 10);
    ctx.fillText('스티커로 만들 사진을 선택하세요!', canvas.width / 2, canvas.height / 2 + 15);
}

// 스티커 실시간 렌더링 함수
function drawSticker() {
    if (!uploadedImage) return;

    const size = canvas.width; // 500x500 정방형 고정
    
    // 1. 선택한 배경색 채우기
    ctx.fillStyle = bgColorInput.value;
    ctx.fillRect(0, 0, size, size);

    // 2. 띠부실 특유의 불투명 테두리 가이드라인 영역 확보
    const margin = 55;
    const targetSize = size - (margin * 2); // 390px 크기로 내부 이미지 안착

    const imgWidth = uploadedImage.width;
    const imgHeight = uploadedImage.height;
    
    let srcX = 0, srcY = 0, srcWidth = imgWidth, srcHeight = imgHeight;

    // Center-Crop 알고리즘 (1:1 비율 정방형 강제 맞춤)
    if (imgWidth > imgHeight) {
        srcWidth = imgHeight;
        srcX = (imgWidth - imgHeight) / 2;
    } else {
        srcHeight = imgWidth;
        srcY = (imgHeight - imgWidth) / 2;
    }

    // 3. 중앙에 크롭 이미지 드로잉
    ctx.drawImage(uploadedImage, srcX, srcY, srcWidth, srcHeight, margin, margin - 15, targetSize, targetSize);

    // 4. 띠부실 내부 컷팅 점선 효과 추가
    ctx.strokeStyle = 'rgba(0,0,0,0.15)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.strokeRect(15, 15, size - 30, size - 30);
    ctx.setLineDash([]);

    // 5. 상단 라벨/도감번호 추가
    const noText = stickerNoInput.value.trim();
    if (noText) {
        ctx.fillStyle = '#000000';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText(noText, 30, 42);
    }

    // 6. 하단 캐릭터 이름 네임텍 바 생성
    const nameText = stickerNameInput.value.trim();
    if (nameText) {
        ctx.font = 'bold 16px sans-serif';
        const textWidth = ctx.measureText(nameText).width;
        const paddingX = 30;
        const boxWidth = textWidth + paddingX;
        const boxHeight = 34;
        const boxX = (size - boxWidth) / 2;
        const boxY = size - 55;

        // 반투명 블랙 네임 박스
        ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
            ctx.roundRect(boxX, boxY, boxWidth, boxHeight, 6);
        } else {
            ctx.rect(boxX, boxY, boxWidth, boxHeight);
        }
        ctx.fill();

        // 이름 텍스트 배치
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(nameText, size / 2, boxY + (boxHeight / 2));
    }
}

// 이미지 파일 스트림 읽기
imageLoader.addEventListener('change', (e) => {
    if(e.target.files.length === 0) return;
    
    const reader = new FileReader();
    reader.onload = function(event) {
        uploadedImage = new Image();
        uploadedImage.onload = function() {
            drawSticker();
            downloadBtn.disabled = false;
        }
        uploadedImage.src = event.target.result;
    }
    reader.readAsDataURL(e.target.files[0]);
});

// 실시간 상태 업데이트 동기화
stickerNameInput.addEventListener('input', drawSticker);
stickerNoInput.addEventListener('input', drawSticker);
bgColorInput.addEventListener('input', drawSticker);

// 다운로드 처리 (Canvas to DataURL)
downloadBtn.addEventListener('click', () => {
    if (!uploadedImage) return;
    
    const link = document.createElement('a');
    link.download = `${stickerNameInput.value || 'sticker'}_띠부실.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
});

// 시작 시 초기화면 구동
initCanvas();
