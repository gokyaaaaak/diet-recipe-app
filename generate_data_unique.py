import json
import datetime
import random

image_mappings = {
    "두부면 토마토 파스타": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/tofu_pasta_1778141917768.png",
    "순두부 치즈 그라탕": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/tofu_gratin_1778141936030.png",
    "두부 에그 스크램블": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/tofu_egg_scramble_1778144267424.png",
    "참치 미역 오트밀죽": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/tuna_porridge_1778141954091.png",
    "참치 상추 쌈밥": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/tuna_lettuce_wrap_1778144281494.png",
    "참치 두부 전": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/tuna_tofu_pancake_1778144296453.png",
    "양배추 라이스 피자": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/cabbage_pizza_1778141968394.png",
    "양배추 닭가슴살 쌈": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/cabbage_chicken_wrap_1778144312400.png",
    "양배추 사과 샐러드": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/cabbage_salad_1778141990984.png",
    "에그 인 헬": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/egg_in_hell_1778143514962.png",
    "시금치 프리타타": "https://loremflickr.com/600/400/spinach,frittata?lock=1",
    "토마토 달걀 볶음": "https://loremflickr.com/600/400/tomato,egg?lock=2",
    "오버나이트 오트밀": "https://loremflickr.com/600/400/oatmeal,fruit?lock=3",
    "오트밀 팬케이크": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/oatmeal_pancake_1778143531655.png",
    "오트밀 리조또": "https://loremflickr.com/600/400/risotto?lock=4",
    "생연어 포케": "https://loremflickr.com/600/400/salmon,poke?lock=5",
    "연어 스테이크": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/salmon_steak_1778143547198.png",
    "훈제연어 샐러드": "https://loremflickr.com/600/400/salmon,salad?lock=6",
    "단호박 에그 슬럿": "https://loremflickr.com/600/400/pumpkin,egg?lock=7",
    "단호박 훈제오리 찜": "https://loremflickr.com/600/400/duck,meat?lock=8",
    "단호박 스프": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/pumpkin_soup_1778143562066.png",
    "아보카도 명란 비빔밥": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/avocado_bibimbap_1778143578611.png",
    "아보카도 바나나 스무디": "https://loremflickr.com/600/400/avocado,smoothie?lock=9",
    "아보카도 계란 구이": "https://loremflickr.com/600/400/avocado,egg?lock=10",
    "닭가슴살 월남쌈": "https://loremflickr.com/600/400/springroll,chicken?lock=11",
    "닭가슴살 야채 꼬치": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/chicken_salad_1778143594841.png",
    "닭가슴살 현미 죽": "https://loremflickr.com/600/400/porridge,chicken?lock=13",
    "토마토 카프레제": "https://loremflickr.com/600/400/caprese,salad?lock=14",
    "토마토 바질 샐러드": "/Users/jiyeonsong/.gemini/antigravity/brain/995e98f5-c131-4780-89c1-89c28a06e2eb/tomato_salad_1778143608429.png",
    "토마토 제육 볶음": "https://loremflickr.com/600/400/pork,tomato?lock=15"
}

