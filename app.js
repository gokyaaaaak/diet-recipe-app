// State Management (initialData is loaded from initialData.js)
function getRecipes() {
    const stored = localStorage.getItem('diet_recipes_v5');
    if (!stored) {
        localStorage.setItem('diet_recipes_v5', JSON.stringify(initialData));
        return initialData;
    }
    return JSON.parse(stored);
}

function saveRecipes(recipes) {
    localStorage.setItem('diet_recipes_v5', JSON.stringify(recipes));
}

function getRecipe(id) {
    const recipes = getRecipes();
    return recipes.find(r => r.id === id);
}

function deleteRecipe(id) {
    let recipes = getRecipes();
    recipes = recipes.filter(r => r.id !== id);
    saveRecipes(recipes);
}

function resetData() {
    localStorage.setItem('diet_recipes_v5', JSON.stringify(initialData));
    window.location.reload();
}

function generateShareLink() {
    const data = JSON.stringify(getRecipes());
    const compressed = btoa(encodeURIComponent(data));
    const url = window.location.origin + window.location.pathname + '#shared=' + compressed;
    
    // Copy to clipboard
    if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
            alert('🔗 배포 링크가 복사되었습니다!\n\n이 링크를 공유하면 현재의 식단 50개와 내가 수정한 내역이 브라우저에 그대로 복원됩니다.');
        }).catch(() => {
            prompt('아래 배포 링크를 복사하여 공유해주세요:', url);
        });
    } else {
        prompt('아래 배포 링크를 복사하여 공유해주세요:', url);
    }
}

// Utils
function generateId() {
    return Math.random().toString(36).substr(2, 9);
}

function renderStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        stars += `<span style="color: ${i <= rating ? '#ffca28' : '#e0e0e0'}">★</span>`;
    }
    return stars;
}

function getMealTimeBadge(mealTime) {
    let color = '#757575';
    let bg = '#eeeeee';
    if(mealTime === '아침') { color = '#1976d2'; bg = '#e3f2fd'; }
    if(mealTime === '점심') { color = '#f57c00'; bg = '#fff3e0'; }
    if(mealTime === '저녁') { color = '#388e3c'; bg = '#e8f5e9'; }
    return `<span class="badge" style="color:${color}; background-color:${bg}">${mealTime || '기타'}</span>`;
}

// Router & Views
const appContainer = document.getElementById('app-container');

function router() {
    const hash = window.location.hash;
    
    if (hash.startsWith('#shared=')) {
        try {
            const dataStr = decodeURIComponent(atob(hash.split('=')[1]));
            const sharedData = JSON.parse(dataStr);
            if (Array.isArray(sharedData)) {
                localStorage.setItem('diet_recipes_v5', JSON.stringify(sharedData));
                alert('공유받은 식단 데이터를 성공적으로 불러왔습니다!');
            }
        } catch (e) {
            alert('유효하지 않은 배포 링크입니다.');
        }
        window.location.hash = '#';
        return;
    }

    if (hash === '' || hash === '#') {
        renderHome();
    } else if (hash.startsWith('#detail/')) {
        const id = hash.split('/')[1];
        renderDetail(id);
    } else if (hash.startsWith('#form/')) {
        const id = hash.split('/')[1];
        renderForm(id);
    } else if (hash === '#form') {
        renderForm();
    } else {
        renderHome();
    }
}

// --- View: Home ---
let currentTab = '전체';

window.setTab = function(tabName) {
    currentTab = tabName;
    renderHome();
}

