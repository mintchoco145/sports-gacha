from PIL import Image, ImageDraw, ImageFont, ImageOps
SRC="cardnews/source/"
NAVY="#2E2745"; GRAY="#4A4363"
def font(size,weight):
    f=ImageFont.truetype("C:/Windows/Fonts/NotoSansKR-VF.ttf",size); f.set_variation_by_name(weight); return f
def center(d,y,text,f,fill,x=540):
    d.text((x,y),text,font=f,fill=fill,anchor="mm")
cards=[
 ("1편_1",6,["나의","글로벌 라이프 도전기"],["문화 · 언어 · 일 · 커리어","하나씩 부딪혀 보는 이야기"]),
 ("1편_2",7,["미국과 한국,","뭐가 다를까?"],["영수증에는 팁 적는 칸이 있고",'"How are you?"는 가벼운 인사']),
 ("1편_3",21,["일본도","궁금해!"],["팁 문화는 거의 없고","택시 문은 자동으로 열려요"]),
 ("1편_4",9,["외국어,","오늘도 도전"],["완벽한 문장보다","한 번 더 말해 보기"]),
 ("1편_5",10,["해외에서","일한다는 것"],["언어만큼 중요한 건","일하는 방식을 이해하는 것"]),
 ("1편_6",12,["K-뷰티를 세계로,","취업 도전 중"],["영문 이력서를 다듬고","해외 시장을 알아보는 중"]),
 ("1편_7",22,["다음 이야기는","K-뷰티 해외영업"],["왜 이 일을 하고 싶어졌는지","2편에서 들려드릴게요"]),
 ("2편_1",13,["K-뷰티 해외영업,","도전해 볼게요"],["좋은 화장품을","더 넓은 세상으로"]),
 ("2편_2",19,["미국이 궁금해진 건,","가까운 가족의 삶을 보면서"],["어릴 때부터 가까이서 본 미국 생활,","언젠가 나도 그곳에서 일해 보고 싶어졌어요"]),
 ("2편_3",20,['"멋있다"는 동경이','"해 보고 싶다"로'],["또래와 연예인을 보며 커진 K-뷰티 관심,","이제는 커리어로 만들고 싶어요"]),
 ("2편_4",14,["해외영업은","무슨 일을 할까?"],["바이어를 찾고 제안하고","주문부터 출고까지 챙겨요"]),
 ("2편_5",15,["나라마다 규정도,","취향도 달라요"],["예를 들어 미국에서 자외선차단제는","일반의약품(OTC)으로 관리돼요"]),
 ("2편_6",17,["지금","준비하는 것"],["영문 이력서 · 비즈니스 영어","해외 시장 조사"]),
 ("2편_7",18,["도전은","진행 중"],["다음 이야기도","함께해 주세요"]),
]
thumbs=[]
for name,n,title,body in cards:
    im=ImageOps.fit(Image.open(f"{SRC}{n}.webp").convert("RGB"),(1080,1350),Image.LANCZOS)
    d=ImageDraw.Draw(im)
    part,page=name.split("_")
    center(d,52,f"{part}  ·  {page}/{sum(c[0].startswith(part) for c in cards)}",font(30,"Bold"),GRAY)
    for i,t in enumerate(title):
        center(d,130+i*94,t,font(76,"Black"),NAVY)
    for i,t in enumerate(body):
        center(d,318+i*56,t,font(40,"Medium"),GRAY)
    if name=="1편_4":
        center(d,567,"Hello!",font(58,"Bold"),NAVY,x=887)
    im.save(f"cardnews/{name}.png"); thumbs.append(im.resize((432,540),Image.LANCZOS))
sheet=Image.new("RGB",(442*7+10,550*2+10),"#888888")
for i,t in enumerate(thumbs):
    sheet.paste(t,(10+(i%7)*442,10+(i//7)*550))
sheet.save("cardnews/preview.png")
