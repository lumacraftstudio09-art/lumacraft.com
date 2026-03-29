const assets = [
    { name: "Subscribe", type: "video", cat: "GreenScreen", url: "video/Kishan.mp4" },
    { name: "Person", type: "video", cat: "GreenScreen", url: "video/kittu_Bittu.mp4" },
    { name: "Cinematic Transition", type: "sound", cat: "Transition", url: "audio/mixkit-epic-orchestra-transition-2290.wav" },
    { name: "Rain", type: "sound", cat: "Nature", url: "audio/mixkit-rain-and-thunder-storm-2390.wav" },
    { name: "Butterfly", type: "video", cat: "GreenScreen", url: "video/pinterest_1774698447137.mp4" },
    { name: "Foot Steps", type: "sound", cat: "Nature", url: "audio/mixkit-footsteps-on-tall-grass-532.wav" },
    { name: "Keybord Typing", type: "sound", cat: "Trending", url: "audio/mixkit-keyboard-typing-1386.wav" },
    { name: "Rocket Woosh", type: "sound", cat: "Trending", url: "audio/mixkit-fast-rocket-whoosh-1714.wav" },
    { name: "Classic Alarm", type: "sound", cat: "Trending", url: "audio/mixkit-classic-alarm-995.wav" },
    { name: "Futuristic Hum", type: "sound", cat: "Trending", url: "audio/mixkit-technological-futuristic-hum-2133.wav" },
    { name: "Funny Hen", type: "sound", cat: "Funny", url: "audio/hen.mp4" },
    { name: "Emoji", type: "video", cat: "GreenScreen", url: "video/Shadow.mp4" },
    { name: "GTA", type: "video", cat: "GreenScreen", url: "video/Shadow(1).mp4" }
];

let currentType = 'video';
let currentCat = 'All';

function enterStudio() {
    document.body.classList.add('show-main');
    renderCats();
    render();
}

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    if (sidebar) {
        sidebar.classList.toggle('open');
        if (overlay) overlay.style.display = sidebar.classList.contains('open') ? 'block' : 'none';
    }
}

function setType(type) {
    currentType = type;
    currentCat = 'All';
    renderCats();
    render();
    if (window.innerWidth < 950) toggleSidebar();
}

function setCategory(cat) {
    currentCat = cat;
    renderCats();
    render();
    if (window.innerWidth < 950) toggleSidebar();
}

function renderCats() {
    const categories = currentType === 'video' 
        ? ['GreenScreen',] 
        : ['Funny', 'Trending', 'Transition', 'Nature'];
    
    const allActive = currentCat === 'All' ? 'style="color:var(--primary); font-weight:bold; background:rgba(0,122,255,0.1);"' : '';
    let html = `<div class="nav-item" onclick="setCategory('All')" ${allActive}>📂 All Items</div>`;
    
    categories.forEach(c => {
        const isActive = currentCat === c ? 'style="color:var(--primary); font-weight:bold; background:rgba(0,122,255,0.1);"' : '';
        html += `<div class="nav-item" onclick="setCategory('${c}')" ${isActive} style="font-size: 0.9rem; padding-left:25px;">• ${c}</div>`;
    });
    
    const catLinks = document.getElementById('cat-links');
    if (catLinks) catLinks.innerHTML = html;
}

function render() {
    const searchVal = document.getElementById('search').value.toLowerCase();
    const container = document.getElementById('content');
    
    const filtered = assets.filter(item => {
        const typeMatch = item.type === currentType;
        const catMatch = currentCat === 'All' || item.cat === currentCat;
        const searchMatch = item.name.toLowerCase().includes(searchVal);
        return typeMatch && catMatch && searchMatch;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding:50px; opacity:0.5;">No ${currentType} found in "${currentCat}"</div>`;
        return;
    }

    container.innerHTML = filtered.map(item => `
        <div class="asset-card">
            <div style="display:flex; justify-content:space-between; align-items:flex-start;">
                <h2 style="font-size:1.1rem; margin:0;">${item.name}</h2>
                <span style="color:var(--primary); font-size:0.7rem; border:1px solid var(--primary); padding:2px 8px; border-radius:10px;">${item.cat}</span>
            </div>
            ${item.type === 'video' 
                ? `<video controls src="${item.url}"></video>` 
                : `<audio controls src="${item.url}"></audio>`}
            <button class="download-btn" onclick="handleDownload('${item.url}', '${item.name}')">Download Free</button>
        </div>
    `).join('');
}

function handleDownload(fileUrl, fileName) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `🚀 Downloading ${fileName}...`;
    document.body.appendChild(toast);
    
    setTimeout(() => { 
        toast.style.opacity = '0'; 
        setTimeout(() => toast.remove(), 500); 
    }, 2500);

    const link = document.createElement('a');
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}