function renderHome() {
    const recipes = getRecipes();
    
    let html = `
        <div class="hero-banner">
            <h2>맛있는 다이어트, 스트레스 없는 10kg 감량 🌱</h2>
            <p>"칼로리보다 영양 성분과 건강한 재료가 중요합니다. 조급함보다는 장기적인 지방 감량을 목표로, 닭고야의 틀을 깬 즐거운 다이어트 식단을 기록해보세요!"</p>
        </div>

        <div class="list-header" style="margin-top: 2rem;">
            <h2>나의 식단 기록</h2>
            <div>
                <button class="btn btn-secondary" style="margin-right: 0.5rem;" onclick="generateShareLink()">배포 링크 생성</button>
                <button class="btn btn-secondary" style="margin-right: 0.5rem;" onclick="resetData()">데이터 초기화</button>
                <button class="btn btn-primary" onclick="window.location.hash='#form'">+ 식단 추가</button>
            </div>
        </div>

        <div class="tabs-container">
            <button class="tab-btn ${currentTab === '전체' ? 'active' : ''}" onclick="setTab('전체')">전체</button>
            <button class="tab-btn ${currentTab === '아침' ? 'active' : ''}" onclick="setTab('아침')">아침</button>
            <button class="tab-btn ${currentTab === '점심' ? 'active' : ''}" onclick="setTab('점심')">점심</button>
            <button class="tab-btn ${currentTab === '저녁' ? 'active' : ''}" onclick="setTab('저녁')">저녁</button>
        </div>
    `;

    if (recipes.length === 0) {
        html += `
            <div class="empty-state">
                <h3>등록된 식단이 없습니다.</h3>
                <p>새로운 맛있는 다이어트 레시피를 추가해보세요!</p>
            </div>
        `;
    } else {
        const filteredRecipes = currentTab === '전체' ? recipes : recipes.filter(r => r.mealTime === currentTab);
        
        if (filteredRecipes.length > 0) {
            html += `<div class="recipe-grid">`;
            filteredRecipes.forEach(recipe => {
                const imageStyle = recipe.image ? `background-image: url('${recipe.image}');` : `background-color: #e0e0e0; display:flex; align-items:center; justify-content:center; color:#757575;`;
                const imageHtml = recipe.image ? `<div class="card-image" style="${imageStyle}"></div>` : `<div class="card-image" style="${imageStyle}">이미지 없음</div>`;

                html += `
                    <div class="recipe-card" onclick="window.location.hash='#detail/${recipe.id}'">
                        ${imageHtml}
                        <div class="card-content">
                            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.5rem;">
                                ${getMealTimeBadge(recipe.mealTime)}
                                <span class="card-date">${recipe.date}</span>
                            </div>
                            <h3 class="card-title">${recipe.name}</h3>
                            <p class="card-desc">${recipe.description}</p>
                            <div class="card-footer" style="padding-top: 0.5rem; margin-top: auto;">
                                <span class="card-cal">🔥 ${recipe.calories} kcal</span>
                                <div style="font-size:0.8rem; color:#888;">
                                    탄 ${recipe.carbs}g | 단 ${recipe.protein}g | 지 ${recipe.fat}g
                                </div>
                            </div>
                        </div>
                    </div>
                `;
            });
            html += `</div>`;
        } else {
            html += `<div class="empty-meal">${currentTab} 식단 기록이 없습니다.</div>`;
        }
    }

    appContainer.innerHTML = html;
}

// --- View: Detail ---
function renderDetail(id) {
    const recipe = getRecipe(id);
    if (!recipe) {
        window.location.hash = '#';
        return;
    }

    const imageHtml = recipe.image 
        ? `<div class="detail-image" style="background-image: url('${recipe.image}');"></div>` 
        : '';

    const html = `
        <div class="detail-card">
            ${imageHtml}
            <div class="detail-content">
                <div class="detail-header">
                    <div>
                        <div style="display:flex; align-items:center; gap: 0.5rem; margin-bottom: 0.5rem;">
                            ${getMealTimeBadge(recipe.mealTime)}
                            <span class="card-date" style="margin:0;">${recipe.date}</span>
                        </div>
                        <h2 class="detail-title">${recipe.name}</h2>
                        <div class="card-rating" style="margin-bottom: 1rem;">${renderStars(recipe.rating)}</div>
                    </div>
                    <div class="detail-actions">
                        <button class="btn btn-secondary" onclick="window.location.hash='#form/${recipe.id}'">수정</button>
                        <button class="btn btn-danger" onclick="handleDelete('${recipe.id}')">삭제</button>
                    </div>
                </div>

                <div class="nutrition-grid">
                    <div class="nutrition-item">
                        <div class="nutrition-label">칼로리</div>
                        <div class="nutrition-value">${recipe.calories} <span style="font-size:0.8rem">kcal</span></div>
                    </div>
                    <div class="nutrition-item">
                        <div class="nutrition-label">탄수화물</div>
                        <div class="nutrition-value">${recipe.carbs} <span style="font-size:0.8rem">g</span></div>
                    </div>
                    <div class="nutrition-item">
                        <div class="nutrition-label">단백질</div>
                        <div class="nutrition-value">${recipe.protein} <span style="font-size:0.8rem">g</span></div>
                    </div>
                    <div class="nutrition-item">
                        <div class="nutrition-label">지방</div>
                        <div class="nutrition-value">${recipe.fat} <span style="font-size:0.8rem">g</span></div>
                    </div>
                </div>

                <div class="detail-desc">${recipe.description}</div>
                
                <div style="margin-top: 2rem; text-align: center;">
                    <button class="btn btn-secondary" onclick="window.location.hash='#'">목록으로 돌아가기</button>
                </div>
            </div>
        </div>
    `;

    appContainer.innerHTML = html;
}

window.handleDelete = function(id) {
    if (confirm('정말로 이 식단을 삭제하시겠습니까?')) {
        deleteRecipe(id);
        window.location.hash = '#';
    }
}

