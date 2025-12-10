// --- 1. 產品資料庫 (Product Data) ---
// 圖片網址已更新為您 HTML 中使用的相對路徑格式 (images/檔名.jpg)
const productsData = {
    // ===================================
    // 水晶礦石 (Crystals) - 區塊一
    // ===================================
    'amethyst': {
        title: '紫水晶︱智慧、助眠',
        description: '以其獨特的紫色調著稱，有助於冥想和精神成長，增強直覺力，平靜思緒。常被視為靈性和直覺的象徵，代表心靈的覺醒和內在平衡。對應頂輪。',
        price: 'NT$ 21,200',
        image: 'ROCK/Purple.jpeg' 
    },
    'rose-quartz': {
        title: '粉水晶 ︱人緣、桃花',
        description: '一種淺粉色的水晶，常被視為愛情的象徵。能增進人際關係，促進愛情和親密感，舒緩心靈。象徵無條件的愛與溫柔。對應心輪。',
        price: 'NT$ 52,000',
        image: 'ROCK/Pink.jpg'
    },
    'citrine': {
        title: '黃水晶︱招財、事業',
        description: '擁有如陽光般溫暖的金黃色澤，象徵財富、希望和正能量。具備招財聚富、提升自信、穩定氣場等多重能量功效財富之石，能增加自信與決斷力，帶來事業與財運。',
        price: 'NT$ 77,500',
        image: 'ROCK/Yellow.jpg' 
    },
    'clear-quartz': {
        title: '白水晶︱淨化、思緒清晰',
        description: '最常見的水晶之一，以其透明度和晶瑩剔透的外觀聞名。用於凈化和增強身心的能量，清除負能量，提高思維清晰度。被視為智慧和清晰的象徵，代表精神的清醒和內心的純淨',
        price: 'NT$ 21,500',
        image: 'ROCK/White.jpg' 
    },
    'obsidian': {
        title: '黑曜石︱防小人、避邪',
        description: '天然形成的火山玻璃，通常呈現深黑色並帶有玻璃般的光澤。是一種保護性的石頭，能夠阻擋負面能量，幫助清除心靈障礙。代表保護和力量，象徵從內心深處驅逐恐懼和負面情緒的能力。',
        price: 'NT$ 61,600',
        image: 'ROCK/Black.jpg'
    },
    'green-fluorite': {
        title: '綠幽靈︱正財、事業',
        description: '因為綠色內含物形成層層疊疊、宛如幻影般的獨特景象聞名。能量強大且象徵財運與事業運的水晶，以其招財、助事業、提升決策力與增強健康運勢。',
        price: 'NT$ 61,750',
        image: 'ROCK/Green.jpg' 
    },
    'aquamarine': {
        title: '月光石︱情緒、女性健康',
        description: '透明清澈、皎潔如月光的色澤。能夠洞察人的內心、外在週期性變化的原石，並和愛、感情、生育、婚姻等與女性能量的主題有關聯。同時也象徵光明、和平與希望，帶來平靜、自我提升的正能量。',
        price: 'NT$ 52,100',
        image: 'ROCK/Moon.jpg' 
    },
    'labradorite': {
        title: '鈦晶︱事業、平安',
        description: '一種被鈦元素覆蓋的水晶，呈現出迷人的金屬光澤和彩虹般的色彩。提供強大的保護，增強個人力量，並驅散負面能量。代表著力量和勇氣，象徵著超越挑戰和達成目標的決心。',
        price: 'NT$ 42,800',
        image: 'ROCK/Money.jpg' 
    },

    // ===================================
    // 水晶手鐲 (Bracelets) - 區塊二
    // ===================================
    'moonstone': {
        title: '月光石手鍊',
        description: '月光石自古被認為與是月亮女神贈與人們的禮物，象徵健康和富貴。在西方又被稱作「戀人之石」，促進感情的和諧交融，相愛的人把它當作定情的信物，單身者可以吸引人生的另一伴。配戴月光石以溫柔的氣息舒緩剛烈脾氣，讓我們處事更加圓融。有了月光石的陪伴，就像一股充滿安定的暖流，流淌至心坎裡。',
        price: 'NT$ 3,500',
        image: 'images/月光練.jpg'
    },
    'ghost-quartz': {
        title: '綠幽靈手鍊',
        description: '綠幽靈是一顆兼具美感、能量與文化內涵的寶石，適合追求事業突破、財富累積、情緒平衡與靈性成長的人士佩戴與收藏。它的翠綠幻影不僅是大自然的藝術傑作，更承載了成長與繁榮的象徵意義。',
        price: 'NT$ 4,800',
        image: 'images/綠幽靈練.jpg'
    },
    'garnet': {
        title: '白水晶手鍊',
        description: '所有水晶中，能量最平穩、純粹、多元，也適合所有人。能夠平衡體內脈輪，綜合強化氣場，是提升身心靈的絕佳選擇！',
        price: 'NT$ 2,900',
        image: 'images/白水晶練.jpg'
    },
    'amazonite': {
        title: '粉晶手鍊',
        description: '粉晶是最佳的愛情之石，渴望好人緣的你，絕不能錯過！粉晶可增強氣場裡的粉紅光，在情感上增加桃花運、好人緣；商場上有助於貴人緣。幫助異性緣及促進情感和諧，是最佳的愛情靈石。',
        price: 'NT$ 2,300',
        image: 'images/粉精煉.jpg'
    },
    'black-hair-quartz': {
        title: '黑曜石手鍊',
        description: '黑曜石就像我們的保鑣，生活上能夠驅吉避凶；身心靈上，他能除去負能量，吸收病氣，讓我們擁有穩健的身體與健康的心靈。有了黑曜石的保護，讓我們避開壞運氣！',
        price: 'NT$ 3,900',
        image: 'images/黑曜石練.jpg'
    },
    'strawberry-quartz': {
        title: '黃水晶手鍊',
        description: '黃水晶對應著太陽神經叢，能強化自我能量的中心，獨特的暖色調能為配戴者帶來財運以及行動力，並擁有強大的聚財能量。',
        price: 'NT$ 3,100',
        image: 'images/黃水晶練.jpg'
    },
    'rutile-quartz': {
        title: '鈦晶手鍊',
        description: '鈦晶也對應著太陽神經叢，不僅是凝聚財氣的水晶，對事業運也有很大的幫助，並可改善精神狀態遠離負能量，象徵著富貴吉祥。',
        price: 'NT$ 6,500',
        image: 'images/鈦晶練.jpg'
    },
    'kyanite': {
        title: '紫水晶手鍊',
        description: '紫水晶意義代表著腦部的智慧與開悟，他對應人體的頭頂，在脈輪中是屬於第七脈輪。針對內在，他幫助我們解除身體的倦怠感，改變不良的習慣和生活中的既定印象，提升我們的精神層次，創造新的可能性並帶來成長。',
        price: 'NT$ 2,700',
        image: 'images/紫水晶練.jpg'
    }
};