data = """1. 두부
두부면 토마토 파스타 (점심): 밀가루 면 대신 두부면 사용. (250kcal / 단백질 풍부)
순두부 치즈 그라탕 (저녁): 순두부에 토마토소스와 치즈를 얹어 오븐 조리. (180kcal / 저녁 대용)
두부 에그 스크램블 (아침): 두부와 계란을 함께 볶아 포만감 강화. (190kcal / 아침 단백질)
2. 참치
참치 미역 오트밀죽 (아침): 식이섬유 폭탄 오트밀과 참치의 만남. (280kcal / 변비 예방)
참치 상추 쌈밥 (점심): 현미밥 조금과 기름 뺀 참치, 쌈장. (310kcal / 든든한 한 끼)
참치 두부 전 (저녁): 밀가루 없이 참치와 두부로만 구운 전. (200kcal / 고소한 맛)
3. 양배추
양배추 라이스 피자 (점심): 밀가루 없이 양배추와 계란이 도우가 됨. (220kcal / 스트레스 해소)
양배추 닭가슴살 쌈 (저녁): 찐 양배추에 닭가슴살을 싸서 먹음. (180kcal / 순수 지방 연소)
양배추 사과 샐러드 (아침): 요거트 드레싱으로 장 건강 챙기기. (120kcal / 모닝 루틴)
4. 계란
에그 인 헬 (점심): 토마토소스에 수란을 넣어 통밀빵과 곁들임. (300kcal / 브런치 느낌)
시금치 프리타타 (아침): 서양식 계란찜으로 채소 섭취 극대화. (170kcal / 영양 만점)
토마토 달걀 볶음 (저녁): 중식 스타일의 부드럽고 가벼운 한 끼. (160kcal / 야식 대용)
5. 오트밀
오버나이트 오트밀 (아침): 요거트에 재워둔 시원한 오트밀. (250kcal / 당뇨 예방)
오트밀 팬케이크 (아침): 바나나와 오트밀을 갈아 구움. (240kcal / 다이어트 간식)
오트밀 리조또 (점심): 우유나 두유를 넣어 고소하게 조리. (320kcal / 크리미한 맛)
6. 연어
생연어 포케 (점심): 각종 채소와 생연어, 현미밥 조금. (380kcal / 트렌디한 식단)
연어 스테이크 (저녁): 구운 연어와 가니쉬 채소. (300kcal / 고급스러운 저녁)
훈제연어 샐러드 (아침): 가볍게 단백질을 채우는 시작. (220kcal / 럭셔리 조식)
7. 단호박
단호박 에그 슬럿 (저녁): 단호박 안에 계란과 치즈를 넣어 찜. (230kcal / 달콤함)
단호박 훈제오리 찜 (점심): 오리기름을 뺀 건강한 보양식. (390kcal / 힘나는 식단)
단호박 스프 (아침): 우유와 함께 갈아 만든 부드러운 유동식. (160kcal / 위장 편안함)
8. 아보카도
아보카도 명란 비빔밥 (점심): 현미밥과 짭조름한 명란의 조화. (360kcal / 감칠맛)
아보카도 바나나 스무디 (아침): 우유 대신 아몬드유 사용. (210kcal / 쾌변 치트키)
아보카도 계란 구이 (저녁): 씨를 뺀 자리에 계란을 넣어 굽기. (240kcal / 키토 식단)
9. 닭가슴살
닭가슴살 월남쌈 (점심): 라이스페이퍼에 야채 듬뿍. (300kcal / 다이어트 외식)
닭가슴살 야채 꼬치 (저녁): 파, 버섯과 함께 구워 풍미 업. (200kcal / 캠핑 느낌)
닭가슴살 현미 죽 (아침): 속 편하고 든든한 단백질 죽. (260kcal / 컨디션 관리)
10. 토마토
토마토 카프레제 (저녁): 치즈 대신 두부와 곁들이기. (140kcal / 와인 안주 대용)
토마토 바질 샐러드 (아침): 올리브유로 영양 흡수율 높이기. (110kcal / 상쾌한 시작)
토마토 제육 볶음 (점심): 설탕 대신 토마토를 갈아 넣어 단맛 내기. (340kcal / 건강 제육)"""

lines = data.strip().split('\n')
recipes = []
base_date = datetime.date.today()

for line in lines:
    if line.startswith(('1.', '2.', '3.', '4.', '5.', '6.', '7.', '8.', '9.', '10.')):
        continue
    
    parts = line.split(': ')
    if len(parts) < 2: continue
    
    name_part = parts[0].strip()
    desc_part = parts[1].strip()
    
    name = name_part.split(' (')[0]
    mealTime = name_part.split(' (')[1].replace(')', '')
    
    desc_split = desc_part.split(' (')
    desc = desc_split[0]
    cal_info = desc_split[1].replace(')', '')
    cal = int(cal_info.split('kcal')[0].strip())
    comment = cal_info.split('/')[1].strip()
    
    carbs = int(cal * 0.4 / 4)
    protein = int(cal * 0.3 / 4)
    fat = int(cal * 0.3 / 9)
    
    img_url = image_mappings.get(name, '')
    
    recipes.append({
        'id': str(random.randint(100000, 999999)),
        'date': base_date.strftime('%Y-%m-%d'),
        'name': name,
        'description': f"{desc} [{comment}]",
        'calories': cal,
        'carbs': carbs,
        'protein': protein,
        'fat': fat,
        'rating': 5,
        'mealTime': mealTime,
        'image': img_url
    })

print("const initialData = " + json.dumps(recipes, ensure_ascii=False, indent=4) + ";")
