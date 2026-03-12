// 全球旅游景点推荐网站 - 主 JavaScript 文件

// 全局变量
let allDestinations = [];
let filteredDestinations = [];
let currentPage = 1;
const itemsPerPage = 12;

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // 加载景点数据
    allDestinations = window.destinations || [];
    filteredDestinations = [...allDestinations];
    
    // 更新统计数据
    updateStats();
    
    // 渲染景点卡片
    renderDestinations();
    
    // 绑定事件
    bindEvents();
}

// 更新统计数据
function updateStats() {
    const countries = new Set(allDestinations.map(d => d.country));
    const continents = new Set(allDestinations.map(d => d.continent));
    
    animateNumber('totalDestinations', allDestinations.length);
    animateNumber('totalCountries', countries.size);
    animateNumber('totalContinents', continents.size);
}

// 数字动画
function animateNumber(elementId, target) {
    const element = document.getElementById(elementId);
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// 渲染景点卡片
function renderDestinations(page = 1) {
    const grid = document.getElementById('destinationsGrid');
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const toRender = filteredDestinations.slice(start, end);
    
    if (toRender.length === 0) {
        grid.innerHTML = '<div class="no-results">😕 没有找到匹配的景点，请尝试其他搜索条件</div>';
        document.getElementById('loadMore').style.display = 'none';
        return;
    }
    
    const cardsHTML = toRender.map((dest, index) => createDestinationCard(dest, start + index)).join('');
    
    if (page === 1) {
        grid.innerHTML = cardsHTML;
    } else {
        grid.innerHTML += cardsHTML;
    }
    
    // 显示/隐藏加载更多按钮
    const loadMoreBtn = document.getElementById('loadMore');
    if (end >= filteredDestinations.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }
}

// 创建景点卡片 HTML
function createDestinationCard(dest, index) {
    const emoji = getDestinationEmoji(dest.type);
    return `
        <div class="destination-card" data-index="${index}" onclick="openModal(${index})">
            <div class="card-image">${emoji}</div>
            <div class="card-content">
                <h3 class="card-title">${dest.name}</h3>
                <div class="card-location">📍 ${dest.country}${dest.region ? ', ' + dest.region : ''}</div>
                <p class="card-description">${dest.description}</p>
                <div class="card-tags">
                    <span class="tag">${dest.continent}</span>
                    <span class="tag">${dest.type}</span>
                </div>
            </div>
        </div>
    `;
}

// 根据类型获取 emoji
function getDestinationEmoji(type) {
    const emojis = {
        '自然景观': '🏔️',
        '历史古迹': '🏛️',
        '城市地标': '🏙️',
        '海滩度假': '🏖️',
        '文化体验': '🎭',
        '冒险活动': '🪂'
    };
    return emojis[type] || '🌍';
}

// 绑定事件
function bindEvents() {
    // 搜索功能
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
    
    // 筛选功能
    const continentFilter = document.getElementById('continentFilter');
    const typeFilter = document.getElementById('typeFilter');
    
    continentFilter.addEventListener('change', applyFilters);
    typeFilter.addEventListener('change', applyFilters);
    
    // 加载更多
    const loadMoreBtn = document.querySelector('#loadMore button');
    loadMoreBtn.addEventListener('click', () => {
        currentPage++;
        renderDestinations(currentPage);
    });
    
    // 模态框关闭
    const modal = document.getElementById('destinationModal');
    const closeBtn = modal.querySelector('.close');
    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });
    
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    // 导航链接
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = e.target.getAttribute('href');
            document.querySelector(target).scrollIntoView({ behavior: 'smooth' });
            
            // 更新活动状态
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            e.target.classList.add('active');
        });
    });
}

// 执行搜索
function performSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase().trim();
    applyFilters(query);
}

// 应用筛选
function applyFilters(searchQuery = '') {
    const continent = document.getElementById('continentFilter').value;
    const type = document.getElementById('typeFilter').value;
    const query = searchQuery || document.getElementById('searchInput').value.toLowerCase().trim();
    
    filteredDestinations = allDestinations.filter(dest => {
        const matchContinent = !continent || dest.continent === continent;
        const matchType = !type || dest.type === type;
        const matchSearch = !query || 
            dest.name.toLowerCase().includes(query) ||
            dest.country.toLowerCase().includes(query) ||
            dest.description.toLowerCase().includes(query) ||
            (dest.region && dest.region.toLowerCase().includes(query));
        
        return matchContinent && matchType && matchSearch;
    });
    
    currentPage = 1;
    renderDestinations(currentPage);
}

// 打开模态框
function openModal(index) {
    const dest = filteredDestinations[index];
    if (!dest) return;
    
    const modal = document.getElementById('destinationModal');
    const modalBody = document.getElementById('modalBody');
    
    const emoji = getDestinationEmoji(dest.type);
    
    modalBody.innerHTML = `
        <span class="modal-emoji">${emoji}</span>
        <h2 class="modal-title">${dest.name}</h2>
        <div class="modal-location">📍 ${dest.country}${dest.region ? ', ' + dest.region : ''} · ${dest.continent}</div>
        
        <div class="modal-info">
            <div class="modal-info-item">
                <div class="modal-info-label">类型</div>
                <div class="modal-info-value">${dest.type}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">最佳季节</div>
                <div class="modal-info-value">${dest.bestSeason || '全年'}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">建议游玩</div>
                <div class="modal-info-value">${dest.duration || '1-3 天'}</div>
            </div>
            <div class="modal-info-item">
                <div class="modal-info-label">难度</div>
                <div class="modal-info-value">${dest.difficulty || '简单'}</div>
            </div>
        </div>
        
        <p class="modal-description">${dest.fullDescription || dest.description}</p>
        
        ${dest.highlights ? `
        <div class="modal-highlights">
            <h4>✨ 亮点特色</h4>
            <ul>
                ${dest.highlights.map(h => `<li>${h}</li>`).join('')}
            </ul>
        </div>
        ` : ''}
        
        ${dest.tips ? `
        <div class="modal-highlights">
            <h4>💡 旅行贴士</h4>
            <ul>
                ${dest.tips.map(t => `<li>${t}</li>`).join('')}
            </ul>
        </div>
        ` : ''}
    `;
    
    modal.style.display = 'block';
}

// 平滑滚动到顶部
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