// --- View: Form ---
let currentRating = 5;

function renderForm(id = null) {
    let recipe = {
        date: new Date().toISOString().split('T')[0],
        mealTime: '점심',
        name: '',
        description: '',
        calories: '',
        carbs: '',
        protein: '',
        fat: '',
        rating: 5,
        image: ''
    };
    
    if (id) {
        const existing = getRecipe(id);
        if (existing) recipe = existing;
    }

    currentRating = recipe.rating;

    const html = `
        <div class="form-card">
            <h2 class="form-title">${id ? '식단 수정하기' : '새로운 다이어트 식단 추가'}</h2>
            <form id="recipe-form" onsubmit="handleFormSubmit(event, '${id || ''}')">
                <div class="form-row">
                    <div class="form-group">
                        <label>날짜</label>
                        <input type="date" class="form-control" id="f-date" value="${recipe.date}" required>
                    </div>
                    <div class="form-group">
                        <label>식사 구분</label>
                        <select class="form-control" id="f-meal">
                            <option value="아침" ${recipe.mealTime === '아침' ? 'selected' : ''}>아침</option>
                            <option value="점심" ${recipe.mealTime === '점심' ? 'selected' : ''}>점심</option>
                            <option value="저녁" ${recipe.mealTime === '저녁' ? 'selected' : ''}>저녁</option>
                            <option value="간식" ${recipe.mealTime === '간식' ? 'selected' : ''}>간식</option>
                        </select>
                    </div>
                    <div class="form-group" style="flex: 2;">
                        <label>메뉴 이름</label>
                        <input type="text" class="form-control" id="f-name" value="${recipe.name}" placeholder="예: 두부면 파스타" required>
                    </div>
                </div>

                <div class="form-group">
                    <label>레시피 설명 및 메모</label>
                    <textarea class="form-control" id="f-desc" placeholder="예: 고단백 저탄수화물" required>${recipe.description}</textarea>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label>칼로리 (kcal)</label>
                        <input type="number" class="form-control" id="f-cal" value="${recipe.calories}" required>
                    </div>
                    <div class="form-group">
                        <label>탄수화물 (g)</label>
                        <input type="number" class="form-control" id="f-carbs" value="${recipe.carbs}" required>
                    </div>
                    <div class="form-group">
                        <label>단백질 (g)</label>
                        <input type="number" class="form-control" id="f-protein" value="${recipe.protein}" required>
                    </div>
                    <div class="form-group">
                        <label>지방 (g)</label>
                        <input type="number" class="form-control" id="f-fat" value="${recipe.fat}" required>
                    </div>
                </div>
                
                <div class="form-group">
                    <label>이미지 URL (선택)</label>
                    <input type="text" class="form-control" id="f-image" value="${recipe.image || ''}" placeholder="https://...">
                </div>

                <div class="form-group">
                    <label>만족도</label>
                    <div class="star-rating" id="star-rating-container">
                        ${[1,2,3,4,5].map(i => `<span class="star ${i <= currentRating ? 'active' : ''}" data-val="${i}" onclick="setRating(${i})">★</span>`).join('')}
                    </div>
                </div>

                <div class="form-actions">
                    <button type="button" class="btn btn-secondary" onclick="window.history.back()">취소</button>
                    <button type="submit" class="btn btn-primary">${id ? '수정 완료' : '추가하기'}</button>
                </div>
            </form>
        </div>
    `;

    appContainer.innerHTML = html;
}

window.setRating = function(val) {
    currentRating = val;
    const stars = document.querySelectorAll('#star-rating-container .star');
    stars.forEach((star, index) => {
        if (index < val) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

window.handleFormSubmit = function(e, id) {
    e.preventDefault();
    
    const recipe = {
        id: id || generateId(),
        date: document.getElementById('f-date').value,
        mealTime: document.getElementById('f-meal').value,
        name: document.getElementById('f-name').value,
        description: document.getElementById('f-desc').value,
        calories: parseInt(document.getElementById('f-cal').value),
        carbs: parseInt(document.getElementById('f-carbs').value),
        protein: parseInt(document.getElementById('f-protein').value),
        fat: parseInt(document.getElementById('f-fat').value),
        rating: currentRating,
        image: document.getElementById('f-image').value
    };

    let recipes = getRecipes();
    
    if (id) {
        const index = recipes.findIndex(r => r.id === id);
        if (index !== -1) recipes[index] = recipe;
    } else {
        recipes.push(recipe);
    }
    
    saveRecipes(recipes);
    window.location.hash = id ? `#detail/${id}` : '#';
}

// Initialize Router
window.addEventListener('hashchange', router);
router();