// --- 2. 獲取 DOM 元素 ---
const modal = document.getElementById("productModal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalImage = document.getElementById("modal-image");

// --- 3. 開啟模態框的函數 ---
window.openModal = function(productId) {
    const product = productsData[productId];

    if (product) {
        // 1. 填充內容
        modalTitle.textContent = product.title;
        modalDescription.textContent = product.description;
        modalImage.src = product.image;
        
        // 2. 更新價格
        const modalPriceElement = modal.querySelector('.modal-price');
        modalPriceElement.textContent = `價格: ${product.price}`;

        // 3. 顯示模態框
        modal.style.display = "block";
        document.body.style.overflow = "hidden"; // 防止背景滾動
    } else {
        console.error("找不到產品 ID:", productId);
    }
}

// --- 4. 關閉模態框的函數 ---
window.closeModal = function() {
    modal.style.display = "none";
    document.body.style.overflow = "auto"; // 恢復背景滾動
}

// --- 5. 模態框關閉事件監聽 ---

// 點擊背景區域關閉
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// 按下 ESC 鍵關閉
document.addEventListener('keydown', function(event) {
    if (event.key === "Escape" && modal.style.display === "block") {
        closeModal();
    }
});


// --- 6. 響應式導航列 ---
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mainNav = document.querySelector('.main-nav');

    menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
    });

    // 點擊導航連結後關閉選單
    mainNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
            }
        });
    });
});